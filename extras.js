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
['gift','🎁','Получатель','Поймать подарок Санты'],['gift10','🎅','Мешок подарков','Поймать 10 подарков'],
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
const pg=document.body.dataset.pg;if(pg=='gallery'||pg=='reviews')unlock(pg);if(pg=='hall'){unlock('rose');if(['history','rose','codex','team','join'].every(x=>got[x]))unlock('tabs')}
if(pg=='codex'){unlock('codex');if(['history','rose','codex','team','join'].every(x=>got[x]))unlock('tabs')}
if(load('ofr',{}).u)unlock('login');
const now=new Date();if(now.getHours()<5)unlock('night');if(now.getMonth()==1&&now.getDate()==9)unlock('bday');
const days=load('days',[]),today=now.toDateString();if(!days.includes(today)){days.push(today);save('days',days.slice(-10))}
if(days.length>=3)unlock('d3');if(days.length>=7)unlock('d7');
addEventListener('scroll',()=>{if(scrollY>300&&innerHeight+scrollY>=document.documentElement.scrollHeight-4)unlock('bottom')},{passive:true});
// --- новогоднее оформление и зимняя игра ---
const D=new Date(),NY=D.getMonth()==11||D.getMonth()==0&&D.getDate()<15,WINTER=[11,0,1].includes(D.getMonth()),
greet=()=>D.getMonth()==11?'С наступающим Новым годом!':'С Новым годом!';
if(!NY&&!WINTER)return;
let on=load('holiday',true);const deco=[];
const celebrate=()=>{const p=el('div','',`🎄 ${greet()} 🎄`);p.className='ny-msg';document.body.appendChild(p);setTimeout(()=>p.remove(),7000);
 for(let i=0;i<80;i++){const c=el('i',`position:fixed;top:-12px;left:${Math.random()*100}vw;width:8px;height:12px;z-index:10002;pointer-events:none;background:${['#e0394a','#ffd24a','#4ade80','#60a5fa','#fff'][i%5]}`);document.body.appendChild(c);
  c.animate([{transform:'translateY(0) rotate(0)'},{transform:`translate(${Math.random()*160-80}px,${innerHeight+30}px) rotate(${Math.random()*900}deg)`}],{duration:2500+Math.random()*3000,delay:Math.random()*900,fill:'both'}).onfinish=()=>c.remove()}};
if(NY){
 const head=document.querySelector('header');
 if(head){const gl=el('div');gl.className='garland';for(let i=0;i<Math.ceil(screen.width/34);i++){const l=el('i');l.style.cssText=`--c:${['#ff4d5e','#ffd24a','#4ade80','#60a5fa'][i%4]};animation-delay:${(i%4)*.4}s;top:${i%2?6:2}px`;gl.appendChild(l)}head.appendChild(gl);deco.push(gl)}
 const tree=el('div'),img=el('img');tree.className='tree';img.src='tree.webp';img.alt='';tree.appendChild(img);
 for(let i=0;i<26;i++){const y=14+Math.random()*68,half=y*.45,l=el('i');l.style.cssText=`left:${50+(Math.random()*2-1)*half}%;top:${y}%;--c:${['#fff','#ffd24a','#ff4d5e','#60a5fa'][i%4]};animation-delay:${Math.random()*2}s`;tree.appendChild(l)}
 document.body.appendChild(tree);deco.push(tree)}
// тумблер в шапке слева от названия
const logo=document.querySelector('header .lg');
if(logo){const sw=el('button');sw.type='button';sw.className='ny-sw';sw.title='Снег и новогодние украшения';sw.setAttribute('role','switch');sw.append(el('i'),el('span','','❄️'));logo.before(sw);
 sw.onclick=()=>{on=!on;save('holiday',on);apply()};deco.sw=sw;
 const place=()=>{sw.classList.remove('tight');let x=logo.offsetLeft-48;if(x<6){sw.classList.add('tight');x=logo.offsetLeft-46}
  sw.style.left=x+'px';sw.style.top=logo.offsetTop+(logo.offsetHeight-20)/2+'px'};
 new ResizeObserver(place).observe(logo.parentNode);addEventListener('resize',place);document.fonts.ready.then(place);place()}
