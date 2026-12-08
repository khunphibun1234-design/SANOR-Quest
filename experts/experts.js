'use strict';
/* SANOR QUEST · content review for experts. Renders every mission from content/content.js (what students really see)
 * as printable tables with a comment column. The pre/post tests contain the answer key, so they are shown only
 * to a signed-in teacher or admin, who prints them as PDF for the experts. */
(()=>{
const C=window.SQContent,B=window.SQBackend,$=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const en=o=>o==null?'':typeof o==='string'?o:o.en||'';
const tx=o=>{if(o==null)return'';const e=esc(en(o)),th=typeof o==='object'&&o.th?`<span class="th" lang="th">${esc(o.th)}</span>`:'';return e+th;};
const KIND={choice:'เลือกคำตอบ',order:'เรียงคำ',listen:'ฟังแล้วเลือก',tap:'แตะสิ่งของ',transfer:'ประยุกต์ใช้'};
const choices=(list,answer)=>list&&list.length?`<ul class="ch">${list.map((c,i)=>`<li${i===answer?' class="ok"':''}>${i===answer?'✓ ':''}${esc(en(c))}</li>`).join('')}</ul>`:'';
const note='<td class="note"></td>';
const missionsOf=w=>w.missionOrder.map(id=>w.missions.find(m=>m.id===id)).concat(w.missions.filter(m=>!w.missionOrder.includes(m.id))).filter(Boolean);

function qRows(qs){return qs.map((q,i)=>{const ans=q.kind==='order'?`<ul class="ch"><li class="ok">✓ ${esc(en(q.answerText))}</li></ul><small>คำที่ให้เรียง: ${esc((q.tokens||[]).join(' / '))}</small>`:choices(q.choices,q.answer);
 return`<tr><td class="n">${i+1}</td><td><span class="kind">${KIND[q.kind]||esc(q.kind||'')}</span>${q.speaker?`<br><b>${esc(q.speaker)}:</b> `:'<br>'}${tx(q.line)}</td><td>${tx(q.prompt)}</td><td>${ans}</td><td>${q.hint?'<b>คำใบ้</b> '+tx(q.hint):''}${q.why?'<br><b>เหตุผล</b> '+tx(q.why):''}${q.reply?'<br><b>ตอบกลับ</b> '+tx(q.reply):''}</td>${note}</tr>`;}).join('');}
const qTable=(title,qs)=>qs.length?`<h3>${title} (${qs.length} ข้อ)</h3><div class="table-wrap"><table><thead><tr><th>#</th><th>บทพูด</th><th>คำสั่ง</th><th>ตัวเลือก / เฉลย</th><th>คำใบ้ · เหตุผล</th><th>ความเห็น</th></tr></thead><tbody>${qRows(qs)}</tbody></table></div>`:'';
const simple=(title,head,rows)=>rows.length?`<h3>${title}</h3><div class="table-wrap"><table><thead><tr><th>#</th>${head.map(h=>`<th>${h}</th>`).join('')}<th>ความเห็น</th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td class="n">${i+1}</td>${r.map(c=>`<td>${c}</td>`).join('')}${note}</tr>`).join('')}</tbody></table></div>`:'';

function mission(wid,m){
 let h=`<section class="mission"><h2>Map ${C.worlds[wid].no} · ${tx(m.title)}${m.fallback?' <small>(แบบฝึก 2D สำรอง)</small>':''}</h2>${m.summary?`<p class="sum">${tx(m.summary)}</p>`:''}`;
 if(m.type==='tap3d'){
  h+=simple('หาสิ่งของในฉาก (แตะ)',['ประโยค','คำ / ตัวเลือก','คำใบ้'],(m.items||[]).map(it=>[tx(it.line),choices(it.choices,(it.choices||[]).indexOf(it.word)),tx(it.hint)]));
  if(m.transfer)h+=qTable('ประยุกต์ใช้: '+esc(en(m.transfer.title)),[{...m.transfer,kind:'transfer'}]);
  if(m.speak)h+=simple('งานพูด',['คำสั่ง','ประโยคเป้าหมาย'],[].concat(m.speak).map(s=>[tx(s.prompt),tx(s.target)]));
 }else h+=qTable('คำถามในเรื่อง',Object.values(m.questions||{}));
 h+=simple('งานพูด (ฟังแล้วพูดตาม)',['ประโยค'],(m.speaking||[]).map(s=>[tx(s)]));
 h+=simple('คำศัพท์',['คำ','ประโยคตัวอย่าง'],(m.vocabulary||[]).map(v=>[esc(v.label||v.word),tx(v.example)]));
 if(m.card&&m.card.fields)h+=`<p><b>งานเขียนท้ายภารกิจ:</b> ${tx(m.card.intro)}</p>`+simple('การ์ดเขียน',['หัวข้อ','ตัวอย่าง','คำแนะนำ'],m.card.fields.map(f=>[tx(f.label),tx(f.example),tx(f.help)]));
 return h+'</section>';}

function world(wid){const w=C.worlds[wid];return`<h2>Map ${w.no} · ${tx(w.title)} <small>· CEFR ${esc(w.cefr)}</small></h2>`+missionsOf(w).map(m=>mission(wid,m)).join('');}
function words(){const list=C.words||[];return`<h2>คลังคำศัพท์ทบทวนประจำวัน (${list.length} คำ)</h2>`+simple('',['คำ','ความหมาย','ประโยคตัวอย่าง','CEFR · หัวข้อ · โลก'],list.map(w=>[`<b>${esc(w.en)}</b>`,esc(w.th),tx(w.example),esc([w.cefr,w.topic,(w.worlds||[]).join(', ')].filter(Boolean).join(' · '))]));}
function tests(){
 if(!B.teacher.session())return`<div class="gate"><p><b>ข้อสอบก่อน/หลังเรียนมีเฉลย จึงไม่แสดงต่อสาธารณะ</b></p><p>ครูหรือแอดมิน: เข้าสู่ระบบที่ <a href="../teacher/">แดชบอร์ดครู</a> แล้วกลับมาที่หน้านี้ เลือก “ข้อสอบ + แบบประเมิน IOC” แล้วพิมพ์เป็น PDF ส่งให้ผู้เชี่ยวชาญ</p></div>`;
 const T=C.tests;let h=`<h2>${esc(en(T.title)||'แบบทดสอบก่อน/หลังเรียน')} · แบบประเมินความสอดคล้อง (IOC)</h2>
 <p>สำหรับผู้เชี่ยวชาญแต่ละท่าน: พิจารณาว่าข้อสอบแต่ละข้อวัดตรงกับจุดประสงค์ (คำศัพท์/ภาษาในโลกที่ระบุ ระดับ CEFR A1–A2) หรือไม่ แล้วทำเครื่องหมาย ✓ <b>+1</b> = สอดคล้อง · <b>0</b> = ไม่แน่ใจ · <b>−1</b> = ไม่สอดคล้อง · เกณฑ์: ข้อที่มีค่า IOC ≥ 0.50 ใช้ได้ (IOC = ผลรวมคะแนน ÷ จำนวนผู้เชี่ยวชาญ)</p>
 <p class="meta">${T.minutes} นาที · ชุดก่อนเรียน (A) และหลังเรียน (B) เป็นคู่ขนาน ข้อของชุด B ระบุข้อคู่ของชุด A ในคอลัมน์ “คู่กับ”</p>`;
 for(const [k,label] of [['pre','ชุด A · ก่อนเรียน'],['post','ชุด B · หลังเรียน']]){const F=T.forms[k];if(!F)continue;h+=`<h2>${label}</h2>`;let n=0;
  for(const p of F.parts){h+=`<h3>${tx(p.title)}</h3><p>${tx(p.instruction)}</p>${p.passage?`<div class="box">${tx(p.passage)}</div>`:''}
   <div class="table-wrap"><table class="ioc"><thead><tr><th>ข้อ</th><th>คำถาม</th><th>ตัวเลือก / เฉลย</th><th>โลก</th>${k==='post'?'<th>คู่กับ</th>':''}<th>+1</th><th>0</th><th>−1</th><th>ความเห็น</th></tr></thead><tbody>
   ${p.items.map(it=>`<tr><td>${++n}<br><small>${esc(it.id)}</small></td><td>${tx(it.prompt)}</td><td>${choices(it.choices,it.answer)}</td><td>${it.map&&C.worlds[it.map]?'Map '+esc(C.worlds[it.map].no):esc(it.map||'')}</td>${k==='post'?`<td>${esc(it.pair||'')}</td>`:''}<td></td><td></td><td></td>${note}</tr>`).join('')}</tbody></table></div>`;}}
 return h;}

const byNo=Object.keys(C.worlds).sort((a,b)=>C.worlds[a].no.localeCompare(C.worlds[b].no));   // map-number order
const parts=[...byNo.map(id=>[id,'Map '+C.worlds[id].no+' · '+en(C.worlds[id].title)]),['words','คลังคำศัพท์ทบทวนประจำวัน'],['tests','ข้อสอบก่อน/หลังเรียน + แบบประเมิน IOC (ครู/แอดมิน)'],['all','ทุกโลก (พิมพ์ทั้งชุด)']];
$('part').innerHTML=parts.map(([v,l])=>`<option value="${v}">${esc(l)}</option>`).join('');
function show(){const v=$('part').value;history.replaceState(null,'','#'+v);
 $('out').innerHTML=v==='tests'?tests():v==='words'?words():v==='all'?byNo.map(world).join(''):world(v);}
$('part').value=parts.some(p=>p[0]===location.hash.slice(1))?location.hash.slice(1):'01';
$('part').onchange=show;addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(parts.some(p=>p[0]===h)&&h!==$('part').value){$('part').value=h;show();}});$('showTh').onchange=e=>document.body.classList.toggle('hide-th',!e.target.checked);show();
})();
