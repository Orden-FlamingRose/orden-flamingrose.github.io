// Пасхалка «Розы» и игра «Ловля алмазов»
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
// --- ловля алмазов ---
const W=360,H=480;
function game(){
 const box=el('div','position:fixed;inset:0;z-index:9999;background:#000c;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px'),
 c=el('canvas','background:#0d0d0f;border:1px solid #a3121f;touch-action:none;width:min(92vw,360px,58vh);cursor:pointer'),
 x=el('button','',"Закрыть"),g=c.getContext('2d');
 x.className='b o';c.width=W;c.height=H;box.append(c,x);document.body.appendChild(box);
 let px=W/2,items,score,lives,t,next,state='start',last=0,raf,keys={},best=0;
 try{best=+localStorage.gems||0}catch(e){}
 const start=()=>{items=[];score=0;lives=3;t=0;next=0;state='run'},
 move=e=>{const r=c.getBoundingClientRect();px=(e.clientX-r.left)*W/r.width},
 down=e=>{if(state!='run')start();move(e)},
 key=e=>{if(e.code=='Escape')return close();if(/Arrow(Left|Right)|Space/.test(e.code)){e.preventDefault();keys[e.code]=e.type=='keydown';if(e.code=='Space'&&state!='run')start()}},
 close=()=>{cancelAnimationFrame(raf);removeEventListener('keydown',key);removeEventListener('keyup',key);box.remove()},
 text=(s,y,size,color)=>{g.fillStyle=color;g.font=`700 ${size}px sans-serif`;g.textAlign='center';g.fillText(s,W/2,y)},
 shape=(color,pts)=>{g.fillStyle=color;g.beginPath();pts.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.fill()},
 frame=now=>{const d=Math.min((now-last)/1000||0,.05);last=now;g.clearRect(0,0,W,H);
  if(state=='run'){t+=d;px+=((keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0))*340*d;px=Math.max(24,Math.min(W-24,px));
   if((next-=d)<=0){next=Math.max(.3,.85-t*.01);items.push({x:rnd(20,W-20),y:-20,v:rnd(130,190)+t*4,tnt:Math.random()<.25})}
   items=items.filter(o=>{o.y+=o.v*d;
    if(o.y>H-62&&o.y<H-20&&Math.abs(o.x-px)<34){if(o.tnt)lives--;else score++;return false}
    return o.y<H+20});
   if(lives<=0){state='over';if(score>best){best=score;try{localStorage.gems=best}catch(e){}}}}
  (items||[]).forEach(({x,y,tnt})=>{if(tnt){g.fillStyle='#c9202e';g.fillRect(x-13,y-13,26,26);g.fillStyle='#eee';g.fillRect(x-13,y-5,26,10);g.fillStyle='#111';g.font='700 9px sans-serif';g.textAlign='center';g.fillText('TNT',x,y+3)}
   else{shape('#37d6e0',[[x-14,y-4],[x-7,y-12],[x+7,y-12],[x+14,y-4],[x,y+14]]);shape('#b9f8fb',[[x-7,y-12],[x+7,y-12],[x,y-4]])}});
  // рыцарь со щитом
  const b=H-20;shape('#a3121f',[[px-26,b-30],[px+26,b-30],[px+20,b-6],[px,b+8],[px-20,b-6]]);
  g.fillStyle='#c8ccd4';g.fillRect(px-11,b-52,22,22);g.fillStyle='#111';g.fillRect(px-8,b-44,16,4);shape('#e0394a',[[px,b-52],[px+10,b-64],[px-2,b-60]]);
  if(state=='run'){g.fillStyle='#eee';g.font='700 18px sans-serif';g.textAlign='left';g.fillText('💎 '+score,12,28);g.textAlign='right';g.fillText('❤'.repeat(lives),W-12,28)}
  else{text(state=='over'?'Игра окончена':'Ловля алмазов',180,28,'#eee');text(state=='over'?'Собрано: '+score:'Лови алмазы, избегай TNT',220,17,'#bbb');text('Рекорд: '+best,250,16,'#e2aa25');text('Нажми, чтобы играть',300,18,'#e0394a')}
  raf=requestAnimationFrame(frame)};
 c.onpointerdown=down;c.onpointermove=move;x.onclick=close;addEventListener('keydown',key);addEventListener('keyup',key);raf=requestAnimationFrame(frame)}
const row=document.querySelector('#home .h a[data-go=history]')?.parentNode;
if(row){const b=el('button','','💎 Ловля алмазов');b.className='b o';b.type='button';b.style.cssText='margin:0;vertical-align:top';b.onclick=()=>{if(!document.querySelector('canvas[width="360"]'))game()};row.append(' ',b)}
})();
