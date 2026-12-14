(() => {
const data = [[["修眉服務", "$150"], ["3D輕氧眉（點霧）", "$8,000"], ["舊客補色（一年內）", "$3,000"], ["舊客補色（超過一年）", "$5,000"], ["眉型設計", "$2,000"]], [["剪髮", "$800"], ["小顏瀏海燙", "$1,000"], ["一般燙髮", "$2,100"], ["燙髮修護套餐 贈髮質淨化＋頭皮淨化", "$2,500"], ["一般染髮", "$2,300"], ["染髮修護套餐 贈隔離＋頭皮淨化", "$2,700"], ["整頭漂色（一次）", "$1,900"], ["縮毛矯正加價", "+$1,500"]], [["剪髮", "$800"], ["小顏瀏海燙", "$1,000"], ["一般燙髮", "$2,500"], ["燙髮修護套餐 贈髮質淨化＋頭皮淨化", "$2,900"], ["一般染髮", "$2,600"], ["染髮修護套餐 贈隔離＋頭皮淨化", "$3,000"], ["整頭漂色（一次）", "$2,200"], ["縮毛矯正加價", "+$1,500"]], [["剪髮", "$800"], ["小顏瀏海燙", "$1,000"], ["一般燙髮", "$2,800"], ["燙髮修護套餐 贈髮質淨化＋頭皮淨化", "$3,200"], ["一般染髮", "$2,900"], ["染髮修護套餐 贈隔離＋頭皮淨化", "$3,300"], ["整頭漂色（一次）", "$2,500"], ["縮毛矯正加價", "+$1,500"]], [["剪髮", "$800"], ["小顏瀏海燙", "$1,000"], ["一般燙髮", "$3,100"], ["燙髮修護套餐 贈髮質淨化＋頭皮淨化", "$3,500"], ["一般染髮", "$3,200"], ["染髮修護套餐 贈隔離＋頭皮淨化", "$3,600"], ["整頭漂色（一次）", "$2,800"], ["縮毛矯正加價", "+$1,500"]], [["剪髮", "$800"], ["小顏瀏海燙", "$1,000"], ["一般燙髮", "$3,400"], ["燙髮修護套餐 贈髮質淨化＋頭皮淨化", "$3,800"], ["一般染髮", "$3,500"], ["染髮修護套餐 贈隔離＋頭皮淨化", "$3,900"], ["整頭漂色（一次）", "$3,100"], ["縮毛矯正加價", "+$1,500"]], [["黑曜光全高效護髮", "$2,700"], ["柔感光護髮", "$2,300"], ["黑金賦活強韌護髮", "$2,000"], ["去齡修護護髮", "$1,000"], ["角蛋白護髮", "$500"]], [["頭皮檢測", "$1,200"], ["頭皮負離子科技 SPA", "$1,800"], ["植萃抗敏頭皮隔離油", "$800"], ["髮質淨化－去鹼", "$800"], ["頭皮淨化－去雙氧", "$800"]]];
const d=document.querySelector('#price-dialog'), content=d.querySelector('.price-content'), lengths=d.querySelector('.price-lengths');
const names=['極短髮','短髮','中長髮','長髮','特長髮'], codes=['XS','S','M','L','XL'];
let tab='hair', length=0, trigger=null, careFocus=6;
const fixedCut=[['剪髮','$800'],['剪髮＋頭皮SPA折扣組','$1,800'],['小學剪髮','$600'],['小顏瀏海修剪','$500'],['負離子頭皮洗髮','$1,200']];
function section(title, rows) {
 const el=document.createElement('section'); el.className='price-group';
 const heading=document.createElement('h3'); heading.textContent=title; el.append(heading);
 rows.forEach(([name,price])=>{const row=document.createElement('div'); row.className='price-row'; const label=document.createElement('span'), value=document.createElement('strong'); const parts=name.split(' 贈'); label.textContent=parts[0]; if(parts[1]){const note=document.createElement('small');note.textContent='贈'+parts[1];label.append(note);} value.textContent=price;row.append(label,value);el.append(row);}); return el;
}
codes.forEach((code,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=code+'<small>'+names[i]+'</small>';b.onclick=()=>{length=i;render();};lengths.append(b);});
function render(){
 d.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===tab)));
 lengths.hidden=tab!=='hair'; [...lengths.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===length)));
 content.replaceChildren();
 if(tab==='hair'){const rows=data[length+1];content.append(section('剪髮',fixedCut),section('燙髮（不含剪）',[...rows.slice(1,4),rows[7]]),section('染髮（不含剪）',[...rows.slice(4,7),['挑染設計','面議']]));}
 else if(tab==='face')content.append(section('顏分析',data[0]));
 else {const groups=[section('結構護髮',data[6]),section('頭皮養護',data[7])];if(careFocus===7)groups.reverse();content.append(...groups);}
 content.scrollTop=0;
}
d.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
document.querySelectorAll('[data-price-index]').forEach(b=>b.onclick=()=>{trigger=b;const i=Number(b.dataset.priceIndex);tab=i===0?'face':i>=6?'care':'hair';if(i>=1&&i<=5)length=i-1;if(i>=6)careFocus=i;render();d.showModal();document.documentElement.classList.add('price-open');});
d.querySelector('#price-close').onclick=()=>d.close();
d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});
d.addEventListener('close',()=>{document.documentElement.classList.remove('price-open');if(trigger)trigger.focus({preventScroll:true});});
d.querySelector('#price-book').onclick=()=>{trigger=null;d.close();document.documentElement.classList.remove('price-open');document.querySelector('#open-reservation-form').click();};
})();
