// Logica della pagina. Richiede it.js ed en.js caricati prima.
NF&&P.forEach(function(p){var n=NF[p.id];if(n){p.fig=[[n.it,n.cap]];p.fp=[];if(n.x){n.x.forEach(function(f){p.fig.push(f)});p.fp=n.fp||[]}}if(p.id==="retina"){p.fig=[[n.it,"Pipeline: dalla foto del fondo oculare al confronto con la segmentazione manuale."],["assets/img/retina/en_prova5.webp","Risultato finale della rete (prova 5) a confronto con la segmentazione manuale (Ground Truth)."]]}});


var lang="it",cur=null;
(function(){var it=!/^it/i.test(navigator.language||"it");try{var s=localStorage.getItem("lang");if(s==="it"||s==="en")lang=s;else if(it)lang="en"}catch(e){if(it)lang="en"}})();
var NS="http://www.w3.org/2000/svg",pts=document.getElementById("pts"),list=document.getElementById("list"),card=document.getElementById("card");
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function loc(p){var e=lang==="en"?EN[p.id]:null;if(!e)return p;var o={};for(var k in p)o[k]=p[k];for(var k in e)o[k]=e[k];return o}
var G=[
{id:"ml",c:"#7FE8FF",s:"Machine learning",se:"Machine learning",it:"Machine learning su segnali, immagini e dati clinici",en:"Machine learning on signals, images and clinical data",sit:"Classificazione e analisi con deep learning e machine learning su EEG, immagini retiniche, volti 3D e dati clinici",sen:"Deep learning and machine learning classification and analysis on EEG, retinal images, 3D faces and clinical data",items:["tesi","retina","face","vent","cardio"]},
{id:"hw",c:"#FFB84D",s:"Hardware e sensori",se:"Hardware and sensors",it:"Sensori, hardware e telemonitoraggio",en:"Sensors, hardware and telemonitoring",sit:"Circuiti, firmware, calibrazione di sensori e piattaforme di telemonitoraggio",sen:"Circuits, firmware, sensor calibration and telemonitoring platforms",items:["temp","tele"]},
{id:"reh",c:"#4ADE80",s:"Riabilitazione e neuro",se:"Rehabilitation and neuro",it:"Riabilitazione e neuroingegneria",en:"Rehabilitation and neuroengineering",sit:"Analisi del cammino e dei segnali muscolari, in soggetti sani e dopo ictus",sen:"Gait and muscle signal analysis, in healthy subjects and after stroke",items:["cin","neuro"]},
{id:"sw",c:"#B794F6",s:"Software medicale",se:"Medical software",it:"Software medicale",en:"Medical software",sit:"Analisi e progettazione di un sistema per l’assistenza domiciliare",sen:"Analysis and design of a home care system",items:["sw"]}
],GOF={},flt=null;
G.forEach(function(g){g.items.forEach(function(i){GOF[i]=g})});
function gtag(id){var g=GOF[id];return "<p class=\"gtag\" style=\"--c:"+g.c+"\"><i></i>"+esc(g[lang==="en"?"en":"it"])+"</p>"}
function applyFlt(){
 document.querySelectorAll(".pt").forEach(function(n){var g=GOF[n.getAttribute("data-id")];n.classList.toggle("dim",!!flt&&g.id!==flt)});
 document.querySelectorAll(".grp").forEach(function(n){n.style.display=(flt&&n.getAttribute("data-g")!==flt)?"none":""});
}
function setFlt(id){flt=id;buildList()}
P.forEach(function(p){
 var g=el("g",{"class":"pt",tabindex:"0",role:"button","data-id":p.id},pts);g.style.setProperty("--c",GOF[p.id].c);
 el("circle",{"class":"ring",cx:p.x,cy:p.y,r:6},g);el("circle",{"class":"dot",cx:p.x,cy:p.y,r:6},g);el("circle",{"class":"hit",cx:p.x,cy:p.y,r:20},g);
 g.addEventListener("click",function(){hideTip();tog(p.id)});
 g.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();tog(p.id)}});
 g.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse")showTip(g,p)});
 g.addEventListener("pointerleave",hideTip);g.addEventListener("focus",function(){if(g.matches(":focus-visible"))showTip(g,p)});g.addEventListener("blur",hideTip);
});
var tip=document.getElementById("tip");window.addEventListener("scroll",function(){hideTip()},{passive:true});document.addEventListener("pointerdown",function(e){if(e.pointerType!=="mouse")hideTip()});
function hideTip(){tip.classList.remove("on");tip.setAttribute("aria-hidden","true")}
function showTip(g,p){
 var q=loc(p),r=g.querySelector(".dot").getBoundingClientRect();
 tip.innerHTML="<b>"+esc(q.t)+"</b><small>"+q.d+"</small><p>"+esc(TIPS[lang][p.id])+"</p><em>"+TIPS[lang].open+"</em>";
 tip.classList.add("on");tip.setAttribute("aria-hidden","false");
 var w=tip.offsetWidth,hh=tip.offsetHeight,l=r.right+14;
 if(l+w>window.innerWidth-8)l=r.left-14-w;
 if(l<8)l=8;
 var t=r.top+r.height/2-hh/2;t=Math.max(8,Math.min(window.innerHeight-hh-8,t));
 tip.style.left=l+"px";tip.style.top=t+"px";
}
function buildList(){
 list.innerHTML="";var ch=document.getElementById("chips");ch.innerHTML="";var en=lang==="en";
 var all=document.createElement("button");all.type="button";all.textContent=en?"All":"Tutti";all.setAttribute("aria-pressed",String(!flt));all.addEventListener("click",function(){setFlt(null)});ch.appendChild(all);
 G.forEach(function(g){
  var c=document.createElement("button");c.type="button";c.style.setProperty("--c",g.c);c.textContent=en?g.se:g.s;c.setAttribute("aria-pressed",String(flt===g.id));c.addEventListener("click",function(){setFlt(flt===g.id?null:g.id)});ch.appendChild(c);
  var sec=document.createElement("section");sec.className="grp";sec.setAttribute("data-g",g.id);sec.style.setProperty("--c",g.c);
  var n=g.items.length,hd=document.createElement("div");hd.className="gh";
  hd.innerHTML="<h2>"+esc(en?g.en:g.it)+"</h2><em>"+n+" "+(en?(n===1?"project":"projects"):(n===1?"progetto":"progetti"))+"</em>";
  sec.appendChild(hd);
  g.items.forEach(function(id){
   var p=P.filter(function(x){return x.id===id})[0],q=loc(p),b=document.createElement("button");
   b.setAttribute("data-id",id);b.innerHTML="<b>"+esc(q.t)+"</b><span>"+q.d+"</span><small>"+(q.tags||p.tags).slice(0,2).join(" · ")+"</small>";
   b.addEventListener("click",function(){tog(id)});
   b.addEventListener("pointerenter",function(){var n=document.querySelector(".pt[data-id=\""+id+"\"]");if(n)n.classList.add("hov")});
   b.addEventListener("pointerleave",function(){var n=document.querySelector(".pt[data-id=\""+id+"\"]");if(n)n.classList.remove("hov")});
   sec.appendChild(b)});
  list.appendChild(sec)});
 applyFlt();
}

