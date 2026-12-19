const host="mommy-jai-tiktok-sandbox.mommyjaiferrer.workers.dev";
const cookie="__Host-mj_tiktok_state";
const formCookie="__Host-mj_tiktok_form";
const scopes="user.info.basic,user.info.stats";
const enc=new TextEncoder();
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,"0")).join("");
const random=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
const equal=(a,b)=>{if(typeof a!=="string"||typeof b!=="string"||a.length!==b.length)return false;let x=0;for(let i=0;i<a.length;i++)x|=a.charCodeAt(i)^b.charCodeAt(i);return x===0;};
async function sign(s,key){const k=await crypto.subtle.importKey("raw",enc.encode(key),{name:"HMAC",hash:"SHA-256"},false,["sign"]);return hex(await crypto.subtle.sign("HMAC",k,enc.encode(s)));}
async function sameSecret(a,b){return equal(hex(await crypto.subtle.digest("SHA-256",enc.encode(a))),hex(await crypto.subtle.digest("SHA-256",enc.encode(b))));}
const esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const headers={"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","Referrer-Policy":"no-referrer","X-Content-Type-Options":"nosniff","X-Frame-Options":"DENY","X-Robots-Tag":"noindex, nofollow","Content-Security-Policy":"default-src 'none'; style-src 'unsafe-inline'; form-action 'self' https://www.tiktok.com; base-uri 'none'; frame-ancestors 'none'"};
function page(title,body,status=200,extra={}){return new Response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(title)+'</title><style>body{background:#faf7f3;color:#302d2b;font:16px system-ui;margin:0}main{max-width:520px;margin:12vh auto;padding:24px}h1{font:36px Georgia,serif}input,button{font:inherit;padding:12px;border:1px solid #b78272;border-radius:8px;box-sizing:border-box;max-width:100%}button{background:#93695e;color:white;margin-top:12px}small{color:#675d58}a{color:#83594e}</style><main><small>MOMMY JAI FERRER · TIKTOK SANDBOX</small><h1>'+esc(title)+'</h1>'+body+'<p><a href="https://staging-v521-v522.mommy-jai-portfolio.pages.dev/">Return to staging portfolio</a></p></main></html>',{status,headers:{...headers,...extra}});}
const clear={"Set-Cookie":cookie+"=; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=0"};
async function call(url,options){const r=await fetch(url,{...options,signal:AbortSignal.timeout(12000)});if(!r.ok)throw Error("provider");return r.json();}
export default {async fetch(req,env){
 const url=new URL(req.url);
 if(url.hostname!==host)return page("Not available","",404);
 if(!env.SANDBOX_CLIENT_KEY||!env.SANDBOX_CLIENT_SECRET||!env.OWNER_SETUP_KEY||!env.STATE_SIGNING_KEY)return page("Sandbox not configured","<p>The owner must configure the sandbox credentials before testing.</p>",503);
 const redirect="https://"+host+"/callback";
 try{
 if(url.pathname==="/"&&req.method==="GET"){
  const nonce=random(),value="form."+nonce+"."+String(Date.now()+10*60000);
  const signed=value+"."+await sign(value,env.STATE_SIGNING_KEY);
  return page("Connect TikTok (test)","<p>Owner-only test. No public follower statistics will be changed. You will be redirected to TikTok for consent.</p><form method='post' action='/connect'><input type='hidden' name='csrf' value='"+nonce+"'><label for='key'>Owner setup key</label><br><input id='key' name='key' type='password' required autocomplete='off'><br><button>Continue with TikTok</button> <button name='action' value='diagnose'>Test stored credentials</button></form>",200,{"Set-Cookie":formCookie+"="+signed+"; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=600"});
 }
 if(url.pathname==="/connect"&&req.method==="POST"){
  // no-referrer can cause legitimate same-origin POSTs to carry Origin: null.
  // The signed, expiring form token and Strict cookie bind the POST to its GET.
  const origin=req.headers.get("Origin"),site=req.headers.get("Sec-Fetch-Site");
  if((origin&&origin!=="null"&&origin!=="https://"+host)||(site&&site!=="same-origin"&&site!=="none")||Number(req.headers.get("Content-Length")||0)>4096)return page("Request rejected","<p>Open the connection page and start again.</p>",403);
  const raw=(req.headers.get("Cookie")||"").split(/;\s*/).find(c=>c.startsWith(formCookie+"="))?.slice(formCookie.length+1)||"";
  const [purpose,nonce,expires,sig]=raw.split(".");
  if(purpose!=="form"||!nonce||!sig||!/^\d+$/.test(expires||"")||Number(expires)<Date.now()||!equal(sig,await sign(purpose+"."+nonce+"."+expires,env.STATE_SIGNING_KEY)))return page("Request rejected","<p>Open the connection page and start again.</p>",403);
  const f=await req.formData();const key=f.get("key");
  if(!equal(nonce,f.get("csrf")))return page("Request rejected","<p>Open the connection page and start again.</p>",403);
  if(typeof key!=="string"||key.length>256||!await sameSecret(key,env.OWNER_SETUP_KEY))return page("Access denied","<p>Check your local owner setup key.</p>",403);
  if(f.get("action")==="diagnose"){
    const params=new URLSearchParams({client_key:env.SANDBOX_CLIENT_KEY,client_secret:env.SANDBOX_CLIENT_SECRET,grant_type:"authorization_code",code:"diagnostic-invalid-code",redirect_uri:redirect});
    const r=await fetch("https://open.tiktokapis.com/v2/oauth/token/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded","Accept":"application/json"},body:params.toString(),signal:AbortSignal.timeout(12000)});
    const d=await r.json().catch(()=>null);
    const allowed=["invalid_client","invalid_grant","invalid_request","invalid_scope","unauthorized_client","access_denied","unsupported_grant_type","server_error","temporarily_unavailable"];
    const reason=allowed.includes(d?.error)?d.error:"unclassified_response";
    const log=typeof d?.log_id==="string"&&/^[a-fA-F0-9]{16,80}$/.test(d.log_id)?d.log_id:"";
    return page("Stored credential diagnostic","<p>Cloudflare to TikTok: "+r.status+" · "+esc(reason)+"</p><p>Key length: "+env.SANDBOX_CLIENT_KEY.length+"; secret length: "+env.SANDBOX_CLIENT_SECRET.length+". Surrounding whitespace: "+((env.SANDBOX_CLIENT_KEY!==env.SANDBOX_CLIENT_KEY.trim()||env.SANDBOX_CLIENT_SECRET!==env.SANDBOX_CLIENT_SECRET.trim())?"detected":"none")+".</p>"+(log?"<p>Support reference: "+esc(log)+"</p>":"")+"<p>This deliberately invalid code does not authorize an account or prove credential validity.</p><p><a href='/'>Return to connection</a></p>",200);
  }
  const state=random(),value=state+"."+String(Date.now()+10*60000),signed=value+"."+await sign(value,env.STATE_SIGNING_KEY);
  const auth=new URL("https://www.tiktok.com/v2/auth/authorize/");
  auth.search=new URLSearchParams({client_key:env.SANDBOX_CLIENT_KEY,scope:scopes,redirect_uri:redirect,state,response_type:"code",disable_auto_auth:"1"}).toString();
  return new Response(null,{status:303,headers:{...headers,Location:auth.toString(),"Set-Cookie":cookie+"="+signed+"; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=600"}});
 }
 if(url.pathname==="/callback"&&req.method==="GET"){
  const raw=(req.headers.get("Cookie")||"").split(/;\s*/).find(c=>c.startsWith(cookie+"="))?.slice(cookie.length+1)||"";
  const [state,expires,sig]=raw.split(".");
  if(!state||!expires||!sig||!equal(sig,await sign(state+"."+expires,env.STATE_SIGNING_KEY))||Number(expires)<Date.now()||!equal(state,url.searchParams.get("state")))return page("Authorization could not be verified","<p>Start a new test from the connection page.</p>",403,clear);
  const code=url.searchParams.get("code");
  if(!code||url.searchParams.has("error"))return page("Authorization not completed","<p>No test statistics were saved.</p>",400,clear);
  const tokenResponse=await fetch("https://open.tiktokapis.com/v2/oauth/token/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded","Accept":"application/json"},body:new URLSearchParams({client_key:env.SANDBOX_CLIENT_KEY,client_secret:env.SANDBOX_CLIENT_SECRET,code,grant_type:"authorization_code",redirect_uri:redirect}).toString(),signal:AbortSignal.timeout(12000)});
  const token=await tokenResponse.json().catch(()=>null);
  const knownErrors=new Set(["invalid_client","invalid_grant","invalid_request","invalid_scope","unauthorized_client","access_denied","unsupported_grant_type","server_error","temporarily_unavailable"]);
  const providerError=typeof token?.error==="string"?token.error:token?.error?.code;
  const guidance={invalid_client:"Check that the client key and secret belong to the same sandbox and are enabled.",invalid_grant:"Start a new authorization; check that the registered callback URI is exact.",invalid_scope:"Check that both read scopes are applied in the sandbox.",unauthorized_client:"Check that Login Kit is enabled in this sandbox.",invalid_request:"Check the sandbox OAuth configuration.",access_denied:"Check the account's consent and target-user registration."};
  if(!tokenResponse.ok||!token|| (providerError&&providerError!=="ok")){
    const reason=knownErrors.has(providerError)?providerError:"unclassified_response";
    const logId=typeof token?.log_id==="string"&&/^[a-fA-F0-9]{16,80}$/.test(token.log_id)?token.log_id:"";
    return page("TikTok token exchange failed","<p>Provider status: "+tokenResponse.status+" · "+esc(reason)+"</p>"+(logId?"<p>TikTok support reference: <strong>"+esc(logId)+"</strong></p>":"")+"<p>"+esc(guidance[reason]||"Start a fresh authorization. The provider did not return a successful token response.")+"</p><p><a href='/'>Restart authorization</a></p>",502,clear);
  }
  if(typeof token.access_token!=="string"||!token.access_token||typeof token.open_id!=="string"||!token.open_id)return page("Incomplete TikTok token response","<p>The provider did not return the required access token and account identifier.</p><p><a href='/'>Restart authorization</a></p>",502,clear);
  const parseScopes=value=>new Set(typeof value==="string"?value.split(/[,\s]+/).filter(Boolean):Array.isArray(value)?value.filter(x=>typeof x==="string"):[]);
  const granted=parseScopes(token.scope);
  const callbackScopes=parseScopes(url.searchParams.get("scopes"));
  const required=scopes.split(",");
  if(!required.every(s=>granted.has(s))){
    const report=required.map(s=>"<li>"+esc(s)+": consent callback "+(callbackScopes.has(s)?"granted":"not reported")+"; token "+(granted.has(s)?"granted":"not reported")+"</li>").join("");
    return page("Required read access not confirmed","<p>Consent was returned, but the token does not confirm both requested permissions.</p><ul>"+report+"</ul><p>Check the sandbox scopes and consent, then start a fresh authorization.</p><p><a href='/'>Restart authorization</a></p>",400,clear);
  }
  const result=await call("https://open.tiktokapis.com/v2/user/info/?fields=open_id,display_name,follower_count",{headers:{Authorization:"Bearer "+token.access_token}});
  const user=result.data?.user;
  if(result.error?.code!=="ok"||user?.open_id!==token.open_id||!Number.isSafeInteger(user.follower_count)||user.follower_count<0)throw Error("verification");
  return page("TikTok sandbox connected","<p>Authorized account: <strong>"+esc(user.display_name||"TikTok creator")+"</strong></p><p>Followers: <strong>"+esc(new Intl.NumberFormat("en-US").format(user.follower_count))+"</strong></p><small>Real API test result. No token or test count has been persisted or published. Production approval is still required.</small>",200,clear);
 }
 return page("Not found","",404);
 }catch{return page("TikTok test unavailable","<p>Check sandbox configuration and account permissions, then start again. No credential details are displayed.</p>",502,clear);}
}};
