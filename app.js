const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const desc = [
 '레몬 드레싱과 수제 간장 소스를 곁들인 돈까스','수제 리코타 치즈와 새우, 마늘 바게트','구운 부채살과 신선한 채소',
 '김치와 채소를 볶아 김가루로 마무리한 밥','달걀과 새우를 함께 볶은 고소한 볶음밥','크림 리조또 위에 올린 스테이크','두툼한 돈까스와 달걀을 올린 덮밥',
 '맑고 담백한 육수에 담은 부드러운 양지','칼칼한 국물로 즐기는 양지 쌀국수','해물과 매운 짬뽕 국물로 맛을 낸 쌀국수','새우와 달걀, 채소를 넣은 매콤달콤한 볶음면','새우튀김과 꼬치 어묵을 올린 우동',
 '새우튀김과 감자튀김까지 곁들인 한 접시','로제와 랜치, 두 가지 소스를 더한 돈까스','돼지고기 튀김에 새콤달콤한 소스','구운 채소와 감자튀김을 곁들인 스테이크','바삭하게 튀긴 감자',
 '고르곤졸라 크림에 구운 부채살을 올린 파스타','홍합과 바지락을 넣은 토마토소스','엔초비의 감칠맛을 살린 오일 파스타','마늘과 조개로 맛을 낸 오일 파스타','새우와 부드러운 로제 소스','바질 페스토와 새우, 그린빈, 베이컨','청양고추로 매콤함을 더한 크림 파스타','베이컨과 후추가 어우러진 크림 파스타',
 '콜라 · 사이다 · 환타','진로 · 참이슬','카스 · 테라'
];
const labels = ['추천','샐러드','밥 · 리조또','누들','튀김 · 그릴','파스타','음료 · 주류','전체'];
const picks=[17,0,7,12,6,11,15];
const slides=[17,0,7,12];
const crop={10:'48.3% 45.6% at 50% 48.5%',5:'47.3% 44% at 50% 48.7%',7:'49.5% 39.6% at 50% 48.4%',9:'48% 40.5% at 50% 48%'};
let current=0;
function slide(delta) {
 current=(current+delta+slides.length)%slides.length;
 const [name,,id]=menu[slides[current]];
 const img=$('#feature');
 img.src='assets/'+id+'.webp';
 img.alt=name;
 img.style.clipPath='ellipse('+crop[id]+')';
 $('.one img').src='assets/'+(id===5?10:5)+'.webp';
 $('.one img').style.clipPath='ellipse('+crop[id===5?10:5]+')';
 $('#dishname').textContent=name;
 $('#num').textContent='0'+(current+1);
 $('.pager b').style.width=(current+1)*25+'%';
 if(!reduced.matches) $('.dish').animate([{transform:'scale(.9) rotate('+delta*20+'deg)',opacity:.35},{transform:'none',opacity:1}],{duration:520,easing:'cubic-bezier(.23,.86,.35,1)'});
}
$('#prev').onclick=()=>slide(-1);
$('#next').onclick=()=>slide(1);
let touch;
$('.tabletop').addEventListener('touchstart',e=>touch=e.touches[0].clientX,{passive:true});
$('.tabletop').addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-touch;if(Math.abs(dx)>48)slide(dx<0?1:-1)});
function toggleNav(open){$('#nav').classList.toggle('open',open);$('#hamb').setAttribute('aria-expanded',open)}
$('#hamb').onclick=()=>toggleNav(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#hamb'))toggleNav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleNav(false)});
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
let cart={};
try{const raw=JSON.parse(localStorage.getItem('yeon-basket')||'{}');menu.forEach((m,i)=>{if(Number.isInteger(raw[i])&&raw[i]>0&&raw[i]<=99)cart[i]=raw[i]})}catch{}
let timer;
function toast(text){$('#toast').textContent=text;$('#toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('show'),2150)}
const money=n=>n.toLocaleString('ko-KR')+'원';
function update(){
 let total=0,units=0;
 $('#lines').innerHTML=Object.entries(cart).map(([idx,n])=>{
  const [name,price]=menu[idx];
  const value=parseInt(price.replaceAll(',',''))*n;
  total+=value;units+=n;
  return `<div class="row"><div>${name.split(' / ')[0]}<small>${money(value)}</small></div><div class="stepper"><button data-id="${idx}" data-change="-1" aria-label="${name} 하나 빼기">−</button>${n}<button data-id="${idx}" data-change="1" aria-label="${name} 하나 더하기" ${n===99?'disabled':''}>+</button></div></div>`;
 }).join('')||'<p>아직 담은 메뉴가 없습니다. 메뉴의 ＋ 버튼으로 추가해 보세요.</p>';
 $('#sum').textContent=money(total);
 $('#qty').textContent=$('#count').textContent=units;
 $('#count').hidden=!units;
 try{localStorage.setItem('yeon-basket',JSON.stringify(cart))}catch{}
}
function adjust(id,delta){
 const n=(cart[id]||0)+delta;
 if(n>99)return toast('한 메뉴는 99개까지 담을 수 있어요.');
 if(n<=0)delete cart[id];else cart[id]=n;
 update();
 if(!$('#tray').open)toast(menu[id][0].split(' / ')[0]+' '+n+'개 담았어요');
}
function illustration(i){
 const path=i===15?'M12 47C4 31 25 12 52 12C79 12 87 27 78 45S51 53 40 66S17 62 12 47ZM20 44 42 21M29 53 60 22M52 41 68 25M22 27 43 48M37 20 57 40M51 18 65 30':i===21?'M10 36Q45 96 80 36ZM10 36Q45 23 80 36M27 35Q24 19 46 17T63 34M33 34Q32 23 44 23T56 34M48 17 60 3M53 19 66 6M30 62H60':i===25?'M26 20H65L59 69H32ZM29 33H63M45 40 52 9H70M23 20H68M37 42H43V48H37ZM46 53H54V61H46Z':i===26?'M36 7H54V28Q64 36 64 42V70H26V42Q26 36 36 28ZM34 12H56M26 44H64M26 62H64M41 48H49V57H41Z':'M20 20H62V68H20ZM62 28H74Q85 47 62 55M29 30V58M41 30V58M52 30V58M21 20Q15 4 32 10Q43 0 50 10Q64 4 62 20';
 return `<svg viewBox="0 0 90 80" aria-hidden="true"><path d="${path}"/></svg>`;
}
function showMenu(k){
 $$('.filters button').forEach((b,i)=>b.setAttribute('aria-pressed',k===i));
 const ids=k===0?picks:menu.map((_,i)=>i).filter(i=>k===7||menu[i][4]===k);
 $('#cards').innerHTML=ids.map(i=>{
 const [raw,price,pic,hot]=menu[i],name=raw.split(' / ')[0];
 return `<article class="card"><div class="photo">${pic?'<img loading="lazy" src="assets/'+pic+'.webp" alt="'+name+'">':illustration(i)}${hot?'<span>매콤</span>':slides.includes(i)?'<span>대표</span>':''}</div>
 <h3>${name}</h3><p>${desc[i]}</p><div class="cardfoot">${price}<button class="add" data-id="${i}" aria-label="${name} 담기">${icon('plus')}</button></div></article>`;
 }).join('');
}
$('.filters').innerHTML=labels.map((s,i)=>'<button data-key="'+i+'">'+s+'</button>').join('');
$('.filters').onclick=e=>{const el=e.target.closest('button');if(el)showMenu(+el.dataset.key)};
$('#cards').onclick=e=>{const b=e.target.closest('.add');if(b)adjust(+b.dataset.id,1)};
$('#lines').onclick=e=>{const b=e.target.closest('button');if(!b)return;adjust(+b.dataset.id,+b.dataset.change);($('#lines button[data-id="'+b.dataset.id+'"][data-change="'+b.dataset.change+'"]')||$('#tray button')).focus({preventScroll:true})};
$$('.basket').forEach(btn=>btn.onclick=()=>$('#tray').showModal());
$$('.play').forEach(btn=>btn.onclick=()=>{$('#movie').showModal();$('video').play().catch(()=>{})});
$('#movie').onclose=()=>{$('video').pause();$('video').currentTime=0};
$$('dialog').forEach(dialog=>dialog.onclick=e=>{if(e.target.closest('.close')||e.target===dialog&&!(e.offsetX>=0&&e.offsetX<dialog.offsetWidth&&e.offsetY>=0&&e.offsetY<dialog.offsetHeight)){dialog.close();if(e.target.closest('.pill.close'))$('#menu').scrollIntoView()}});
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#addr').textContent);toast('주소를 복사했습니다')}catch{window.prompt('주소를 복사하세요',$('#addr').textContent)}};
const now=new Date();
$('.notice').hidden=!(now>=new Date('2026-12-22T00:00:00+09:00')&&now<new Date('2027-01-02T00:00:00+09:00'));
showMenu(0);
update();
