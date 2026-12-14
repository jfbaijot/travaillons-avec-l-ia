"use strict";
/* Derived from the v1.7.1 shell. Only stable IDs travel between views. */
(() => {
let S;
const initialRules = () => ({step:0, answers:{}, adopted:false, confirm:null, revealed:false, mode:'without'});
const state = {
  r:initialRules(), tip:'start',
  f:{chosen:[], sent:false, last:null, questions:{}},
  c:{step:0, answers:{}}, stage:'LOG-01',
  expanded:{'body-saviez':true,'body-P02':true}
};
const version = document.currentScript.src.split('?')[1];
function chooseLanguage() {
  const code = new URLSearchParams(location.search).get('lang');
  return Object.keys(window.STR).includes(code) ? code : 'fr';
}
async function boot() {
  await Promise.all((window.additionalPacks || []).map(code => new Promise(resolve => {
    if (!/^[a-z]{2}$/.test(code) || window.STR[code]) return resolve();
    const script = document.createElement('script');
    script.src = 'js/strings.' + code + '.js' + (version ? '?' + version : '');
    script.onload = script.onerror = resolve;
    document.head.append(script);
  })));
  const selector = $('language');
  for (const id of ['fr', ...(window.additionalPacks || [])]) {
    const pack=window.STR[id];
    if (!pack) continue;
    const option=new Option(pack.name,id);
    option.lang=pack.lang;
    selector.add(option);
  }
  selector.hidden = selector.options.length < 2;
  selector.onchange = () => {
    const url = new URL(location.href);
    url.searchParams.set('lang', selector.value);
    try { history.replaceState(null, '', url.href); } catch { /* local file */ }
    render(selector.value, true);
  };
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  render(chooseLanguage(), false);
}
/* French punctuation never starts a line: the space before ? ! : ; » and after « becomes a non-breaking one, in every text shown */
(function nb(o) { const f = t => t.replace(/ ([?!:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
  for (const k in o) { const v = o[k]; if (typeof v === "string") { if (!/^https?:/.test(v)) o[k] = f(v); } else if (typeof v === "function") o[k] = (...a) => { const r = v(...a); return typeof r === "string" ? f(r) : Array.isArray(r) ? r.map(x => typeof x === "string" ? f(x) : x) : r; }; else if (v && typeof v === "object") nb(v); } })(window.STR.fr);
const $ = id => document.getElementById(id);
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };
const get = path => path.split(".").reduce((o, k) => (o == null ? o : o[k]), S);
const head = () => (innerHeight <= 420 ? 0 : document.querySelector("header.top").getBoundingClientRect().bottom) + 8;
const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const under = (e, now) => window.scrollTo({ top: window.scrollY + e.getBoundingClientRect().top - head(), behavior: still || now ? "auto" : "smooth" });
const put = (id,text) => { $(id).textContent = text; };
const show = (id,visible) => { $(id).hidden = !visible; };
const all = selector => [...document.querySelectorAll(selector)];
const plain = text => text.replace(/\u00a0/g, ' ');
function focusAt(target) {
  target.tabIndex = -1;
  target.focus({preventScroll:true});
}
function enter(id) {
  focusAt($(id));
  under($(id),true);
}
// Bring just the changed relationship into view, using actual rendered bounds.
function together(first,last) {
  const top = first.getBoundingClientRect().top, bottom = last.getBoundingClientRect().bottom + 6;
  const delta = Math.min(top-head(), Math.max(0,bottom-innerHeight));
  if (Math.abs(delta)>0.5) window.scrollBy(0,delta);
}
function render(code, switching) {
  // Keep the response in view if the visitor changes language while reading it.
  const keepAnswer = switching && state.f.questions.learn && $('p-fiche').classList.contains('on') &&
    $('learnFb').getBoundingClientRect().bottom>head() && $('learn').getBoundingClientRect().top<innerHeight;
  const point=switching && $('p-plus').classList.contains('on') && window.scrollY>0 && readingPoint();
  S = window.STR[code];
  $('language').value = code;
  $('language').setAttribute('aria-label', S.common.languages);
  $('nav').setAttribute('aria-label', S.common.pages);
  for (const id of ['heroT','nav','three','tips','effort','consider']) $(id).replaceChildren();
  all('.tipmsg').forEach(e=>e.replaceChildren());
document.documentElement.lang = S.lang;
document.querySelectorAll("[data-t]").forEach(e => { e.textContent = get(e.dataset.t); });
document.querySelectorAll("[data-title]").forEach(e => { e.textContent = S.titles[e.dataset.title]; });
document.querySelectorAll("[data-k]").forEach(e => { e.textContent = S.common.kDisc(e.dataset.k); });
/* ---------------- shell: brand, navigation, hash routes ---------------- */
$("brand").innerHTML = ""; $("brand").append(S.brand[0] + " ", el("span", "", S.brand[1]));
$("heroT").append(S.brand[0] + " ", el("span", "", S.brand[1]));
S.routes.forEach((r, i) => { const a = el("a"); a.href = "#" + r; if (S.navNum[i]) a.appendChild(el("b", "", S.navNum[i])); a.append(S.nav[i]); $("nav").appendChild(a); });
  S.home.three.forEach(x => { const a = el("a", "xp num"); a.href = "#" + x[2]; a.append(el("i", "", x[0]), el("b", "", x[1])); $("three").appendChild(a); });
  S.quand.levels.forEach(([label, explanation],i)=>{
    const row=el('li');
    row.append(el('b','',label),explanation);
    if(i>0 && i<4) {
      const a=el('a','',S.common.kDisc(i));
      a.href='#'+S.routes[i]; row.append(' ',a);
    }
    $('effort').append(row);
  });
  S.tip.methods.forEach((label,i)=>{
    const a=el('a'), row=el('li');
    a.href='#'+S.routes[i+1]+'-astuce';
    a.append(el('b','',label),el('small','',S.common.jump));
    row.append(a); $('tips').append(row);
  });
  for (const [title,why] of S.quand.consider) $('consider').append(el('h3','',title),el('p','',why));
  setupRules(); setupSheet(); setupReview(); setupPlus();
  all('.morebtn').forEach(b=>$(b.getAttribute('aria-controls'))._set(!!state.expanded[b.getAttribute('aria-controls')],true));
  route(null, switching);
  if(point && $(point.id)?.getClientRects().length){
    window.scrollBy(0,$(point.id).getBoundingClientRect().top-head()-point.y);
  }
  if(keepAnswer) keepVerdictInView();
}

function route(event, switching=false) {
  const ALL = S.routes;
  const raw = location.hash.replace('#', '');
  const parts = raw.split("-"); let i = ALL.indexOf(parts[0]); if (i < 0) i = 0;
  const r = ALL[i], menu = i;
  ALL.forEach((x, k) => $("p-" + x).classList.toggle("on", k === i));
  [...$("nav").children].forEach((a, k) => { if (k === menu) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  $("nav").children[menu].scrollIntoView({ block: "nearest", inline: "center" });
  const before = i>0 ? S.routes[i-1] : null;
  const after = i<S.routes.length-1 ? S.routes[i+1] : null;
  const p = $("prev"), n = $("next");
  p.classList.toggle("off", !before); n.classList.toggle("off", !after);
  if (before) { p.href = "#" + before; $("prevT").textContent = S.titles[before]; }
  if (after) { n.href = "#" + after; $("nextT").textContent = S.titles[after]; }
  document.title = i === 0 ? S.titles.accueil : S.titles[r] + " — " + S.titles.accueil;
  const sec = parts[1] ? document.querySelector("#p-" + r + ' [data-sec="' + parts[1].replace(/[^a-z0-9]/g, "") + '"]') : null;
  if (switching) return;
  if (sec && r==='plus') $('body-'+sec.dataset.sec)._set(true,true);
  if (event || sec) focusAt(sec || $('p-'+r).querySelector('h1'));
  window.scrollTo(0,0);
  if (sec) {
    // Use layout coordinates, unaffected by the inherited entrance transform.
    let top=0;
    for(let node=sec;node;node=node.offsetParent) top+=node.offsetTop;
    window.scrollTo(0,top-head());
  }
}
window.addEventListener('hashchange', route);
document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');
  if(!link) return;
  if(link.classList.contains('skip')) {e.preventDefault(); enter('main');}
  else if (link.hash === location.hash) {e.preventDefault(); route(e);}
});

function choices(id, keys, labels, act) {
  $(id).replaceChildren();
  keys.forEach((key,i)=>{
    const b=el('button','',labels[i]);
    b.type='button'; b.dataset.key=key;
    b.setAttribute('aria-pressed','false');
    b.onclick=()=>act(key,b);
    $(id).append(b);
  });
}
function pressed(id,key) {
  for(const b of $(id).children) b.setAttribute('aria-pressed',String(b.dataset.key===key));
}
function feedback(id,kind,label,reason) {
  const v=$(id);
  v.replaceChildren(); v.className='fb';
  if(!kind) return;
  v.classList.add(kind);
  const sign=el('span','fbsign', {ok:'✓', ko:'✗', na:'→'}[kind]);
  sign.setAttribute('aria-hidden','true');
  v.append(sign,el('span','fbtxt'));
  v.lastChild.append(el('b','',label));
  if(reason) v.lastChild.append(' '+reason);
}
function judge(id,key,correct,reason) {
  const kind=key ? (correct===key ? 'ok':'ko') : null;
  feedback(id,kind,S.common[kind],reason);
}

// 1. A classification is feedback. Only an explicit decision adopts a rule.
const categories={r1:'rule',r2:'rule',r3:'check',r4:'once',r5:'proposal'};
const rules=Object.keys(categories);
function setupRules() {
  const R=S.regles;
  if(R.shortRequest && R.request.includes(R.shortRequest)){
    const [before,after]=R.request.split(R.shortRequest);
    $('rReq').replaceChildren(before,el('mark','',R.shortRequest),after);
  }
  $('conversations').replaceChildren();
  R.examples.forEach(([label,quote],i)=>{
    const card=el('div','sanswer');
    card.append(el('small','',label),quote);
    if(i===1)card.append(el('p','',R.suggest));
    $('conversations').append(card);
  });
  $('places').replaceChildren(...R.where.map(v=>el('li','',v)));
  $('recap').replaceChildren();
  for(const [key,title] of Object.entries(R.statuses)){
    const list=el('ul');
    for(const id of rules.filter(k=>categories[k]===key)) list.append(el('li','',R.items[id].text));
    $('recap').append(el('h3','',title),list);
  }
  choices('categories',Object.keys(R.statuses),Object.values(R.statuses),(key,b)=>{
    state.r.answers[currentRule()]=key;
    drawSort();
    const fits=$('rNext').getBoundingClientRect().bottom-b.getBoundingClientRect().top+6<=innerHeight-head();
    together(b,$(fits?'rNext':'sortFb'));
  });
  choices('confirm',['yes','no'],R.confirm,(key,b)=>{
    state.r.confirm=key;
    drawRules();
    if(state.r.adopted)showAdoption(b);
    else together($('adopt'),b);
  });
  choices('compare',['without','withRules'],R.modes,mode=>{
    state.r.mode=mode; drawExample(); together($('compare'),$('outcome'));
  });
  choices('tipMode',['start','extract'],S.tip.modes,key=>{
    state.tip=key; drawTip(); together($('tipMode'),$('prompt-'+key).querySelector('h2'));
  });
  drawRules(); drawTip();
}
function currentRule(){ return rules[state.r.step-1]; }
function drawTip(){
  pressed('tipMode',state.tip);
  for (const k of ['start','extract'])show('prompt-'+k,state.tip===k);
}
function drawSort(){
  const id=currentRule(), k=state.r.answers[id], item=S.regles.items[id];
  put('counter',S.common.count.replace('{i}',state.r.step).replace('{n}',rules.length));
  put('statement',item.text); put('excerpt',item.excerpt);
  pressed('categories',k); judge('sortFb',k,categories[id],item.reason);
  show('rNext',!!k);
}
function drawRules() {
  const r=state.r, final=r.step>rules.length;
  show('rIntro',!r.step); show('rSort',r.step && !final); show('rFinal',final);
  show('rAgain',r.step>0);
  if(r.step && !final)drawSort();
  pressed('confirm',r.confirm);
  $('adopt').setAttribute('aria-pressed',String(r.adopted));
  show('adopted',r.adopted);
  show('newRequest',r.adopted && r.revealed);
  $('sendRequest').setAttribute('aria-expanded',String(r.adopted && r.revealed));
  if(!r.adopted)return;
  $('rules').replaceChildren(...ruleItems()); drawExample();
}
function ruleItems(){
  const kept=state.r.confirm==='yes'?['r1','r2','r3']:['r1','r2'];
  return kept.map(k=>el('li','',S.regles.items[k].text));
}
function drawExample(){
  const mode=state.r.mode, [context,reply,observation]=S.regles[mode];
  pressed('compare',mode); put('inputs',context);
  $('inputsList').replaceChildren(...(mode==='withRules'?ruleItems():[]));
  put('sample',reply); put('difference',observation);
}
$('sort').onclick=$('rNext').onclick=()=>{
  state.r.step++; drawRules(); enter(currentRule()?'rSort':'rFinal');
};
$('rAgain').onclick=()=>{state.r=initialRules();drawRules();enter('rIntro');};
function showAdoption(first){
  const button=$('sendRequest');
  const fits=button.getBoundingClientRect().bottom-first.getBoundingClientRect().top+6<=innerHeight-head();
  together(fits?first:$('instructions'),button);
}
$('adopt').onclick=()=>{
  state.r.adopted=!state.r.adopted;
  state.r.revealed=false;
  state.r.mode='without';
  drawRules();
  if(state.r.adopted)showAdoption($('adopt'));
};
$('sendRequest').onclick=()=>{
  if(!state.r.adopted)return;
  state.r.revealed=true;
  drawRules();
  enter('requestTitle');
};

// 2. One selection feeds the paper, both copy formats and the simulation.
const fields={f1:'goal',f2:'confirmed',f3:'obsolete',f4:'confirmed',f5:'sources',
  f6:'possible',f7:'abandoned',f8:'open',f9:'next'};
const has=k=>state.f.chosen.includes(k);
const questions=['learn','visible'];
const answers=['yes','no','unknown'];
function setupSheet(){
  const F=S.fiche;
  choices('options',Object.keys(fields),Object.keys(fields).map(k=>F.items[k]),(key,b)=>{
    const f=state.f;
    f.chosen=has(key)?f.chosen.filter(id=>id!==key):[...f.chosen,key];
    f.last=key; drawSheet(); together(b,b);
  });
  for (const b of $('options').children) {
    b.replaceChildren(el('span','',F.items[b.dataset.key]),el('span','filed'));
  }
  questions.forEach(id=>choices(id,answers,F.answers,(key,b)=>{
    state.f.questions[id]=key; drawQuestion(id);
    if(id==='learn') keepVerdictInView();
    else together(b,$(id+'Fb'));
  }));
  drawSheet(); questions.forEach(drawQuestion);
}
function drawQuestion(id){
  const k=state.f.questions[id], q=S.fiche[id];
  pressed(id,k);
  const box=$(id+'Fb'), separate=id==='learn';
  feedback(box.id,({yes:'ko',no:'ok',unknown:'na'})[k],q.feedback[answers.indexOf(k)],separate ? null : q.why);
  if(!separate || !k) return;
  // A01. Keep the four paragraphs in the same live region on a new choice.
  // Refresh them only when their language changes.
  const region=box.parentElement;
  if(region.dataset.pack===S.lang) return;
  const paragraphs=q.why.map((line,i)=>{
    const p=el('p');
    p.append(i+1===q.emphasis ? el('strong','',line) : line);
    return p;
  });
  region.replaceChildren(box,...paragraphs);
  region.dataset.pack=S.lang;
}
function keepVerdictInView(){
  const q=$('learnQ'), box=$('learnFb');
  const fits=box.getBoundingClientRect().bottom-q.getBoundingClientRect().top+6<=innerHeight-head();
  together(fits?q:$('learn'),box);
}
function groups(){
  return Object.keys(S.fiche.heads).map(h=>[h,Object.keys(fields).filter(k=>fields[k]===h && has(k))])
    .filter(([,keys])=>keys.length);
}
function sheetText(markdown){
  const F=S.fiche;
  const lines=[(markdown?'# ':'')+F.title];
  for(const [h,keys] of groups()){
    lines.push('',(markdown?'## ':'')+F.heads[h]);
    for(const k of keys) lines.push((markdown?'- ':'')+F.items[k]);
  }
  return lines.join('\n');
}
function drawSheet(){
  const f=state.f,F=S.fiche, filled=!!f.chosen.length;
  for(const b of $('options').children){
    const k=b.dataset.key;
    b.setAttribute('aria-pressed',String(has(k)));
    b.lastChild.textContent=has(k) ? '✓ '+F.heads[fields[k]] : f.last===k ? F.removed : '';
  }
  put('event',f.last ? (has(f.last)?F.added:F.removed)+' · '+F.heads[fields[f.last]]:'');
  $('paper').replaceChildren();
  if(!filled)put('paper',F.empty);
  for(const [h,keys] of groups()){
    const label=el('strong',['obsolete','abandoned'].includes(h)?'old':'',F.heads[h]);
    const ul=el('ul');
    for(const k of keys){
      const line=el('li','',F.items[k]);
      line.dataset.item=k; ul.append(line);
    }
    $('paper').append(label,ul);
  }
  document.querySelector('[data-copy="plain"]').disabled=!filled;
  all('#sheet .tipmsg,#mdBox .tipmsg').forEach(e=>e.replaceChildren());
  show('mdBox',filled); show('first',!filled); show('clear',filled);
  put('markdown',filled?sheetText(true):'');
  show('compose',!f.sent); show('send',!f.sent); show('simulation',f.sent);
  if(f.sent)drawReply();
}
function drawReply(){
  const F=S.fiche;
  // A dated decision has priority over an explicitly obsolete entry.
  const reply=has('f2')?[F.hello,F.date,has('f4')?F.cost:null,has('f8')?F.presence:null,F.sign]
    .filter(Boolean).join('\n') : (has('f3')?F.old:F.absent);
  put('reply',reply);
  put('verdict',has('f2') ? F.good : has('f3') ? F.outdated : F.unknown);
  for(const [id,keys] of [
    ['missing',['f1','f2','f4','f5','f8','f9'].filter(k=>!has(k))],
    ['unneeded',['f3','f6','f7'].filter(has)]
  ]){
    const ul=el('ul');
    for(const k of keys){
      const item=el('li');
      item.dataset.item=k;
      item.append(el('strong','',F.heads[fields[k]]),' · '+F.items[k]); ul.append(item);
    }
    $(id).replaceChildren(keys.length?ul:el('p','',F.emptyList));
  }
}
$('clear').onclick=()=>{
  Object.assign(state.f,{chosen:[],last:null});
  drawSheet();enter('compose');
};
$('transfer').onclick=()=>{
  state.f.sent=true;
  drawSheet(); enter('simulation');
  together($('simulation').querySelector('.sprompt'),$('reply'));
};
$('edit').onclick=()=>{state.f.sent=false;drawSheet();enter('compose');};

// 3. A verdict describes the visitor's actual text, even after a wrong answer.
function setupReview(){
  choices('decide',['yes','no'],S.relecture.options,(key)=>{
    state.c.answers['c'+state.c.step]=key;
    drawReview();
    const fits=$('judgeFb').getBoundingClientRect().bottom-$('source').getBoundingClientRect().top+6<=innerHeight-head();
    together($(fits?'source':'criticism'),$('judgeFb'));
  });
  drawReview();
}
function drawReview(){
  const C=S.relecture, {step,answers:a}=state.c;
  const key='c'+step;
  show('cIntro',step===0); show('judge',step===1||step===2); show('cFinal',step===3);
  show('cAgain',step!==0);
  $('notice').replaceChildren();
  C.parts.forEach((v,i)=>{
    const marked=!!a[key] && (step===1 ? i===1 : step===2);
    const line=el('div');
    if(marked && C.evidenceParts?.[key]?.[i] && v.includes(C.evidenceParts[key][i])) {
      const match=C.evidenceParts[key][i];
      const [left,right]=v.split(match);
      line.append(left,el('mark','',match),right);
    } else line.append(v);
    $('notice').append(line);
  });
  if(step===1 || step===2) {
    put('critNumber',C.crit.replace('{i}',step));
    put('claim',C[key][0]); pressed('decide',a[key]);
    judge('judgeFb',a[key],step===1?'yes':'no',C[key][1]);
    show('cNext',!!a[key]);
  } else if(step===3) {
    const [result,verdict]=C.outcomes[a.c1+'-'+a.c2];
    put('corrected',result); put('assessment',verdict);
  }
}
$('critique').onclick=$('cNext').onclick=()=>{
  state.c.step++; drawReview(); enter('source');
};
$('cAgain').onclick=()=>{state.c={step:0,answers:{}};drawReview();enter('source');};

// Optional page. Store only IDs. No translated text from a previous view is reused.
function linkTo(href,label){
  const a=el('a','',label);
  a.href=href;
  return a;
}
function tagged(label,detail,cls=''){
  const p=el('p',cls);
  p.append(el('strong','',label),' '+detail);
  return p;
}
function caption(detail){
  const p=el('p','note caption');
  p.append(el('span','badge illu',S.common.illu),' '+detail);
  return p;
}
function disclosure(parent,id,title,heading){
  const b=el('button','btn quiet morebtn',title),box=el('div','gone');
  b.type='button';
  b.id='toggle-'+id;
  box.id='body-'+id;
  b.setAttribute('aria-controls',box.id);
  if(heading){
    const h=el(heading);
    h.append(b);
    parent.append(h,box);
  }else parent.append(b,box);
  return box;
}
function copyBlock(parent,id,source,kind='instruction'){
  const button=el('button','btn',S.plus.copy[kind].label), msg=el('p','tipmsg');
  source.id='text-'+id;
  button.type='button';
  button.dataset.copy=source.id;
  button.dataset.destination=kind;
  msg.setAttribute('role','status');
  parent.append(source,button,msg);
  bindCopy(button);
}
// Plain message and preview share one string. Interpret only the two marked spans.
function messageView(raw,preview){
  const block=el(preview?'div':'pre',preview?'sanswer':'srcline');
  for(const token of raw.split(/(\*[^*\n]+\*|_[^_\n]+_)/g)){
    if(token.startsWith('*')||token.startsWith('_')){
      block.append(preview?el(token[0]==='*'?'strong':'em','',token.slice(1,-1)):el('mark','',token));
    }else block.append(token);
  }
  return block;
}
function surprise(box){
  const P=S.plus,W=P.whatsapp,F=S.fiche;
  const pos=plain(F.date).indexOf(plain(W.date)),end=pos+W.date.length;
  const marked=F.date.slice(0,pos)+'*'+F.date.slice(pos,end)+'*'+F.date.slice(end);
  const raw=[F.hello,marked,'_'+W.sign+'_'].join('\n\n');
  box.append(el('h2','',W.title),el('p','',W.intro),el('h3','',W.keep));
  copyBlock(box,'whatsapp',el('div','srcline',W.instruction));
  const why=el('p','',W.why);why.id='codeWhy';
  const known=el('p','',W.known);known.id='knownDate';
  const req=el('p','sprompt',F.request);req.id='waRequest';
  box.append(why,known,req,el('h3','',W.literal));
  copyBlock(box,'message',messageView(raw,false),'message');
  const result=messageView(raw,true);
  result.id='waExpected';
  const limit=el('p','',W.limit);
  limit.append(' ',linkTo('#regles',W.link));
  box.append(el('h3','',W.expected),result,caption(S.common.illustrated),el('p','',W.action),
    el('p','verdict',W.payoff),limit);
  const heading=el('h2','tiphead');
  heading.id='bitsTitle';
  heading.append(document.querySelector('#try1 .bulb').cloneNode(true),el('span','',P.bitsTitle));
  box.append(heading,el('p','',P.bitsIntro));
  collection(box,P.bits,P.change);
}
function collection(parent,entries,label){
  for(const item of entries){
    const box=disclosure(parent,item.id,item.title),c=item.combination;
    if(c){
      box.append(el('p','',c.intro),el('h2','',c.already),el('h3','',c.instructions));
    }
    copyBlock(box,item.id,el('div','srcline',item.instruction));
    if(c){
      for(const doc of c.documents){
        const p=tagged(doc.label,doc.detail);
        if(doc.link){
          const [before,after]=doc.label.split(doc.link);
          p.firstChild.replaceChildren(before,linkTo('#fiche',doc.link),after);
        }
        box.append(p);
      }
      box.append(el('h2','',c.today),el('p','verdict',c.notes),el('p','sprompt',c.request));
    }
    box.append(el('h3','',label),el('p','',item.why));
    if(item.link)box.lastChild.append(' ',linkTo(item.link.href,item.link.text));
    if(item.extra)box.append(el('h3','',S.plus[item.extra.kind]),el('p','',item.extra.text));
  }
}
function inspiration(box){
  const P=S.plus;
  box.append(el('p','',P.galleryIntro));
  collection(box,P.activities,P.shows);
  const back=el('p','after',P.returnTo);
  back.append(' ',linkTo('#plus-projet',P.sections.find(s=>s.id==='projet').title));
  box.append(back,el('p','verdict',P.question));
}
function project(box){
  const P=S.plus.project,title=el('h2','',P.title),buttons=el('div','seg'),stage=el('div');
  title.id='projectTitle';
  buttons.id='stages';
  buttons.setAttribute('role','group');
  buttons.setAttribute('aria-labelledby',title.id);
  stage.id='stage';
  stage.setAttribute('aria-live','polite');
  box.append(title,el('p','',P.intro),caption(P.origin),buttons,stage);
  const full=disclosure(box,'complete',P.more);
  full.append(el('p'));
  copyBlock(full,'complete',el('pre','srcline',P.complete),'complete');
  choices('stages',P.stages.map(s=>s.id),P.stages.map(s=>s.label),(key,b)=>{
    state.stage=key;
    drawStage();
    const fits=$('situation').getBoundingClientRect().bottom-buttons.getBoundingClientRect().top+6<=innerHeight-head();
    together(fits?buttons:b,$('situation'));
  });
  drawStage();
}
function drawStage(){
  const P=S.plus.project,F=S.fiche;
  const index=P.stages.findIndex(s=>s.id===state.stage),stage=P.stages[index];
  const shown=P.stages.slice(0,index+1).map(s=>s.id);
  const situation=el('p','',stage.situation),card=el('div','srcline'),list=el('ul');
  pressed('stages',stage.id);
  situation.id='situation';
  card.id='projectRules';
  for(const rule of P.rules.filter(r=>shown.includes(r.stage))){
    const li=el('li');
    li.dataset.rule=rule.id;
    if(rule.stage===stage.id)li.append(el('span','old badge',P.added),' ');
    li.append(rule.text);list.append(li);
  }
  card.append(el('b','',S.regles.rules),list);
  $('stage').replaceChildren(situation,card);
  if(stage.brief){
    const brief=el('div','srcline');
    brief.id='projectBrief';
    brief.append(el('b','',F.title));
    // Fixed teaching example. Do not read or overwrite the visitor’s own selection.
    for(const keys of [['f1'],['f2','f4'],['f5'],['f8'],['f9']]){
      const group=el('div'),ul=el('ul');
      for(const key of keys){
        const li=el('li','',F.items[key]);
        li.dataset.item=key;
        ul.append(li);
      }
      group.append(el('strong','',F.heads[fields[keys[0]]]),ul);
      brief.append(group);
    }
    $('stage').append(brief,el('p','',P.distinction));
  }
  const payoff=tagged(stage.key,stage.rest);
  if(stage.link)payoff.append(' ',linkTo(stage.link.href,stage.link.text));
  const [training,origin]=P.notes(!!stage.brief);
  $('stage').append(payoff,el('p','',training));
  $('body-complete').firstChild.textContent=origin;
}
function setupPlus(){
  const renderers={saviez:surprise,projet:project,idees:inspiration};
  $('doors').replaceChildren();
  $('sections').replaceChildren();
  for(const s of S.plus.sections){
    const a=linkTo('#plus-'+s.id,'');
    a.className='xp';
    a.append(el('b','',s.title),s.sub);
    $('doors').append(a);
    const card=el('section','card');
    card.dataset.sec=s.id;
    $('sections').append(card);
    const box=disclosure(card,s.id,s.title,'h2');
    renderers[s.id](box);
    const close=el('button','btn quiet',S.common.close);
    close.type='button';
    close.dataset.close='';
    box.append(close);
  }
  all('#sections .morebtn').forEach(bindDisclosure);
}
// Keep the nearest visible reading point when translated paragraphs change height.
function readingPoint(){
  const targets=all('#p-plus [id]').filter(n=>n.getClientRects().length);
  const nearest=targets.map(n=>({id:n.id,y:n.getBoundingClientRect().top-head()}))
    .sort((a,b)=>Math.abs(a.y)-Math.abs(b.y))[0];
  return nearest;
}

/* ---------------- shared: optional parts, tips ---------------- */
/* an optional part opens under its button and closes again; « Refermer et continuer » brings the visitor back to where the page goes on */
function bindDisclosure(b){
  const box = $(b.getAttribute("aria-controls"));
  const set = (v,quiet) => {
    state.expanded[box.id]=v;
    box.classList.toggle('gone',!v);
    b.setAttribute('aria-expanded',String(v));
    if (v&&!quiet) under(b,true);
  };
  b.onclick = () => set(box.classList.contains('gone'));
  box.querySelectorAll(':scope > [data-close]').forEach(c=>{
    c.onclick=()=>{set(false); b.focus({preventScroll:true}); under(b,true);};
  });
  box._set=set;
}
function bindCopy(b){
  const msg=b.nextElementSibling, id=b.dataset.copy;
  const isSheet=id==='plain'||id==='markdown';
  const txt=()=>plain(isSheet?sheetText(id==='markdown'):$(id).textContent);
  const done=ok=>{
    if(!b.isConnected)return;
    const messages=b.dataset.destination?S.plus.copy[b.dataset.destination]:isSheet?S.fiche:S.tip;
    msg.textContent=ok?messages.copied:messages.copyFail;
    if(!ok){
      const range=document.createRange(),selection=window.getSelection();
      range.selectNodeContents($(id==='plain'?'paper':id));
      selection.removeAllRanges();selection.addRange(range);
    }
    if(b.getClientRects().length)together(b,msg);
  };
  b.onclick = () => { try { navigator.clipboard.writeText(txt()).then(() => done(true), () => done(false)); } catch (e) { done(false); } };
}
all('.morebtn').forEach(bindDisclosure);
all('[data-copy]').forEach(bindCopy);
boot();
})();
