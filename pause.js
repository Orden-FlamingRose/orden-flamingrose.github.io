// Когда сайт свёрнут или выбрано другое окно: затемнение на 60% и остановка всех анимаций
(()=>{
// покадровые анимации: кадры копятся и запускаются после паузы
const raf=window.requestAnimationFrame.bind(window),caf=window.cancelAnimationFrame.bind(window),held=new Map();
let paused=false,id=1e9,shade,stopped=[];
window.requestAnimationFrame=f=>{if(!paused)return raf(f);held.set(++id,f);return id};
window.cancelAnimationFrame=i=>{held.delete(i);caf(i)};
const pause=()=>{if(paused||!document.body||document.activeElement?.type=='file')return;paused=true;window.gamePaused=true;
 stopped=document.getAnimations?document.getAnimations().filter(a=>a.playState=='running'):[];stopped.forEach(a=>a.pause());
 document.documentElement.classList.add('paused');
 shade=document.createElement('div');shade.className='shade';document.body.appendChild(shade)},
resume=()=>{if(!paused||document.hidden)return;paused=false;window.gamePaused=false;document.documentElement.classList.remove('paused');shade.remove();
 stopped.forEach(a=>a.play());stopped=[];held.forEach(f=>raf(f));held.clear()};
document.addEventListener('visibilitychange',()=>document.hidden?pause():resume());
addEventListener('blur',pause);addEventListener('focus',resume);addEventListener('pointerdown',resume,true);
})();
