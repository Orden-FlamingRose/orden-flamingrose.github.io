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
 const p=el('div','',`${a[1]} Достижение: ${a[2]}`);box.appendChild(p);setTimeout(()=>p.remove(),3500);draw();
 if(A.every(x=>x[0]=='all'||x[0]=='bday'||got[x[0]]))unlock('all')};
const facts=document.getElementById('fk');
if(facts){const h=el('h2','','Достижения');facts.after(h,head,grid)}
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
if(num){const seen=new Set(),check=()=>{const m=num.textContent.match(/(\d+)\s*\/\s*(\d+)/);if(!m)return;seen.add(+m[1]);if(seen.size>=+m[2])unlock('facts')};
 new MutationObserver(check).observe(num,{childList:true,subtree:true,characterData:true});check()}
unlock('first');
const pg=document.body.dataset.pg;if(pg=='gallery'||pg=='reviews')unlock(pg);
if(load('ofr',{}).u)unlock('login');
const now=new Date();if(now.getHours()<5)unlock('night');if(now.getMonth()==1&&now.getDate()==9)unlock('bday');
const days=load('days',[]),today=now.toDateString();if(!days.includes(today)){days.push(today);save('days',days.slice(-10))}
if(days.length>=3)unlock('d3');if(days.length>=7)unlock('d7');
addEventListener('scroll',()=>{if(scrollY>300&&innerHeight+scrollY>=document.documentElement.scrollHeight-4)unlock('bottom')},{passive:true});
// --- снег: только декабрь, январь, февраль ---
if(![11,0,1].includes(new Date().getMonth())||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const c=el('canvas','position:fixed;left:0;top:0;pointer-events:none;z-index:-1'),g=c.getContext('2d'),STEP=6,MAX=42;
document.body.appendChild(c);
let w,h,pile=[],flakes=[],last=0,cleared=0;
const size=()=>{w=c.width=innerWidth;h=c.height=innerHeight;const n=Math.ceil(w/STEP)+1;pile=Array.from({length:n},(_,i)=>pile[i]||0);
 flakes=Array.from({length:Math.min(130,w/9|0)},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2+1,v:Math.random()*35+25,p:Math.random()*7}))},
sweep=e=>{const x=e.clientX,y=e.clientY;if(y<h-MAX-30)return;const i=x/STEP|0;
 for(let j=i-6;j<=i+6;j++){if(pile[j]===undefined)continue;const lim=Math.max(0,h-y-8+Math.abs(j-i)*3);if(pile[j]>lim){cleared+=pile[j]-lim;pile[j]=lim}}
 if(cleared>600)unlock('snow');if(cleared>8000)unlock('snow2')},
frame=now=>{const d=Math.min((now-last)/1000||0,.05);last=now;g.clearRect(0,0,w,h);g.fillStyle='#ffffff99';
 for(const f of flakes){f.y+=f.v*d;f.x+=Math.sin(now/900+f.p)*14*d;const i=Math.max(0,Math.min(pile.length-1,f.x/STEP|0));
  if(f.y>=h-pile[i]){for(let j=-2;j<=2;j++)if(pile[i+j]!==undefined&&pile[i+j]<MAX)pile[i+j]+=(3-Math.abs(j))*f.r*.45;f.y=-5;f.x=Math.random()*w}
  g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fill()}
 for(let i=1;i<pile.length-1;i++)pile[i]+=((pile[i-1]+pile[i+1])/2-pile[i])*.08;
 g.fillStyle='#e9eef5';g.beginPath();g.moveTo(0,h);pile.forEach((v,i)=>g.lineTo(i*STEP,h-v));g.lineTo(w,h);g.fill();
 requestAnimationFrame(frame)};
document.body.style.paddingBottom=MAX+10+'px';
size();addEventListener('resize',size);addEventListener('pointermove',sweep,{passive:true});addEventListener('pointerdown',sweep,{passive:true});requestAnimationFrame(frame)
})();
