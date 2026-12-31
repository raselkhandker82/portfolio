
const Z="https://www.zedge.net/profiles/cfbe6092-b742-4356-9706-abe7d33491d1";
const page=document.body.dataset.page;
let favs=new Set(JSON.parse(localStorage.getItem("favWallpapers")||"[]"));
if(localStorage.getItem("theme")==="dark")document.body.classList.add("dark");
const themeBtn=document.getElementById("themeBtn");
function themeIcon(){themeBtn.textContent=document.body.classList.contains("dark")?"☀️":"🌙"}
themeBtn.onclick=()=>{document.body.classList.toggle("dark");localStorage.setItem("theme",document.body.classList.contains("dark")?"dark":"light");themeIcon()};
themeIcon();
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
function card(w){const i=W.indexOf(w);return `<div class="card"><button class="fav" data-fav="${esc(w.t)}" aria-label="Favorite">${favs.has(w.t)?"❤️":"🤍"}</button><img src="${w.src}" alt="${esc(w.t)}" loading="lazy" data-open="${i}"><div class="b"><h3><a href="${Z}" target="_blank" rel="noopener">${esc(w.t)}</a></h3><div class="cat"><a href="${Z}" target="_blank" rel="noopener">${esc(w.c)}</a></div><div class="acts"><a class="dl" href="${w.src}" download="${w.t.replace(/[^a-z0-9]+/gi,"-")}.jpg">Download</a><a class="zg" href="${Z}" target="_blank" rel="noopener">Zedge ↗</a></div></div></div>`}
function liveCard(v){return `<div class="card"><video src="${v.src}" poster="${v.poster}" autoplay muted loop playsinline preload="metadata"></video><div class="b"><h3><a href="${Z}" target="_blank" rel="noopener">${esc(v.t)}</a></h3><div class="cat"><a href="${Z}" target="_blank" rel="noopener">Live Wallpaper</a></div><div class="acts"><a class="zg" href="${Z}" target="_blank" rel="noopener">Get on Zedge ↗</a></div></div></div>`}
let audio=null,playingBtn=null;
function toneRow(t,i){return `<div class="tone"><button class="play" data-tone="${i}" aria-label="Play ${esc(t.t)}">▶</button><span class="name"><a href="${Z}" target="_blank" rel="noopener">🎵 ${esc(t.t)}<small>Original ringtone · tap ▶ to listen</small></a></span><a class="get" href="${Z}" target="_blank" rel="noopener">Get on Zedge ↗</a></div>`}
document.addEventListener("click",e=>{
 const f=e.target.closest("[data-fav]");if(f){const t=f.dataset.fav;favs.has(t)?favs.delete(t):favs.add(t);localStorage.setItem("favWallpapers",JSON.stringify([...favs]));render();return}
 const o=e.target.closest("[data-open]");if(o){openM(+o.dataset.open);return}
 const p=e.target.closest("[data-tone]");if(p){playTone(+p.dataset.tone,p);return}
 const c=e.target.closest("[data-cat]");if(c){cat=c.dataset.cat;render();return}
});
function playTone(i,btn){
 if(audio&&playingBtn===btn&&!audio.paused){audio.pause();btn.textContent="▶";return}
 if(audio){audio.pause();if(playingBtn)playingBtn.textContent="▶"}
 audio=new Audio(T[i].src);playingBtn=btn;btn.textContent="⏸";audio.play();audio.onended=()=>{btn.textContent="▶"};
}
function openM(i){const w=W[i];const m=document.getElementById("modal");document.getElementById("mimg").src=w.src;document.getElementById("mimg").alt=w.t;document.getElementById("mtitleText").textContent=w.t;const d=document.getElementById("mdl");d.href=w.src;d.download=w.t.replace(/[^a-z0-9]+/gi,"-")+".jpg";m.classList.add("open")}
function closeM(){document.getElementById("modal").classList.remove("open")}
let cat="All",query="";
const q=document.getElementById("q");if(q)q.addEventListener("input",e=>{query=e.target.value.trim().toLowerCase();render()});
function render(){
 if(page==="home"){
  document.getElementById("featured").innerHTML=W.slice(0,6).map(card).join("");
  const hp=[["heroPhone1",W[1]],["heroPhone2",W[0]],["heroPhone3",W[2]]];hp.forEach(([id,w])=>{const el=document.getElementById(id);if(el&&w){el.src=w.src;el.alt=w.t}});
  document.getElementById("homeLive").innerHTML=L.slice(0,2).map(liveCard).join("");
  document.getElementById("homeTones").innerHTML=T.slice(0,3).map((t,i)=>toneRow(t,i)).join("");
 }
 if(page==="wallpapers"){
  const cats=["All",...new Set(W.map(w=>w.c))];
  document.getElementById("chips").innerHTML=cats.map(c=>`<button class="chip ${c===cat?"on":""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  const list=W.filter(w=>(cat==="All"||w.c===cat)&&(w.t+" "+w.c).toLowerCase().includes(query));
  document.getElementById("empty").style.display=list.length?"none":"block";
  document.getElementById("grid").innerHTML=list.map(card).join("");
 }
 if(page==="ringtones"){
  const list=T.map((t,i)=>[t,i]).filter(([t])=>t.t.toLowerCase().includes(query));
  document.getElementById("empty").style.display=list.length?"none":"block";
  document.getElementById("tones").innerHTML=list.map(([t,i])=>toneRow(t,i)).join("");
 }
 if(page==="live"){document.getElementById("live").innerHTML=L.map(liveCard).join("")}
 if(page==="favorites"){
  const list=W.filter(w=>favs.has(w.t));
  document.getElementById("empty").style.display=list.length?"none":"block";
  document.getElementById("grid").innerHTML=list.map(card).join("");
 }
}
render();
