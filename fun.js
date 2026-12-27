// Пасхалка «Розы»
(()=>{
const el=(tag,css,text)=>{const e=document.createElement(tag);if(css)e.style.cssText=css;if(text)e.textContent=text;return e},
rnd=(a,b)=>a+Math.random()*(b-a);
// --- розы: набери OFR или 5 раз быстро нажми на название ---
let busy=false,seq='',taps=[];
const roses=()=>{if(busy)return;busy=true;
 for(let i=0;i<70;i++){const p=el('div',`position:fixed;top:-30px;left:${rnd(0,100)}vw;z-index:9998;pointer-events:none;font-size:${rnd(14,30)}px;filter:drop-shadow(0 0 6px #ff7a18)`,Math.random()<.75?'🌹':'🔥');
  document.body.appendChild(p);
  p.animate([{transform:'translate(0,0) rotate(0)'},{transform:`translate(${rnd(-120,120)}px,${innerHeight+60}px) rotate(${rnd(-540,540)}deg)`}],{duration:rnd(2600,5200),delay:rnd(0,1500),fill:'both'}).onfinish=()=>p.remove()}
 setTimeout(()=>busy=false,6800)};
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;seq=(seq+e.code.replace('Key','')).slice(-3);if(seq=='OFR')roses()});
addEventListener('click',e=>{if(!e.target.closest('h1'))return;const n=Date.now();taps=[...taps.filter(t=>n-t<2000),n];if(taps.length>=5){taps=[];roses()}});
})();
