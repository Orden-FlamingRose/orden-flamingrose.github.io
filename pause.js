// Меню паузы как в Minecraft: открывается, когда страница свёрнута или выбрано другое окно, и по Esc
(()=>{
// останавливаем все покадровые анимации: кадры копятся и запускаются после паузы
const raf=window.requestAnimationFrame.bind(window),held=new Map();let paused=false,id=1e9,menu,stopped=[];
window.requestAnimationFrame=f=>{if(!paused)return raf(f);held.set(++id,f);return id};
const caf=window.cancelAnimationFrame.bind(window);window.cancelAnimationFrame=i=>{held.delete(i);caf(i)};
const btn=(text,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn;return b},
resume=()=>{if(!paused)return;paused=false;window.gamePaused=false;document.documentElement.classList.remove('paused');menu.remove();stopped.forEach(a=>a.play());stopped=[];held.forEach(f=>raf(f));held.clear()},
pause=()=>{if(paused||!document.body||document.activeElement?.type=='file')return;paused=true;window.gamePaused=true;
 stopped=document.getAnimations?document.getAnimations().filter(a=>a.playState=='running'):[];stopped.forEach(a=>a.pause());
 document.documentElement.classList.add('paused');
 const sw=document.querySelector('.ny-sw'),box=document.createElement('div'),title=document.createElement('h2');title.textContent='Меню игры';
 const first=btn('Вернуться в игру',resume);box.append(title,first);
 if(sw){const t=()=>'Украшения: '+(sw.classList.contains('on')?'ВКЛ':'ВЫКЛ'),b=btn(t(),()=>{sw.click();b.textContent=t()});box.append(b)}
 box.append(btn('Discord Ордена',()=>window.open('https://discord.gg/x3aNtnejJ5','_blank','noopener')),btn('Выйти в главное меню',()=>{resume();location.href='./'}));
 menu=document.createElement('div');menu.className='mc';menu.append(box);document.body.appendChild(menu);first.focus()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
addEventListener('blur',pause);
addEventListener('keydown',e=>{if(e.key!='Escape')return;
 if(paused)return resume();
 const card=document.getElementById('md');if((card&&!card.hidden)||document.getElementById('lb'))return;pause()});
})();
