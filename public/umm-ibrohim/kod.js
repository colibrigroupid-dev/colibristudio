{
const $=i=>document.getElementById(i),f=n=>n.toLocaleString('ru-RU').replace(/\s/g,'\u00a0')+'\u00a0₸';
const P=GRUPPY.flatMap(g=>g[1]),po=id=>P.find(x=>x.id===id),K='magazin-raschet-2';
let S={n:200,sel:{sajt:1,vitrina:1,otvety:1},wish:'',vid:0},text='',ya='ru',vit=1;
// Перевод: ключ — русская строка, {0} — подстановка.
const T=(s,...a)=>((ya==='kk'&&KK[s])||s).replace(/\{(\d)\}/g,(_,n)=>a[n]).replace(/(\d) (?=\d{3}|₸|%)/g,'$1\u00a0'),fot=n=>ya==='kk'?f(n).replace('₸','теңгеден бастап'):'от '+f(n),bolsh=s=>s[0].toUpperCase()+s.slice(1);
const osn=s=>OSNOVA.filter(o=>o.k.some(k=>s[k]));
const cenaSajta=n=>DIZAJN+n*ZA_TOVAR+osn({sajt:1}).reduce((a,o)=>a+o.p,0);
const cena=(x,q=1)=>x.id==='sajt'?cenaSajta(S.n):x.p*q;
const est=(ids,s=S.sel)=>ids.every(i=>s[i]);
const SROK=Date.parse('2027-01-01T00:00:00+05:00');
const skidka=s=>Date.now()>=SROK?0:est(['sajt','vitrina','otvety'],s)?65000:!s.sajt&&est(['vitrina','otvety'],s)?30000:0;
const summa=s=>P.reduce((a,x)=>a+(s[x.id]&&x.p!==null&&!x.mes?cena(x,s[x.id]):0),0)-skidka(s);
const yarlyk=x=>x.p===null?T('Посчитаем отдельно'):x.mes?T('{0} в месяц',f(cena(x))):x.ot?fot(cena(x)):f(cena(x));
const kopija=s=>Object.fromEntries(Object.entries(s||{}).filter(([k,v])=>po(k)&&v>0).map(([k,v])=>[k,Math.min(po(k).max||1,Math.floor(v)||1)]));
const tov=n=>ya==='kk'?'тауар':n%10===1&&n%100!==11?'товар':[2,3,4].includes(n%10)&&![12,13,14].includes(n%100)?'товара':'товаров';

const LENTA=()=>`<div class="vid"><div class="lenta">${['031','042','128','208','189','215','177','036','123'].map(i=>`<img src="t/${i}.jpg" alt="" width="600" height="600" loading="lazy">`).join('')}</div><p>${T('Так может выглядеть лента: только товары, в едином виде. Человек открыл аккаунт и сразу видит, что у вас есть и сколько это стоит.')}</p></div>`;
const CHAT=()=>`<div class="vid"><div class="chat"><p>Сәлеметсіз бе! Жеткізу бар ма?</p><p>Сәлеметсіз бе! Иә, Алматы бойынша жеткіземіз. Мекенжайыңызды жазыңыз. Дүкен: Айнабұлақ-2, 82Б/1.</p><p>Как заказать?</p><p>Напишите товар и количество, сотрудник проверит наличие и пришлёт счёт Kaspi.</p><small>${T('Пример. Условия доставки впишем ваши.')}</small></div><p>${T('Обычные вопросы закрываются без сотрудника. Когда человек спрашивает о чём-то своём, отвечаете вы.')}</p></div>`;
const kartaVid=(imya,b,s)=>`<div class="kartа"><div><b>Umm Ibrohim</b><span>${s.mk}</span></div><img src="qr.svg" alt="" width="96" height="96"><p><strong>${b}</strong> ${s.bon}</p><p class="im">${imya}</p></div>`.replace('kartа','kartochka');
const chist=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const KARTA=()=>`<div class="vid">${kartaVid('Айгүл','1\u00a0240',{mk:T('Карта клуба'),bon:T('бонусов')})}<div><p>${T('Пример: чек 8 000 ₸, кэшбэк 2 %. Покупатель получает 160 бонусов, один бонус равен одному тенге. Процент назначаете вы.')}</p><a class="ssylka" href="#klub">${T('Попробовать на макете')}</a></div></div><div class="ves"><p>${T('Карта, база покупателей, бот и «Приведи друга» сразу.')}</p><button class="dob" data-ves>${T('Добавить клуб')}</button></div>`;
const OSN=()=>`<div class="osn"><h4>${T('Добавляется само')}</h4><p>${T('Без этого сайт не заработает, поэтому в корзину оно попадает вместе с ним.')}</p><ul>${osn({sajt:1}).map(o=>`<li><b>${T(o.t)}</b><span>${o.p?f(o.p):T('входит')}</span><small>${T(o.s)}</small></li>`).join('')}</ul></div>`;
const karkas=()=>{
$('gruppy').innerHTML=GRUPPY.map(g=>`<div class="gr"><h3>${T(g[0])}</h3>${g[1].map(x=>`<article class="punkt" id="p-${x.id}"><div><h3>${T(x.t)}</h3><p>${T(x.s)}</p><details><summary>${T('Подробнее')}</summary><dl><div><dt>${T('Что вы получите')}</dt><dd><ul>${x.d.map(y=>`<li>${T(y)}</li>`).join('')}</ul></dd></div><div><dt>${T('Что нужно от вас')}</dt><dd>${x.n.split('; ').map(s=>T(s)).join('; ')}</dd></div>${x.v?`<div><dt>${T('Важно знать')}</dt><dd>${T(x.v)}</dd></div>`:''}</dl></details>${x.pokaz==='lenta'?LENTA():x.pokaz==='chat'?CHAT():x.pokaz==='karta'?KARTA():x.pokaz==='osnova'?OSN():''}</div><div class="bok"><span class="cena" id="c-${x.id}"></span><span id="k-${x.id}"></span></div></article>`).join('')}</div>`).join('');
$('nabory').innerHTML=NABORY.map((x,i)=>`<button id="s${i}"><img src="${x[3]}" alt="" width="600" height="600"><h3>${T(x[0])}</h3><span>${T(Date.now()<SROK?x[1]:x[4]||x[1])}</span><b class="cena" id="sc${i}"></b></button>`).join('');
$('skolko').innerHTML=[200,400,600].map(n=>`<button data-n="${n}"><b>${n}</b>${T('товаров')}</button>`).join('');
};

const dobavit=id=>{const x=po(id);if(x.need)dobavit(x.need);S.sel[id]=S.sel[id]||1};
const ubrat=id=>{delete S.sel[id];P.forEach(x=>{if(x.need===id)ubrat(x.id)})},VES=['karta','baza','klubbot','drug'];
const risuj=()=>{
 const on=P.filter(x=>S.sel[x.id]),raz=on.filter(x=>x.p!==null&&!x.mes),ot=raz.some(x=>x.ot),sk=skidka(S.sel),sum=summa(S.sel),sajt=!!S.sel.sajt;
 $('n').value=S.n;document.querySelectorAll('#skolko button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===S.n));
 const g=Math.min(171,S.n),o=S.n-g;$('g1').style.width=g/S.n*100+'%';$('g2').style.width=o/S.n*100+'%';$('g1').textContent=T('{0} в группе',g);$('g2').textContent=o>60?T('{0} нужны фото и цены',o):'';
 $('gt').textContent=T('В группе Telegram уже есть {0}. Пришлите фото, названия и цены всех товаров в любом виде: Excel, список в WhatsApp, снимки ценников.',`${g} ${tov(g)}`)+(sajt?'':' '+T('Сайт сейчас не выбран, поэтому число товаров на сумму не влияет.'));
 NABORY.forEach((x,i)=>{const s=Object.fromEntries(x[2].map(k=>[k,1]));$('sc'+i).textContent=f(summa(s));$('s'+i).setAttribute('aria-pressed',P.every(p=>!!s[p.id]===!!S.sel[p.id]))});
 P.forEach(x=>{const q=S.sel[x.id];$('c-'+x.id).textContent=yarlyk(x);
  $('k-'+x.id).innerHTML=x.max&&q?`<span class="shag"><button data-m="${x.id}" aria-label="${T('Меньше')}">−</button><b>${q}</b><button data-b="${x.id}" aria-label="${T('Больше')}" ${q>=x.max?'disabled':''}>+</button></span>`:`<button class="dob" data-t="${x.id}" aria-pressed="${!!q}" aria-label="${T(x.t)}: ${T(q?'убрать':'добавить')}">${T(q?'Добавлено':'Добавить')}</button>${x.need&&!S.sel[x.need]?`<small>${T('Добавим вместе с пунктом «{0}»',T(po(x.need).t))}</small>`:''}`});
 const im=x=>x.id==='sajt'?T('Сайт на русском и казахском'):T(x.t)+(S.sel[x.id]>1?` × ${S.sel[x.id]}`:'');
 const L=on.flatMap(x=>x.id==='sajt'?[[im(x),f(DIZAJN),x.id],[T('{0} на сайте',`${S.n} ${tov(S.n)}`),f(S.n*ZA_TOVAR),'']]:[[im(x),x.p===null?T('отдельно'):x.mes?T('{0}/мес',f(x.p)):(x.ot?fot:f)(cena(x,S.sel[x.id])),x.id]]),A=osn(S.sel).map(o=>[T(o.t),o.p?f(o.p):T('входит')]);
 $('lines').innerHTML=L.map(l=>`<li><span>${l[0]}</span><span>${l[1]}</span>${l[2]?`<button data-u="${l[2]}" aria-label="${T('Убрать')}: ${l[0]}">×</button>`:'<span></span>'}</li>`).join('')+(A.length?`<li class="avto">${T('Добавлено само, без этого не заработает')}</li>`+A.map(a=>`<li><span>${a[0]}</span><span>${a[1]}</span><span></span></li>`).join(''):'')+(sk?`<li><span>${T('Скидка за пакет')}</span><span>−${f(sk)}</span><span></span></li>`:'');
 $('pusto').hidden=!!on.length;const vk=document.querySelector('[data-ves]');vk.textContent=T(est(VES)?'Добавлено':'Добавить клуб');vk.setAttribute('aria-pressed',est(VES));
 const I=raz.length?(ot?fot:f)(sum):S.sel.vedenie?T('{0} в месяц',f(30000)):on.length?T('По договорённости'):f(0),Pr=T('Предоплата 50 %')+': '+(ot?fot:f)(sum/2),E=[];
 if(S.sel.vedenie&&raz.length)E.push(T('Плюс ведение: {0} в месяц',f(30000)));
 const n0=on.filter(x=>x.p===null).map(x=>T(x.t));if(n0.length)E.push(T('Посчитаем отдельно')+': '+n0.join(', '));
 if(sk)E.push(T('Скидка действует при предоплате до 31 декабря 2026 года'));
 if(sajt&&S.vid)E.unshift(T('Оформление: вариант {0}',S.vid));$('vn').hidden=sajt||!S.vid;knVid();
 $('total').textContent=$('niz').textContent=I;$('pred').textContent=sum?Pr:'';$('extra').innerHTML=E.map(e=>`<p>${e}</p>`).join('');
 const nado=[...new Set(on.flatMap(x=>x.n.split('; ')).map(s=>bolsh(T(s))))];
 $('nado').innerHTML=(nado.length?nado:[T('Пока ничего: выберите первый пункт')]).map(x=>`<li>${x}</li>`).join('');
 const w=S.wish.trim();text=[T('Расчёт магазина Umm Ibrohim'),...L.map(l=>'• '+l[0]+': '+l[1]),...(A.length?[T('Обязательное, добавлено само')+':',...A.map(a=>'• '+a[0]+': '+a[1])]:[]),...(sk?['• '+T('Скидка за пакет')+': −'+f(sk)]:[]),T('Итого')+': '+I,...(sum?[Pr]:[]),...E,...(w?[T('Ещё нужно')+': '+w]:[])].join('\n');
 $('text').value=text;$('wa').href='https://wa.me/?text='+encodeURIComponent(text);$('copy').textContent=T('Скопировать расчёт');
 try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}
};
// Выбор оформления: S.vid — что выбрали, vit — какой вариант сейчас на экране.
const knVid=()=>{document.querySelectorAll('#oform [data-vid]').forEach(b=>{const da=S.vid===+b.dataset.vid;b.setAttribute('aria-pressed',da);b.textContent=T(da?'Выбран':'Выбрать');b.setAttribute('aria-label',T(da?'Выбран':'Выбрать')+': '+T('Вариант '+b.dataset.vid))});
 document.querySelectorAll('[data-ekran]').forEach(b=>{b.setAttribute('aria-pressed',vit===+b.dataset.ekran);b.setAttribute('aria-label',T('Вариант '+b.dataset.ekran))});$('vyb').textContent=S.vid===vit?T('Выбран. К расчёту'):T('Выбрать вариант {0}',vit);$('vyb').classList.toggle('est',S.vid===vit);
 $('v-magazin').className='v'+vit;try{sessionStorage.setItem('magazin-vit',vit)}catch(e){}};
const beru=d=>{if(!d||typeof d!=='object')return;S={n:Math.min(600,Math.max(100,Math.round((+d.n||200)/50)*50)),sel:kopija(d.sel),wish:String(d.wish||'').slice(0,1000),vid:[1,2].includes(d.vid)?d.vid:0};$('wish').value=S.wish};
$('n').oninput=e=>{S.n=+e.target.value;risuj()};
$('wish').oninput=e=>{S.wish=e.target.value;risuj()};
$('v-raschet').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.vid){S.vid=S.vid===+d.vid?0:+d.vid;if(S.vid)vit=S.vid}else if(d.n)S.n=+d.n;else if(d.t)S.sel[d.t]?ubrat(d.t):dobavit(d.t);else if(d.b)S.sel[d.b]++;else if(d.m)S.sel[d.m]>1?S.sel[d.m]--:ubrat(d.m);else if(d.u)ubrat(d.u);else if('ves' in d)est(VES)?ubrat('karta'):VES.forEach(dobavit);
 else if(/^s\d$/.test(b.id)){S.sel=Object.fromEntries(NABORY[+b.id[1]][2].map(k=>[k,1]))}
 else if(b.id==='reset'){S={n:200,sel:{sajt:1,vitrina:1,otvety:1},wish:'',vid:0};$('wish').value='';$('text').hidden=true}else return;
 const vernut=d.t||d.b||d.m;risuj();if(vernut)($('k-'+vernut).querySelector('[data-t],[data-b]:not(:disabled),[data-m]'))?.focus({preventScroll:true})});
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(text);$('copy').textContent=T('Скопировано')}catch(e){$('text').hidden=false;$('text').select();$('copy').textContent=T('Выделите и скопируйте текст ниже')}};

