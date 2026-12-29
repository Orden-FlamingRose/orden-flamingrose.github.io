// Пасхалка «Розы»
(()=>{
const el=(tag,css,text)=>{const e=document.createElement(tag);if(css)e.style.cssText=css;if(text)e.textContent=text;return e},
rnd=(a,b)=>a+Math.random()*(b-a);
// --- розы: набери OFR или 5 раз быстро нажми на название ---
let busy=false,seq='',taps=[];
const roses=()=>{if(busy)return;busy=true;document.dispatchEvent(new Event('ofr-roses'));
 for(let i=0;i<70;i++){const p=el('div',`position:fixed;top:-30px;left:${rnd(0,100)}vw;z-index:9998;pointer-events:none;font-size:${rnd(14,30)}px;filter:drop-shadow(0 0 6px #ff7a18)`,Math.random()<.75?'🌹':'🔥');
  document.body.appendChild(p);
  p.animate([{transform:'translate(0,0) rotate(0)'},{transform:`translate(${rnd(-120,120)}px,${innerHeight+60}px) rotate(${rnd(-540,540)}deg)`}],{duration:rnd(2600,5200),delay:rnd(0,1500),fill:'both'}).onfinish=()=>p.remove()}
 setTimeout(()=>busy=false,6800)};
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;seq=(seq+e.code.replace('Key','')).slice(-3);if(seq=='OFR')roses()});
addEventListener('click',e=>{if(!e.target.closest('h1'))return;const n=Date.now();taps=[...taps.filter(t=>n-t<2000),n];if(taps.length>=5){taps=[];roses()}});
})();
// --- сколько лет Ордену (основан 9 февраля 2022) ---
(()=>{const box=document.getElementById('age');if(!box)return;
const word=(n,a,b,c)=>n%10==1&&n%100!=11?a:n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?b:c,
d=new Date(),today=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()),
total=Math.floor((today-Date.UTC(2022,1,9))/864e5);
let y=d.getFullYear()-2022;if(today<Date.UTC(d.getFullYear(),1,9))y--;
const rest=Math.round((today-Date.UTC(2022+y,1,9))/864e5),party=d.getMonth()==1&&d.getDate()==9;
box.innerHTML=(party?`<h3>🎉 Ордену сегодня ${y} ${word(y,'год','года','лет')}! 🌹</h3>`:`<h3>🌹 Ордену уже ${y} ${word(y,'год','года','лет')} и ${rest} ${word(rest,'день','дня','дней')}</h3>`)+`<p class=s>${total} ${word(total,'день','дня','дней')} с 9 февраля 2022 года</p>`})();
// --- копирование шаблона анкеты ---
document.getElementById('jcopy')?.addEventListener('click',e=>{const b=e.currentTarget,
t=[...document.querySelectorAll('.jq li')].map((li,i)=>{const h=li.querySelector('h3').textContent,s=li.querySelector('p')?.textContent;return `[${i+1}] ${h}${s?' ('+s+')':''}:`}).join('\n');
navigator.clipboard.writeText(t).then(()=>b.textContent='✅ Скопировано').catch(()=>b.textContent='Не удалось скопировать');setTimeout(()=>b.textContent='📋 Скопировать шаблон',2000)});
// --- копирование адреса сервера ---
document.addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(!b)return;
navigator.clipboard.writeText(b.dataset.copy).then(()=>b.textContent='✅ Скопировано').catch(()=>b.textContent='Выдели и скопируй вручную');setTimeout(()=>b.textContent='📋 Скопировать',2000)});
// --- сколько людей в каждом отделе ---
(()=>{const cards=document.querySelectorAll('#home .g4 .c');if(!cards.length||typeof API=='undefined')return;
const D=[/^Инженер$|инженеров$/,/^Строитель$|строителей$/,/^Экономист$|экономии$/,/^Инквизитор$|инквизиторов$/];
fetch(API+'/roster').then(r=>r.json()).then(d=>{const all=Object.values(d.m||{});if(!all.length)return;
 cards.forEach((c,i)=>{if(!D[i])return;const p=document.createElement('p');p.className='s';p.textContent='👥 В отделе: '+all.filter(m=>(m.x||[]).some(x=>D[i].test(x))).length;c.appendChild(p)})}).catch(()=>{})})();
