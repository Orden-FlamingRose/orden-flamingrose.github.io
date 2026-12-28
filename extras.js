// Цитата дня, достижения и зимний снег
(()=>{
const el=(tag,css,text)=>{const e=document.createElement(tag);if(css)e.style.cssText=css;if(text)e.textContent=text;return e},
load=(k,d)=>{try{return JSON.parse(localStorage[k])??d}catch(e){return d}},save=(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch(e){}};
// --- цитата дня: своя на каждый день ---
const Q=['Роза горит, пока горят сердца тех, кто рядом.','Сначала построй, потом хвастайся.','Один рыцарь силён, Орден непобедим.','Не бойся крипера, бойся пустого склада.','Честь дороже алмазов.','Помоги новичку: когда-то им был и ты.','Большая стройка начинается с одного блока.','Щит держат не руки, а товарищи.','Кто копает прямо вниз, тот пишет анкету заново.','Дисциплина куёт Орден, дружба его греет.','Сила Ордена не в звании, а в деле.','Уходя в шахту, предупреди своих.'];
const foot=document.querySelector('footer');
if(foot){const n=new Date(),day=Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/864e5);
 foot.prepend(el('p','margin:0 auto 14px;max-width:520px;font-style:italic;opacity:.8',`📜 Цитата дня: «${Q[day%Q.length]}»`))}
// --- достижения ---
const A=[['first','👋','Добро пожаловать','Заглянуть на сайт'],['roses','🌹','Садовник','Найти горящие розы'],
['k1','🗡️','Первый удар','Нажать на рыцаря'],['k10','⚔️','Задира','Нажать на рыцаря 10 раз'],['k50','🛡️','Оруженосец рыцаря','Нажать на рыцаря 50 раз'],['k200','👑','Гроза рыцарей','Нажать на рыцаря 200 раз'],
['facts','📚','Летописец','Открыть все факты'],['snow','🧹','Дворник','Расчистить снег'],['snow2','⛄','Повелитель метели','Убрать очень много снега'],
['ball','⚪','Снежный ком','Скатать большой снежок'],['man','☃️','Скульптор','Собрать снеговика'],
['history','📜','Историк','Открыть «Историю»'],['rose','🏛️','Почётный гость','Открыть «Зал славы»'],['codex','⚖️','Законник','Открыть «Кодекс»'],['team','👥','Свои люди','Открыть «Участников»'],['join','📝','Кандидат','Открыть «Вступить»'],['tabs','🧭','Следопыт','Открыть все эти пять вкладок'],
['card','🪪','Знакомство','Открыть карточку участника'],['java','☕','Джавер','Скопировать адрес Java'],['bed','🪨','Бедрочник','Скопировать адрес Bedrock'],['tpl','📋','Писарь','Скопировать шаблон анкеты'],
['dc','💬','Гонец','Перейти в Discord'],['yt','🎬','Зритель','Перейти на YouTube'],['gallery','🖼️','Ценитель','Зайти в галерею'],['reviews','⭐','Критик','Зайти в отзывы'],['login','🔑','Опознан','Войти через Discord'],
['bottom','🕳️','До самого бедрока','Долистать до конца'],['night','🌙','Ночной дозор','Зайти между 00:00 и 05:00'],['d3','🔥','Верность','Заходить в 3 разных дня'],['d7','💎','Преданность','Заходить в 7 разных дней'],['bday','🎂','Именинник','Зайти 9 февраля'],['all','🏆','Легенда Ордена','Получить все остальные (кроме «Именинника»)']];
let got=load('ach',{});
const grid=el('div'),head=el('p');grid.className='ag';head.className='s';
const draw=()=>{head.textContent=`Открыто ${A.filter(a=>got[a[0]]).length} из ${A.length}`;
 grid.replaceChildren(...A.map(([id,i,t,d])=>{const r=el('div');r.className='ai'+(got[id]?' on':'');r.append(el('i','',got[id]?i:'🔒'),el('b','',t),el('small','',d));return r}))},
unlock=id=>{if(got[id])return;const a=A.find(x=>x[0]==id);if(!a)return;got[id]=1;save('ach',got);
 const box=document.querySelector('.atoasts')||document.body.appendChild(Object.assign(el('div'),{className:'atoasts'}));
 const p=el('div','',`${a[1]} Достижение: ${a[2]} (${A.filter(x=>got[x[0]]).length}/${A.length})`);box.appendChild(p);setTimeout(()=>p.remove(),3500);draw();
 if(A.every(x=>x[0]=='all'||x[0]=='bday'||got[x[0]]))unlock('all')};
const facts=document.getElementById('fk');
draw();
const count=(k,id,steps)=>{const n=load(k,0)+1;save(k,n);steps.forEach(([m,a])=>{if(n>=m)unlock(a)})};
document.addEventListener('ofr-roses',()=>unlock('roses'));
document.addEventListener('click',e=>{const t=e.target,q=x=>t.closest?.(x);
 if(q('.fg'))count('knight',0,[[1,'k1'],[10,'k10'],[50,'k50'],[200,'k200']]);
 const tab=q('[data-p],[data-go]'),id=tab&&(tab.dataset.p||tab.dataset.go);
 if(['history','rose','codex','team','join'].includes(id)){unlock(id);if(['history','rose','codex','team','join'].every(x=>got[x]))unlock('tabs')}
 if(q('#tm .c'))unlock('card');
 const copy=q('[data-copy]');if(copy)unlock(copy.dataset.copy.startsWith('eu.')?'java':'bed');
 if(q('#jcopy'))unlock('tpl');
 if(q('a[href*="discord.gg"]'))unlock('dc');
 if(q('a[href*="youtube.com"]'))unlock('yt')},true);
const num=document.getElementById('fkn');
// факты листаются и сами, поэтому считаем только те, что открыл человек
if(num&&facts){const seen=new Set();facts.addEventListener('click',()=>setTimeout(()=>{const m=num.textContent.match(/(\d+)\s*\/\s*(\d+)/);if(!m)return;seen.add(+m[1]);if(seen.size>=+m[2])unlock('facts')},600))}
unlock('first');
const pg=document.body.dataset.pg;if(pg=='gallery'||pg=='reviews')unlock(pg);
if(load('ofr',{}).u)unlock('login');
const now=new Date();if(now.getHours()<5)unlock('night');if(now.getMonth()==1&&now.getDate()==9)unlock('bday');
const days=load('days',[]),today=now.toDateString();if(!days.includes(today)){days.push(today);save('days',days.slice(-10))}
if(days.length>=3)unlock('d3');if(days.length>=7)unlock('d7');
addEventListener('scroll',()=>{if(scrollY>300&&innerHeight+scrollY>=document.documentElement.scrollHeight-4)unlock('bottom')},{passive:true});
// --- новогоднее оформление: с 1 декабря по 14 января ---
const D=new Date(),NY=D.getMonth()==11||D.getMonth()==0&&D.getDate()<15,
greet=()=>D.getMonth()==11?'С наступающим Новым годом!':'С Новым годом!',
celebrate=()=>{const p=el('div','',`🎄 ${greet()} 🎄`);p.className='ny-msg';document.body.appendChild(p);setTimeout(()=>p.remove(),7000);
 for(let i=0;i<80;i++){const c=el('i',`position:fixed;top:-12px;left:${Math.random()*100}vw;width:8px;height:12px;z-index:10002;pointer-events:none;background:${['#e0394a','#ffd24a','#4ade80','#60a5fa','#fff'][i%5]}`);document.body.appendChild(c);
  c.animate([{transform:'translateY(0) rotate(0)'},{transform:`translate(${Math.random()*160-80}px,${innerHeight+30}px) rotate(${Math.random()*900}deg)`}],{duration:2500+Math.random()*3000,delay:Math.random()*900,fill:'both'}).onfinish=()=>c.remove()}};
if(NY){
 // гирлянда под верхней панелью
 const head=document.querySelector('header');
 if(head){const gl=el('div');gl.className='garland';for(let i=0;i<Math.ceil(screen.width/34);i++){const l=el('i');l.style.cssText=`--c:${['#ff4d5e','#ffd24a','#4ade80','#60a5fa'][i%4]};animation-delay:${(i%4)*.4}s;top:${i%2?6:2}px`;gl.appendChild(l)}head.appendChild(gl)}
 // ёлка в левом нижнем углу
 const tree=el('div');tree.className='tree';
 tree.innerHTML='<svg viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg"><rect x="43" y="108" width="14" height="20" fill="#6b4226"/><path d="M50 14 74 48H62L84 80H68L94 114H6L32 80H16L38 48H26Z" fill="#1f7a45" stroke="#0f4a28" stroke-width="2"/><path d="M34 52Q52 66 70 58M22 86Q50 106 80 90" fill="none" stroke="#ffd24a" stroke-width="2"/><path d="M50 2 54 11 63 12 56 18 58 27 50 22 42 27 44 18 37 12 46 11Z" fill="#ffd24a"/><g><circle cx="44" cy="40" r="4" fill="#ff4d5e"/><circle cx="60" cy="68" r="4.5" fill="#60a5fa"/><circle cx="36" cy="74" r="4.5" fill="#ffd24a"/><circle cx="66" cy="101" r="5" fill="#ff4d5e"/><circle cx="32" cy="103" r="5" fill="#e9e9ec"/><circle cx="50" cy="92" r="4" fill="#c084fc"/></g></svg>';
 document.body.appendChild(tree)}
// --- снег: только декабрь, январь, февраль ---
if(![11,0,1].includes(new Date().getMonth())||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const layer=z=>{const c=el('canvas',`position:fixed;left:0;top:0;pointer-events:none;z-index:${z}`);document.body.appendChild(c);return c},
back=layer(-1),front=layer(9000),b=back.getContext('2d'),g=front.getContext('2d'),STEP=6,MAX=42,REACH=15,
PARTS=[34,26,18]; // снеговик: низ, середина, голова
let w,h,pile=[],flakes=[],last=0,cleared=0,mx=-999,my=-999,ball={x:0,v:0},built=0;
const radius=()=>ball.v?Math.min(PARTS[built]||34,5+Math.sqrt(ball.v)*.55):0,
spot=()=>w-52,
size=()=>{w=document.documentElement.clientWidth;h=innerHeight;for(const c of[back,front]){c.width=w;c.height=h}
 const n=Math.ceil(w/STEP)+1;pile=Array.from({length:n},(_,i)=>pile[i]||0);
 flakes=Array.from({length:Math.min(140,w/8|0)},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2+1,v:Math.random()*35+25,p:Math.random()*7,dx:0,dy:0}))},