const apply=()=>{deco.sw?.classList.toggle('on',on);deco.sw?.setAttribute('aria-checked',on);deco.forEach(e=>e.style.display=on?'':'none')};
apply();
// --- новогодний ивент: салют, подарки от Санты, отсчёт ---
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,
boom=(x,y)=>{const col=['#ff4d5e','#ffd24a','#4ade80','#60a5fa','#c084fc'][Math.random()*5|0];
 for(let i=0;i<36;i++){const p=el('i',`position:fixed;left:${x}px;top:${y}px;width:6px;height:6px;border-radius:50%;background:${col};box-shadow:0 0 8px ${col};z-index:10002;pointer-events:none`),a=i/36*6.283,r=50+Math.random()*80;document.body.appendChild(p);
  p.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r+40}px)`,opacity:0}],{duration:900+Math.random()*500,easing:'cubic-bezier(.1,.7,.3,1)',fill:'both'}).onfinish=()=>p.remove()}};
if(NY&&!calm){
 const W=['Год принесёт тебе стак алмазов 💎','Тебя ждёт повышение в звании ⚔️','Крипер обойдёт твой дом стороной 🧨','Твоя стройка станет легендой Ордена 🏰','Найдёшь незеритовый слиток там, где не искал ⛏️','В новом году склад всегда будет полон 📦','Соратники придут на помощь вовремя 🤝','Удача в бою будет на твоей стороне 🛡️'],
 gift=(x,y)=>{const b=el('button',`position:fixed;left:${x}px;top:${y}px;z-index:10001;background:none;border:0;padding:6px;cursor:pointer;font-size:34px;filter:drop-shadow(0 0 10px #ffd24a)`,'🎁');b.type='button';b.title='Поймай подарок';document.body.appendChild(b);
  const fall=b.animate([{transform:'translate(0,0) rotate(-14deg)'},{transform:`translate(30px,${(innerHeight-y)*.3}px) rotate(14deg)`},{transform:`translate(-30px,${(innerHeight-y)*.65}px) rotate(-14deg)`},{transform:`translate(0,${innerHeight-y-56}px) rotate(0)`}],{duration:9000,fill:'forwards'});
  const gone=setTimeout(()=>b.remove(),16000);
  b.onclick=()=>{clearTimeout(gone);const r=b.getBoundingClientRect();b.remove();boom(r.x+20,r.y+20);const n=load('gifts',0)+1;save('gifts',n);unlock('gift');if(n>=10)unlock('gift10');
   const p=el('div','',`🎁 ${W[Math.random()*W.length|0]} (подарков: ${n})`);p.className='ny-msg';p.style.fontSize='20px';document.body.appendChild(p);setTimeout(()=>p.remove(),4000)}},
 santa=()=>{if(!on||document.hidden||window.gamePaused)return;const s=el('div','position:fixed;top:120px;left:0;z-index:10000;pointer-events:none;font-size:38px;white-space:nowrap','🦌🦌🛷🎅');document.body.appendChild(s);
  s.animate([{transform:`translate(${innerWidth+20}px,0)`},{transform:`translate(${innerWidth*.5}px,-30px)`},{transform:'translate(-220px,10px)'}],{duration:8000}).onfinish=()=>s.remove();
  setTimeout(()=>gift(innerWidth*(.25+Math.random()*.5),160),3200+Math.random()*1800)};
 setTimeout(santa,6000);setInterval(santa,45000);
 // клик по ёлке: трясётся и иногда роняет подарок
 addEventListener('click',e=>{const t=document.querySelector('.tree');if(!on||!t||e.target.closest('a,button,summary,input,textarea'))return;const r=t.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return;
  t.animate([0,-7,6,-4,3,0].map(a=>({transform:`rotate(${a}deg)`})),{duration:600});boom(e.clientX,e.clientY);if(Math.random()<.35)gift(r.right-20,r.top)});
}
// отсчёт до Нового года на главной
const age=document.getElementById('age');
if(NY&&age){const box=el('div','text-align:center;margin:14px 0'),h3=el('h3'),p=el('p');box.className='c';box.append(h3,p);age.before(box);deco.push(box);
 const tick=()=>{const n=new Date();if(n.getMonth()==0){h3.textContent='🎆 С Новым годом! 🎆';p.textContent='Пусть этот год будет великим для Ордена.';return}
  let t=Math.max(0,(new Date(n.getFullYear()+1,0,1)-n)/1000|0);const two=v=>String(v).padStart(2,'0');
  h3.textContent=`🎄 До Нового года: ${t/86400|0} д ${two(t/3600%24|0)}:${two(t/60%60|0)}:${two(t%60)}`;p.textContent='Лови подарки от Санты и тряси ёлку!';
  if(t==0&&!calm)for(let i=0;i<12;i++)setTimeout(()=>boom(Math.random()*innerWidth,Math.random()*innerHeight*.6),i*350)};
 tick();setInterval(tick,1000);apply()}
