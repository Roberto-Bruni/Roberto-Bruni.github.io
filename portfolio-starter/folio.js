'use strict';
const root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const motionToggle=document.querySelector('.motion-toggle');
let opted=false;
try{opted=localStorage.getItem('rb-folio-motion')==='paused'}catch {}
const pieces=Array.from(document.querySelectorAll('.scroll-visual'));
const scenes=Array.from(document.querySelectorAll('[data-scene]'));
const links=Array.from(document.querySelectorAll('[data-chapter-link]'));
const hero=document.querySelector('.hero-visual');
let queued=false, current='', active=true;
function draw(){
 queued=false;
 const vh=innerHeight, travel=document.documentElement.scrollHeight-vh;
 root.style.setProperty('--progress',travel>0?(Math.max(0,Math.min(1,scrollY/travel))).toFixed(4):'0');
 if(active){
   for(const part of pieces){
     const r=part.getBoundingClientRect(), inside=Math.min(r.bottom,vh)-Math.max(r.top,0);
     const visibility=Math.max(0,Math.min(1,inside/Math.min(150,r.height*.68||150)));
     part.style.setProperty('--visibility',(0.15+.85*visibility).toFixed(2));
     part.style.setProperty('--rise',((r.bottom<vh*.35?-1:1)*(1-visibility)*23).toFixed(1)+'px');
   }
   if(hero) hero.style.setProperty('--drift',Math.min(16,Math.max(0,scrollY*.033))+'px');
 }
 let last='';
 const waypoint=Math.max(vh*.41,160);
 for(const scene of scenes){if(scene.getBoundingClientRect().top<=waypoint)last=scene.id;}
 if(last!==current){current=last;for(const link of links){
   if(link.hash==='#'+current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
 }}
}
const update=()=>{if(!queued){queued=true;requestAnimationFrame(draw);}};
function mode(){
 active=!(opted||reduce.matches);
 root.classList.toggle('paused',!active);
 document.body.classList.toggle('motion-main',active);
 if(motionToggle){motionToggle.hidden=reduce.matches;motionToggle.setAttribute('aria-pressed',String(!active));motionToggle.textContent=active?'Pause motion':'Resume motion';}
 update();
}
motionToggle?.addEventListener('click',()=>{opted=!opted;try{localStorage.setItem('rb-folio-motion',opted?'paused':'on')}catch{} mode();});
reduce.addEventListener?.('change',mode);
addEventListener('scroll',update,{passive:true});addEventListener('resize',update,{passive:true});addEventListener('load',update);mode();draw();
const modal=document.querySelector('#art-dialog');
let trigger=null;
if(modal?.showModal){
 const img=modal.querySelector('img'),caption=modal.querySelector('figcaption'),closer=modal.querySelector('[data-close]');
 for(const a of document.querySelectorAll('[data-zoom]')){
   a.addEventListener('click',ev=>{
     if(ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
     ev.preventDefault();
     trigger=a;img.src=a.href;img.alt=a.querySelector('img').alt;caption.textContent=a.closest('figure').querySelector('figcaption').textContent;
     modal.showModal();closer.focus();
   });
 }
 closer.addEventListener('click',()=>modal.close());
 modal.addEventListener('click',ev=>{if(ev.target===modal){const r=modal.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)modal.close();}});
 modal.addEventListener('close',()=>{trigger?.focus({preventScroll:true});img.removeAttribute('src');});
}
