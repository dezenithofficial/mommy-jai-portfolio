const ORIGINS = new Map([
  ["https://mommy-jai-portfolio.pages.dev","production"],
  ["https://staging-v521-v522.mommy-jai-portfolio.pages.dev","staging"],
  ["https://staging-v523.mommy-jai-portfolio.pages.dev","staging"],
  ["https://staging-v524.mommy-jai-portfolio.pages.dev","staging"]
]);
const platforms=["facebook","instagram","tiktok"];
const minute=()=>Math.floor(Date.now()/60000);
const json=(data,status=200,origin=null)=>new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff",...(origin?{"Access-Control-Allow-Origin":origin,"Vary":"Origin"}:{})}});
async function api(url,options={}) {
  const response=await fetch(url,{...options,signal:AbortSignal.timeout(12000)});
  if(!response.ok) throw new Error("provider_http_"+response.status);
  return response.json();
}
function count(n){if(!Number.isSafeInteger(n)||n<0)throw new Error("invalid_count");return n;}
async function meta(env,platform){
  const id=platform==="facebook"?env.FB_PAGE_ID:env.IG_USER_ID;
  const token=platform==="facebook"?env.FB_PAGE_TOKEN:env.IG_ACCESS_TOKEN;
  if(!id||!token||!/^v\d+\.\d+$/.test(env.META_GRAPH_VERSION||""))return null;
  if(!/^\d+$/.test(id))throw new Error("invalid_account");
  const base=platform==="instagram"&&env.IG_LOGIN_MODE==="instagram"?"https://graph.instagram.com/":"https://graph.facebook.com/";
  const d=await api(base+env.META_GRAPH_VERSION+"/"+id+"?fields=followers_count",{headers:{Authorization:"Bearer "+token}});
  return count(d.followers_count);
}
const toB64=bytes=>btoa(String.fromCharCode(...bytes));
const fromB64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function tokenKey(env){const key=fromB64(env.TIKTOK_TOKEN_KEY);if(key.length!==32)throw new Error("invalid_key");return crypto.subtle.importKey("raw",key,"AES-GCM",false,["encrypt","decrypt"]);}
async function tiktok(env){
  if(!env.TIKTOK_CLIENT_KEY||!env.TIKTOK_CLIENT_SECRET||!env.TIKTOK_TOKEN_KEY||!env.TIKTOK_OPEN_ID)return null;
  const key=await tokenKey(env);
  const saved=await env.DB.prepare("SELECT ciphertext, iv FROM oauth_state WHERE provider='tiktok'").first();
  const refresh=saved?new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:fromB64(saved.iv)},key,fromB64(saved.ciphertext))):env.TIKTOK_REFRESH_TOKEN;
  if(!refresh)return null;
  const auth=await api("https://open.tiktokapis.com/v2/oauth/token/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams({client_key:env.TIKTOK_CLIENT_KEY,client_secret:env.TIKTOK_CLIENT_SECRET,grant_type:"refresh_token",refresh_token:refresh})});
  if(!auth.access_token||!auth.refresh_token||auth.open_id!==env.TIKTOK_OPEN_ID)throw new Error("oauth_failed");
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const ciphertext=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,new TextEncoder().encode(auth.refresh_token));
  await env.DB.prepare("INSERT INTO oauth_state(provider,ciphertext,iv) VALUES('tiktok',?,?) ON CONFLICT(provider) DO UPDATE SET ciphertext=excluded.ciphertext,iv=excluded.iv").bind(toB64(new Uint8Array(ciphertext)),toB64(iv)).run();
  const d=await api("https://open.tiktokapis.com/v2/user/info/?fields=open_id,follower_count",{headers:{Authorization:"Bearer "+auth.access_token}});
  if(d.data?.user?.open_id!==env.TIKTOK_OPEN_ID||d.error?.code!=="ok")throw new Error("provider_identity");
  return count(d.data.user.follower_count);
}
export async function sync(env){
  for(const platform of platforms){
    try{
      const n=platform==="tiktok"?await tiktok(env):await meta(env,platform);
      if(n===null)continue;
      await env.DB.prepare("INSERT INTO followers(platform,count,updated_at) VALUES(?,?,?) ON CONFLICT(platform) DO UPDATE SET count=excluded.count,updated_at=excluded.updated_at").bind(platform,n,Date.now()).run();
    }catch(e){console.warn("social_sync_failed",platform);}
  }
  await env.DB.prepare("DELETE FROM visit_minutes WHERE minute < ?").bind(minute()-30*1440).run();
  await env.DB.prepare("DELETE FROM active_tabs WHERE seen_at < ?").bind(Date.now()-120000).run();
}
export default {
  async fetch(request,env){
    const url=new URL(request.url);
    const origin=request.headers.get("Origin");
    const scope=ORIGINS.get(origin);
    if(url.pathname==="/health"&&request.method==="GET")return json({ok:true});
    if(!scope)return json({error:"origin_not_allowed"},403);
    if(request.method==="OPTIONS")return new Response(null,{status:204,headers:{"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Methods":"GET, POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Access-Control-Max-Age":"600","Vary":"Origin"}});
    try{
      if(url.pathname==="/visit"&&request.method==="POST"){
        if(request.headers.get("DNT")==="1"||request.headers.get("Sec-GPC")==="1")return json({ok:true},200,origin);
        const raw=await request.text();
        if(raw.length>100||!["page","session"].includes(raw))return json({error:"invalid_event"},400,origin);
        await env.DB.prepare("INSERT INTO visit_minutes(scope,minute,pageviews,session_starts) VALUES(?,?,1,?) ON CONFLICT(scope,minute) DO UPDATE SET pageviews=pageviews+1,session_starts=session_starts+excluded.session_starts").bind(scope,minute(),raw==="session"?1:0).run();
        return json({ok:true},200,origin);
      }
      if(url.pathname==="/activity" && (request.method==="GET" || request.method==="POST")){
        const now=Date.now();
        if(request.method==="POST" && request.headers.get("DNT")!=="1" && request.headers.get("Sec-GPC")!=="1"){
          const id=await request.text();
          if(!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id))return json({error:"invalid_presence"},400,origin);
          await env.DB.batch([
            env.DB.prepare("DELETE FROM active_tabs WHERE scope=? AND seen_at<?").bind(scope,now-120000),
            env.DB.prepare("INSERT INTO active_tabs(scope,tab_id,seen_at) VALUES(?,?,?) ON CONFLICT(scope,tab_id) DO UPDATE SET seen_at=excluded.seen_at").bind(scope,id,now)
          ]);
        }
        const row=await env.DB.prepare("SELECT COALESCE((SELECT pageviews FROM visit_totals WHERE scope=?),0) AS visits,(SELECT COUNT(*) FROM active_tabs WHERE scope=? AND seen_at>=?) AS active").bind(scope,scope,now-120000).first();
        return json({visits:count(row.visits),active:count(row.active)},200,origin);
      }
      if(url.pathname==="/followers"&&request.method==="GET"){
        const {results}=await env.DB.prepare("SELECT platform,count,updated_at FROM followers WHERE updated_at >= ?").bind(Date.now()-7*86400000).all();
        const stats=Object.fromEntries(results.filter(r=>platforms.includes(r.platform)).map(r=>[r.platform,{count:r.count,updatedAt:new Date(r.updated_at).toISOString()}]));
        return json({stats},200,origin);
      }
      return json({error:"not_found"},404,origin);
    }catch(e){return json({error:"unavailable"},503,origin);}
  },
  scheduled(_event,env,ctx){ctx.waitUntil(sync(env));}
};