if(!WINTER||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const layer=z=>{const c=el('canvas',`position:fixed;left:0;top:0;pointer-events:none;z-index:${z}`);document.body.appendChild(c);deco.push(c);return c},
back=layer(-1),front=layer(9000),b=back.getContext('2d'),g=front.getContext('2d'),STEP=6,MAX=42,REACH=13,
PARTS=[36,27,19]; // снеговик: низ, середина, голова
apply();
let w,h,pile=[],flakes=[],puffs=[],last=0,cleared=0,mx=-999,my=-999,pmx=0,ball=null,fly=null,stamp=0,hop=0,say='',sayUntil=0,built=0,doneAt=0,squash=0,stock=0;
const R=(a,z)=>a+Math.random()*(z-a),spot=()=>w-62,
baseY=i=>{let y=h+2;for(let k=0;k<i;k++)y-=PARTS[k]*1.72;return y-PARTS[i]},
size=()=>{w=document.documentElement.clientWidth;h=innerHeight;for(const c of[back,front]){c.width=w;c.height=h}
 const n=Math.ceil(w/STEP)+1;pile=Array.from({length:n},(_,i)=>pile[i]||0);
 flakes=Array.from({length:Math.min(150,w/8|0)},()=>({x:R(0,w),y:R(0,h),r:R(1,3),v:R(25,60),p:R(0,7),dx:0,dy:0}))},
puff=(x,y,n,k=1)=>{for(let i=0;i<n&&puffs.length<220;i++)puffs.push({x,y,vx:R(-70,70)*k,vy:R(-120,-20)*k,r:R(1,2.6),t:R(.4,.9)})},
dig=(i,span,lim)=>{let got=0;for(let j=i-span;j<=i+span;j++){if(pile[j]===undefined)continue;const l=lim(j-i);if(pile[j]>l){got+=pile[j]-l;pile[j]=l}}
 cleared+=got;if(cleared>600)unlock('snow');if(cleared>8000)unlock('snow2');return got},
pointer=e=>{if(!on)return;pmx=mx<-900?e.clientX:mx;mx=e.clientX;my=e.clientY;if(my<h-MAX-70)return;
 const move=mx-pmx,dt=Math.max(.008,Math.min(.1,(e.timeStamp-stamp)/1000));stamp=e.timeStamp;
 // толкаем ком: курсор рядом с ним
 if(ball&&my>h-ball.r*2-50){const side=Math.sign(ball.x-pmx)||1,reach=ball.r+14;
  // курсор движется к кому и касается его (или проскочил насквозь): ком едет впереди курсора
  if(Math.abs(move)<200&&move*side>0&&(mx-ball.x)*side>-reach&&(pmx-ball.x)*side<0){ball.x=Math.max(ball.r,Math.min(w-ball.r,mx+side*reach));ball.vx=Math.max(-700,Math.min(700,move/dt*.5));return}
  if(Math.abs(mx-ball.x)<reach+20)return}
 const got=dig(mx/STEP|0,REACH,d=>Math.max(0,h-my-14+Math.abs(d)*1.7));
 if(got>6&&Math.random()<.5)puff(mx,h-8,2,.6);
 // из собранного снега лепится первый маленький ком
 if(!ball&&!fly&&built<3){stock+=got;if(stock>120){ball={x:Math.max(30,Math.min(w-140,mx)),r:9,vx:0,a:0,seed:Array.from({length:26},()=>[R(0,6.3),R(.1,.9),R(.8,2.4)])};stock=0;puff(ball.x,h-10,10)}}},
circle=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()},
shadow=(x,r,a=.35)=>{g.fillStyle=`rgba(0,0,0,${a})`;g.beginPath();g.ellipse(x+r*.25,h-3,r*1.1,r*.2,0,0,7);g.fill()},
snowball=(x,y,r,o,sq=0)=>{g.save();g.translate(x,y);g.scale(1+sq,1-sq);
 const q=g.createRadialGradient(-r*.4,-r*.45,r*.1,0,0,r);q.addColorStop(0,'#ffffff');q.addColorStop(.6,'#e3ecf7');q.addColorStop(1,'#9db0ca');g.fillStyle=q;circle(0,0,r);
 if(o)for(const[a,d,s]of o.seed){const t=a+o.a;g.fillStyle='rgba(120,145,180,.28)';circle(Math.cos(t)*d*r,Math.sin(t)*d*r,s*r/22);g.fillStyle='rgba(255,255,255,.8)';circle(Math.cos(t)*d*r-1,Math.sin(t)*d*r-1,s*r/40)}
 g.restore()},