var SI={tesi:[0,2],retina:[0,1],face:[0,1],vent:[3,4],temp:[0,2],tele:[0,1,2,3],cin:[0,1],sw:[0,1],neuro:[0,1,2],cardio:[0,1]};
function tog(id){if(cur===id){cur=null;card.style.display="none";document.querySelectorAll("[data-id]").forEach(function(n){n.classList.remove("on")})}else sel(id,true)}
function sel(id,scroll){
 cur=id;card.style.display="";var p=loc(P.filter(function(x){return x.id===id})[0]),en=lang==="en";
 document.querySelectorAll("[data-id]").forEach(function(n){n.classList.toggle("on",n.getAttribute("data-id")===id)});
 var ctx="",rest=[];
 p.sec.forEach(function(s,si){if(s[0]==="Contesto"||s[0]==="Context")ctx=s[1];else rest.push([s,si])});
 var h=gtag(id)+"<h2>"+esc(p.t)+"</h2><p class=\"d\">"+p.d+"</p>";
 if(ctx)h+="<p class=\"ctx\">"+esc(ctx)+"</p>";
 if(id==="tesi"||id==="cardio")h+="<a class=\"bgback\" href=\"#background\" data-target-bg=\""+id+"\">"+(en?"View thesis & coursework in Background \u2193":"Vedi tesi e percorso in Background \u2193")+"</a>";
 h+="<p class=\"brief\">"+esc(BR[lang][id])+"</p>";
 if(p.flow){h+="<div class=\"flow\">"+p.flow.map(function(s){return "<span>"+esc(s)+"</span>"}).join("<i>&rarr;</i>")+"</div>"}
 var si=SI[id]||[0,1];
 if(p.stats){var sa=p.stats.filter(function(s,i){return si.indexOf(i)>-1});h+="<div class=\"stats"+(sa.length===4?" c4":"")+"\">"+sa.map(function(s){return "<div class=\"stat"+(s[2]?" tx":"")+"\"><b>"+esc(s[0])+"</b><span>"+esc(s[1])+"</span></div>"}).join("")+"</div>"}
 function fh(i){var f=p.fig[i],c=(p.cap&&p.cap[i])||f[1],fe=FIGEN[id],u=(en&&fe&&(typeof fe==="string"?(i===0&&fe):fe[i]))||f[0];return "<figure><img loading=\"lazy\" alt=\""+esc(c)+"\" src=\""+u+"\"><figcaption>"+esc(c)+"</figcaption></figure>"}
 function tp(tx,lab){var ps=tx.split("\n\n"),o="",first=true;ps.forEach(function(q){var m=/^\[\[fig(\d+)\]\]$/.exec(q);if(m){used[+m[1]]=1;o+=fh(+m[1]);return}o+="<p>"+(first&&lab?"<b>"+lab+".</b> ":"")+esc(q)+"</p>";first=false});return o}
 var used={};
 var nv=id==="retina"?2:1;for(var q=0;q<nv&&p.fig&&q<p.fig.length;q++){h+=fh(q);used[q]=1}
 var CL={"Di cosa si tratta":"i","What it is":"i","Cosa è stato fatto":"d","What was done":"d","La pagina web":"d","The web page":"d","Sensori di movimento":"d","Motion sensors":"d","Cammino da video":"d","Walking from video":"d","Giochi per la riabilitazione":"d","Games for rehabilitation":"d","Risultati":"r","Results":"r","Cosa è stato ottenuto":"r","What was achieved":"r","Cosa è stato trovato":"r","What was found":"r","Taratura":"r","Calibration":"r","Il sensore è preciso?":"r","Is the sensor accurate?":"r","Cosa è stato controllato":"r","What was checked":"r","Come è stato verificato":"r","How it was verified":"r","Limiti":"l","Limits":"l","Sviluppi possibili":"l","Possible developments":"l","Limiti e sviluppi":"l","Limits and next steps":"l"};
 var TT=en?{i:"What it is",d:"What was done",r:"Results",l:"Limits"}:{i:"Di cosa si tratta",d:"Cosa è stato fatto",r:"Risultati",l:"Limiti"};
 var VER={"Cosa è stato controllato":1,"What was checked":1,"Come è stato verificato":1,"How it was verified":1,"Sviluppi possibili":1,"Possible developments":1,"Limiti e sviluppi":1,"Limits and next steps":1};
 var gr={i:[],d:[],r:[],l:[]};
 rest.forEach(function(r){gr[CL[r[0][0]]||"d"].push(r)});
 var d="";
 ["i","d","r","l"].forEach(function(k){var L=gr[k];if(!L.length)return;
  var ti=(L.length===1&&VER[L[0][0][0]])?L[0][0][0]:TT[k];
  d+="<h3>"+ti+"</h3>";
  L.forEach(function(r){d+=tp(r[0][1],L.length>1?r[0][0]:"");if(p.fp&&p.fig)p.fp.forEach(function(m){if(m[0]===r[1]&&!used[m[1]]){d+=fh(m[1]);used[m[1]]=1}})});
 });
 if(p.fig)p.fig.forEach(function(f,i){if(!used[i])d+=fh(i)});
 h+="<section class=\"det\"><div class=\"dh\">"+(en?"Details":"Dettagli")+"</div>"+d+"</section>";
 h+="<div class=\"tags\">"+p.tags.map(function(t){return "<span>"+t+"</span>"}).join("")+"</div>";
 card.innerHTML=h;
 if(scroll){var r=card.getBoundingClientRect();if(window.matchMedia("(max-width:839px)").matches||r.top<0||r.top>window.innerHeight*0.6)card.scrollIntoView({behavior:"smooth",block:"start"})}
}