// --- подъём карточек: держим, пока курсор внутри исходных границ карточки ---
(()=>{let el=null,box;
const drop=()=>{el?.classList.remove('lift');el=null},
move=e=>{if(e.pointerType=='touch')return;
 if(el&&e.pageX>=box.l&&e.pageX<=box.r&&e.pageY>=box.t&&e.pageY<=box.b)return;
 drop();const n=e.target.closest?.('.c,.jq li,.gp,.f,.nb');if(!n)return;
 const r=n.getBoundingClientRect();el=n;box={l:r.left+scrollX,r:r.right+scrollX,t:r.top+scrollY,b:r.bottom+scrollY};n.classList.add('lift')};
addEventListener('pointermove',move,{passive:true});document.documentElement.addEventListener('pointerleave',drop);addEventListener('scroll',drop,{passive:true})})();
// --- «Кодекс» и «Зал славы» в шапке слева, рядом с названием ---
(()=>{const logo=document.querySelector('header .lg');if(!logo)return;const box=document.createElement('div');box.className='hl2';
for(const[u,n]of[['codex.html','Кодекс'],['hall.html','Зал славы']]){const a=document.createElement('a');a.href=u;a.textContent=n;if(location.pathname.endsWith(u))a.className='on';box.appendChild(a)}
logo.parentNode.appendChild(box);
// позиция задаётся поверх раскладки, чтобы меню и кнопка входа не сдвигались
const place=()=>{const r=document.createRange();r.selectNodeContents(logo);const end=r.getBoundingClientRect().right-logo.getBoundingClientRect().left;
 box.style.left=logo.offsetLeft+end+18+'px';box.style.top=logo.offsetTop+(logo.offsetHeight-box.offsetHeight)/2+'px'};
new ResizeObserver(place).observe(logo.parentNode);addEventListener('resize',place);document.fonts.ready.then(place);place()})();
// --- редкие глитчи: полосы страницы на миг съезжают влево или вправо ---
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const main=document.querySelector('main');if(!main)return;
const rnd=(a,b)=>a+Math.random()*(b-a),NS='http://www.w3.org/2000/svg',
make=(tag,a)=>{const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);return e},
svg=make('svg',{width:0,height:0,style:'position:absolute'}),filter=make('filter',{id:'lagf',filterUnits:'userSpaceOnUse',primitiveUnits:'userSpaceOnUse','color-interpolation-filters':'sRGB'});
svg.appendChild(filter);document.body.appendChild(svg);
let busy=false;
const glitch=()=>{if(busy||document.hidden||window.gamePaused)return;busy=true;
 const r=main.getBoundingClientRect(),top=-r.top,W=main.offsetWidth,H=innerHeight,
 bands=Array.from({length:6},(_,i)=>({y:(i+rnd(0,.6))*H/6,h:rnd(14,H/9)}));
 let n=0;const step=()=>{filter.replaceChildren();
  if(n==5){main.style.filter='';busy=false;return}
  for(const[k,v]of[['x',0],['y',top],['width',W],['height',H]])filter.setAttribute(k,v);
  // серый цвет в карте смещения = без сдвига, отклонение красного канала = сдвиг по горизонтали
  filter.appendChild(make('feFlood',{'flood-color':'rgb(128,128,128)',result:'base'}));
  const merge=make('feMerge',{result:'map'});merge.appendChild(make('feMergeNode',{in:'base'}));
  bands.forEach((b,i)=>{if(Math.random()<.25)return;const shift=Math.round(128+(Math.random()<.5?-1:1)*rnd(40,127));
   filter.appendChild(make('feFlood',{x:0,y:top+b.y,width:W,height:b.h,'flood-color':`rgb(${shift},128,128)`,result:'b'+i}));
   merge.appendChild(make('feMergeNode',{in:'b'+i}));});
  filter.appendChild(merge);
  filter.appendChild(make('feDisplacementMap',{in:'SourceGraphic',in2:'map',scale:110,xChannelSelector:'R',yChannelSelector:'G'}));
  main.style.filter='none';void main.offsetWidth;main.style.filter='url(#lagf)';
  n++;setTimeout(step,85)};step()},
next=()=>setTimeout(()=>{glitch();next()},rnd(15000,35000));
window.ofrGlitch=glitch;next()})();
// --- «не прогрузились текстуры»: пазлы из квадратов по краям экрана, чинятся за 3–6 секунд ---
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const rnd=(a,b)=>a+Math.random()*(b-a),int=n=>Math.random()*n|0,
// фигуры как на пазле: координаты клеток
SHAPES=[[[0,0],[1,0],[0,1],[1,1],[1,2],[2,2]],[[0,0],[0,1],[0,2],[1,2],[2,2]],[[1,0],[0,1],[1,1],[2,1],[2,2]],[[0,0],[1,0],[2,0],[2,1],[3,1]]],
piece=left=>{const s=SHAPES[int(SHAPES.length)],S=Math.max(24,Math.min(48,innerWidth/32))|0,
 w=(Math.max(...s.map(c=>c[0]))+1)*S,h=(Math.max(...s.map(c=>c[1]))+1)*S,box=document.createElement('div');box.className='mt';
 box.style.left=(left?rnd(10,Math.max(11,innerWidth*.18-w/2)):rnd(innerWidth*.82-w/2,Math.max(innerWidth*.82-w/2+1,innerWidth-w-24)))+'px';
 box.style.top=(left?rnd(innerHeight*.2,innerHeight*.55):rnd(innerHeight*.5,Math.max(innerHeight*.5+1,innerHeight-h-30)))+'px';
 const life=rnd(3000,6000);
 s.forEach(([x,y],i)=>{const t=document.createElement('i');t.style.cssText=`left:${x*S}px;top:${y*S}px;width:${S}px;height:${S}px`;t.hidden=true;box.appendChild(t);
  setTimeout(()=>t.hidden=false,i*70);                       // клетки пропадают по очереди
  setTimeout(()=>t.remove(),life-(s.length-1-i)*120)});      // и так же по очереди «догружаются»
 document.body.appendChild(box);setTimeout(()=>box.remove(),life+100)},
lose=()=>{if(document.hidden||window.gamePaused||document.querySelector('.mt'))return;piece(true);setTimeout(()=>piece(false),int(600))},
next=(a,b)=>setTimeout(()=>{lose();next(20000,45000)},rnd(a,b));
window.ofrLost=lose;next(9000,16000)})();