sweep=e=>{mx=e.clientX;my=e.clientY;if(my<h-MAX-60)return;const i=mx/STEP|0;let got=0;
 for(let j=i-REACH;j<=i+REACH;j++){if(pile[j]===undefined)continue;const lim=Math.max(0,h-my-14+Math.abs(j-i)*1.5);if(pile[j]>lim){got+=pile[j]-lim;pile[j]=lim}}
 cleared+=got;if(cleared>600)unlock('snow');if(cleared>8000)unlock('snow2');
 if(built<3){if(!ball.v&&!got)return;ball.x=Math.max(10,Math.min(w-10,mx));ball.v+=got*2;const r=radius();
  if(r>=26)unlock('ball');
  // готовый ком докатили до правого края: он встаёт на место
  if(r>=PARTS[built]&&ball.x>w-100){built++;ball={x:0,v:0};if(built==3){unlock('man');celebrate()}}}},
disc=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()},
snowball=(x,y,r)=>{disc(x,y,r,'#e9eef5');g.strokeStyle='#aab6c8';g.lineWidth=1.5;g.beginPath();g.arc(x,y,r-1,0,7);g.stroke()},
snowman=()=>{const x=spot();let y=h-2;
 PARTS.forEach((r,i)=>{const cy=y-r;if(i<built)snowball(x,cy,r);else if(i==built){g.setLineDash([4,5]);g.strokeStyle='#ffffff55';g.lineWidth=1.5;g.beginPath();g.arc(x,cy,r,0,7);g.stroke();g.setLineDash([])}y=cy-r+7});
 if(built==3){const hy=h-2-2*34+7-2*26+7-18;disc(x-6,hy-4,2.4,'#111');disc(x+6,hy-4,2.4,'#111');
  g.fillStyle='#ff8a1f';g.beginPath();g.moveTo(x,hy+1);g.lineTo(x-18,hy+4);g.lineTo(x,hy+7);g.fill();
  g.fillStyle='#a3121f';g.fillRect(x-18,hy-18,36,5);g.fillRect(x-12,hy-36,24,19);
  for(const dy of[-8,4,16])disc(x,h-2-2*34+7-26+dy,2.6,'#111');
  g.font='700 14px sans-serif';g.textAlign='right';g.fillStyle='#ffd24a';g.fillText(greet(),w-8,hy-46)}},