// Макет магазина
let pervyj=true,razd='vse',skolko=8,korz={},imya='';
const w=()=>SLOVA[ya],i=()=>ya==='ru'?0:1,cn=t=>AKCII[t[0]]?Math.round(t[6]*(100-AKCII[t[0]])/1000)*10:t[6],ct=(t,q=1)=>(t[7]?fot:f)(cn(t)*q);
const vid=()=>{const q=$('q').value.trim().toLowerCase();return TOVARY.filter(t=>(q||razd==='vse'||t[1]===razd)&&(!q||[t[2],t[3],t[4],t[5],t[8],t[9]].join(' ').toLowerCase().includes(q)))};
const knop=t=>korz[t[0]]?`<span class="kn zel sch"><button data-x="${t[0]}" aria-label="${w().ub}: ${t[2+i()]}">−</button><b>${korz[t[0]]}</b><button data-k="${t[0]}" aria-label="${w().v}: ${t[2+i()]}">+</button></span>`:`<button class="kn seraya" data-k="${t[0]}" aria-label="${w().v}: ${t[2+i()]}">${w().v}</button>`;
const kart=t=>`<article class="tov"><button class="fo" data-o="${t[0]}" aria-label="${t[2+i()]}"><img src="t/${t[0]}.jpg" alt="" width="600" height="600" loading="lazy">${AKCII[t[0]]?`<i>−${AKCII[t[0]]}\u00a0%</i>`:''}</button><p class="cn"><b${AKCII[t[0]]?' class="sk"':''}>${ct(t)}</b>${AKCII[t[0]]?`<s>${f(t[6])}</s>`:''}</p><h3>${t[2+i()]}</h3><span>${t[4+i()]}</span>${knop(t)}</article>`;
const setka=()=>{const v=vid();$('setka').innerHTML=v.slice(0,skolko).map(kart).join('');$('akc').innerHTML=TOVARY.filter(t=>AKCII[t[0]]).map(kart).join('');
 $('net').hidden=!!v.length;$('esh').parentNode.hidden=v.length<=skolko;$('kn').textContent=Object.values(korz).reduce((a,b)=>a+b,0)||'';
 $('filtry').innerHTML=[['vse',SLOVA.ru.vse,SLOVA.kk.vse],...RAZDELY].map(r=>`<button data-r="${r[0]}" aria-pressed="${razd===r[0]}">${r[1+i()]}</button>`).join('')};
