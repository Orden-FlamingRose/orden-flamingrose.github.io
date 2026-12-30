// Проверка кодекса и таблица лидеров
(()=>{const API='https://ofr-clan.diteryxlayer.workers.dev',box=document.getElementById('quiz'),top=document.getElementById('qtop'),
el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e},
token=()=>{try{return sessionStorage.tk||''}catch(e){return''}},
time=ms=>`${ms/60000|0}:${String(ms/1000%60|0).padStart(2,'0')}`,
call=async(path,body)=>{const r=await fetch(API+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:token(),...body})}),d=await r.json();if(!r.ok)throw d.error||'Ошибка';return d},
board=()=>fetch(API+'/top').then(r=>r.json()).then(L=>{if(!Array.isArray(L))throw 0;top.replaceChildren(...(L.length?L.map((u,i)=>{const row=el('div',null,'qr'),img=el('img');img.src=u.a||'icon.png';img.alt='';
 row.append(el('b',['🥇','🥈','🥉'][i]||i+1),img,el('span',u.n),el('strong',u.s+'/20'),el('small',time(u.ms)));return row}):[el('p','Пока никто не проходил. Стань первым!','s')]))}).catch(()=>top.replaceChildren(el('p','Таблица не загрузилась.','s')));
if(top)board();
if(!box)return;
const button=(text,fn,cls='b')=>{const b=el('button',text,cls);b.type='button';b.onclick=fn;return b},
show=(...nodes)=>{const card=el('div',null,'qc');card.append(...nodes);box.replaceChildren(card)},
intro=msg=>{if(!token())return show(el('p','Проверку могут пройти только вошедшие через Discord.'),button('Войти через Discord',()=>document.getElementById('login').click()));
 show(el('p',msg||'Готов? Время тоже учитывается.'),button('Начать проверку',start))},
start=async()=>{try{const{q}=await call('/quiz');ask(q,0,[])}catch(x){intro(typeof x=='string'?x:'Не удалось начать проверку')}},
ask=(q,n,ans)=>{if(n==q.length)return finish(ans);const list=el('div',null,'qa');
 q[n].a.forEach((t,i)=>list.append(button(t,()=>ask(q,n+1,[...ans,i]),'qo')));
 show(el('small',`Вопрос ${n+1} из ${q.length}`),el('h3',q[n].q),list)},
finish=async ans=>{show(el('p','Проверяем ответы…'));try{const r=await call('/quizend',{a:ans}),
 p=r.score/r.total,rank=p==1?'👑 Хранитель Кодекса':p>=.8?'🛡️ Достойный рыцарь':p>=.5?'⚔️ Оруженосец':'📖 Пора перечитать Кодекс';
 const nodes=[el('h3',`${r.score} из ${r.total} · ${time(r.ms)}`),el('p',rank)];
 if(r.wrong.length){const d=el('details'),ul=el('ul');ul.append(...r.wrong.map(w=>el('li',w)));d.append(el('summary','Где были ошибки'),ul);nodes.push(d)}
 const link=el('a','Открыть Кодекс','b o');link.href='codex.html';show(...nodes,button('Пройти ещё раз',start),link);board()}
 catch(x){intro(typeof x=='string'?x:'Не удалось проверить ответы')}};
intro()})();
