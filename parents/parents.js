'use strict';
/* SANOR QUEST · parent report. Reads this device's progress (SanorProfile, the class record and the review cards)
 * and shows it as a printable report. Nothing is sent anywhere: the data never leaves the device. */
(()=>{
const P=window.SanorProfile,SQ=window.SQContent,$=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=k=>{try{return JSON.parse(localStorage.getItem(k));}catch{return null;}};
const date=iso=>iso?new Date(iso).toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'numeric'}):'';
$('today').textContent='· '+new Date().toLocaleDateString('th-TH',{day:'numeric',month:'long',year:'numeric'});
const p=P.get(),me=read('sanor-class-v1'),srs=read('sanor-srs-v1');
const missions=Object.entries(SQ.worlds).sort(([,a],[,b])=>a.no.localeCompare(b.no)).map(([id,w])=>({id,w,list:w.missionOrder.map(m=>w.missions.find(x=>x.id===m)).filter(m=>m&&!m.fallback)}));
const done=missions.reduce((n,x)=>n+x.list.filter(m=>P.activity(x.id,m.id).done).length,0),total=missions.reduce((n,x)=>n+x.list.length,0);
const played=Object.keys(p.maps).length>0||p.tests.pre;
if(!played){$('report').innerHTML='<div class="empty-report"><p><b>ยังไม่พบข้อมูลการเล่นในเครื่องนี้</b></p><p>รายงานอ่านจากเครื่องที่ลูกใช้เล่น ให้เปิดหน้านี้บนมือถือหรือเบราว์เซอร์เดียวกับที่ลูกเล่น SANOR QUEST หรือให้ลูกกด “Report for parents” ใน My passport</p><a class="button" href="../">ไปหน้าแรกของเกม</a></div>';return;}
const L=P.LEVELS[P.level()]||P.LEVELS.starter,sp=P.speechStats(),words=srs&&srs.cards?Object.keys(srs.cards).length:0;
const test=k=>{const t=P.test(k);return t?`${t.score} / ${t.total} (${Math.round(100*t.score/t.total)}%) · ${date(t.at)}`:'ยังไม่ได้ทำ';};
const stamps=Object.keys(p.maps).reduce((n,id)=>n+P.stamps(id).length,0);
$('report').innerHTML=`
<table><tbody>
<tr><th scope="row">ชื่อเล่นในเกม</th><td>${esc(p.name||(me&&me.nickname)||'–')}</td></tr>
<tr><th scope="row">ห้องเรียน</th><td>${me?esc(me.className)+' · เลขที่ '+esc(me.number):'ยังไม่ได้เข้าห้องเรียน (เล่นแบบไม่เข้าห้อง)'}</td></tr>
<tr><th scope="row">ระดับตัวช่วยภาษาไทย</th><td>${esc(L.icon+' '+L.en+' · '+L.th)}</td></tr>
</tbody></table>
<div class="kpis">
<div><strong>${done} / ${total}</strong><span>ภารกิจที่จบ</span></div>
<div><strong>${P.totalXp()}</strong><span>XP สะสม</span></div>
<div><strong>${stamps}</strong><span>แสตมป์ในพาสปอร์ต</span></div>
<div><strong>${sp.spoken}</strong><span>งานพูดที่พูดแล้ว</span></div>
<div><strong>${words}</strong><span>คำศัพท์ในระบบทบทวน</span></div>
</div>
<h2>แบบทดสอบ</h2>
<table><tbody><tr><th scope="row">ก่อนเรียน (Pre-test)</th><td>${test('pre')}</td></tr><tr><th scope="row">หลังเรียน (Post-test)</th><td>${test('post')}</td></tr></tbody></table>
<h2>ภารกิจในแต่ละโลก</h2>
<div class="table-wrap"><table><thead><tr><th scope="col">โลก</th><th scope="col">ภารกิจ</th><th scope="col">สถานะ</th></tr></thead><tbody>
${missions.map(x=>x.list.map((m,i)=>{const a=P.activity(x.id,m.id);return`<tr>${i?'':`<td rowspan="${x.list.length}"><b>${x.w.no}</b> ${esc(x.w.title.en)}<br><small>${esc(x.w.title.th)}</small></td>`}<td>${esc(m.title.en)}<br><small>${esc(m.title.th)}</small></td><td class="${a.done?'done':'todo'}">${a.done?'✓ จบแล้ว · '+date(a.at):a.xp?'กำลังเล่น':'ยังไม่เริ่ม'}</td></tr>`;}).join('')).join('')}
</tbody></table></div>`;
})();
