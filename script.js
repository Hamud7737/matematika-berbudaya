// ===== Navigasi halaman (tanpa reload) =====
const pages=[...document.querySelectorAll('.page')];
const links=[...document.querySelectorAll('#nav a')];
let pertama=true;
function show(){
  const id=(location.hash||'#beranda').slice(1);
  const t=pages.find(p=>p.id===id)||pages[0];
  pages.forEach(p=>p.classList.toggle('show',p===t));
  links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+t.id));
  if(pertama){window.scrollTo(0,0);pertama=false;}
  else document.getElementById('isi').scrollIntoView();
}
window.addEventListener('hashchange',show);show();

// ===== Kalkulator persegi panjang =====
const P=document.getElementById('p'),L=document.getElementById('l');
function calc(){
  const p=Math.max(1,Math.min(30,+P.value||1)), l=Math.max(1,Math.min(30,+L.value||1));
  const s=Math.min(250/p,140/l), w=p*s, h=l*s, x=(340-w)/2-10, y=(170-h)/2+8;
  let g='';
  for(let i=1;i<p;i++) g+=`<line x1="${x+i*s}" y1="${y}" x2="${x+i*s}" y2="${y+h}"/>`;
  for(let j=1;j<l;j++) g+=`<line x1="${x}" y1="${y+j*s}" x2="${x+w}" y2="${y+j*s}"/>`;
  document.getElementById('gbr').innerHTML=
   `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#e08a3e" fill-opacity=".4" stroke="#4a2410" stroke-width="3"/>`+
   `<g stroke="#4a2410" stroke-opacity=".3">${g}</g>`+
   `<text x="${x+w/2}" y="${y+h+20}" text-anchor="middle" font-size="14" font-weight="700" fill="#4a2410">${p} cm</text>`+
   `<text x="${x+w+8}" y="${y+h/2+5}" font-size="14" font-weight="700" fill="#4a2410">${l} cm</text>`;
  document.getElementById('rk').textContent=2*(p+l);
  document.getElementById('rl').textContent=p*l;
}
P.oninput=L.oninput=calc;calc();

// ===== Kain batik interaktif =====
const R=6,C=10,cells=Array(R*C).fill(false);
const kain=document.getElementById('kain');
function hitung(){
  let luas=0,kel=0;
  for(let r=0;r<R;r++)for(let c=0;c<C;c++){
    if(!cells[r*C+c])continue;luas++;
    [[r-1,c],[r+1,c],[r,c-1],[r,c+1]].forEach(([a,b])=>{
      if(a<0||b<0||a>=R||b>=C||!cells[a*C+b])kel++;
    });
  }
  document.getElementById('kl').textContent=luas;
  document.getElementById('kk').textContent=kel;
}
function gambar(){
  [...kain.children].forEach((b,i)=>{b.classList.toggle('on',cells[i]);b.setAttribute('aria-pressed',cells[i]);});
  hitung();
}
for(let i=0;i<R*C;i++){
  const b=document.createElement('button');
  b.dataset.i=i;b.setAttribute('aria-label','Petak '+(i+1));
  kain.appendChild(b);
}
let mode=null;
kain.addEventListener('pointerdown',e=>{
  const b=e.target.closest('button');if(!b)return;
  e.preventDefault();const i=+b.dataset.i;mode=!cells[i];cells[i]=mode;gambar();
});
kain.addEventListener('pointermove',e=>{
  if(mode===null)return;
  const el=document.elementFromPoint(e.clientX,e.clientY);
  const b=el&&el.closest?el.closest('#kain button'):null;
  if(b){const i=+b.dataset.i;if(cells[i]!==mode){cells[i]=mode;gambar();}}
});
['pointerup','pointercancel','pointerleave'].forEach(ev=>kain.addEventListener(ev,()=>{mode=null;}));
kain.addEventListener('click',e=>{
  if(e.detail!==0)return;
  const b=e.target.closest('button');if(!b)return;
  const i=+b.dataset.i;cells[i]=!cells[i];gambar();
});
document.getElementById('hapus').onclick=()=>{cells.fill(false);gambar();};
document.getElementById('acak').onclick=()=>{for(let i=0;i<cells.length;i++)cells[i]=Math.random()<.4;gambar();};
gambar();

// ===== Kuis (edit di sini) =====
const kuis=[
 {t:'Sapu tangan batik persegi, sisi 20 cm. Berapa kelilingnya (cm)?',o:['80','40','60','400'],a:0,e:'Keliling = 4 × 20 = 80 cm.'},
 {t:'Kain batik persegi panjang 50 cm × 30 cm. Berapa luasnya (cm²)?',o:['160','1500','800','80'],a:1,e:'Luas = 50 × 30 = 1500 cm².'},
 {t:'Bidang motif berbentuk persegi, sisi 10 cm. Berapa luasnya (cm²)?',o:['40','20','1000','100'],a:3,e:'Luas = 10 × 10 = 100 cm².'},
 {t:'Selendang batik persegi panjang 15 cm × 10 cm. Berapa kelilingnya (cm)?',o:['25','50','150','30'],a:1,e:'Keliling = 2 × (15 + 10) = 50 cm.'}
];
document.getElementById('kuis').innerHTML=kuis.map((q,i)=>
 `<div class="q"><p><b>${i+1}.</b> ${q.t}</p>`+
 q.o.map((o,j)=>`<label><input type="radio" name="k${i}" value="${j}">${o}</label>`).join('')+
 `<span class="fb" id="kf${i}"></span></div>`).join('');
document.getElementById('kuisCek').onclick=()=>{
  let s=0;
  kuis.forEach((q,i)=>{
    const c=document.querySelector(`input[name=k${i}]:checked`),f=document.getElementById('kf'+i);
    if(c&&+c.value===q.a){s++;f.className='fb ok';f.textContent='Benar! '+q.e;}
    else{f.className='fb no';f.textContent=c?'Belum tepat. '+q.e:'Pilih satu jawaban dulu.';}
  });
  document.getElementById('kuisSkor').textContent=`Skor kamu: ${s} dari ${kuis.length}`;
};

// ===== LKPD (edit di sini) =====
const lkpd=[
 {t:'Motif A berbentuk persegi, sisi 8 cm. Keliling motif A (cm)?',a:32},
 {t:'Motif A: luas (cm²)?',a:64},
 {t:'Motif B berbentuk persegi panjang, 12 cm × 5 cm. Keliling (cm)?',a:34},
 {t:'Motif B: luas (cm²)?',a:60}
];
document.getElementById('lkpd-form').innerHTML=lkpd.map((q,i)=>
 `<div class="q"><p><b>${i+1}.</b> ${q.t}</p>Jawaban: <input type="number" inputmode="numeric" id="l${i}" aria-label="Jawaban ${i+1}"> <span class="fb" id="lf${i}"></span></div>`).join('');
document.getElementById('cek').onclick=()=>{
  let s=0;
  lkpd.forEach((q,i)=>{
    const v=document.getElementById('l'+i).value,f=document.getElementById('lf'+i);
    if(v!==''&&+v===q.a){s++;f.className='fb ok';f.textContent='Benar';}
    else{f.className='fb no';f.textContent='Coba hitung lagi';}
  });
  document.getElementById('bar').style.width=(s/lkpd.length*100)+'%';
  document.getElementById('skor').textContent=`Benar ${s} dari ${lkpd.length}`;
};