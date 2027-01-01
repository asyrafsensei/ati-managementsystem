/* ===== Kelas Matematik (USAS, Jumaat 8:15-9:15 malam) ===== */
KL.USAS='USAS (Jumaat, 8:15-9:15 malam)';
WK.push({k:'USAS',c:'#0f766e'});
const hariKelas=wd=>wd>=1&&wd<=5;

/* Program: Kelas 3M / Kelas Matematik */
function pOpt(p){return Object.keys(KL).filter(k=>(k==='USAS')===(p==='MT')).map(k=>`<option value="${k}">${esc(KL[k])}</option>`).join('')}
function pasangProgram(sel){
 const p=document.createElement('select');p.innerHTML='<option value="3M">Kelas 3M</option><option value="MT">Kelas Matematik</option>';
 const l=document.createElement('label');l.textContent='Pilih kelas';
 sel.previousElementSibling.before(l,p);sel.previousElementSibling.textContent='Sesi';
 const isi=()=>{sel.innerHTML=pOpt(p.value)};p.onchange=isi;isi();
 const f=sel.closest('form');if(f)f.addEventListener('reset',()=>setTimeout(isi))}
['rk','ck','ak'].forEach(id=>pasangProgram($(id)));
const tb0=tambahBaris;
tambahBaris=function(l,o){const L=$(l),n=L.children.length;tb0(l,o);if(L.children.length>n)pasangProgram(L.lastElementChild.querySelector('.exk'))};

/* Yuran */
JLBL.Matematik='Kelas Matematik';JLBL['Matematik+Registration']='Matematik + Pendaftaran';JLBL.RegistrationMT='Pendaftaran Matematik';
JENIS.push(['Matematik','Kelas Matematik','#0f766e'],['Matematik+Registration','Matematik + Pendaftaran','#314e9c']);
$('bj').insertAdjacentHTML('beforeend','<option value="RegistrationMT">Pendaftaran Matematik</option><option value="Matematik">Kelas Matematik (bulan/tahun)</option><option value="Matematik+Registration">Matematik + pendaftaran</option>');
$('ba').insertAdjacentHTML('afterbegin','<option value="10">RM10 (pendaftaran Matematik)</option><option value="60">RM60 (Matematik + pendaftaran)</option><option value="600">RM600 (Matematik setahun)</option>');
const HARGA={RegistrationMT:'10',Matematik:'50','Matematik+Registration':'60'};
const bj0=$('bj').onchange;
$('bj').onchange=()=>{bj0();const h=HARGA[$('bj').value];if(h)$('ba').value=h};
$('bj').addEventListener('change',()=>{if($('bj').value!=='RegistrationMT')return;
 const bb=$('bb'),bs=$('bs');bb.previousElementSibling.hidden=bb.hidden=true;bb.required=false;bb.value=ymdL(new Date()).slice(0,7);
 bs.value='1';bs.previousElementSibling.hidden=bs.hidden=true});

/* Pendaftaran Matematik tidak dikira sebagai yuran bulanan */
function denganReg(fn){return function(...a){
 const t=D.bayaran.filter(b=>b.jenis==='RegistrationMT');t.forEach(b=>b.jenis='Registration');
 try{return fn.apply(this,a)}finally{t.forEach(b=>b.jenis='RegistrationMT')}}}
peringatan=denganReg(peringatan);renderWDash=denganReg(renderWDash);

/* Bilangan sesi: 3M + Matematik direkod berasingan */
function sesiMT(){const m=D.murid.find(x=>x.id===+$('bm').value);if(m&&(m.kelas==='USAS'||m.kelas2==='USAS'))$('bs').value='1'}
$('bm').addEventListener('change',sesiMT);
const raMT=renderAll;renderAll=function(){raMT();if($('nw').hidden)sesiMT()};

/* Resit */
const dr0=dataResit;
dataResit=function(b){const d=dr0(b),j={Matematik:'KELAS MATEMATIK','Matematik+Registration':'KELAS MATEMATIK + PENDAFTARAN',RegistrationMT:'PENDAFTARAN MATEMATIK'}[b.jenis];
 if(j)d.untuk=b.jenis==='RegistrationMT'?j:j+(b.sesi?' · '+b.sesi+' SESI':'')+(b.bulan?' ('+BF[b.bulan-1]+' '+b.tahun+')':'');
 return d};
const rs0=resit;
resit=function(id){rs0(id);const b=D.bayaran.find(x=>x.id===id),e=document.querySelectorAll('#doc .rc .rr b')[2];if(b&&e)e.textContent=dataResit(b).untuk};