twig=(x,y,dx,dy)=>{g.strokeStyle='#5b3a22';g.lineCap='round';g.lineWidth=3.5;g.beginPath();g.moveTo(x,y);g.lineTo(x+dx,y+dy);g.stroke();g.lineWidth=2;
 for(const[k,ex,ey]of[[.6,.05,-.45],[.75,.3,.2]]){g.beginPath();g.moveTo(x+dx*k,y+dy*k);g.lineTo(x+dx*k+dx*ex+4*Math.sign(dx)*k,y+dy*k+Math.abs(dx)*ey);g.stroke()}},
face=()=>{const x=spot(),mid=baseY(1),top=baseY(2),low=baseY(0);
 const now=performance.now()/1000,blink=now%4<.16;
 twig(x-24,mid,-26,-20);twig(x+24,mid,26,-14+Math.sin(now*4)*12);
 g.fillStyle='#1b1b1f';for(const[px,py]of[[-7,-5],[7,-5]]){if(blink)g.fillRect(x+px-3,top+py,6,1.6);else circle(x+px,top+py,2.8)}
 for(let i=-2;i<=2;i++)circle(x+i*4,top+10-i*i*.9,1.6);
 for(const py of[-9,3,15])circle(x,mid+py,3);for(const py of[-8,8])circle(x,low+py,3.2);
 const c=g.createLinearGradient(x,top-3,x,top+7);c.addColorStop(0,'#ffab45');c.addColorStop(1,'#d9600c');g.fillStyle=c;g.beginPath();g.moveTo(x-1,top-3);g.quadraticCurveTo(x-14,top,x-25,top+6);g.quadraticCurveTo(x-10,top+7,x,top+6);g.fill();
 // шарф
 g.strokeStyle='#b3131f';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(x-16,top+16);g.quadraticCurveTo(x,top+24,x+16,top+16);g.stroke();g.beginPath();g.moveTo(x+11,top+20);g.lineTo(x+17,top+40);g.stroke();
 g.strokeStyle='#f1f1f1';g.lineWidth=2;for(const py of[28,34]){g.beginPath();g.moveTo(x+9,top+py);g.lineTo(x+20,top+py-2);g.stroke()}
 // ведро
 const k=g.createLinearGradient(x-18,0,x+18,0);k.addColorStop(0,'#4b525c');k.addColorStop(.4,'#c3cad3');k.addColorStop(1,'#565e69');g.fillStyle=k;
 g.beginPath();g.moveTo(x-17,top-13);g.lineTo(x-12,top-38);g.lineTo(x+12,top-38);g.lineTo(x+17,top-13);g.closePath();g.fill();g.fillRect(x-20,top-15,40,4);
 g.font='700 14px sans-serif';g.textAlign='right';g.fillStyle='#ffd24a';g.fillText(greet(),w-8,top-48)},
