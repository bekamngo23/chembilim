/* V272: басты бетте кейін жүктелетін модульдердің кезегі (split.py <head>-ке кірістіреді). Жол соңында түсіндірме жазбаңыз: жолдар біріктіріледі. */
(function(){
var h=location.hash,T=window.CHB_LATE={on:!h||h==="#"||h==="#home",q:[],n:0,ok:false,st:0};
if(!T.on){T.ok=true;return;}
var want=false,early=false;
function end(){
if(T.ok)return;T.ok=true;
if(want){want=false;window.dispatchEvent(new HashChangeEvent("hashchange",{oldURL:location.href,newURL:location.href}));if(early&&window.chbRR)window.chbRR();}
document.documentElement.classList.remove("late-w");
}
T.go=function(){
if(T.st)return;T.st=1;
if(!T.q.length)return end();setTimeout(end,15000);
T.q.forEach(function(u){
var x=document.createElement("script");x.src=u;x.async=false;
x.onload=x.onerror=function(){if(++T.n===T.q.length)setTimeout(end,70);};
document.head.appendChild(x);
});
};
var c=document.createElement("style");
c.textContent='html.late-w #main{opacity:.4}html.late-w body::after{content:"Жүктелуде…";position:fixed;z-index:9999;left:50%;top:45%;transform:translate(-50%,-50%);padding:12px 20px;border:1px solid #DCE2E8;border-radius:8px;background:#fff;color:#17212B;font:600 16px system-ui,sans-serif}';
document.head.appendChild(c);
addEventListener("load",function(){setTimeout(T.go,250);});
document.addEventListener("DOMContentLoaded",function(){if(want)T.go();});
addEventListener("hashchange",function(e){
if(T.ok)return;
var r=location.hash;
if(!r||r==="#"||r==="#home"){want=false;return;}
e.stopImmediatePropagation();want=true;document.documentElement.classList.add("late-w");
if(document.readyState!=="loading")T.go();else early=true;
},true);
})();
