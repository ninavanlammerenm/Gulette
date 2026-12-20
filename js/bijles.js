// ══════════════════════════════════════════════════════
// BIJLES — eigen woorden/zinnen + aantekeningen per bijles
// S.bijles = [{id, date, title, notes, items:[{id, section, hz, tr, nl, note}]}]
// Bijleswoorden staan LOS van de lessen: eigen voortgang in S.bvocab
// (sleutel = Hazaragi-tekst). Ze doen wel mee in de dagelijkse herhaling,
// en hebben daarnaast een eigen bijles-herhaling.
// Vooraf ingeladen bijlessen (uit de PDF's) staan in js/bijlesdata.js.
// ══════════════════════════════════════════════════════
let _bjOpen=null; // id van de bijles die openstaat

function _bjList(){ if(!Array.isArray(S.bijles)) S.bijles=[]; return S.bijles; }
function _bjStore(){ if(!S.bvocab) S.bvocab={}; return S.bvocab; }
function _bjId(){ return Date.now().toString(36)+Math.random().toString(36).slice(2,6); }
function _bjEsc(s){ return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
// Quotes/backslashes breken de onclick- en data-attributen in de oefeningen
function _bjClean(s){ return String(s||'').replace(/["\\<>]/g,'').replace(/\s+/g,' ').trim(); }
function _bjDate(iso){
  if(!iso) return '';
  const d=new Date(iso+'T12:00:00');
  return isNaN(d)?iso:d.toLocaleDateString('nl-NL',{day:'numeric',month:'long',year:'numeric'});
}
// Schrift in de Bijles-tab: 'both' (Dari + Latijns), 'dari' of 'roman'
function _bjScript(){ return ['dari','roman','both'].includes(S.bjScript)?S.bjScript:'both'; }
function bjToggleDaily(){
  S.bjInDaily=!bjInDaily(); save(); renderBijles();
  showToast(bjInDaily()?'Bijleswoorden doen nu ook mee in de dagelijkse herhaling':'Dagelijkse herhaling en bijles-herhaling zijn nu los');
}
function bjSetScript(m){ S.bjScript=m; save(); renderBijles(); }
function _bjScriptBar(){
  const m=_bjScript();
  const b=(k,l)=>`<button class="fc${m===k?' on':''}" onclick="bjSetScript('${k}')">${l}</button>`;
  return `<div class="bj-script-bar"><span class="bj-script-lbl">Schrift</span>${b('dari','دری Dari')}${b('roman','Roman')}${b('both','Beide')}</div>`;
}
// Hoofdtekst + onderregel van een item, afhankelijk van de schriftkeuze
function _bjItemText(it){
  const m=_bjScript();
  if(m==='roman') return {main:'',sub:`<div class="bj-item-rm">${_bjEsc(it.tr||it.hz)}</div>`};
  if(m==='dari') return {main:`<div class="bj-item-hz">${_bjEsc(it.hz)}</div>`,sub:it.tr?`<div class="wc-pron">${_bjEsc(it.tr)}</div>`:''};
  return {main:`<div class="bj-item-hz">${_bjEsc(it.hz)}</div>`,sub:it.tr?`<div class="bj-roman">${_bjEsc(it.tr)}</div>`:''};
}
function _bjPreview(l){
  const roman=_bjScript()==='roman';
  return `<div class="${roman?'bj-card-rm':'bj-card-hz'}">${l.items.slice(0,4).map(i=>_bjEsc(roman?(i.tr||i.hz):i.hz)).join(' · ')}</div>`;
}

function _bjFind(id){ return _bjList().find(l=>l.id===id); }
function _bjAllItems(){ return _bjList().flatMap(l=>l.items); }

// ── Koppeling met S.bvocab ──
function _bjAddVocab(it){
  const st=_bjStore();
  if(st[it.hz]) return; // zelfde tekst staat al in een andere bijles — voortgang delen
  st[it.hz]={id:'bijles_'+it.id,nl:it.nl,tr:it.tr||'',tag:'',mastery:0,masteryLevel:1,nr:null,errors:0,firstSeen:null,typeCorrect:0,typeLast5:[],mcCorrect:0};
}
function _bjHzInUse(hz,exceptItem){ return _bjAllItems().some(i=>i!==exceptItem&&i.hz===hz); }
function _bjUpdateVocab(it,oldHz){
  const st=_bjStore();
  if(oldHz!==it.hz && st[oldHz]){
    // Tekst aangepast: voortgang verhuist mee naar de nieuwe tekst
    if(!st[it.hz]) st[it.hz]=st[oldHz];
    if(!_bjHzInUse(oldHz,it)) delete st[oldHz];
  }
  if(!st[it.hz]) _bjAddVocab(it);
  st[it.hz].nl=it.nl; st[it.hz].tr=it.tr||'';
}
function _bjRemoveVocab(it){ if(!_bjHzInUse(it.hz,it)) delete _bjStore()[it.hz]; }

// ── Migratie + vooraf ingeladen bijlessen ──
function seedBijles(){
  let changed=false;
  const st=_bjStore();
  // Oude versie zette bijleswoorden in S.vocab — verhuizen naar S.bvocab
  for(const [hz,v] of Object.entries(S.vocab||{})){
    if(v&&typeof v.id==='string'&&v.id.startsWith('bijles_')){
      if(!st[hz]) st[hz]=v;
      delete S.vocab[hz];
      changed=true;
    }
  }
  // Stappen-systeem: items met voortgang gelden als al geleerd (intro)
  for(const v of Object.values(st)){
    if(v&&v.intro===undefined){ v.intro=(v.masteryLevel||1)>1||(v.mcCorrect||0)>0||(v.typeCorrect||0)>0||(v.errors||0)>0; changed=true; }
  }
  // Eenmalig: nog niet geoefende items hadden de toevoegdatum als 'eerst gezien' — weghalen
  if(!S.bjFirstSeenFix){
    for(const v of Object.values(st)){ if(v&&!v.intro) v.firstSeen=null; }
    S.bjFirstSeenFix=true; changed=true;
  }
  if(!Array.isArray(S.bijlesSeeded)) S.bijlesSeeded=[];
  (typeof BIJLES_PRESET!=='undefined'?BIJLES_PRESET:[]).forEach(p=>{
    let l=_bjFind(p.id);
    if(!l){
      if(S.bijlesSeeded.includes(p.id)) return; // door gebruiker verwijderd
      l={id:p.id,title:p.title,date:p.date,notes:p.notes||'',items:[],removed:[],preset:{title:p.title,date:p.date,notes:p.notes||''}};
      _bjList().push(l);
      S.bijlesSeeded.push(p.id);
      changed=true;
    }
    // Velden die de gebruiker niet zelf heeft aangepast volgen de preset
    if(l.preset){
      ['title','date','notes'].forEach(f=>{
        const nv=p[f]||'';
        if(l.preset[f]!==nv){ if(l[f]===l.preset[f]) l[f]=nv; l.preset[f]=nv; changed=true; }
      });
    }
    if(!l.removed) l.removed=[];
    // Uitgefaseerde items (BIJLES_RETIRED) weghalen, ook als ze al in je bijles stonden
    (typeof BIJLES_RETIRED!=='undefined'?BIJLES_RETIRED:[]).forEach(rid=>{
      const it=l.items.find(i=>i.id===rid); if(!it) return;
      l.items=l.items.filter(i=>i!==it);
      if(!l.removed.includes(rid)) l.removed.push(rid);
      _bjRemoveVocab(it); changed=true;
    });
    p.items.forEach((pi,idx)=>{
      let it=l.items.find(i=>i.id===pi.id);
      if(!it){
        if(l.removed.includes(pi.id)) return;
        it={id:pi.id,section:pi.section||'',hz:pi.hz,tr:pi.tr||'',nl:pi.nl,note:pi.note||'',preset:{hz:pi.hz,tr:pi.tr||'',nl:pi.nl,note:pi.note||''}};
        const after=idx>0?l.items.findIndex(i=>i.id===p.items[idx-1].id):-1;
        l.items.splice(after+1,0,it);
        _bjAddVocab(it);
        changed=true;
        return;
      }
      it.section=pi.section||'';
      if(!it.preset) return;
      const oldHz=it.hz;
      let touched=false;
      ['hz','tr','nl','note'].forEach(f=>{
        const nv=pi[f]||'';
        if(it.preset[f]!==nv){ if(it[f]===it.preset[f]) it[f]=nv; it.preset[f]=nv; touched=true; }
      });
      if(touched){ _bjUpdateVocab(it,oldHz); changed=true; }
    });
  });
  if(changed) save();
}

// ── Stappen: eerst woorden, dan zinnen ──
// Woorden = items van 1-2 woorden; zinnen = 3+ woorden. Zinnen van een les gaan
// pas mee in de (nieuwe) oefenstof als je 70% van de woorden van die les herkent.
// Drempel en tempo passen zich aan (zie ZELFLEREND hieronder)
let _bjTab='words';
function _bjIsSentence(it){ return it.hz.trim().split(/\s+/).length>=3; }
function _bjKnown(v){ return !!v && (v.masteryLevel||1)>=2; }
function _bjIntro(v){ return !!v && v.intro===true; }
function _bjLessonStats(l){
  const st=_bjStore();
  const words=l.items.filter(i=>!_bjIsSentence(i)), sents=l.items.filter(_bjIsSentence);
  const wk=words.filter(i=>_bjKnown(st[i.hz])).length;
  const sk=sents.filter(i=>_bjKnown(st[i.hz])).length;
  const th=_bjUnlock();
  const unlocked=!words.length||wk/words.length>=th;
  const needed=Math.max(0,Math.ceil(words.length*th)-wk);
  // Gemasterd: elk woord en elke zin minstens op niveau 4 (groen). Blijft gewoon in de herhaling.
  const mk=l.items.filter(i=>st[i.hz]&&(st[i.hz].masteryLevel||1)>=4).length;
  const mastered=l.items.length>0&&mk===l.items.length;
  return {words,sents,wk,sk,unlocked,needed,mk,mastered};
}
function _bjLessonsOrdered(){ return [..._bjList()].sort((a,b)=>(a.date||'').localeCompare(b.date||'')); }
// Nieuwe stof die nu aan de beurt is: oudste les eerst, woorden voor zinnen
function _bjNewCandidates(lessons){
  const st=_bjStore(), seen=new Set(), out=[];
  lessons.forEach(l=>{
    const s=_bjLessonStats(l);
    const add=it=>{ const v=st[it.hz]; if(!v||_bjIntro(v)||_bjSnoozed(v)||seen.has(it.hz))return; seen.add(it.hz); out.push(it.hz); };
    s.words.forEach(add);
    if(s.unlocked) s.sents.forEach(add);
  });
  return out;
}
// Alleen wat je al eens geleerd hebt telt als 'te herhalen'
function _bjDueKeys(lessons){
  const st=_bjStore();
  return [...new Set(lessons.flatMap(l=>l.items.map(i=>i.hz)))].filter(hz=>_bjIntro(st[hz])&&isDue(st[hz])&&!_bjSnoozed(st[hz]));
}
function _bjSnoozed(v){ return !!v&&v.snooze&&v.snooze>Date.now(); }
const BJ_COOLDOWN=8*3600e3, BJ_MAX_HARD=3, BJ_MAX_SENT=5;
// Kies wat aan de beurt is, met afwisseling: niet steeds dezelfde lastige zinnen
function _bjPickDue(keys,max){
  const st=_bjStore(), now=Date.now();
  let pool=keys.filter(hz=>st[hz]&&!_bjSnoozed(st[hz]));
  // Afkoelen: wat je de afgelopen 8 uur hebt gezien, komt pas terug als er te weinig anders is
  const rested=pool.filter(hz=>!st[hz].seenAt||now-st[hz].seenAt>BJ_COOLDOWN);
  if(rested.length>=Math.min(8,pool.length)) pool=rested;
  const out=[]; let hard=0, sent=0;
  for(const hz of _bjByPriority(pool)){
    if(out.length>=max) break;
    const isS=hz.trim().split(/\s+/).length>=3, isH=_bjDiff(st[hz])>=0.45;
    if(isS&&sent>=BJ_MAX_SENT) continue;
    if(isH&&hard>=BJ_MAX_HARD) continue;
    out.push(hz); if(isS) sent++; if(isH) hard++;
  }
  return out;
}
function _bjBar(n,t){ const p=t?Math.round(n/t*100):0; return `<div class="bj-bar"><div class="bj-bar-fill" style="width:${p}%"></div></div>`; }

// ── Vragen voor de docent ──
function _bjDocentList(){
  const st=S.bjDocent||(S.bjDocent={});
  const lesNo={}; _bjLessonsOrdered().forEach((l,i)=>lesNo[l.id]=i+1);
  const out=(typeof BJ_DOCENT_Q!=='undefined'?BJ_DOCENT_Q:[]).map(x=>({id:x.id,les:x.les,q:x.q}));
  _bjList().forEach(l=>l.items.forEach(it=>{
    if(it.note&&/vraag na|vraag of|controleer/i.test(it.note)) out.push({id:'n_'+it.id,les:l.id,q:`${it.tr||it.hz} (${it.nl}): ${it.note}`});
  }));
  (S.bjMy||[]).filter(m=>!m.checked).forEach(m=>out.push({id:'my_'+m.id,les:'',q:`Klopt mijn zin met ${m.word} (${m.nl})? ${m.text}`}));
  return out.map(x=>({...x,no:lesNo[x.les]||0,done:!!(st[x.id]&&st[x.id].done),ans:(st[x.id]&&st[x.id].ans)||''}))
    .sort((a,b)=>(a.done-b.done)||(a.no-b.no));
}
function bjDocentOpenCount(){ return _bjDocentList().filter(x=>!x.done).length; }
function bjOpenDocent(){ bjOpenLesson('__docent'); }
function bjDocentToggle(id){ if(id.startsWith('my_')) return bjMyToggle(id.slice(3)); const st=S.bjDocent||(S.bjDocent={}); st[id]=st[id]||{}; st[id].done=!st[id].done; save(); renderBijles(); }
function bjDocentAns(id,val){
  if(id.startsWith('my_')){ bjMyCorr(id.slice(3),val); return; }
  const st=S.bjDocent||(S.bjDocent={}); st[id]=st[id]||{}; st[id].ans=val; if(val.trim()) st[id].done=true; save();
}
function bjDocentCopy(){
  const txt=_bjDocentList().filter(x=>x.ans).map(x=>`${x.no?'Les '+x.no+': ':''}${x.q}\n→ ${x.ans}`).join('\n\n');
  if(!txt){ showToast('Nog geen antwoorden ingevuld'); return; }
  (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>showToast('Gekopieerd — plak het in de chat met Claude'),()=>showToast('Kopiëren lukt niet op dit toestel'));
}
function renderDocent(){
  const wrap=document.getElementById('bj-content');
  document.getElementById('bj-sub').textContent='Om na te vragen tijdens je bijles';
  const list=_bjDocentList(), open=list.filter(x=>!x.done), done=list.filter(x=>x.done);
  const row=x=>`<div class="bj-dq${x.done?' done':''}">
      <button class="bj-dq-check" onclick="bjDocentToggle('${x.id}')">${x.done?'✓':''}</button>
      <div class="bj-dq-body">
        ${x.no?`<div class="bj-dq-les">Les ${x.no}</div>`:''}
        <div class="bj-dq-q">${_bjEsc(x.q)}</div>
        <input class="bj-dq-ans" placeholder="Antwoord van je docent…" value="${_bjEsc(x.ans)}" onchange="bjDocentAns('${x.id}',this.value)">
      </div>
    </div>`;
  wrap.innerHTML=`<div class="bj-detail-top">
      <button class="btn-x" onclick="bjBack()">←</button>
      <div class="bj-detail-ttl">Vragen voor je docent</div>
    </div>
    <div class="bj-notes" style="margin-bottom:12px">Vink af wat je gevraagd hebt en schrijf het antwoord erbij. Met de knop onderaan kopieer je alle antwoorden, plak ze daarna in de chat, dan pas ik de app aan.</div>
    ${open.map(row).join('')||'<div class="bj-empty-sub" style="text-align:center;padding:16px">Alles gevraagd 🎉</div>'}
    ${done.length?`<details class="bj-dq-done"><summary>Gevraagd (${done.length})</summary>${done.map(row).join('')}</details>`:''}
    <button class="btn-home" style="margin-top:14px" onclick="bjDocentCopy()">📋 Kopieer antwoorden</button>`;
}

function renderBijles(){
  // Staat Thuis open (bijv. na een instelling wijzigen)? Dan Thuis bijwerken
  const _home=document.getElementById('screen-home');
  if(_home&&_home.classList.contains('active')&&typeof renderBjHome==='function') return renderBjHome();
  seedBijles();
  const wrap=document.getElementById('bj-content');
  if(!wrap) return;
  if(_bjOpen==='__docent') return renderDocent();
  if(_bjOpen==='__mijn') return renderMy();
  if(_bjOpen && _bjFind(_bjOpen)) return renderBijlesDetail();
  _bjOpen=null;
  const list=[..._bjList()].sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  const total=Object.keys(_bjStore()).length;
  document.getElementById('bj-sub').textContent=list.length?`${list.length} ${list.length===1?'bijles':'bijlessen'} · ${total} woorden en zinnen`:'Alles wat je op bijles leert';
  if(!list.length){
    wrap.innerHTML=`<div class="bj-empty">
      <div style="font-size:44px;margin-bottom:10px">📝</div>
      <div class="bj-empty-ttl">Nog geen bijles toegevoegd</div>
      <div class="bj-empty-sub">Maak na elke bijles een nieuwe les aan en zet erin wat je hebt geleerd: woorden, zinnen en aantekeningen.</div>
    </div>
    <button class="btn-home" onclick="bjEditLesson()">+ Nieuwe bijles</button>`;
    return;
  }
  const all=_bjLessonsOrdered();
  const due=_bjDueKeys(all).length, nw=Math.min(_bjNewPerSession(due),_bjNewCandidates(all).length);
  const starN=Object.values(_bjStore()).filter(v=>v&&v.star&&v.intro&&v.starDay!==_starToday()).length;
  const active=due||nw||starN;
  const hero=total?`<div class="review-hero${active?'':' done'}" style="margin:0 0 14px" onclick="${active?'bjStartReview()':"showToast('Alles herhaald — kom later terug')"}">
      <div class="rh-deco">📝</div>
      <div class="rh-title">Bijles-herhaling</div>
      <div class="rh-count">${due}</div>
      <div class="rh-label">te herhalen${nw?` · ${nw} nieuw`:''}</div>
      <div class="rh-btn">${active?'Begin →':'Alles herhaald ✓'}</div>
    </div>
    ${_bjInsightsCard()}
    <div class="bj-daily-row">
      <span>Ook in de dagelijkse herhaling</span>
      <button class="fc${bjInDaily()?' on':''}" onclick="bjToggleDaily()">${bjInDaily()?'Aan':'Uit'}</button>
    </div>
    <div class="bj-daily-row">
      <span>Oefenen in</span>
      <span style="display:flex;gap:6px">
        <button class="fc${_bjPracticeScript()==='dari'?' on':''}" onclick="bjSetPracticeScript('dari')">دری Dari</button>
        <button class="fc${_bjPracticeScript()==='roman'?' on':''}" onclick="bjSetPracticeScript('roman')">Roman</button>
      </span>
    </div>`:'';
  wrap.innerHTML=_bjScriptBar()+(_bjLessonSoon()?_bjPrepCard():'')+hero+(_bjLessonSoon()?'':_bjPrepCard())+_bjDayRow()+`<button class="btn-home" style="margin-bottom:14px" onclick="bjEditLesson()">+ Nieuwe bijles</button>`+
    list.map(l=>{
      const s=_bjLessonStats(l);
      return `<div class="bj-card${s.mastered?' bj-card-done':''}" onclick="bjOpenLesson('${l.id}')">
      <div class="bj-card-body">
        <div class="bj-card-ttl">${_bjEsc(l.title||'Bijles')}${s.mastered?' <span class="bj-done-badge">✓ Gemasterd</span>':''}</div>
        <div class="bj-card-meta">${_bjDate(l.date)}</div>
        <div class="bj-card-steps">
          <span>Woorden ${s.wk}/${s.words.length}${s.words.length&&s.unlocked?' ✓':''}</span>
          <span>${s.sents.length?(s.unlocked?`Zinnen ${s.sk}/${s.sents.length}`:'Zinnen 🔒'):''}</span>
        </div>
        ${_bjBar(s.wk+s.sk,l.items.length)}
      </div>
      <div class="bj-card-arr">${s.mastered?'<span class="bj-done-check">✓</span>':'→'}</div>
    </div>`;}).join('');
}

function bjOpenLesson(id){
  _bjOpen=id; _bjTab='words';
  if(!document.getElementById('screen-bijles').classList.contains('active')) navTo('bijles');
  else renderBijles();
  document.getElementById('screen-bijles').scrollTop=0; animIn(document.getElementById('bj-content'),'right');
}
// Terug uit een les: naar Thuis (daar staan nu je bijlessen)
function bjBack(){ _bjOpen=null; navTo('home',document.querySelector('.nb')); }
// Tik op de Bijles-knop onderin: altijd terug naar het bijles-overzicht
function bjTabTap(btn){ _bjOpen=null; navTo('bijles',btn); const sc=document.getElementById('screen-bijles'); if(sc) sc.scrollTop=0; }
function bjSetTab(t){ _bjTab=t; renderBijles(); }
function bjOpenFromWord(hz){
  const l=_bjList().find(x=>x.items.some(i=>i.hz===hz));
  const idx=_NAV.indexOf('bijles');
  _bjOpen=l?l.id:null;
  const it=l&&l.items.find(i=>i.hz===hz);
  _bjTab=it&&_bjIsSentence(it)?'sents':'words';
  navTo('bijles',document.querySelectorAll('.nb')[idx]);
}

// ── Detail van één bijles ──
function _bjItemRow(l,it,st){
  const v=st[it.hz];
  const m=v?(v.masteryLevel||1):1;
  const tx=_bjItemText(it);
  return `<div class="bj-item${_bjScript()==='roman'?' bj-item-roman':''}" onclick="bjEditItem('${l.id}','${it.id}')">
      ${tx.main}
      <div class="bj-item-info">
        ${tx.sub}
        <div class="wc-nl">${_bjEsc(it.nl)}</div>
        ${it.note?`<div class="bj-item-note">${_bjEsc(it.note)}</div>`:''}
      </div>
      <button class="wc-pin" title="Belangrijk: komt vaker terug" onclick="event.stopPropagation();bjToggleStar('${l.id}','${it.id}')">${v&&v.star?'★':'☆'}</button>
      <button class="spk-btn wc-spk" data-hz="${_bjEsc(it.hz)}" data-tr="${_bjEsc(it.tr)}" onclick="event.stopPropagation();speakHz(this.dataset.hz,this.dataset.tr)">🔊</button>
      <div class="m-pips">${masteryPips(m)}</div>
    </div>`;
}
function bjToggleStarHz(hz){
  const st=_bjStore(); if(!st[hz]) return;
  st[hz].star=!st[hz].star; save();
  showToast(st[hz].star?'★ Belangrijk: komt vaker terug':'Niet meer gemarkeerd');
  if(typeof renderVocab==='function') renderVocab();
}
function bjToggleStar(lid,iid){
  const l=_bjFind(lid), it=l&&l.items.find(i=>i.id===iid), st=_bjStore(); if(!it||!st[it.hz]) return;
  st[it.hz].star=!st[it.hz].star; save();
  showToast(st[it.hz].star?'★ Belangrijk: komt vaker terug':'Niet meer gemarkeerd');
  renderBijles();
}
// Belangrijke woorden: komen mee ongeacht niveau, maar elk woord hooguit één keer per dag
function _starToday(){ return new Date().toDateString(); }
function _bjStarKeys(lessons,exclude,max){
  const st=_bjStore(), ex=new Set(exclude), today=_starToday();
  const all=[...new Set(lessons.flatMap(l=>l.items.map(i=>i.hz)))].filter(hz=>st[hz]&&st[hz].star&&!ex.has(hz));
  const pick=shuffle(all.filter(hz=>st[hz].starDay!==today&&!(st[hz].seenAt&&new Date(st[hz].seenAt).toDateString()===today))).slice(0,max);
  pick.forEach(hz=>{ st[hz].starDay=today; });
  return pick;
}
function _bjItemList(l,items,st){
  let lastSec=null;
  return items.map(it=>{
    const sec=it.section||'';
    const head=sec!==lastSec&&sec?`<div class="gram-ch-label" style="padding:10px 2px 2px">${_bjEsc(sec)}</div>`:'';
    lastSec=sec;
    return head+_bjItemRow(l,it,st);
  }).join('');
}
function renderBijlesDetail(){
  const l=_bjFind(_bjOpen);
  const wrap=document.getElementById('bj-content');
  document.getElementById('bj-sub').textContent=_bjDate(l.date);
  const st=_bjStore();
  const s=_bjLessonStats(l);
  if(_bjTab==='notes'&&!l.notes) _bjTab='words';
  if(_bjTab==='sents'&&!s.sents.length) _bjTab='words';
  const qs=_bjQuestions(l.id);
  if(_bjTab==='qs'&&!qs.length) _bjTab='words';
  const due=_bjDueKeys([l]).length, nw=Math.min(_bjNewPerSession(due),_bjNewCandidates([l]).length);
  const tab=(k,lbl)=>`<button class="fc${_bjTab===k?' on':''}" onclick="bjSetTab('${k}')">${lbl}</button>`;
  let body='';
  if(_bjTab==='notes') body=`<div class="bj-notes">${_bjEsc(l.notes).replace(/\n/g,'<br>')}</div>`;
  else if(_bjTab==='qs') body=`<button class="btn-home" style="margin-bottom:12px" onclick="bjStartQuestions('${l.id}')">Beantwoord de vragen</button>
    <div class="bj-items">${qs.map(q=>`<div class="bj-item" style="cursor:default">
      ${_bjScript()==='roman'?'':`<div class="bj-item-hz">${_bjEsc(q.q)}</div>`}
      <div class="bj-item-info">${_bjScript()==='dari'?'':`<div class="${_bjScript()==='roman'?'bj-item-rm':'bj-roman'}">${_bjEsc(q.qtr)}</div>`}<div class="wc-nl">${_bjEsc(q.nl)}</div></div>
    </div>`).join('')}</div>`;
  else if(_bjTab==='sents') body=(s.unlocked?'':`<div class="bj-lock-note">🔒 De zinnen komen in je oefeningen zodra je ${Math.round(_bjUnlock()*100)}% van de woorden herkent — nog ${s.needed} ${s.needed===1?'woord':'woorden'}. Bekijken kan al wel.</div>`)
    +`<div class="bj-items">${_bjItemList(l,s.sents,st)}</div>`;
  else body=`<div class="bj-items">${_bjItemList(l,s.words,st)||'<div class="bj-empty-sub" style="text-align:center;padding:20px">Nog geen losse woorden. Tik op “+ Woord of zin”.</div>'}</div>`;
  wrap.innerHTML=`
    <div class="bj-detail-top">
      <button class="btn-x" onclick="bjBack()">←</button>
      <div class="bj-detail-ttl">${_bjEsc(l.title||'Bijles')}</div>
      <button class="gram-verb-btn" onclick="bjEditLesson('${l.id}')">Bewerk</button>
    </div>
    <div class="bj-steps">
      <div class="bj-step">
        <div class="bj-step-top"><b>Stap 1 · Woorden</b><span>${s.wk}/${s.words.length} herkend${s.words.length&&s.unlocked?' ✓':''}</span></div>
        ${_bjBar(s.wk,s.words.length)}
      </div>
      ${s.sents.length?`<div class="bj-step${s.unlocked?'':' locked'}">
        <div class="bj-step-top"><b>Stap 2 · Zinnen</b><span>${s.unlocked?`${s.sk}/${s.sents.length} geleerd`:`🔒 nog ${s.needed} ${s.needed===1?'woord':'woorden'}`}</span></div>
        ${_bjBar(s.unlocked?s.sk:0,s.sents.length)}
      </div>`:''}
      <div class="bj-step${s.mastered?' bj-step-done':''}">
        <div class="bj-step-top"><b>${s.mastered?'✓ Gemasterd':'Stap 3 · Masteren'}</b><span>${s.mk}/${l.items.length} groen</span></div>
        ${_bjBar(s.mk,l.items.length)}
        ${s.mastered?'<div class="bj-step-note">Je kent alles uit deze les. Af en toe komt het nog terug in de herhaling, zodat je het niet vergeet.</div>':''}
      </div>
    </div>
    ${l.items.length?`<button class="btn-home bj-practice-btn" onclick="bjPractice('${l.id}')">Oefenen${due||nw?` · ${due?due+' herhalen':''}${due&&nw?', ':''}${nw?nw+' nieuw':''}`:''}</button>
    <button class="bj-link-btn" onclick="bjPracticeAll('${l.id}')">Toch alles oefenen (ook zinnen)</button>`:''}
    ${_bjScriptBar()}
    <div class="bj-tabs">${tab('words',`Woorden (${s.words.length})`)}${s.sents.length?tab('sents',`Zinnen (${s.sents.length})`):''}${qs.length?tab('qs',`Vragen (${qs.length})`):''}${l.notes?tab('notes','Aantekeningen'):''}</div>
    ${body}
    <button class="bj-link-btn" style="margin-top:14px" onclick="bjEditItem('${l.id}')">+ Woord of zin toevoegen</button>`;
}

// ── Modals ──
function _bjModal(html){
  const bg=document.createElement('div');
  bg.className='modal-bg';
  const modal=document.createElement('div');
  modal.className='modal';
  modal.innerHTML='<div class="modal-drag"></div>'+html;
  bg.appendChild(modal);
  bg.addEventListener('click',e=>{if(e.target===bg)bg.remove();});
  document.body.appendChild(bg);
  return {bg,modal};
}

function bjEditLesson(id){
  const l=id?_bjFind(id):null;
  const today=new Date().toISOString().slice(0,10);
  const n=_bjList().length+1;
  const {bg,modal}=_bjModal(`
    <div class="bj-modal-ttl">${l?'Bijles bewerken':'Nieuwe bijles'}</div>
    <label class="bj-lbl">Titel / onderwerp</label>
    <input class="name-inp" id="bj-title" type="text" maxlength="60" placeholder="Bijv. Familie, of Les ${n}" value="${_bjEsc(l?l.title:'')}">
    <label class="bj-lbl">Datum</label>
    <input class="name-inp" id="bj-date" type="date" value="${l?l.date:today}">
    <label class="bj-lbl">Aantekeningen <small>(uitleg, grammatica, huiswerk…)</small></label>
    <textarea class="name-inp bj-ta" id="bj-notes" rows="4" placeholder="Wat heeft je docent uitgelegd?">${_bjEsc(l?l.notes:'')}</textarea>
    <div style="display:flex;gap:8px;margin-top:14px">
      <button class="btn-check" style="position:static;flex:1" id="bj-save">Opslaan</button>
      ${l?'<button class="btn-check" style="position:static;flex:0 0 auto;background:var(--rose-xl);color:var(--rose-d)" id="bj-del">Verwijder</button>':''}
    </div>`);
  modal.querySelector('#bj-save').addEventListener('click',()=>{
    const title=modal.querySelector('#bj-title').value.trim()||`Les ${n}`;
    const date=modal.querySelector('#bj-date').value||today;
    const notes=modal.querySelector('#bj-notes').value.trim();
    if(l){ l.title=title; l.date=date; l.notes=notes; }
    else { const nl={id:_bjId(),title,date,notes,items:[]}; _bjList().push(nl); _bjOpen=nl.id; }
    save(); bg.remove(); renderBijles();
  });
  if(l) modal.querySelector('#bj-del').addEventListener('click',()=>{
    if(!confirm(`“${l.title}” verwijderen? De ${l.items.length} woorden en zinnen en hun voortgang verdwijnen dan ook.`))return;
    const items=[...l.items];
    S.bijles=_bjList().filter(x=>x.id!==l.id);
    items.forEach(_bjRemoveVocab);
    _bjOpen=null; save(); bg.remove(); renderBijles();
  });
}

function bjEditItem(lessonId,itemId){
  const l=_bjFind(lessonId); if(!l)return;
  const it=itemId?l.items.find(i=>i.id===itemId):null;
  const {bg,modal}=_bjModal(`
    <div class="bj-modal-ttl">${it?'Bewerken':'Woord of zin toevoegen'}</div>
    <label class="bj-lbl">Afghaans (Hazaragi)</label>
    <input class="name-inp bj-hz-inp" id="bj-hz" type="text" dir="rtl" placeholder="مثلاً: سلام" value="${_bjEsc(it?it.hz:'')}">
    <label class="bj-lbl">Uitspraak <small>(optioneel)</small></label>
    <input class="name-inp" id="bj-tr" type="text" placeholder="Bijv. salaam" value="${_bjEsc(it?it.tr:'')}">
    <label class="bj-lbl">Nederlands</label>
    <input class="name-inp" id="bj-nl" type="text" placeholder="Bijv. hallo" value="${_bjEsc(it?it.nl:'')}">
    <label class="bj-lbl">Notitie <small>(optioneel)</small></label>
    <input class="name-inp" id="bj-note" type="text" placeholder="Bijv. informeel, tegen vrienden" value="${_bjEsc(it?it.note:'')}">
    <div style="display:flex;gap:8px;margin-top:14px">
      <button class="btn-check" style="position:static;flex:1" id="bj-save">${it?'Opslaan':'Toevoegen'}</button>
      ${it?'<button class="btn-check" style="position:static;flex:0 0 auto;background:var(--rose-xl);color:var(--rose-d)" id="bj-del">Verwijder</button>':''}
    </div>
    ${it?'':'<div class="bj-hint">Na toevoegen blijft dit venster open, zodat je meteen het volgende kunt invullen.</div>'}`);
  const hzInp=modal.querySelector('#bj-hz');
  attachVirtualKeyboard(hzInp);
  if(!it) setTimeout(()=>hzInp.focus(),300);
  modal.querySelector('#bj-save').addEventListener('click',()=>{
    const hz=_bjClean(hzInp.value);
    const tr=_bjClean(modal.querySelector('#bj-tr').value);
    const nl=_bjClean(modal.querySelector('#bj-nl').value);
    const note=modal.querySelector('#bj-note').value.trim();
    if(!hz){showToast('Vul het Afghaanse woord of de zin in');return;}
    if(!nl){showToast('Vul de Nederlandse betekenis in');return;}
    if(it){
      const oldHz=it.hz;
      Object.assign(it,{hz,tr,nl,note});
      _bjUpdateVocab(it,oldHz);
      save(); bg.remove(); renderBijles();
      showToast('Opgeslagen');
    } else {
      const lastSec=l.items.length?l.items[l.items.length-1].section||'':'';
      const ni={id:_bjId(),section:lastSec,hz,tr,nl,note};
      l.items.push(ni);
      _bjAddVocab(ni);
      save(); renderBijles();
      ['#bj-hz','#bj-tr','#bj-nl','#bj-note'].forEach(s=>modal.querySelector(s).value='');
      hzInp.focus();
      showToast(`“${nl}” toegevoegd`);
    }
  });
  if(it) modal.querySelector('#bj-del').addEventListener('click',()=>{
    if(!confirm(`“${it.hz}” verwijderen?`))return;
    l.items=l.items.filter(i=>i.id!==it.id);
    if(it.preset){ if(!l.removed) l.removed=[]; l.removed.push(it.id); }
    _bjRemoveVocab(it);
    save(); bg.remove(); renderBijles();
  });
}

// ── Oefenen & herhalen (alleen bijleswoorden, eigen voortgang) ──
// words: [{hz: getoonde tekst, key: echte sleutel, nl, tr, masteryLevel, sent}]
function _bjBuildExercises(words,show,roman){
  const st=_bjStore();
  show=show||(hz=>hz);
  const all=Object.entries(st).map(([hz,v])=>({hz:show(hz),nl:v.nl,tr:show(hz)===hz?(v.tr||''):'',sent:hz.trim().split(/\s+/).length>=3}));
  let wPool=all.filter(x=>!x.sent), sPool=all.filter(x=>x.sent);
  // Te weinig bijleswoorden voor 4 keuzes? Vul alleen de foute opties aan met lesswoorden.
  if(wPool.length<4) wPool=wPool.concat(Object.entries(S.vocab).filter(([hz])=>!st[hz]).map(([hz,v])=>({hz,nl:v.nl,tr:v.tr||''})));
  if(sPool.length<4) sPool=sPool.concat(wPool);
  const r1=[],r2=[];
  shuffle([...words]).forEach(w=>{
    const pool=w.sent?sPool:wPool;
    const d=shuffle(pool.filter(x=>x.hz!==w.hz&&x.nl!==w.nl));
    if(d.length<3)return;
    // Gaat het vaak mis? Dan een stapje makkelijker (herkennen vóór zelf maken)
    const lvl=Math.max(1,(w.masteryLevel||1)-((w.diff||0)>=0.5&&(w.masteryLevel||1)>1?1:0));
    const wd={hz:w.hz,nl:w.nl,tr:w.tr||''};
    // Gemasterde losse woorden (groen, niveau 4+): geen meerkeuze meer, alleen zelf uitschrijven (zinnen niet)
    if(!w.sent&&(w.masteryLevel||1)>=4){ r1.push({type:'type',w:wd}); return; }
    const mc_nl={type:'mc_nl',w:wd,choices:shuffle([w.nl,...simDistractors(w,d,3).map(x=>x.nl)])};
    const listen={type:'listen',w:wd,choices:shuffle([w.nl,...simDistractors(w,d,3).map(x=>x.nl)])};
    if(w.sent){
      // Zinnen: betekenis → zin bouwen → werkwoord kiezen
      const toks=w.hz.trim().split(/\s+/);
      const others=new Set(sPool.filter(x=>x.hz!==w.hz&&x.sent).flatMap(x=>x.hz.split(/\s+/)));
      toks.forEach(t=>others.delete(t));
      const order={type:'order',title:'Zin bouwen',q:'Zet de woorden in de goede volgorde:',s:{hz:toks.join(' '),nl:w.nl,tr:w.tr||''},distractors:shuffle([...others]).slice(0,2)};
      const verb=_bjVerbExercise(w,roman);
      if(lvl===1){ r1.push({type:'intro',w:wd,ctxSentence:null},mc_nl); r2.push(order); }
      else if(lvl===2){ r1.push(verb||mc_nl); r2.push(order); }
      else { r1.push(verb||listen); r2.push(order); }
      // Werkwoord hier vaak fout, of dit werkwoord verwar je vaker: extra werkwoord-oefening
      const weakVerb=verb&&((w.miss.verb||0)>=1||_bjWeakFams().has(_bjFindVerb(w.hz.trim(),roman).form.fam));
      if(weakVerb&&lvl>1) r2.push({...verb,choices:shuffle([...verb.choices])});
      // Vervoegen (zin omzetten): vanaf niveau 3, of eerder als het werkwoord lastig is
      const canPast=(()=>{const vv=_bjFindVerb(w.hz.trim(),roman);return vv&&BJ_PAST[vv.form.hz]&&!/[?؟]\s*$/.test(w.hz.trim());})();
      if(lvl>=3||(lvl>=2&&(weakVerb||canPast))){ const tr=_bjTransform(w,roman); if(tr) r2.push(tr); }
      return;
    }
    const mc_hz={type:'mc_hz',w:wd,choices:shuffle([w.hz,...simDistractors(w,d,3).map(x=>x.hz)])};
    if(lvl===1){ r1.push({type:'intro',w:wd,ctxSentence:null},mc_nl); r2.push(mc_hz); }
    else if(lvl===2){ r1.push(mc_nl); r2.push({type:'type',w:wd}); }
    else if(lvl===3){ r1.push(mc_hz); r2.push({type:'type',w:wd}); }
    else { r1.push(listen); r2.push({type:'type',w:wd}); }
  });
  // Ronde 1 (kennismaken/herkennen) per item, daarna ronde 2 door elkaar
  return [...r1,...shuffle(r2)];
}

// Werkwoord-invuloefening voor een zin (null als er geen herkend werkwoord in zit)
function _bjVerbExercise(w,roman){
  const text=w.hz.trim();
  const v=_bjFindVerb(text,roman); if(!v) return null;
  let sTr='', wTr='';
  if(!roman&&w.tr){
    const tv=_bjFindVerb(w.tr.trim(),true);
    if(tv&&tv.form===v.form){ sTr=w.tr.trim(); wTr=tv.core; }
  }
  const choices=_bjVerbChoices(v.form,v.core,roman);
  const trs={};
  if(!roman) choices.forEach(c=>{ const f=_BJ_ALLFORMS.find(x=>x.hz===c); if(f) trs[c]=f.tr; });
  return {type:'cloze',title:'Werkwoord kiezen',q:'Kies het juiste werkwoord:',trs,
    s:{hz:text,nl:w.nl,tr:sTr},w:{hz:v.core,nl:`${v.form.nl} (${v.form.fam})`,tr:wTr},choices};
}

// Oefenen in 'dari' (Dari-schrift + uitspraak) of 'roman' (alleen Latijnse letters)
function _bjPracticeScript(){ return S.bjPracticeScript==='roman'?'roman':'dari'; }
function bjSetPracticeScript(m){ S.bjPracticeScript=m; save(); renderBijles(); }

function bjStartSession(hzList,title,opts){
  opts=opts||{};
  const st=_bjStore();
  const roman=_bjPracticeScript()==='roman';
  // Roman: toon de uitspraak als 'woord'; alias koppelt die terug aan de echte sleutel
  const {alias,toRm}=_bjAliasMaps(roman);
  const show=hz=>toRm[hz]||hz;
  const keys=hzList.filter(hz=>st[hz]);
  const words=keys.map(hz=>({key:hz,hz:show(hz),nl:st[hz].nl,tr:toRm[hz]?'':(st[hz].tr||''),masteryLevel:st[hz].masteryLevel||1,sent:hz.trim().split(/\s+/).length>=3,diff:_bjDiff(st[hz]),miss:st[hz].miss||{}}));
  const qs=(opts.questions||[]).map(_bjAnswerEx);
  if(!words.length&&!qs.length&&!(opts.extraEx||[]).length){showToast('Nog niets om te oefenen');return;}
  const extra=[...(opts.comp?_bjCompExercises(opts.comp,roman):[]),...(opts.extraEx||[])];
  if(opts.make){ const mk=_bjMakeEx(roman); if(mk) extra.push(mk); }
  const exs=[...(words.length?_bjBuildExercises(words,show,roman):[]),...extra,...qs];
  if(!exs.length){showToast('Voeg minstens 4 woorden toe om te kunnen oefenen');return;}
  // 'Eerst gezien' = de eerste keer dat je het oefent (niet wanneer de les is toegevoegd)
  keys.forEach(hz=>{ if(!st[hz].intro) st[hz].firstSeen=new Date().toISOString(); st[hz].intro=true; });
  save();
  CL={
    id:'_bijles',
    title:title||'Bijles',
    xp:Math.min(60,words.length*3),
    words:words.filter(w=>!w.sent).map(w=>({hz:w.hz,nl:w.nl,tr:w.tr})),
    sentences:[],
    _bjHz:new Set(keys),
    _bjAlias:alias,
    _bjRoman:roman
  };
  EXS=exs;
  _launchLesson();
}

// Herhaling: wat aan de beurt is + maximaal 8 nieuwe items (woorden eerst)
function bjStartReview(lessonId){
  seedBijles();
  const st=_bjStore();
  const lessons=lessonId?[_bjFind(lessonId)].filter(Boolean):_bjLessonsOrdered();
  const allDue=_bjDueKeys(lessons);
  const dueKeys=_bjPickDue(allDue,20);
  let keys=[...dueKeys,..._bjNewCandidates(lessons).slice(0,_bjNewPerSession(allDue.length))];
  // Werkwoorden die je verwart: hooguit één extra zin (die je een dag niet hebt gezien)
  keys=keys.concat(_bjFocusSentences(lessons,keys,1));
  keys=keys.concat(_bjStarKeys(lessons,keys,6));
  if(!keys.length&&lessonId){
    // Alles van deze les herhaald: oefen dan gewoon wat je al kent
    keys=shuffle(lessons.flatMap(l=>l.items.map(i=>i.hz)).filter(hz=>_bjIntro(st[hz]))).slice(0,15);
  }
  if(!keys.length){showToast('Alles herhaald — kom later terug');return;}
  const l=lessonId&&lessons[0];
  // Les 16 (vergelijken): een paar keer -tar / -tarin plakken
  const comp=lessonId==='bl16'?3:(!lessonId&&_bjCompStarted()?1:0);
  bjStartSession([...new Set(keys)],l?(l.title||'Bijles'):'Bijles-herhaling',{questions:_bjPickQuestions(lessons,1),comp,make:true});
}
function bjPractice(lessonId){ bjStartReview(lessonId); }

// ══════════════════════════════════════════════════════
// THUIS — bijlessen in de stijl van de oude cursus (kop, week, herhaling, lestegels)
// ══════════════════════════════════════════════════════
const BJ_ICONS=[[/apotheek/i,'💊'],[/kennis|groet|eerste/i,'👋'],[/uiterlijk/i,'🧑'],[/tijd|dagen|planning/i,'🕐'],[/routine/i,'☀️'],[/thuis|kamer/i,'🏠'],
  [/spullen|zoeken/i,'🔍'],[/(^|\s)eten|smaak/i,'🍲'],[/caf|thee/i,'☕'],[/kleding/i,'👗'],[/weer|seizoen|vervoer/i,'🌦️'],[/plannen|afspra/i,'📅'],
  [/gewoonte|hoe vaak/i,'🔁'],[/dringend|nodig/i,'🆘'],[/karakter/i,'💗'],[/vergelijk/i,'⚖️'],[/gevoel|motivatie/i,'😊'],[/mening|voorstel/i,'💬'],
  [/apotheek|moeten/i,'💊']];
function _bjIcon(l){ const t=l.title||''; const m=BJ_ICONS.find(([r])=>r.test(t)); return m?m[1]:'📝'; }
function renderBjHome(){
  seedBijles();
  const _n=document.createElement('span');_n.textContent=S.name||'';
  document.getElementById('hdr-name').innerHTML='Salam, <em>'+_n.innerHTML+'</em>';
  document.getElementById('chip-streak').textContent=S.streak||0;
  document.getElementById('chip-xp').textContent=S.xp||0;
  document.getElementById('xp-fill').style.width=getLevelPct(S.xp||0)+'%';
  document.getElementById('xp-l').textContent=(S.xp||0)+' XP';
  document.getElementById('xp-r').textContent='Level '+getLevel(S.xp||0);
  // Week
  const todayDay=new Date().getDay(), todayIdx=todayDay===0?6:todayDay-1, wa=S.weekActivity||[];
  const dots=document.getElementById('week-dots'); dots.innerHTML=''; let act=0;
  for(let i=0;i<7;i++){ const a=wa.includes(i); if(a)act++; const d=document.createElement('div'); d.className='week-dot'+(a?' active':'')+(i===todayIdx?' today':''); dots.appendChild(d); }
  document.getElementById('sc-sub').textContent=`${act} van 7`;
  // Herhaling
  const all=_bjLessonsOrdered();
  const due=_bjDueKeys(all).length, nw=Math.min(_bjNewPerSession(due),_bjNewCandidates(all).length);
  const starN=Object.values(_bjStore()).filter(v=>v&&v.star&&v.intro&&v.starDay!==_starToday()).length;
  const active=due||nw||starN;
  const hero=document.getElementById('review-hero');
  hero.className='review-hero'+(active?'':' done');
  hero.onclick=()=>active?bjStartReview():showToast('Alles herhaald — kom later terug');
  hero.innerHTML=`<div class="rh-deco">📝</div><div class="rh-title">Bijles-herhaling</div>
    <div class="rh-count">${due}</div><div class="rh-label">te herhalen${nw?` · ${nw} nieuw`:''}</div>
    <div class="rh-btn">${active?'Begin →':'Alles herhaald ✓'}</div>`;
  const dqN=bjDocentOpenCount();
  const dqCard=dqN?`<div class="bj-dq-card" onclick="bjOpenDocent()"><span>❓</span><div><b>Vragen voor je docent</b><small>${dqN} open — neem ze mee naar je bijles</small></div><span class="bj-card-arr">→</span></div>`:'';
  const myN=(S.bjMy||[]).length;
  const myCard=`<div class="bj-dq-card" onclick="bjOpenMy()"><span>✍️</span><div><b>Mijn zinnen</b><small>${myN?`${myN} zelf gemaakt — ${(S.bjMy||[]).filter(m=>!m.checked).length} nog na te kijken`:'Maak zelf zinnen met je nieuwe woorden'}</small></div><span class="bj-card-arr">→</span></div>`;
  const tb=document.getElementById('test-banner'); if(tb) tb.innerHTML=(_bjLessonSoon()?_bjPrepCard():'')+dqCard+myCard+_bjInsightsCard();
  // Lestegels, per blok van 5 bijlessen
  const cw=document.getElementById('chapters-wrap');
  const newest=all.length?all[all.length-1].id:null;
  let html='';
  for(let b=0;b<all.length;b+=5){
    const block=all.slice(b,b+5);
    let known=0,totalW=0;
    const tiles=block.map((l,k)=>{
      const s=_bjLessonStats(l); known+=s.mk; totalW+=l.items.length;
      const state=s.mastered?'done':(l.id===newest?'active':'');
      const name=_bjEsc((l.title||'Bijles').replace(/^Les\s*\d+\s*:\s*/i,''));
      return `<div class="les-card ${state}" onclick="bjOpenLesson('${l.id}')">
        ${s.mastered?'<div class="les-check">✓</div>':''}
        <div class="les-icon">${_bjIcon(l)}</div>
        <div class="les-num">Les ${b+k+1}</div>
        <div class="les-name">${name}</div>
      </div>`;
    }).join('');
    html+=`<div class="ch-card">
      <div class="ch-card-top">
        <span class="ch-card-icon">📚</span>
        <span class="ch-card-title">Blok ${b/5+1} · les ${b+1}–${b+block.length}</span>
        <span class="ch-card-badge">${known}/${totalW}</span>
      </div>
      <div class="ch-lessons-row">${tiles}</div>
    </div>`;
  }
  html+=`<div class="ch-card bj-home-settings">
      <details><summary>⚙️ Instellingen bijles</summary>
        ${_bjScriptBar()}
        <div class="bj-daily-row"><span>Oefenen in</span><span style="display:flex;gap:6px">
          <button class="fc${_bjPracticeScript()==='dari'?' on':''}" onclick="bjSetPracticeScript('dari')">دری Dari</button>
          <button class="fc${_bjPracticeScript()==='roman'?' on':''}" onclick="bjSetPracticeScript('roman')">Roman</button></span></div>
        ${_bjDayRow()}
        ${_bjLessonSoon()?'':_bjPrepCard()}
      </details>
    </div>
    <button class="btn-home" style="margin:4px 14px 14px;width:calc(100% - 28px)" onclick="bjEditLesson()">+ Nieuwe bijles</button>`;
  cw.innerHTML=html;
  // Nieuwste les in beeld schuiven
  setTimeout(()=>{ const a=cw.querySelector('.les-card.active'); if(a) a.scrollIntoView({block:'nearest',inline:'center'}); },60);
}

// ── Vergelijken: -tar / -tarin erachter plakken (geen losse woorden om te leren) ──
const BJ_ADJ=[
  ['کلان','kalaan','groter','grootst'],['خورد','khurd','kleiner','kleinst'],['مقبول','maqbool','mooier','mooist'],
  ['ارزان','arzan','goedkoper','goedkoopst'],['قیمتی','qimati','duurder','duurst'],['گرم','garm','warmer','warmst'],
  ['سرد','sard','kouder','koudst'],['دور','door','verder weg','het verst weg'],['نزدیک','nazdik','dichterbij','het dichtstbij'],
  ['خوشمزه','khosh-maza','lekkerder','lekkerst'],['آرام','aram','rustiger','rustigst'],['لاغر','laaghar','dunner','dunst'],
  ['مهربان','mehrabaan','liever','liefst'],['نرم','narm','zachter','zachtst'],['شلوغ','shuloogh','drukker','drukst'],
  ['هوشیار','hoshiyar','slimmer','slimst'],['چاق','chaaq','molliger','molligst']
];
function _bjCompStarted(){ const st=_bjStore(), l=_bjFind('bl16'); return !!l&&l.items.some(i=>_bjIntro(st[i.hz])); }
function _bjCompExercises(n,roman){
  return shuffle([...BJ_ADJ]).slice(0,n).map(([hz,tr,comp,sup2])=>{
    const sup=Math.random()<0.4, suf=sup?'tarin':'tar';
    const ans=roman?`${tr}-${suf}`:`${hz}\u200c${sup?'ترین':'تر'}`;
    // Alleen het Nederlandse woord: het antwoord niet voorzeggen
    return {type:'type',loose:true,title:'Vergelijken (-tar / -tarin)',w:{hz:ans,nl:sup?sup2:comp,tr:''}};
  });
}
// 'Toch alles oefenen': zonder stappen, alles van de les door elkaar
function bjPracticeAll(lessonId){
  seedBijles();
  const l=_bjFind(lessonId); if(!l)return;
  bjStartSession(shuffle([...new Set(l.items.map(i=>i.hz))]).slice(0,20),l.title||'Bijles');
}

// ══════════════════════════════════════════════════════
// WERKWOORDEN — voor de oefeningen 'Werkwoord kiezen' en 'Zin bouwen'
// ══════════════════════════════════════════════════════
// Werkwoordsvormen uit de bijlessen. tr: varianten zoals ze in de zinnen
// voorkomen (eerste = standaard). Foute keuzes komen bij voorkeur uit
// hetzelfde werkwoord (andere persoon), zodat je echt op de vervoeging let.
const BJ_VERBS=[
  // [Hazaragi, Roman-varianten, betekenis, persoon] — persoon: 1s ik · 2s jij · 3s hij/zij · 1p wij · 2p jullie/u · 3p zij
  {fam:'zijn',forms:[['استم','astum','ik ben','1s'],['استی','asti','jij bent','2s'],['استه','asta','hij/zij/het is','3s'],['استیم','astem','wij zijn','1p'],['استید','asted','u bent / jullie zijn','2p'],['استن','astan','zij zijn','3p'],['نیست','nest','is niet']]},
  {fam:'zijn (verleden)',forms:[['بودم','budum','ik was','1s'],['بودی','budi','jij was','2s'],['بود','bud|bood','hij/zij/het was','3s'],['بودیم','budim','wij waren','1p'],['بودین','budin','u was / jullie waren','2p'],['بودن','budan','zij waren','3p']]},
  {fam:'hebben',forms:[['دارم','darum|daram','ik heb','1s'],['داری','dari|daari','jij hebt','2s'],['داره','daara','hij/zij heeft','3s'],['دارید','daared|dared','u heeft / jullie hebben','2p'],['ندارم','nadarum|nadaram','ik heb niet'],['نداره','nadara','hij/zij/het heeft niet','3s'],['دارن','daran','zij hebben','3p'],['نداری','nadari','jij hebt niet'],['داشتم','dashtum','ik had']]},
  {fam:'doen',forms:[['می‌کنم','mukunum|mi-konam','ik doe','1s'],['می‌کنی','mukuni','jij doet','2s'],['می‌کنه','mukuna','hij/zij doet','3s'],['نمی‌کنم','nami-konam','ik doe niet'],['نمی‌کنه','nami-kuna','het doet niet'],['می‌کنیم','mukunem','wij doen','1p'],['می‌کنید','mukuned','jullie doen','2p'],['می‌کنن','mukunan','zij doen','3p']]},
  {fam:'willen',forms:[['می‌خایم','mi-khayum','ik wil'],['نمی‌خایم','nami-khayum','ik wil niet'],['می‌خوام','mi-khaam','ik wil (mi-khaam)'],['می‌خایی','mi-khayi','jij wilt','2s'],['می‌خاین','mi-khayan','zij willen','3p']]},
  {fam:'gaan (be-vorm)',forms:[['بروم','be-rum|burum','(dat) ik ga — na mi-khayum','1s'],['بریم','berem','(dat) wij gaan / laten we gaan','1p']]},
  {fam:'kopen (be-vorm)',forms:[['بخریم','bekharem','(dat) wij kopen','1p']]},
  {fam:'drinken (be-vorm)',forms:[['بنوشیم','be-noshem','laten we drinken','1p'],['بنوش','benosh','drink!']]},
  {fam:'kunnen',forms:[['می‌تانیم','mi-tanem','wij kunnen','1p']]},
  {fam:'zijn (be-vorm)',forms:[['باشم','bashum','(dat) ik ben','1s'],['باشه','basha','(dat) hij/zij/het is','3s']]},
  {fam:'doen (be-vorm)',forms:[['کنم','kunum','(dat) ik doe','1s'],['کنید','kuned','doe! (beleefd)','2p']]},
  {fam:'nemen',forms:[['می‌گیریم','mi-girem','wij nemen','1p'],['می‌گیرم','mi-girum','ik neem / ik haal','1s'],['بگیرم','begirum','(dat) ik neem','1s']]},
  {fam:'eten (be-vorm)',forms:[['بخورم','bukhurum','(dat) ik eet / neem in','1s'],['بخوری','bukhuri','(dat) jij eet','2s'],['بخورید','bukhured','neem in! (beleefd)','2p']]},
  {fam:'eten/drinken',forms:[['می‌خوری','mukhuri','jij eet/drinkt','2s'],['خوردم','khurdam|khurdum','ik heb gegeten'],['خوردید','khurdid','u heeft gegeten'],['بخور','bukhur','eet!'],['می‌خورم','mi-khurum','ik eet','1s'],['می‌خوریم','mi-khurem','wij eten','1p'],['نمی‌خوره','nami-khura','hij/zij eet/drinkt niet','3s']]},
  {fam:'gaan',forms:[['نمی‌ره','nami-ra','het gaat niet','3s'],['می‌ریم','murem|mi-rem','wij gaan','1p'],['می‌رم','mi-rum|murum','ik ga','1s'],['می‌ری','mi-ri|muri','jij gaat','2s']]},
  {fam:'afslaan',forms:[['بپیچ','bepich','sla af!'],['می‌پیچیم','mi-pichem','wij slaan af','1p']]},
  {fam:'voorbijgaan',forms:[['گذشت','guzasht','het ging (khosh guzasht = het was gezellig)','3s']]},
  {fam:'zitten',forms:[['می‌شینیم','mi-shinem','wij zitten','1p']]},
  {fam:'zien',forms:[['می‌بینم','mubinum|mi-binum','ik zie']]},
  {fam:'wassen',forms:[['می‌شویم','mi-shoyam','ik was (me)']]},
  {fam:'komen',forms:[['می‌آیم','mi-yum','ik kom','1s'],['می‌آیی','mi-yayi','jij komt','2s'],['میایه','me-ya','het komt / bevalt (khosh me-ya)','3s'],['میاین','mi-yan','zij komen','3p']]},
  {fam:'geven',forms:[['می‌دم','me-dum','ik geef / ik betaal','1s'],['می‌دی','me-di','jij geeft','2s'],['می‌ده','me-da','hij/zij geeft','3s'],['دادید','dadid','u heeft gegeven','2p']]},
  {fam:'kopen',forms:[['می‌خرم','mi-kharum','ik koop','1s'],['می‌خری','mi-khari','jij koopt','2s']]},
  {fam:'zanan (dragen/praten)',forms:[['می‌زنم','mi-zanum','ik draag (aynak mi-zanum)','1s'],['می‌زنی','mi-zani','jij draagt','2s'],['می‌زنه','mi-zana','hij/zij draagt','3s'],['می‌زنیم','mi-zanem','wij praten (gap mi-zanem)','1p'],['می‌زنن','mi-zanan','zij wandelen (qadam mi-zanan)','3p'],['بزنم','bezanum','(dat) ik bel (zang bezanum)','1s']]},
  {fam:'doen (verleden)',forms:[['کدم','kadum','ik heb gedaan (paida kadum)','1s'],['کدید','kadid','jullie hebben gedaan','2p']]},
  {fam:'leggen',forms:[['گذاشتی','guzashti','jij hebt gelegd']]},
  {fam:'studeren',forms:[['می‌خوانم','mi-khanum|mukhanum','ik studeer','1s'],['می‌خوانی','mukhani','jij studeert','2s']]},
  {fam:'weten',forms:[['نمی‌دانم','nami-danom','ik weet het niet'],['نمی‌فهمم','nami-famum','ik begrijp het niet']]},
  {fam:'regenen',forms:[['می‌باره','mubaara','het regent'],['نمی‌باره','nemubaara','het regent niet']]},
  {fam:'zeggen',forms:[['می‌گن','mugan','ze zeggen','3p'],['می‌گم','mugum|me-gum','ik zeg','1s']]},
  {fam:'aantrekken',forms:[['می‌پوشم','mi-pushum|mi-pusham|me-poshum','ik trek aan / ik draag','1s'],['می‌پوشی','mi-pushi|me-poshi','jij trekt aan / jij draagt','2s'],['پوشیدم','pushidum|posidim|poshidum','ik heb aangetrokken','1s'],['پوشیدی','pushidi|poshidi','jij hebt aangetrokken','2s'],['بپوش','be-push','trek aan!']]},
  {fam:'uittrekken',forms:[['آوردم','awardum|awardam','ik heb uitgetrokken (dar awardum)','1s']]},
  {fam:'worden',forms:[['می‌شم','mi-shum|mayshum','ik word','1s'],['می‌شی','mi-shi|mayshi','jij wordt','2s'],['می‌شه','mi-sha|maysha','het wordt','3s'],['می‌شیم','mi-shem','wij worden','1p'],['شده','shuda','is geworden (gum shuda = kwijt)']]},
].map(v=>({fam:v.fam,forms:v.forms.map(([hz,tr,nl,p])=>({hz,trs:tr.split('|'),tr:tr.split('|')[0],nl,p:p||'',fam:v.fam}))}));
const _BJ_ALLFORMS=BJ_VERBS.flatMap(v=>v.forms);
const _bjPunct=/^[؟?!.,،:;«»"()]+|[؟?!.,،:;«»"()]+$/g;
const _bjCore=t=>t.replace(_bjPunct,'');

// Roman-alias (zelfde als bij gewone bijles-oefeningen)
function _bjAliasMaps(roman){
  const st=_bjStore(), alias={}, toRm={};
  if(roman){
    Object.entries(st).forEach(([hz,v])=>{
      const r=(v.tr||'').trim();
      if(r&&!alias[r]&&!st[r]){ alias[r]=hz; toRm[hz]=r; const j=r.split(/\s+/).join(' '); if(j!==r&&!alias[j]) alias[j]=hz; }
    });
  }
  return {alias,toRm};
}

// Vind het (laatste) werkwoord in een zin; geeft de kern-token + positie terug
function _bjFindVerb(text,roman){
  const toks=text.split(/\s+/);
  for(let i=toks.length-1;i>=0;i--){
    const core=_bjCore(toks[i]);
    const f=roman?_BJ_ALLFORMS.find(x=>x.trs.includes(core.toLowerCase())):_BJ_ALLFORMS.find(x=>x.hz===core);
    if(f){
      // rCloze vervangt het eerste voorkomen — dat moet precies dit woord zijn
      let pos=0; for(let k=0;k<i;k++) pos+=toks[k].length+1;
      pos+=toks[i].indexOf(core);
      if(text.indexOf(core)!==pos) return null;
      return {core,form:f};
    }
  }
  return null;
}

function _bjVerbChoices(form,correctLabel,roman){
  // Roman: kies bij voorkeur de variant met dezelfde schrijfwijze als het antwoord (mi-… / may-…)
  const pref=correctLabel.slice(0,2).toLowerCase();
  const lbl=f=>roman?(f.trs.find(t=>t.slice(0,2)===pref)||f.tr):f.hz;
  const base=n=>n.replace(/\s*\(.*\)\s*/g,'').trim();
  const same=BJ_VERBS.find(v=>v.fam===form.fam).forms.filter(f=>f!==form&&base(f.nl)!==base(form.nl));
  const other=_BJ_ALLFORMS.filter(f=>f.fam!==form.fam);
  const picks=[...shuffle(same),...shuffle(other)].map(lbl).filter(x=>x!==correctLabel);
  const uniq=[...new Set(picks)].slice(0,3);
  return shuffle([correctLabel,...uniq]);
}

// ══════════════════════════════════════════════════════
// ZELFLEREND — inschatten, tempo aanpassen, fouten herkennen
// ══════════════════════════════════════════════════════
// S.bjLog = {sess:[{d,c,w}], verb:{'goedHz|gekozenHz': aantal}}
// Per item (S.bvocab): hist = laatste 8 antwoorden, miss = {meaning,order,verb,type,spelling}
function _bjLog(){ if(!S.bjLog) S.bjLog={sess:[],verb:{}}; if(!S.bjLog.verb) S.bjLog.verb={}; if(!S.bjLog.sess) S.bjLog.sess=[]; return S.bjLog; }
const _BJ_CAT={order_bj:'order',verb_bj:'verb',conj_bj:'verb',type:'type',hint:'type'};

function bjNoteResult(v,ok,exType){
  v.seenAt=Date.now();
  v.hist=[...(v.hist||[]),!!ok].slice(-8);
  const cat=_BJ_CAT[exType]||'meaning';
  v.miss=v.miss||{};
  if(!ok) v.miss[cat]=(v.miss[cat]||0)+1;
  else if(v.miss[cat]>0) v.miss[cat]--; // gaat het weer goed, dan telt de oude fout minder mee
}
function bjNoteSpelling(hz){
  const v=_bjStore()[bjKey(hz)]; if(!v)return;
  v.miss=v.miss||{}; v.miss.spelling=(v.miss.spelling||0)+1; save();
}
function _bjFormOf(x){ x=String(x||''); return _BJ_ALLFORMS.find(f=>f.hz===x)||_BJ_ALLFORMS.find(f=>f.trs.includes(x.toLowerCase())); }
function bjLogVerbError(correct,chosen){
  const a=_bjFormOf(correct), b=_bjFormOf(chosen); if(!a||!b||a.fam===b.fam)return;
  const log=_bjLog(), k=a.hz+'|'+b.hz;
  log.verb[k]=(log.verb[k]||0)+1; save();
}
function bjVerbCorrect(correct){
  const a=_bjFormOf(correct); if(!a)return;
  const log=_bjLog();
  Object.keys(log.verb).forEach(k=>{ if(k.startsWith(a.hz+'|')){ log.verb[k]--; if(log.verb[k]<=0) delete log.verb[k]; } });
  save();
}
function bjLogSession(c,w){
  const log=_bjLog();
  log.sess.push({d:Date.now(),c,w}); log.sess=log.sess.slice(-12); save();
}

// Score van de laatste sessies (null = nog te weinig gegevens)
function _bjAccuracy(){
  const s=_bjLog().sess.slice(-5); let c=0,w=0;
  s.forEach(x=>{c+=x.c;w+=x.w;});
  return c+w>=10?c/(c+w):null;
}
// Moeilijkheid van een item voor jou (0 = makkelijk, 1 = gaat steeds mis)
function _bjDiff(v){
  const h=(v&&v.hist)||[];
  if(!h.length) return 0.3;
  return (h.filter(x=>!x).length+0.3)/(h.length+1);
}
// Tempo: hoeveel nieuwe stof per sessie — op basis van je score en wat er nog openstaat
function _bjNewPerSession(dueCount){
  const a=_bjAccuracy();
  let n=a===null?8:a>=0.9?12:a>=0.8?10:a>=0.65?6:3;
  if(dueCount>=40) n=Math.min(n,1); else if(dueCount>=25) n=Math.min(n,3);
  return n;
}
// Wanneer de zinnen opengaan: sneller als het goed gaat, later als het lastig is
function _bjUnlock(){ const a=_bjAccuracy(); return a===null?0.7:a>=0.85?0.6:a>=0.7?0.7:0.8; }
// Wat aan de beurt is: moeilijkste en langst achterstallige eerst
function _bjByPriority(keys){
  const st=_bjStore(), now=Date.now();
  // Moeilijkheid weegt mee, maar met genoeg toeval zodat het afwisselt
  const score=hz=>{ const v=st[hz]; const over=v.nr?Math.max(0,(now-new Date(v.nr))/864e5):1; return _bjDiff(v)*1.5+Math.min(over,10)/5+Math.random()*1.5; };
  return [...keys].sort((a,b)=>score(b)-score(a));
}
// Werkwoordfamilies die je de laatste tijd verwart
function _bjWeakFams(){
  const fams=new Set();
  Object.entries(_bjLog().verb).forEach(([k,n])=>{
    const [a,b]=k.split('|').map(_bjFormOf);
    if(n>=2&&a&&(!b||b.fam!==a.fam)) fams.add(a.fam);
  });
  return fams;
}
function _bjFocusSentences(lessons,exclude,max){
  const fams=_bjWeakFams(); if(!fams.size) return [];
  const st=_bjStore(), ex=new Set(exclude);
  const now=Date.now();
  const cands=lessons.flatMap(l=>l.items).filter(it=>_bjIsSentence(it)&&!ex.has(it.hz)&&_bjIntro(st[it.hz])&&!_bjSnoozed(st[it.hz])&&!(st[it.hz].seenAt&&now-st[it.hz].seenAt<72*3600e3)&&(()=>{const v=_bjFindVerb(it.hz.trim(),false);return v&&fams.has(v.form.fam);})());
  return shuffle([...new Set(cands.map(i=>i.hz))]).slice(0,max);
}
// Typen: één letter verschil (bij langere woorden twee) telt als bijna goed
function bjNearMiss(a,b){
  if(!a||!b) return false;
  const max=b.length>=10?2:b.length>=4?1:0;
  if(!max||Math.abs(a.length-b.length)>max) return false;
  let prev=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){
    const cur=[i];
    for(let j=1;j<=b.length;j++) cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
    prev=cur;
  }
  return prev[b.length]<=max;
}

// ── Inzichten: wat gaat er mis? ──
function _bjInsights(){
  const st=_bjStore(), roman=_bjPracticeScript()==='roman', out=[];
  const fm=f=>roman?`<b>${_bjEsc(f.tr)}</b>`:`<b><bdi>${_bjEsc(f.hz)}</bdi></b> (${_bjEsc(f.tr)})`;
  // 1. Werkwoordvormen die je verwart
  const pairs=Object.entries(_bjLog().verb).sort((a,b)=>b[1]-a[1]).filter(([,n])=>n>=2);
  if(pairs.length){
    const [k,n]=pairs[0]; const [a,b]=k.split('|').map(_bjFormOf);
    if(a&&b) out.push(`🔤 Je haalt ${fm(a)} = ${_bjEsc(a.nl)} en ${fm(b)} = ${_bjEsc(b.nl)} door elkaar (${n}×). Daar krijg je nu extra oefeningen voor.`);
  }
  // 2. Soort fouten
  const tot={order:0,spelling:0,meaning:0,type:0};
  Object.values(st).forEach(v=>{ if(v.miss) Object.keys(tot).forEach(c=>tot[c]+=v.miss[c]||0); });
  const tips={order:n=>`🧩 Woordvolgorde gaat nog vaak mis (${n}×). Tip: het werkwoord staat in het Hazaragi altijd achteraan.`,
    spelling:n=>`✏️ Je typt vaak bijna goed (${n}× een kleine spelfout). Let op lange klinkers en de kh/gh-klanken.`,
    meaning:n=>`💭 Betekenissen haal je soms door elkaar (${n}×). Die woorden komen vaker terug.`,
    type:n=>`⌨️ Zelf typen is nog lastig (${n}×). Die woorden krijg je eerst weer als meerkeuze.`};
  const top=Object.entries(tot).filter(([,n])=>n>=3).sort((a,b)=>b[1]-a[1])[0];
  if(top) out.push(tips[top[0]](top[1]));
  // 3. Moeilijkste woorden/zinnen
  const hard=Object.entries(st).filter(([,v])=>(v.hist||[]).length>=2&&_bjDiff(v)>=0.45).sort((a,b)=>_bjDiff(b[1])-_bjDiff(a[1])).slice(0,3);
  if(hard.length) out.push(`🎯 Lastig voor jou:${hard.map(([hz,v])=>`<span class="bj-ins-item"><bdi>${_bjEsc(roman?(v.tr||hz):hz)}</bdi> <small>${_bjEsc(v.nl)}</small></span>`).join('')}`);
  // 4. Tempo
  const acc=_bjAccuracy();
  if(acc!==null){
    const due=_bjDueKeys(_bjList()).length, pct=Math.round(acc*100), nw=_bjNewPerSession(due);
    const n=`${nw} ${nw===1?'nieuw item':'nieuwe items'} per keer`;
    out.push(`📈 Je scoort ${pct}% in je laatste sessies — ${due>=25?`er staat veel te herhalen (${due}), dus eerst bijwerken: ${n}`:acc>=0.8?`lekker tempo: ${n}`:acc>=0.65?`rustig tempo: ${n}`:`eerst goed herhalen: ${n}`}.`);
  }
  return {lines:out,hard:hard.length};
}
function _bjInsightsCard(){
  const ins=_bjInsights();
  if(!ins.lines.length) return '';
  const weak=ins.hard||_bjWeakFams().size;
  // Kort: alleen het belangrijkste punt
  return `<div class="bj-insights bj-insights-short">
    <div class="bj-ins-line">${ins.lines[0]}</div>
    ${weak?`<button class="bj-link-btn" style="margin:4px 0 0;text-align:left;padding:0" onclick="bjStartWeak()">Oefen je zwakke punten →</button>`:''}
  </div>`;
}
// Gerichte sessie: moeilijkste items + zinnen met werkwoorden die je verwart
function bjStartWeak(){
  seedBijles();
  const st=_bjStore(), lessons=_bjLessonsOrdered();
  const hard=Object.keys(st).filter(hz=>_bjIntro(st[hz])&&(st[hz].hist||[]).length>=2).sort((a,b)=>_bjDiff(st[b])-_bjDiff(st[a])).slice(0,10);
  const keys=[...hard,..._bjFocusSentences(lessons,hard,4)];
  if(!keys.length){showToast('Nog geen zwakke punten gevonden — goed bezig!');return;}
  bjStartSession(keys,'Zwakke punten');
}

// ══════════════════════════════════════════════════════
// VERVOEGEN — een zin omzetten naar een andere persoon of tijd
// ══════════════════════════════════════════════════════
const BJ_PRON={'1s':['من','ma'],'2s':['تو','tu'],'3s':['او','oo'],'1p':['مو','mo'],'2p':['شما','shuma'],'3p':['اونا','ona']};
const BJ_PNL={'1s':'ik','2s':'jij','3s':'hij/zij','1p':'wij','2p':'jullie / u','3p':'zij (meervoud)'};
// Tegenwoordige tijd → verleden tijd (alleen vormen die de docent heeft gegeven)
const BJ_PAST={'استم':'بودم','استی':'بودی','استه':'بود','استیم':'بودیم','استید':'بودین','استن':'بودن','دارم':'داشتم','می‌خورم':'خوردم','می‌کنم':'کدم'};
const BJ_YDAY=['دیروز','dirooz'], BJ_TODAY=['امروز','emrooz'];
function _bjFormLabel(f,roman,styleOf){
  if(!roman) return f.hz;
  const pref=(styleOf||'').slice(0,2).toLowerCase();
  return f.trs.find(t=>t.slice(0,2)===pref)||f.tr;
}
// Geeft een omzet-oefening voor deze zin, of null als dat niet kan
function _bjTransform(w,roman){
  const text=w.hz.trim(), toks=text.split(/\s+/);
  const v=_bjFindVerb(text,roman); if(!v||!v.form.p) return null;
  const P=v.form.p, R=roman?1:0;
  const vi=toks.findIndex(t=>_bjCore(t)===v.core); if(vi<0) return null;
  const fam=BJ_VERBS.find(x=>x.fam===v.form.fam);
  // Onderwerp (voornaamwoord) vooraan of na dirooz/emrooz?
  let pi=-1;
  for(let i=0;i<Math.min(2,vi);i++){ if(_bjCore(toks[i]).toLowerCase()===BJ_PRON[P][R]) { pi=i; break; } }
  const opts=[];
  if(pi>=0){
    fam.forms.filter(f=>f.p&&f.p!==P&&BJ_PRON[f.p]).forEach(f=>opts.push({kind:'person',f}));
  }
  // Verleden tijd: niet meer de hele zin omzetten, alleen het werkwoord zelf
  const tf=BJ_PAST[v.form.hz]&&_BJ_ALLFORMS.find(f=>f.hz===BJ_PAST[v.form.hz]);
  if(!opts.length&&!tf) return null;
  if(tf&&(!opts.length||Math.random()<0.5)){
    const now=_bjFormLabel(v.form,roman,v.core), past=_bjFormLabel(tf,roman,v.core);
    return {type:'type',loose:true,title:'Verleden tijd',
      prompt:`Wat is de verleden tijd van <b>${now}</b> (${roman?'':v.form.tr+', '}${_bjEsc(v.form.nl)})?`,
      w:{hz:past,nl:tf.nl,tr:''}};
  }
  // Verleden tijd maken krijgt voorrang (de helft van de keren, of altijd als er geen persoon-wissel kan)
  const o=opts[Math.floor(Math.random()*opts.length)];
  const out=[...toks];
  const vtok=toks[vi], newVerb=_bjFormLabel(o.f,roman,v.core);
  out[vi]=vtok.replace(v.core,newVerb);
  let instr;
  if(o.kind==='person'){
    out[pi]=toks[pi].replace(_bjCore(toks[pi]),BJ_PRON[o.f.p][R]);
    instr=`Zeg dezelfde zin over <b>${BJ_PNL[o.f.p]}</b> (${BJ_PRON[o.f.p][R]}):`;
  } else {
    const y=BJ_YDAY[R], t=BJ_TODAY[R];
    const ti=out.findIndex(x=>{const c=_bjCore(x).toLowerCase(); return c===t||c===y;});
    if(ti>=0) out[ti]=out[ti].replace(_bjCore(out[ti]),y); else out.unshift(y);
    instr='Zet de zin in de <b>verleden tijd</b> (gisteren):';
  }
  const target=out.join(' ');
  if(target===text) return null;
  // Lokwoorden: het oude werkwoord en een andere vorm van hetzelfde werkwoord
  const lureFam=BJ_VERBS.find(x=>x.fam===o.f.fam)||fam;
  const lure=[_bjFormLabel(v.form,roman,v.core),...shuffle(lureFam.forms.filter(f=>f!==o.f&&f!==v.form&&f.p)).slice(0,1).map(f=>_bjFormLabel(f,roman,v.core))];
  const tks=new Set(target.split(' ').map(_bjCore));
  return {type:'order',title:'Vervoegen',q:instr,src:text,bjExType:'conj_bj',key:w.key,
    s:{hz:target,nl:'',tr:''},distractors:lure.filter(x=>!tks.has(x))};
}

// ══════════════════════════════════════════════════════
// OEFENVRAGEN — vraag van de docent zelf beantwoorden
// ══════════════════════════════════════════════════════
function _bjQuestions(lessonId){ return (typeof BIJLES_QUESTIONS!=='undefined'&&BIJLES_QUESTIONS[lessonId])||[]; }
// Vragen van lessen waarvan je de woorden al (grotendeels) kent
function _bjPickQuestions(lessons,max){
  const st=_bjStore(), log=_bjLog(); log.q=log.q||{};
  const qs=lessons.filter(l=>{ const s=_bjLessonStats(l); return s.words.length&&s.wk/s.words.length>=0.5; })
    .flatMap(l=>_bjQuestions(l.id));
  // Vragen die nog niet (goed) beantwoord zijn eerst
  return qs.map(q=>({q,score:(log.q[q.id]?log.q[q.id].ok:0)+Math.random()})).sort((a,b)=>a.score-b.score).slice(0,max).map(x=>x.q);
}
function _bjAnswerEx(q){ return {type:'answer',q}; }

function bjRenderAnswer(ex,body){
  const roman=!!(CL&&CL._bjRoman), q=ex.q;
  body.innerHTML=`
    <div class="type-pill">Vraag van je docent</div>
    <div class="ctx-card" style="margin-bottom:14px">
      <div class="ctx-sentence">${roman?q.qtr:q.q}</div>
      ${roman?'':`<div class="ctx-tr">${q.qtr}</div>`}
      <div class="ctx-nl">"${q.nl}"</div>
    </div>
    <button class="spk-btn" style="margin:0 auto 12px" data-hz="${_bjEsc(q.q)}" onclick="speakHz(this.dataset.hz)">🔊</button>
    <p style="font-size:14px;font-weight:800;color:var(--ink);margin-bottom:8px">Geef zelf antwoord — typ in Roman of in Dari:</p>
    <input class="t-inp bj-ans-inp" id="bj-ans" dir="auto" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Bijv. ${_bjEsc(roman?q.ex:q.ex)}">
    <button class="btn-check" id="bj-ans-btn">Controleer ✓</button>`;
  const inp=document.getElementById('bj-ans');
  inp.placeholder='Typ je antwoord…';
  const go=()=>bjCheckAnswer(q,inp.value);
  document.getElementById('bj-ans-btn').addEventListener('click',go);
  inp.addEventListener('keydown',e=>{ if(e.key==='Enter') go(); });
}

function bjCheckAnswer(q,val){
  if(WAITING)return;
  val=(val||'').trim();
  if(!val){ document.getElementById('bj-ans').focus(); return; }
  WAITING=true;
  document.getElementById('bj-ans').blur();
  // Per zinsdeel (tussen komma's/punten) kijken of het werkwoord achteraan staat
  const clauses=val.split(/[،,.!?؟;]+/).map(c=>c.trim().split(/\s+/).map(_bjCore).filter(Boolean)).filter(c=>c.length);
  const exp=q.expect.map(h=>_BJ_ALLFORMS.find(f=>f.hz===h)).filter(Boolean);
  const ends=clauses.map(c=>_bjFormOf(c[c.length-1])).filter(Boolean);
  const all=clauses.flat().map(_bjFormOf).filter(Boolean);
  const okEnd=ends.find(f=>exp.includes(f));
  const misplaced=!okEnd&&all.some(f=>exp.includes(f));
  const wrongEnd=!okEnd&&!misplaced&&ends[ends.length-1];
  const lastForm=okEnd||wrongEnd;
  const anyIdx=all.length?0:-1;
  const roman=!!(CL&&CL._bjRoman);
  const nm=f=>`${roman?f.tr:f.hz+' ('+f.tr+')'} = ${f.nl}`;
  const example=`Voorbeeld: ${roman?q.ex:q.exhz+' — '+q.ex}`;
  const log=_bjLog(); log.q=log.q||{}; const ql=log.q[q.id]=log.q[q.id]||{n:0,ok:0};
  ql.n++;
  let auto=null, title, hint, verbErr=null;
  if(okEnd){
    auto=true; title='Het werkwoord lijkt te kloppen';
    hint=`Je gebruikt ${nm(okEnd)}.`;
  } else if(misplaced){
    auto=false; title='Let op: het werkwoord hoort achteraan';
    hint='Het juiste werkwoord staat erin, maar in het Hazaragi komt het aan het eind van de zin.';
  } else if(wrongEnd){
    auto=false; const e=exp.find(f=>f.fam===wrongEnd.fam)||exp[0];
    title='Kijk nog eens naar het werkwoord';
    hint=`Je gebruikte ${nm(wrongEnd)}, maar hier past waarschijnlijk ${nm(e)}.`;
    verbErr=[e.hz,wrongEnd.hz];
  } else if(anyIdx>=0){
    auto=false; title='Let op: het werkwoord hoort achteraan';
    hint='In het Hazaragi staat het werkwoord aan het eind van de zin.';
  } else {
    title='Vergelijk met het voorbeeld';
    hint='Ik herken geen werkwoord dat ik ken — vergelijk het zelf met het voorbeeld.';
  }
  // Uitleg + voorbeeld tonen; JIJ beslist of het goed of fout was
  const body=document.getElementById('l-body');
  const card=document.createElement('div');
  card.className='bj-ans-fb '+(auto===true?'ok':auto===false?'ng':'');
  card.innerHTML=`<div class="bj-ans-fb-ttl">💡 ${_bjEsc(title)}</div>
    <div>${_bjEsc(hint)}</div>
    <div class="bj-ans-ex"><span>Voorbeeld:</span> ${_bjEsc(roman?q.ex:q.exhz)}${roman?'':`<div class="bj-ans-ex-tr">${_bjEsc(q.ex)}</div>`}</div>
    <div class="bj-ans-judge-lbl">Wat vind je zelf?</div>
    <div class="bj-ans-judge">
      <button class="bj-judge ok" id="bj-judge-ok">✓ Ik had het goed</button>
      <button class="bj-judge ng" id="bj-judge-ng">✗ Ik had het fout</button>
    </div>`;
  body.appendChild(card);
  document.getElementById('bj-ans-btn').style.display='none';
  card.scrollIntoView({block:'nearest',behavior:'smooth'});
  const judge=ok=>{
    card.querySelectorAll('.bj-judge').forEach(b=>b.disabled=true);
    (ok?card.querySelector('#bj-judge-ok'):card.querySelector('#bj-judge-ng')).classList.add('sel');
    if(ok){ CC++; LXP+=8; CC_COMBO++; ql.ok++; sfxCorrect(); sparkles(); }
    else { WC++; CC_COMBO=0; sfxWrong(); if(verbErr) bjLogVerbError(verbErr[0],verbErr[1]); }
    save();
    showFB(ok,ok?'Goed gedaan!':'Volgende keer beter',ok?'Op naar de volgende':'Kijk nog even naar het voorbeeld','');
  };
  card.querySelector('#bj-judge-ok').addEventListener('click',()=>judge(true));
  card.querySelector('#bj-judge-ng').addEventListener('click',()=>judge(false));
  save();
}

// ══════════════════════════════════════════════════════
// VOORBEREIDEN OP JE BIJLES
// ══════════════════════════════════════════════════════
const BJ_DAYS=['zo','ma','di','wo','do','vr','za'];
// Bijlesdagen: meerdere dagen mogelijk (S.bjDays); oude enkele dag (S.bjDay) wordt overgenomen
function _bjDays(){
  if(!Array.isArray(S.bjDays)){ S.bjDays=(S.bjDay===null||S.bjDay===undefined)?[]:[S.bjDay]; delete S.bjDay; }
  return S.bjDays;
}
function bjSetDay(d){ const a=_bjDays(), i=a.indexOf(d); if(i>=0) a.splice(i,1); else a.push(d); save(); renderBijles(); }
function _bjDayRow(){
  const a=_bjDays();
  return `<div class="bj-daily-row bj-day-row"><span>Mijn bijlesdagen <small>(tik alle dagen aan)</small></span><span class="bj-day-chips">${[1,2,3,4,5,6,0].map(d=>`<button class="fc${a.includes(d)?' on':''}" onclick="bjSetDay(${d})">${BJ_DAYS[d]}</button>`).join('')}</span></div>`;
}
// 'today' / 'tomorrow' / null
function _bjLessonSoon(){
  const a=_bjDays(); if(!a.length) return null;
  const d=new Date().getDay();
  if(a.includes(d)) return 'today';
  if(a.includes((d+1)%7)) return 'tomorrow';
  return null;
}
function _bjPrepCard(){
  const soon=_bjLessonSoon();
  if(!_bjList().length) return '';
  if(soon) return `<div class="bj-prep" onclick="bjStartPrep()">
      <div class="bj-prep-ttl">📅 ${soon==='today'?'Vandaag bijles!':'Morgen bijles!'}</div>
      <div class="bj-prep-sub">Bereid je voor: de vorige les, je zwakke punten en de vragen van je docent (± 10 min).</div>
      <div class="bj-prep-btn">Voorbereiden →</div>
    </div>`;
  return `<button class="bj-link-btn" style="margin-top:-6px" onclick="bjStartPrep()">📅 Voorbereiden op je bijles</button>`;
}
function bjStartPrep(){
  seedBijles();
  const st=_bjStore(), lessons=_bjLessonsOrdered();
  if(!lessons.length) return;
  const last=lessons[lessons.length-1];
  const lastKeys=[...new Set(last.items.map(i=>i.hz))];
  const known=_bjByPriority(lastKeys.filter(hz=>_bjIntro(st[hz]))).slice(0,10);
  const fresh=known.length<6?_bjNewCandidates([last]).slice(0,6-known.length):[];
  const hard=Object.keys(st).filter(hz=>_bjIntro(st[hz])&&(st[hz].hist||[]).length>=2&&_bjDiff(st[hz])>=0.45&&!lastKeys.includes(hz)).sort((a,b)=>_bjDiff(st[b])-_bjDiff(st[a])).slice(0,5);
  let keys=[...known,...fresh,...hard];
  keys=keys.concat(_bjFocusSentences(lessons,keys,2));
  const qs=[..._bjQuestions(last.id).slice(0,4),..._bjPickQuestions(lessons.slice(0,-1),1)];
  bjStartSession([...new Set(keys)],'Voorbereiden op je bijles',{questions:qs});
}
function bjStartQuestions(lessonId){
  const qs=shuffle([..._bjQuestions(lessonId)]);
  if(!qs.length){showToast('Nog geen vragen bij deze les');return;}
  bjStartSession([],'Vragen van je docent',{questions:qs});
}

// ══════════════════════════════════════════════════════
// ZIN EVEN OVERSLAAN — 'Deze zin een week overslaan'
// ══════════════════════════════════════════════════════
function _bjExKey(ex){
  if(!ex) return null;
  const raw=ex.key||(ex.s&&ex.s.hz)||(ex.w&&ex.w.hz);
  if(!raw) return null;
  const k=bjKey(raw), st=_bjStore();
  if(st[k]) return k;
  // Werkwoord-oefening: zin zit in ex.s
  if(ex.s&&st[bjKey(ex.s.hz)]) return bjKey(ex.s.hz);
  return null;
}
function bjAfterRender(){
  if(!CL||CL.id!=='_bijles') return;
  const ex=EXS[EI], k=_bjExKey(ex);
  if(!k||k.trim().split(/\s+/).length<3) return; // alleen bij zinnen
  const btn=document.createElement('button');
  btn.className='bj-link-btn bj-skip-btn';
  btn.textContent='⏭ Deze zin een week overslaan';
  btn.onclick=()=>bjSkipSentence(k);
  document.getElementById('l-body').appendChild(btn);
}
function bjSkipSentence(k){
  const v=_bjStore()[k]; if(!v) return;
  v.snooze=Date.now()+7*864e5;
  save();
  // Rest van deze sessie: ook niet meer
  const rest=EXS.slice(EI+1).filter(e=>_bjExKey(e)!==k);
  EXS=[...EXS.slice(0,EI+1),...rest];
  showToast('Deze zin zie je een week niet');
  WAITING=false; hideFB(); nextEx();
}


// ══════════════════════════════════════════════════════
// EIGEN ZINNEN — zelf een zin maken met een (nieuw) woord
// S.bjMy: [{id,key,word,nl,text,d,checked,corr}]
// ══════════════════════════════════════════════════════
function _bjMy(){ return S.bjMy||(S.bjMy=[]); }
// Kies een woord dat je net kent (niveau 2-3), niet de afgelopen week al gebruikt
function _bjMakeEx(roman){
  const st=_bjStore(), now=Date.now(), used=new Set(_bjMy().filter(m=>now-m.d<7*864e5).map(m=>m.key));
  const cands=_bjList().flatMap(l=>l.items).filter(it=>!_bjIsSentence(it)&&!/…/.test(it.hz)&&st[it.hz]&&st[it.hz].intro&&(st[it.hz].masteryLevel||1)>=2&&(st[it.hz].masteryLevel||1)<=4&&!used.has(it.hz));
  if(!cands.length) return null;
  const it=cands[Math.floor(Math.random()*cands.length)];
  return {type:'make',key:it.hz,word:roman?(it.tr||it.hz):it.hz,tr:it.tr||'',nl:it.nl};
}
function bjRenderMake(ex,body){
  const roman=!!(CL&&CL._bjRoman);
  body.innerHTML=`
    <div class="type-pill">✍️ Maak zelf een zin</div>
    <p style="font-size:15px;font-weight:800;color:var(--ink);margin-bottom:12px">Maak een eigen zin met dit woord:</p>
    <div class="ctx-card" style="margin-bottom:14px;text-align:center">
      <div class="ctx-sentence">${_bjEsc(ex.word)}</div>
      ${roman||!ex.tr?'':`<div class="ctx-tr">${_bjEsc(ex.tr)}</div>`}
      <div class="ctx-nl">${_bjEsc(ex.nl)}</div>
    </div>
    <p style="font-size:12.5px;font-weight:700;color:var(--ink-m);margin-bottom:8px">Typ in Roman of in Dari. Denk aan het werkwoord achteraan.</p>
    <textarea class="t-inp bj-make-inp" id="bj-make" dir="auto" rows="3" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Jouw zin…"></textarea>
    <button class="btn-check" id="bj-make-btn">Klaar ✓</button>
    <button class="bj-link-btn" id="bj-make-skip" style="margin-top:8px">Nu even niet</button>`;
  const inp=document.getElementById('bj-make');
  document.getElementById('bj-make-btn').addEventListener('click',()=>bjCheckMake(ex,inp.value));
  document.getElementById('bj-make-skip').addEventListener('click',()=>{ if(!WAITING){ WAITING=true; nextEx(); } });
}
function bjCheckMake(ex,val){
  if(WAITING) return;
  val=(val||'').trim();
  if(!val){ document.getElementById('bj-make').focus(); return; }
  WAITING=true;
  const st=_bjStore(), v=st[ex.key]||{};
  const nm=s=>String(s||'').toLowerCase().replace(/[\u200c\u064B-\u0652]/g,'').replace(/[^\p{L}\p{N}\s-]/gu,' ').replace(/\s+/g,' ').trim();
  const T=nm(val), cand=[ex.key,v.tr,ex.word].filter(Boolean).map(nm);
  const firstTok=c=>c.split(' ')[0];
  const usedWord=cand.some(c=>T.includes(c)||T.split(' ').includes(firstTok(c)));
  const toks=val.split(/[،,.!?؟;]+/).map(c=>c.trim().split(/\s+/).map(_bjCore).filter(Boolean)).filter(c=>c.length);
  const lastF=toks.length?_bjFormOf(toks[toks.length-1].slice(-1)[0]):null;
  const anyF=toks.flat().map(_bjFormOf).find(Boolean);
  const roman=!!(CL&&CL._bjRoman);
  const lines=[];
  lines.push(usedWord?'✓ Je hebt het woord gebruikt.':'⚠️ Ik zie het woord niet terug in je zin — klopt dat?');
  if(lastF) lines.push(`✓ Werkwoord achteraan: ${roman?lastF.tr:lastF.hz+' ('+lastF.tr+')'} = ${lastF.nl}`);
  else if(anyF) lines.push(`⚠️ Het werkwoord ${roman?anyF.tr:anyF.hz+' ('+anyF.tr+')'} staat niet achteraan. In het Hazaragi komt het werkwoord aan het eind.`);
  else lines.push('💭 Ik herken geen werkwoord dat ik ken. Dat kan kloppen, je docent kijkt het na.');
  _bjMy().push({id:'m'+Date.now().toString(36),key:ex.key,word:ex.word,nl:ex.nl,text:val,d:Date.now(),checked:false,corr:''});
  if(usedWord){ CC++; LXP+=8; sfxCorrect(); sparkles(); } else { sfxWrong(); }
  save();
  const card=document.createElement('div');
  card.className='bj-ans-fb '+(usedWord&&lastF?'ok':'');
  card.innerHTML=`<div class="bj-ans-fb-ttl">💡 Je zin is bewaard</div>${lines.map(l=>`<div>${_bjEsc(l)}</div>`).join('')}
    <div class="bj-ans-judge-lbl" style="margin-top:8px">Je zin staat bij Mijn zinnen en bij Vragen voor je docent, zodat zij hem kan nakijken.</div>`;
  document.getElementById('l-body').appendChild(card);
  document.getElementById('bj-make-btn').style.display='none';
  document.getElementById('bj-make-skip').style.display='none';
  card.scrollIntoView({block:'nearest',behavior:'smooth'});
  showFB(true,'Mooi gemaakt!','Je zin is bewaard','');
}
// Lijst: mijn zinnen
function bjOpenMy(){ bjOpenLesson('__mijn'); }
function bjMyCorr(id,val){ const m=_bjMy().find(x=>x.id===id); if(!m) return; m.corr=val; m.checked=!!val.trim()||m.checked; save(); }
function bjMyToggle(id){ const m=_bjMy().find(x=>x.id===id); if(!m) return; m.checked=!m.checked; save(); renderBijles(); }
function bjMyDel(id){ S.bjMy=_bjMy().filter(x=>x.id!==id); save(); renderBijles(); }
function bjMyCopy(){
  const txt=_bjMy().map(m=>`${m.word} (${m.nl}): ${m.text}${m.corr?`\n→ verbeterd: ${m.corr}`:''}`).join('\n\n');
  if(!txt){ showToast('Nog geen zinnen'); return; }
  (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>showToast('Gekopieerd — stuur het naar je docent of plak het hier'),()=>showToast('Kopiëren lukt niet op dit toestel'));
}
function renderMy(){
  const wrap=document.getElementById('bj-content');
  document.getElementById('bj-sub').textContent='Zinnen die je zelf gemaakt hebt';
  const list=[..._bjMy()].sort((a,b)=>(a.checked-b.checked)||(b.d-a.d));
  const row=m=>`<div class="bj-dq${m.checked?' done':''}">
      <button class="bj-dq-check" onclick="bjMyToggle('${m.id}')">${m.checked?'✓':''}</button>
      <div class="bj-dq-body">
        <div class="bj-dq-les">${_bjEsc(m.word)} · ${_bjEsc(m.nl)}</div>
        <div class="bj-dq-q" dir="auto">${_bjEsc(m.text)}</div>
        <input class="bj-dq-ans" dir="auto" placeholder="Verbetering van je docent…" value="${_bjEsc(m.corr)}" onchange="bjMyCorr('${m.id}',this.value)">
        <button class="bj-link-btn" style="margin:4px 0 0;padding:0;font-size:12px" onclick="bjMyDel('${m.id}')">Verwijderen</button>
      </div>
    </div>`;
  wrap.innerHTML=`<div class="bj-detail-top">
      <button class="btn-x" onclick="bjBack()">←</button>
      <div class="bj-detail-ttl">Mijn zinnen</div>
    </div>
    <div class="bj-notes" style="margin-bottom:12px">In je herhaling krijg je af en toe een woord om zelf een zin mee te maken. Laat ze nakijken door je docent en schrijf de verbetering erbij. Plak daarna alles hier in de chat, dan zet ik de goede zinnen in je les.</div>
    ${list.map(row).join('')||'<div class="bj-empty-sub" style="text-align:center;padding:16px">Nog geen eigen zinnen. Ze komen vanzelf in je herhaling.</div>'}
    <button class="btn-home" style="margin-top:14px" onclick="bjMyCopy()">📋 Kopieer mijn zinnen</button>
    <button class="bj-link-btn" style="margin-top:8px" onclick="bjStartMake()">✍️ Nu een zin maken</button>`;
}
// Los oefenen: 3 zinnen maken
function bjStartMake(){
  const roman=_bjPracticeScript()==='roman';
  const exs=[0,1,2].map(()=>_bjMakeEx(roman)).filter(Boolean);
  const seen=new Set(); const uniq=exs.filter(e=>!seen.has(e.key)&&seen.add(e.key));
  if(!uniq.length){ showToast('Oefen eerst wat woorden, dan kun je er zinnen mee maken'); return; }
  bjStartSession([],'Eigen zinnen',{extraEx:uniq});
}
