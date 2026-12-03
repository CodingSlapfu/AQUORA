/* AQUORA: private aggregate visitor analytics; no tracking in firmware tools. */
(function visitorStats(){
  if(location.origin!=="https://codingslapfu.github.io"||!/^\/AQUORA\/(?:index\.html|manual\/(?:index\.html)?)?$/.test(location.pathname))return;
  const params=new URLSearchParams(location.search);
  try{
    if(params.get("stats")==="off"){
      localStorage.setItem("aquora-stats-opt-out","1");
      document.documentElement.dataset.stats="off";
      alert("AQUORA visitor counting is disabled in this browser.");
      return;
    }
    if(localStorage.getItem("aquora-stats-opt-out")==="1")return;
  }catch{return;}
  if(navigator.webdriver||navigator.doNotTrack==="1"||navigator.globalPrivacyControl===true||window.top!==window.self||
    /bot|crawler|spider|headless|playwright|lighthouse|preview|chatgpt|openai/i.test(navigator.userAgent)||
    ["verify","test","automation","refresh","stats"].some(k=>params.has(k)))return;
  if(document.prerendering)return;
  const script=document.createElement("script");
  script.async=true;
  script.src="https://gc.zgo.at/count.js";
  script.dataset.goatcounter="https://aquora.goatcounter.com/count";
  document.head.appendChild(script);
})();