/* Kalendar, kehadiran dan dashboard: tambah hari Jumaat */
$('cxk').insertAdjacentHTML('beforeend','<label><input type="checkbox" value="USAS">USAS</label>');
$('hk').insertAdjacentHTML('beforeend',`<option value="USAS">${esc(KL.USAS)}</option>`);
calHTML=function(y,m,ed){
 const dim=new Date(y,m+1,0).getDate(),off=(new Date(y,m,1).getDay()+6)%7;
 let h=`<div style="overflow:auto"><table style="min-width:0;table-layout:fixed"><thead><tr>${HRI.map((d,i)=>`<th style="text-align:center;font-size:10px;color:#fff;background:${i<5?WK[i].c:'#8893b0'};padding:6px 2px">${d}${i<5?'<br>'+WK[i].k:''}</th>`).join('')}</tr></thead><tbody>`;
 let d=1-off;
 for(let r=0;r<6&&d<=dim;r++){h+='<tr>';for(let c=0;c<7;c++,d++){
  if(d<1||d>dim){h+='<td></td>';continue}
  const ds=`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`,e=KAL.find(x=>x.tarikh===ds);
  let bg='#fff',tx='',col='#24345a';
  if(e){bg=JC[e.jenis];col='#fff';tx=esc(e.catatan||LB[e.jenis])}else if(c<5){bg=WK[c].c+'22';tx=WK[c].k}
  h+=`<td ${ed?`onclick="pilihHari('${ds}')"`:''} style="background:${bg};color:${col};height:60px;vertical-align:top;font-size:9px;word-break:break-word;padding:3px;border:${ed&&kSel===ds?'2px solid #142d65':'1px solid #eee'}"><b style="font-size:13px">${d}</b><div>${tx}</div></td>`}
  h+='</tr>'}
 return h+'</tbody></table></div>'};
sasarE=function(e){const semua=WK.map(w=>w.k);if(e.kelas){const a=e.kelas.split(',').filter(Boolean);if(a.length)return a}
 const wd=new Date(e.tarikh+'T00:00:00').getDay(),ct=(e.catatan||'').toUpperCase(),hari=hariKelas(wd)?[WK[wd-1].k]:semua;
 const dalam=e.jenis==='gabung'?semua.filter(k=>ct.includes(k.toUpperCase())):[];
 return e.jenis==='acara'?semua:dalam.length?dalam:hari};
const msg0=msgE;
msgE=function(e){const m=msg0(e),s=sasarE(e);
 if(s.length===4&&WK.length===5)m.teks=m.teks.replace('Semua kelas','Kelas '+s.join(' + ')).replace('semua kelas',s.join(' + '));
 if(s.length===5)m.teks=m.teks.replace('Kelas '+s.join(' + '),'Semua kelas').replace(s.join(' + '),'semua kelas');
 if(s.includes('USAS'))m.teks=m.teks.replace(', 8-9 malam','');
 return m};
const ph0=pilihHari;
pilihHari=function(ds){ph0(ds);if(!KAL.find(x=>x.tarikh===ds)&&new Date(ds+'T00:00:00').getDay()===5)document.querySelector('#cxk input[value=USAS]').checked=true};
const bh0=bukaHadir;
bukaHadir=async function(){const baru=!$('hd').value;await bh0();if(baru&&new Date().getDay()===5){$('hk').value='USAS';muatHadir()}};
const da0=dashAdmin;
dashAdmin=function(c){let h=da0(c);const ds=ymdL(c.n);
 if(c.n.getDay()===5&&!KAL.find(x=>x.tarikh===ds)){const n=c.aktif.filter(m=>m.kelas==='USAS'||m.kelas2==='USAS').length,r=KH.some(x=>x.tarikh===ds&&x.kelas==='USAS');
  h=h.replace('Tiada kelas biasa hari ini.',`Kelas hari ini: <b>USAS</b> (${n} murid). Kehadiran ${r?'sudah':'belum'} direkod.`)}
 return h};
const rd0=denganReg(renderDash);
renderDash=function(){rd0();
 document.querySelectorAll('#db div[style*="min-width:74px"]').forEach((el,i)=>{const d=new Date();d.setDate(d.getDate()+i);
  if(d.getDay()===5&&!KAL.find(x=>x.tarikh===ymdL(d))){el.style.background='#0f766e';el.style.color='#fff';el.lastElementChild.textContent='USAS'}})};

/* Teks maklumat */
document.querySelectorAll('#s-c p, #s-w p').forEach(p=>{
 p.innerHTML=p.innerHTML.replace('Khamis UiTM)','Khamis UiTM, Jumaat USAS)').replace('Khamis UiTM (8-9 malam)','Khamis UiTM (8-9 malam) · Jumaat USAS (8:15-9:15 malam)');
 if(p.textContent.startsWith('Registration RM20'))p.innerHTML+='<br>Pendaftaran Matematik (RM10) · Bulanan Matematik (RM50)'});

/* QR bayaran baharu (DuitNow) */
(function(){const q=document.querySelector('img[alt="QR bayaran"]');if(!q)return;
 q.src='qr-ati.jpg?v=2';
 const h=q.parentElement.querySelector('h2');if(h)h.textContent='Bayar melalui DuitNow QR'})();