frame=now=>{const d=Math.min((now-last)/1000||0,.05);last=now;b.clearRect(0,0,w,h);g.clearRect(0,0,w,h);b.fillStyle='#ffffff99';
 for(const f of flakes){const ax=f.x-mx,ay=f.y-my,q=Math.hypot(ax,ay);
  if(q<100&&q>0){const push=(100-q)*9*d;f.dx+=ax/q*push;f.dy+=ay/q*push}
  f.dx*=.93;f.dy*=.93;f.y+=(f.v+f.dy*6)*d;f.x+=(Math.sin(now/900+f.p)*14+f.dx*6)*d;
  if(f.x<0)f.x+=w;if(f.x>w)f.x-=w;
  const i=Math.max(0,Math.min(pile.length-1,f.x/STEP|0));
  if(f.y>=h-pile[i]){for(let j=-2;j<=2;j++)if(pile[i+j]!==undefined&&pile[i+j]<MAX)pile[i+j]+=(3-Math.abs(j))*f.r*.45;f.y=-5;f.x=Math.random()*w;f.dx=f.dy=0}
  b.beginPath();b.arc(f.x,f.y,f.r,0,7);b.fill()}
 for(let i=1;i<pile.length-1;i++)pile[i]+=((pile[i-1]+pile[i+1])/2-pile[i])*.08;
 g.fillStyle='#e9eef5';g.beginPath();g.moveTo(0,h);pile.forEach((v,i)=>g.lineTo(i*STEP,h-v));g.lineTo(w,h);g.fill();
 snowman();const r=radius();if(r)snowball(ball.x,h-r-2,r);
 requestAnimationFrame(frame)};
document.body.style.paddingBottom=MAX+10+'px';
size();addEventListener('resize',size);
for(const t of['pointermove','pointerdown'])addEventListener(t,sweep,{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{mx=my=-999});
requestAnimationFrame(frame)
})();