const kuda=x=>x==='klub'||x==='gde'?`href="#${x}"`:`href="#katalog" data-r="${x}"`;
const klub=()=>{const s=w();$('kl').innerHTML=`<div class="kt"><h2>${imya?s.kg:s.kh}</h2><p>${imya?s.kc:s.kp}</p>${kartaVid(chist(imya||s.gost),'500',s)}</div>`+(imya?`<div class="fm"><h3>${s.dr}</h3><p>${s.dp}</p><img src="p6.jpg" alt="" width="512" height="512"></div>`:`<form class="fm" id="fm" novalidate autocomplete="off"><label>${s.ki}<input id="fi" maxlength="30"></label><label>${s.kt}<input id="ft" type="tel" inputmode="tel" placeholder="+7"></label><label>${s.kd}<input id="fd" type="date"></label><label class="gal"><input type="checkbox" id="fs"><span>${s.ks}</span></label><label class="gal"><input type="checkbox"><span>${s.kr}</span></label><button class="kn zel">${s.kb}</button><p class="osh" id="osh" role="alert"></p><p class="mel">${s.km}</p></form>`)};
const magazin=()=>{const s=w();document.documentElement.lang=ya;document.querySelectorAll('#v-magazin [data-t]').forEach(e=>{if(s[e.dataset.t])e.textContent=s[e.dataset.t]});
 $('q').placeholder=s.poisk;$('kr').setAttribute('aria-label',s.kat);$('krt').textContent=s.krug;[1,2].forEach(n=>$('vk'+n).src=`v${n}-${ya}.jpg`);$('korz').setAttribute('aria-label',s.korz);document.querySelectorAll('.str').forEach(b=>b.setAttribute('aria-label',b.dataset.s>0?s.dalee:s.nazad));
 $('ban').innerHTML=BANNERY.map((b,n)=>{const x=s.bn[n];return `<a class="bn" ${kuda(b[3])} style="background:${b[1]};color:${b[2]}"><img src="${b[0]}" alt="" width="1200" height="800">${x[3]?`<em>${x[3]}</em>`:''}<span><b>${x[0]}</b><small>${x[1]}</small><i>${x[2]}</i></span></a>`}).join('');
 $('plitki').innerHTML=PLITKI.map((p,n)=>`<a ${kuda(p[2])} style="background:${p[1]}"><img src="${p[0]}" alt="" width="512" height="512" loading="lazy"><b>${s.pl[n]}</b></a>`).join('');
 $('tochki').innerHTML=BANNERY.map(()=>'<i></i>').join('');tochka();
 $('kak').innerHTML=s.shagi.map(x=>`<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('');klub();setka()};
const shir=()=>{const b=$('ban').children;return b.length>1&&b[1].offsetLeft-b[0].offsetLeft||1};
const tochka=()=>{const b=$('ban'),kon=b.scrollLeft+b.clientWidth>=b.scrollWidth-4,n=kon&&b.scrollLeft>4?BANNERY.length-1:Math.round(b.scrollLeft/shir());[...$('tochki').children].forEach((x,k)=>x.className=k===n?'da':'')};
$('ban').addEventListener('scroll',tochka,{passive:true});
const okno=h=>{$('dlg').innerHTML=`<button class="zakr" aria-label="×" data-z>×</button>`+h;if(!$('dlg').open)$('dlg').showModal()};
const korzina=otv=>{const l=TOVARY.filter(t=>korz[t[0]]),it=l.reduce((a,t)=>a+cn(t)*korz[t[0]],0),ot=l.some(t=>t[7]),I=(ot?fot:f)(it);
 okno(`<div class="kz"><h3>${w().korz}</h3>${l.length?`<ul>${l.map(t=>`<li><img src="t/${t[0]}.jpg" alt="" width="56" height="56"><span>${t[2+i()]}</span><b>${ct(t,korz[t[0]])}</b>${knop(t)}</li>`).join('')}</ul><p class="sum">${I}</p><button class="kn zel" data-of>${w().ofor}</button>${otv?`<p class="otv">${w().otv}\n\n${w().zakaz}\n${l.map(t=>`${t[2+i()]} × ${korz[t[0]]}`).join('\n')}\n${w().it}: ${I}</p>`:''}`:`<p>${w().pusto}</p>`}</div>`)};
const tovar=t=>okno(`<div class="okno"><img src="t/${t[0]}.jpg" alt="" width="600" height="600"><div><h3>${t[2+i()]}</h3><span class="malyj">${t[4+i()]}</span><p>${t[8+i()]}</p><p class="cn"><b${AKCII[t[0]]?' class="sk"':''}>${ct(t)}</b>${AKCII[t[0]]?`<s>${f(t[6])}</s>`:''}</p>${knop(t)}</div></div>`);
$('v-magazin').addEventListener('click',e=>{const b=e.target.closest('button,a');if(e.target===$('dlg'))return $('dlg').close();if(!b)return;const d=b.dataset,g=b.getAttribute('href');
 if(d.ekran){vit=+d.ekran;knVid();history.replaceState(null,'','#v'+vit);tochka();scrollTo({top:0,behavior:'instant'})}
 else if(b.id==='vyb'){if(S.vid===vit){addEventListener('hashchange',()=>document.querySelector(`#oform [data-vid="${S.vid}"]`)?.focus({preventScroll:true}),{once:true});location.hash='#oform'}else{S.vid=vit;risuj()}}
 else if(d.r){e.preventDefault();razd=d.r;skolko=8;$('q').value='';setka();if(b.tagName==='A')$('katalog').scrollIntoView();else document.querySelector(`#filtry [data-r="${razd}"]`).focus({preventScroll:true})}
 else if(['#gde','#klub','#katalog'].includes(g)){e.preventDefault();$(g.slice(1)).scrollIntoView()}
 else if(d.s)$('ban').scrollBy({left:d.s*shir(),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 else if(d.k||d.x){const id=d.k||d.x,mesto=b.closest('#dlg .kz,#dlg .okno,#akc,#setka'),kz=mesto?.classList.contains('kz'),ok=mesto?.classList.contains('okno'),m=mesto?.id;
  if(d.k)korz[id]=(korz[id]||0)+1;else if(--korz[id]<1)delete korz[id];
  setka();if(kz)korzina();if(ok)tovar(TOVARY.find(t=>t[0]===id));
  const gde=m?$(m):$('dlg');(gde.querySelector(d.x&&korz[id]?`[data-x="${id}"]`:`[data-k="${id}"]`)||gde.querySelector('[data-z]'))?.focus({preventScroll:true})}
 else if(d.o)tovar(TOVARY.find(t=>t[0]===d.o));
 else if(b.id==='korz')korzina();else if('of' in d)korzina(1);else if('z' in d)$('dlg').close();else if(b.id==='esh'){skolko=99;setka()}});
$('v-magazin').addEventListener('submit',e=>{e.preventDefault();const v=$('fi').value.trim();if(!v||!$('fs').checked){$('osh').textContent=w().ko;(v?$('fs'):$('fi')).focus();return}imya=v;klub();$('klub').scrollIntoView()});
$('q').oninput=()=>{skolko=8;setka()};
$('q').onkeydown=e=>{if(e.key==='Enter')$('katalog').scrollIntoView()};

// Неподвижный текст страницы переводим по местам, где он стоит.
const MESTA=[],obhod=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while(obhod.nextNode()){const n=obhod.currentNode,t=n.nodeValue.trim();if(t&&KK[t]&&!n.parentElement.closest('script,#gruppy,#nabory,#skolko,#lines,#nado,#extra,#copy,.itogo,#v-magazin main'))MESTA.push([n,n.nodeValue,t])}
const yazyk=v=>{ya=v;try{localStorage.setItem('magazin-yazyk',v)}catch(e){}
 MESTA.forEach(([n,v,t])=>n.nodeValue=v.replace(t,()=>T(t)));document.querySelectorAll('[data-ya]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ya===ya));
 $('wish').placeholder=T('Например: доставка по районам, второй магазин');$('text').setAttribute('aria-label',T('Текст расчёта'));karkas();risuj();magazin();document.title=T($('v-raschet').hidden?'Макет магазина Umm Ibrohim':'Соберите свой магазин')};
document.addEventListener('click',e=>{const b=e.target.closest('[data-ya]');if(b)yazyk(b.dataset.ya)});
// #kk — казахский, #v1 и #v2 — сразу нужный вариант, #kk-v2 — и то и другое.
const ekran=()=>{const m0=/^#(?:(kk)-?)?(?:v([12]))?$/.exec(location.hash);if(m0&&(m0[1]||m0[2])){if(m0[2])vit=+m0[2];if(m0[1])yazyk('kk');else knVid();history.replaceState(null,'',m0[2]?'#v'+vit:'#raschet')}const h=location.hash.slice(1),m=['magazin','katalog','gde','klub','akcii','v1','v2'].includes(h),bylo=!$('v-magazin').hidden;$('v-magazin').hidden=!m;$('v-raschet').hidden=m;if(m)tochka();if($('dlg').open)$('dlg').close();
 document.title=T(m?'Макет магазина Umm Ibrohim':'Соберите свой магазин');if(['magazin','raschet','v1','v2'].includes(h)||bylo&&!m&&!h)scrollTo({top:0,behavior:'instant'});else if(h&&$(h))$(h).scrollIntoView(pervyj?{behavior:'instant'}:undefined);pervyj=false};
addEventListener('hashchange',ekran);
try{beru(JSON.parse(localStorage.getItem(K)||'null'))}catch(e){}
if(S.vid)vit=S.vid;try{const x=+sessionStorage.getItem('magazin-vit');if(x===1||x===2)vit=x}catch(e){}
const h=window.claude?.hot;h?.snapshot?.(()=>({S,ya,korz,vit}));
const start=d=>{if(d?.S)beru(d.S);if([1,2].includes(d?.vit))vit=d.vit;if(d?.korz)TOVARY.forEach(t=>{if(d.korz[t[0]]>0)korz[t[0]]=Math.floor(d.korz[t[0]])});yazyk(d?.ya==='kk'?'kk':ya);ekran()};
try{if(localStorage.getItem('magazin-yazyk')==='kk')ya='kk'}catch(e){}
yazyk(ya);ekran();if(h?.ready)h.ready(start);
}
