// Цитата дня, достижения и зимний снег
(()=>{
const el=(tag,css,text)=>{const e=document.createElement(tag);if(css)e.style.cssText=css;if(text)e.textContent=text;return e},
load=(k,d)=>{try{return JSON.parse(localStorage[k])??d}catch(e){return d}},save=(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch(e){}};
// --- цитата дня: своя на каждый день ---
const Q=['Роза горит, пока горят сердца тех, кто рядом.','Сначала построй, потом хвастайся.','Один рыцарь силён, Орден непобедим.','Не бойся крипера, бойся пустого склада.','Честь дороже алмазов.','Помоги новичку: когда-то им был и ты.','Большая стройка начинается с одного блока.','Щит держат не руки, а товарищи.','Кто копает прямо вниз, тот пишет анкету заново.','Дисциплина куёт Орден, дружба его греет.','Сила Ордена не в звании, а в деле.','Уходя в шахту, предупреди своих.'];
const after=document.getElementById('age');
if(after){const n=new Date(),day=Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/864e5),b=el('div','text-align:center;margin:14px 0');
 b.className='c';b.append(el('h3','',`📜 Цитата дня`),el('p','',`«${Q[day%Q.length]}»`));after.after(b)}
// --- достижения ---
const A=[['roses','🌹','Садовник','Найти горящие розы'],['knight','⚔️','Оруженосец рыцаря','Нажать на рыцаря 50 раз'],['facts','📚','Летописец','Открыть все факты'],['snow','🧹','Дворник Ордена','Расчистить снег']];
let got=load('ach',{}),hits=load('knight',0);
const unlock=id=>{if(got[id])return;got[id]=1;save('ach',got);const a=A.find(x=>x[0]==id),
 p=el('div','position:fixed;top:90px;right:16px;z-index:10001;background:#1a1517;border:1px solid #e0394a;border-radius:12px;padding:12px 18px;color:#eee;box-shadow:0 8px 28px #000a',`${a[1]} Достижение: ${a[2]}`);
 document.body.appendChild(p);setTimeout(()=>p.remove(),3500);draw()},
btn=el('button','position:fixed;left:14px;bottom:180px;z-index:9001;background:#17171a;color:#eee;border:1px solid #a3121f;border-radius:999px;padding:8px 14px;cursor:pointer'),
panel=el('div','position:fixed;left:14px;bottom:224px;z-index:9001;background:#17171a;color:#eee;border:1px solid #a3121f;border-radius:14px;padding:12px 16px;max-width:280px'),
draw=()=>{btn.textContent=`🏆 ${A.filter(a=>got[a[0]]).length}/${A.length}`;panel.replaceChildren(...A.map(([id,i,t,d])=>{const r=el('div',`margin:6px 0;opacity:${got[id]?1:.45}`);r.append(el('b','',`${got[id]?i:'🔒'} ${t}`),el('div','font-size:12px',d));return r}))};
btn.type='button';btn.title='Достижения';panel.hidden=true;btn.onclick=()=>panel.hidden=!panel.hidden;document.body.append(btn,panel);draw();
document.addEventListener('ofr-roses',()=>unlock('roses'));
document.addEventListener('click',e=>{if(e.target.closest('.fg')){save('knight',++hits);if(hits>=50)unlock('knight')}},true);
const num=document.getElementById('fkn');
if(num){const seen=new Set(),check=()=>{const m=num.textContent.match(/(\d+)\s*\/\s*(\d+)/);if(!m)return;seen.add(+m[1]);if(seen.size>=+m[2])unlock('facts')};
 new MutationObserver(check).observe(num,{childList:true,subtree:true,characterData:true});check()}
// --- снег: только декабрь, январь, февраль ---
if(![11,0,1].includes(new Date().getMonth())||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const c=el('canvas','position:fixed;left:0;top:0;pointer-events:none;z-index:9000'),g=c.getContext('2d'),STEP=6,MAX=90;
document.body.appendChild(c);
let w,h,pile=[],flakes=[],last=0,cleared=0;
const size=()=>{w=c.width=innerWidth;h=c.height=innerHeight;const n=Math.ceil(w/STEP)+1;pile=Array.from({length:n},(_,i)=>pile[i]||0);
 flakes=Array.from({length:Math.min(130,w/9|0)},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2+1,v:Math.random()*35+25,p:Math.random()*7}))},
sweep=e=>{const x=e.clientX,y=e.clientY;if(y<h-MAX-30)return;const i=x/STEP|0;
 for(let j=i-6;j<=i+6;j++){if(pile[j]===undefined)continue;const lim=Math.max(0,h-y-8+Math.abs(j-i)*3);if(pile[j]>lim){cleared+=pile[j]-lim;pile[j]=lim}}
 if(cleared>600)unlock('snow')},
frame=now=>{const d=Math.min((now-last)/1000||0,.05);last=now;g.clearRect(0,0,w,h);g.fillStyle='#ffffffcc';
 for(const f of flakes){f.y+=f.v*d;f.x+=Math.sin(now/900+f.p)*14*d;const i=Math.max(0,Math.min(pile.length-1,f.x/STEP|0));
  if(f.y>=h-pile[i]){for(let j=-2;j<=2;j++)if(pile[i+j]!==undefined&&pile[i+j]<MAX)pile[i+j]+=(3-Math.abs(j))*f.r*.45;f.y=-5;f.x=Math.random()*w}
  g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fill()}
 for(let i=1;i<pile.length-1;i++)pile[i]+=((pile[i-1]+pile[i+1])/2-pile[i])*.08;
 g.fillStyle='#e9eef5';g.beginPath();g.moveTo(0,h);pile.forEach((v,i)=>g.lineTo(i*STEP,h-v));g.lineTo(w,h);g.fill();
 requestAnimationFrame(frame)};
size();addEventListener('resize',size);addEventListener('pointermove',sweep,{passive:true});addEventListener('pointerdown',sweep,{passive:true});requestAnimationFrame(frame)
})();
