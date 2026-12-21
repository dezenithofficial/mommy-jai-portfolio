(() => {
  "use strict";
  const base="https://mommy-jai-portfolio-metrics.mommyjaiferrer.workers.dev";
  const allowed=["mommy-jai-portfolio.pages.dev","staging-v521-v522.mommy-jai-portfolio.pages.dev","staging-v523.mommy-jai-portfolio.pages.dev","staging-v524.mommy-jai-portfolio.pages.dev"];
  if(!allowed.includes(location.hostname))return;
  const skipTracking=navigator.globalPrivacyControl===true||navigator.doNotTrack==="1"||window.doNotTrack==="1";
  let initialVisit=Promise.resolve();
  if(!skipTracking){
    const record=()=>{
      let kind="page";
      try{
        const last=Number(sessionStorage.getItem("mj-visit-last")||0);
        if(Date.now()-last>30*60*1000)kind="session";
        sessionStorage.setItem("mj-visit-last",String(Date.now()));
      }catch{}
      initialVisit=fetch(base+"/visit",{method:"POST",body:kind,headers:{"Content-Type":"text/plain"},credentials:"omit",keepalive:true,referrerPolicy:"no-referrer"}).catch(()=>{});
    };
    if(document.visibilityState==="prerender")document.addEventListener("prerenderingchange",record,{once:true});else record();
  }
  const render=async()=>{
    const nodes=[...document.querySelectorAll("[data-social-stat]")];
    if(!nodes.length)return;
    try{
      const r=await fetch(base+"/followers",{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(6000)});
      if(!r.ok)return;
      const {stats}=await r.json();let visible=0,oldest=Infinity;
      for(const node of nodes){
        const item=stats?.[node.dataset.socialStat],timestamp=Date.parse(item?.updatedAt);
        if(!Number.isSafeInteger(item?.count)||item.count<0||!Number.isFinite(timestamp)||timestamp>Date.now()+60000||Date.now()-timestamp>7*86400000)continue;
        const count=new Intl.NumberFormat("en-US").format(item.count);
        node.querySelector(".social-follower-number").textContent=count;
        node.hidden=false;oldest=Math.min(oldest,timestamp);visible++;
        const link=node.closest("a");link.setAttribute("aria-label",link.dataset.profileLabel+", "+count+" followers, updated "+new Date(timestamp).toLocaleDateString("en-PH"));
      }
      const note=document.getElementById("social-metrics-note");
      if(visible&&note){
        const date=new Intl.DateTimeFormat("en-PH",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Manila"}).format(oldest);
        note.textContent=(visible===2?"Facebook & Instagram":"Available Meta counts")+" · last synced "+date+" PHT"+(Date.now()-oldest>86400000?" · awaiting refresh":"");
        note.hidden=false;
        document.querySelector(".portfolio-social-links")?.classList.add("has-follower-counts");
      }
    }catch{/* Keep fully functional profile links when the service is unavailable. */}
  };
  render();
  const activity=document.getElementById("hero-activity");
  if(activity){
    // Reuse within one tab across reloads, rotate after the two-minute presence window.
    // No identifier is written for visitors who opt out.
    let memoryId=null,memorySeen=0;
    const currentTabId=()=>{
      if(skipTracking||typeof crypto.randomUUID!=="function")return null;
      const now=Date.now();
      try{
        const saved=JSON.parse(sessionStorage.getItem("mj-presence")||"null");
        if(saved&&typeof saved.id==="string"&&/^[0-9a-f-]{36}$/.test(saved.id)&&now-saved.seen<120000&&now>=saved.seen){memoryId=saved.id;memorySeen=saved.seen;}
      }catch{}
      if(!memoryId||now-memorySeen>=120000)memoryId=crypto.randomUUID();
      memorySeen=now;
      try{sessionStorage.setItem("mj-presence",JSON.stringify({id:memoryId,seen:now}));}catch{}
      return memoryId;
    };
    let busy=false;
    const refreshActivity=async()=>{
      if(document.visibilityState!=="visible"||busy)return;
      busy=true;
      try{
        await initialVisit;
        const tabId=currentTabId();
        const r=await fetch(base+"/activity",{method:tabId?"POST":"GET",...(tabId?{body:tabId,headers:{"Content-Type":"text/plain"}}:{}),credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(6000)});
        if(!r.ok)throw Error("activity unavailable");
        const d=await r.json();
        if(!Number.isSafeInteger(d.visits)||d.visits<0||!Number.isSafeInteger(d.active)||d.active<0)throw Error("invalid activity");
        const format=new Intl.NumberFormat("en-US");
        document.getElementById("website-visits").textContent=format.format(d.visits);
        document.getElementById("website-active").textContent=format.format(d.active);
        activity.hidden=false;
      }catch{activity.hidden=true;}finally{busy=false;}
    };
    refreshActivity();
    setInterval(refreshActivity,60000);
    document.addEventListener("visibilitychange",refreshActivity);
  }
})();