function buildBg(l){
 var b=BG[l];document.getElementById("bgt").textContent=b.t;
 document.getElementById("bgg").innerHTML=b.c.map(function(c){
  return "<div class=\"bgc\"><h3>"+esc(c.h)+"</h3><div class=\"bgi\">"+c.i.map(function(x){
   var n=x[2]?"<a href=\""+x[2]+"\">"+esc(x[0])+"</a>":esc(x[0]);
   var p=x[4]?"<a class=\"bgproj\" href=\"#card\" data-proj=\""+x[4].id+"\">"+esc(x[4].l)+"</a>":"";
   var d=x[3]?"<details class=\"bgd\"><summary>"+esc(x[3].l)+"</summary><ul>"+x[3].i.map(function(k){return "<li>"+esc(k)+"</li>"}).join("")+"</ul></details>":"";
   return "<div class=\"bgitem\""+(x[4]?" data-bg=\""+x[4].id+"\"":"")+"><p><b>"+n+"</b><small>"+esc(x[1])+"</small></p>"+p+d+"</div>"}).join("")+"</div></div>"}).join("");
}
card.addEventListener("click",function(e){
 var a=e.target.closest("a[data-target-bg]");if(!a)return;
 e.preventDefault();
 var t=document.querySelector(".bgitem[data-bg=\""+a.getAttribute("data-target-bg")+"\"]")||document.getElementById("background");
 t.scrollIntoView({behavior:"smooth",block:"center"});
});
document.getElementById("bgg").addEventListener("click",function(e){
 var a=e.target.closest("a[data-proj]");if(!a)return;
 e.preventDefault();var id=a.getAttribute("data-proj");
 if(flt&&GOF[id]&&flt!==GOF[id].id)setFlt(null);
 sel(id,true);
});
function setLang(l){
 lang=l;hideTip();try{localStorage.setItem("lang",l)}catch(e){}
 document.documentElement.lang=l;
 document.getElementById("role").textContent=UI[l].role;
 document.getElementById("hint").textContent=UI[l].hint;
 document.getElementById("rtitle").textContent=UI[l].title;document.getElementById("cvreq").textContent=l==="en"?"CV on request by email":"CV su richiesta via email";
 document.getElementById("skills").innerHTML=UI[l].skills.map(function(s){return "<span>"+esc(s)+"</span>"}).join("");
 document.getElementById("body-svg").setAttribute("aria-label",UI[l].aria);
 document.querySelectorAll(".lang button").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-lang")===l?"true":"false")});
 pts.querySelectorAll(".pt").forEach(function(g){var p=loc(P.filter(function(x){return x.id===g.getAttribute("data-id")})[0]);g.setAttribute("aria-label",p.t)});
 buildBg(l);document.getElementById("bglink").textContent=BG[l].t;
 buildList();if(cur)sel(cur,false);
}
document.querySelectorAll(".lang button").forEach(function(b){b.addEventListener("click",function(){setLang(b.getAttribute("data-lang"))})});
(function(){
var c=document.getElementById("eeg"),g=c.getContext("2d"),W,H,dpr,mx,tgt,lx=null,act=0,last=0,t=1,vis=true,run=false;
var rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function size(){dpr=window.devicePixelRatio||1;W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0);if(mx===undefined){mx=tgt=W*.5}if(rm)draw()}
var ch=[{f:.012,s:1.1,a:16,c:"127,232,255",w:2.2,o:0,al:.95},{f:.021,s:1.7,a:11,c:"127,232,255",w:1.2,o:.3,al:.5},{f:.034,s:2.6,a:7,c:"255,92,168",w:1.3,o:.6,al:.6}];
window.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect(),nx=e.clientX-r.left;if(lx!==null)act=Math.min(1.5,act+Math.abs(nx-lx)/90+.04);lx=nx;tgt=Math.max(0,Math.min(W,nx))});
function draw(){g.clearRect(0,0,W,H);ch.forEach(function(k){g.beginPath();for(var i=0;i<=W;i+=3){var d=(i-mx)/(W*.16),env=.35+(.4+act*1.6)*Math.exp(-d*d),v=Math.sin(i*k.f+t*k.s+k.o)*.6+Math.sin(i*k.f*2.3-t*k.s*1.4)*.3+Math.sin(i*k.f*5.1+t*3.3)*.15*(1+act),y=H/2+v*k.a*env*(H/90);if(i)g.lineTo(i,y);else g.moveTo(i,y)}g.strokeStyle="rgba("+k.c+","+k.al+")";g.lineWidth=k.w;g.shadowColor="rgba("+k.c+",.9)";g.shadowBlur=8;g.stroke()})}
function frame(ts){if(!vis){run=false;return}var dt=Math.min(.05,(ts-last)/1000||0);last=ts;t+=dt;mx+=(tgt-mx)*Math.min(1,dt*6);act*=Math.pow(.2,dt);draw();requestAnimationFrame(frame)}
size();window.addEventListener("resize",size);
if(!rm){new IntersectionObserver(function(en){vis=en[0].isIntersecting;if(vis&&!run){run=true;requestAnimationFrame(frame)}}).observe(c)}
})();
if("scrollRestoration" in history)history.scrollRestoration="manual";
if(!cur)card.style.display="none";
setLang(lang);
window.scrollTo(0,0);