frame=now=>{requestAnimationFrame(frame);const d=Math.min((now-last)/1000||0,.05);last=now;if(!on)return;
 b.clearRect(0,0,w,h);g.clearRect(0,0,w,h);b.fillStyle='#ffffffa0';
 for(const f of flakes){const ax=f.x-mx,ay=f.y-my,q=Math.hypot(ax,ay);
  if(q<100&&q>0){const p=(100-q)*9*d;f.dx+=ax/q*p;f.dy+=ay/q*p}
  f.dx*=.93;f.dy*=.93;f.y+=(f.v+f.dy*6)*d;f.x+=(Math.sin(now/900+f.p)*14+f.dx*6)*d;if(f.x<0)f.x+=w;if(f.x>w)f.x-=w;
  const i=Math.max(0,Math.min(pile.length-1,f.x/STEP|0));
  if(f.y>=h-pile[i]){for(let j=-2;j<=2;j++)if(pile[i+j]!==undefined&&pile[i+j]<MAX)pile[i+j]+=(3-Math.abs(j))*f.r*.45;f.y=-5;f.x=R(0,w);f.dx=f.dy=0}
  b.beginPath();b.arc(f.x,f.y,f.r,0,7);b.fill()}
 for(let i=1;i<pile.length-1;i++)pile[i]+=((pile[i-1]+pile[i+1])/2-pile[i])*.08;
 const sn=g.createLinearGradient(0,h-MAX,0,h);sn.addColorStop(0,'#fff');sn.addColorStop(1,'#b9c8dc');g.fillStyle=sn;
 g.beginPath();g.moveTo(0,h);pile.forEach((v,i)=>g.lineTo(i*STEP,h-v));g.lineTo(w,h);g.fill();
 // снеговик
 if(built){shadow(spot(),PARTS[0])}
 squash*=.86;hop=Math.max(0,hop-d*1.6);
 g.save();if(built==3){const jump=Math.sin((1-hop)*3.1416*(hop>0))*40;g.translate(spot(),h);g.rotate(Math.sin(now/700)*.03);g.translate(-spot(),-h-jump)}
 for(let i=0;i<built;i++)snowball(spot(),baseY(i),PARTS[i],null,i==built-1?squash:0);
 if(built<3){g.setLineDash([4,6]);g.strokeStyle='#ffffff55';g.lineWidth=1.5;g.beginPath();g.arc(spot(),baseY(built),PARTS[built],0,7);g.stroke();g.setLineDash([])}
 else face();
 g.restore();
 if(built==3&&now<sayUntil){g.font='700 13px sans-serif';g.textAlign='right';g.fillStyle='#fff';g.fillText(say,w-8,baseY(2)-108)}
 // катящийся ком
 if(ball){const old=ball.px??ball.x,need=PARTS[built];ball.x+=ball.vx*d;ball.vx*=Math.pow(.22,d);
  if(ball.x<ball.r){ball.x=ball.r;ball.vx*=-.4}// маленький ком отскакивает от снеговика, чтобы не застрять у края
  if(ball.r<need-.1&&ball.x>w-160){ball.x=w-160;ball.vx=-180}
  if(ball.x>w-ball.r){ball.x=w-ball.r}
  ball.px=ball.x;const dist=ball.x-old;ball.a+=dist/ball.r;
  if(Math.abs(dist)>.15){const got=dig(ball.x/STEP|0,Math.ceil(ball.r/STEP),()=>2);
   // ком растёт, пока катится: быстрее там, где много снега
   ball.r=Math.min(need,ball.r+Math.abs(dist)*.012+got*.012);if(Math.random()<.25)puff(ball.x-Math.sign(dist)*ball.r*.7,h-5,1,.4)}
  if(ball.r>=26)unlock('ball');
  const ready=ball.r>=need-.1,y=h-ball.r-3;shadow(ball.x,ball.r);snowball(ball.x,y,ball.r,ball);
  if(ready){g.font='700 12px sans-serif';g.textAlign='center';g.fillStyle='#ffd24a';g.fillText('Готово! Кати вправо →',Math.min(ball.x,w-80),y-ball.r-8)}
  if(ready&&ball.x>w-175){fly={x:ball.x,y,r:need,t:0,o:ball};ball=null}}
 // ком запрыгивает на место
 if(fly){fly.t=Math.min(1,fly.t+d*1.5);const t=fly.t,x=fly.x+(spot()-fly.x)*t,y=fly.y+(baseY(built)-fly.y)*t-Math.sin(t*3.1416)*90;
  fly.o.a+=d*7;snowball(x,y,fly.r,fly.o);
  if(t>=1){puff(spot(),y+fly.r*.8,26);squash=.16;fly=null;built++;if(built==3){unlock('man');celebrate()}}}
 g.fillStyle='#f4f8ff';puffs=puffs.filter(p=>(p.t-=d)>0);for(const p of puffs){p.vy+=260*d;p.x+=p.vx*d;p.y+=p.vy*d;circle(p.x,Math.min(p.y,h-2),p.r)}};
document.body.style.paddingBottom=MAX+10+'px';
size();addEventListener('resize',size);
addEventListener('click',e=>{if(!on||built<3||e.clientX<w-130||e.clientY<h-200)return;hop=1;sayUntil=performance.now()+2500;
 const P=['Хо-хо! Мне не холодно!','Обними меня… хотя нет, растаю','С наступающим, рыцарь!','Где мои алмазы на праздник?','Крипера поблизости нет?'];say=P[Math.random()*P.length|0];boom(w-90,h-190)});
for(const t of['pointermove','pointerdown'])addEventListener(t,pointer,{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{mx=my=-999});
requestAnimationFrame(frame)
})();
// --- звук нажатия на остальных страницах (на главной он уже есть) ---
(()=>{if(!document.body.dataset.pg)return;let ac,nb;
addEventListener('pointerdown',()=>{try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume();const T=ac.currentTime;
 if(!nb){nb=ac.createBuffer(1,ac.sampleRate*.03|0,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=600;lp.connect(ac.destination);
 const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=130;g.gain.setValueAtTime(.0001,T);g.gain.linearRampToValueAtTime(.4,T+.006);g.gain.exponentialRampToValueAtTime(.0001,T+.09);o.connect(g);g.connect(lp);o.start(T);o.stop(T+.11);
 const n=ac.createBufferSource(),ng=ac.createGain();n.buffer=nb;ng.gain.setValueAtTime(.12,T);ng.gain.linearRampToValueAtTime(.0001,T+.012);n.connect(ng);ng.connect(lp);n.start(T)}catch(e){}})})();
