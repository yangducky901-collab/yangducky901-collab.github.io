const KEY='leather-vocab-v1';
const DAY=86400000;
let state = (()=>{ try{ return JSON.parse(localStorage.getItem(KEY)) || null; }catch(e){ return null; } })();
if(!state) state = {
  progress:{}, custom:[], days:{}, streak:0, lastDay:'',
  settings:{mode:'c2e', daily:10, theme:'light', books:{'补充':true,'涂饰':true,'Sheet1':true,'皮革术语汇总':true,'毛皮术语汇总':false,'自定义':true}}
};
state.settings = Object.assign({mode:'c2e',daily:10,theme:'light',books:{'补充':true,'涂饰':true,'Sheet1':true,'皮革术语汇总':true,'毛皮术语汇总':false,'自定义':true}}, state.settings||{});
state.settings.books = Object.assign({'补充':true,'涂饰':true,'Sheet1':true,'皮革术语汇总':true,'毛皮术语汇总':false,'自定义':true}, state.settings.books||{});
state.progress = state.progress||{}; state.custom = state.custom||[]; state.days = state.days||{};
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(state)); }catch(e){} }

function allWords(){
  let a=[]; Object.keys(BUILTIN).forEach(k=>a=a.concat(BUILTIN[k])); return a.concat(state.custom);
}
function enabledWords(){ return allWords().filter(w=>state.settings.books[w.book]!==false); }
function todayKey(d){ const x=d||new Date(); return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'); }
function yesterdayKey(){ return todayKey(new Date(Date.now()-DAY)); }

/* ---------- 视图切换 ---------- */
function showView(v){
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active',t.dataset.view===v));
  document.querySelectorAll('.view').forEach(s=>s.classList.toggle('active',s.id==='view-'+v));
  if(v==='library') renderBooks();
  if(v==='study') startSession(false);
  if(v==='stats') renderStats();
}
document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>showView(t.dataset.view)));

/* ---------- 词库 ---------- */
function renderBooks(){
  const g=document.getElementById('bookGrid'); g.innerHTML='';
  Object.keys(BUILTIN).concat(['自定义']).forEach(name=>{
    const words = name==='自定义' ? state.custom : BUILTIN[name];
    const learned = words.filter(w=>state.progress[w.id]).length;
    const mastered = words.filter(w=>state.progress[w.id] && state.progress[w.id].rep>=3).length;
    const on = state.settings.books[name]!==false;
    const d=document.createElement('div'); d.className='book';
    d.innerHTML = '<div class="bname">'+name+'</div><div class="bdesc">'+BOOK_META[name]+'</div>'+
      '<div class="bcount">'+words.length+'<small>条词条</small></div>'+
      '<div class="bprog">已学 '+learned+' · 已掌握 '+mastered+'</div>'+
      '<label class="toggle"><input type="checkbox" data-book="'+name+'" '+(on?'checked':'')+'> 加入今日学习</label>';
    g.appendChild(d);
  });
  g.querySelectorAll('input[data-book]').forEach(c=>c.addEventListener('change',()=>{
    state.settings.books[c.dataset.book]=c.checked; save();
  }));
  document.getElementById('importMsg').textContent = state.custom.length ? '已导入 '+state.custom.length+' 条自定义词条' : '';
}
document.getElementById('clearCustom').addEventListener('click',()=>{
  if(!state.custom.length) return;
  if(!confirm('清空全部自定义词条？内置三个词书不受影响。')) return;
  state.custom=[]; save(); renderBooks(); renderSearch();
});
function renderSearch(){
  const q=document.getElementById('searchInput').value.trim().toLowerCase();
  const box=document.getElementById('searchList');
  if(!q){ box.innerHTML='<div class="empty">输入关键词开始查找</div>'; return; }
  const hit=enabledWords().filter(w=>w.cn.toLowerCase().includes(q)||w.en.toLowerCase().includes(q)||w.note.toLowerCase().includes(q));
  if(!hit.length){ box.innerHTML='<div class="empty">没有匹配的词条</div>'; return; }
  box.innerHTML = hit.slice(0,60).map(w=>'<div class="wrow"><span>'+escapeHtml(w.cn)+'<span class="bk">'+w.book+'</span></span><span class="en">'+escapeHtml(w.en||'（纯中文术语）')+'</span></div>').join('') +
    (hit.length>60?'<div class="empty">仅显示前 60 条，共 '+hit.length+' 条匹配</div>':'');
}
function escapeHtml(s){ return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
document.getElementById('searchInput').addEventListener('input',renderSearch);

/* ---------- CSV 导入 ---------- */
function parseCSVLine(line, sep){
  const out=[]; let cur='', q=false;
  for(let i=0;i<line.length;i++){
    const c=line[i];
    if(c==='"'){ if(q && line[i+1]==='"'){cur+='"';i++;} else q=!q; }
    else if(c===sep && !q){ out.push(cur); cur=''; }
    else cur+=c;
  }
  out.push(cur); return out.map(s=>s.trim());
}
document.getElementById('csvFile').addEventListener('change',e=>{
  const f=e.target.files[0]; if(!f) return;
  const reader=new FileReader();
  reader.onload=()=>{
    let text=String(reader.result||'').replace(/^\uFEFF/,'').replace(/\r/g,'');
    const sep = text.split('\n')[0].includes('\t') ? '\t' : ',';
    const rows=text.split('\n').filter(l=>l.trim()).map(l=>parseCSVLine(l,sep));
    if(rows.length && /^(中文|单词|term|word)$/i.test(rows[0][0]||'')) rows.shift();
    const words=rows.filter(r=>r[0]&&r[1]).map((r,i)=>({id:'custom-'+i,cn:r[0],en:r[1],note:r[2]||'',book:'自定义'}));
    state.custom=words; save(); renderBooks(); renderSearch();
    document.getElementById('importMsg').textContent='已导入 '+words.length+' 条，词库视图已更新';
    e.target.value='';
  };
  reader.readAsText(f,'UTF-8');
});

/* ---------- 学习会话 ---------- */
let queue=[], qIndex=0, sessionTotal=0, reviewOnly=false, ctxVariant=0;
function buildQueue(review){
  reviewOnly=!!review;
  const now=Date.now(), words=enabledWords();
  const due=words.filter(w=>state.progress[w.id] && state.progress[w.id].due<=now);
  const fresh=words.filter(w=>!state.progress[w.id]);
  queue = review ? due.slice() : due.concat(fresh).slice(0, state.settings.daily);
  if(!review && queue.length<state.settings.daily && due.length){
    // 到期词优先，不足时已由新词补齐
  }
  qIndex=0; sessionTotal=queue.length;
}
function startSession(review){
  buildQueue(review);
  document.getElementById('dailySel').value=String(state.settings.daily);
  document.getElementById('modeSel').value=state.settings.mode;
  renderCard();
}
function currentWord(){ return queue[qIndex]; }
function renderCard(){
  const area=document.getElementById('studyArea'), empty=document.getElementById('studyEmpty');
  const w=currentWord();
  if(!w){ area.style.display='none'; empty.style.display='block'; updateStudyTop(); return; }
  area.style.display='block'; empty.style.display='none';
  const fc=document.getElementById('flipCard'); fc.classList.remove('flipped');
  const c2e=state.settings.mode==='c2e';
  const zhOnly=!w.en;
  document.getElementById('qLabel').textContent = zhOnly?'中文术语 · 翻面识记':(c2e?'中文 · 说出英文术语':'English · 说出中文术语');
  document.getElementById('aLabel').textContent = zhOnly?'别称与分类':(c2e?'对应英文':'中文释义');
  document.getElementById('qText').textContent = zhOnly?w.cn:(c2e?w.cn:w.en);
  document.getElementById('aText').textContent = zhOnly?('「'+w.cn+'」 · '+(w.note||'（无英文对照）')):(c2e?w.en:w.cn);
  document.getElementById('aNote').textContent = zhOnly?'':(w.note?('备注：'+w.note):'');
  document.getElementById('aMeta').textContent = '来自词书：'+w.book+' · 点击卡片可翻回正面';
  document.getElementById('recallInput').value='';
  document.getElementById('checkMsg').textContent='';
  document.getElementById('recallInput').placeholder = zhOnly?'纯中文术语：翻面看别称，直接点下方三档评分即可':(c2e?'输入英文术语后回车（可跳过）':'输入中文术语后回车（可跳过）');
  renderContext(w);
  updateStudyTop();
}
function updateStudyTop(){
  const done=Math.min(qIndex,sessionTotal);
  document.getElementById('todayCount').textContent=done+' / '+sessionTotal;
  document.getElementById('progressBar').style.width=(sessionTotal?done/sessionTotal*100:100)+'%';
}
document.getElementById('flipCard').addEventListener('click',()=>document.getElementById('flipCard').classList.toggle('flipped'));
document.getElementById('modeSel').addEventListener('change',e=>{state.settings.mode=e.target.value;save();renderCard();});
document.getElementById('dailySel').addEventListener('change',e=>{state.settings.daily=parseInt(e.target.value,10);save();startSession(false);});
document.getElementById('shuffleBtn').addEventListener('click',()=>{
  for(let i=queue.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]];}
  qIndex=0; renderCard();
});
document.getElementById('goReview').addEventListener('click',()=>startSession(true));
document.getElementById('goStats').addEventListener('click',()=>showView('stats'));

function stripParenthesis(s){ return s.replace(/[（(][^）)]*[）)]/g,'').trim(); }
function checkAnswer(input, answer){
  const norm=s=>s.trim().toLowerCase().replace(/\s+/g,' ');
  const v=norm(stripParenthesis(input)); if(!v) return false;
  const parts=answer.split(/[\/,，;、]/).map(x=>norm(stripParenthesis(x))).filter(Boolean);
  return parts.some(p=>p===v);
}
function doCheck(){
  const w=currentWord(); if(!w) return;
  const val=document.getElementById('recallInput').value;
  const msg=document.getElementById('checkMsg');
  if(!w.en){
    msg.className='checkmsg';
    msg.textContent='纯中文术语：翻面看别称与分类，直接点下方三档评分即可';
    document.getElementById('flipCard').classList.add('flipped');
    return;
  }
  if(!val.trim()){ msg.textContent=''; return; }
  const answer=state.settings.mode==='c2e'?w.en:w.cn;
  const ok=checkAnswer(val,answer);
  msg.className='checkmsg '+(ok?'ok':'no');
  msg.textContent = ok ? '✓ 正确：'+answer : '✗ 正确答案：'+answer;
  document.getElementById('flipCard').classList.add('flipped');
}
document.getElementById('checkBtn').addEventListener('click',doCheck);
document.getElementById('recallInput').addEventListener('keydown',e=>{if(e.key==='Enter')doCheck();});

const LADDER=[1,2,4,7,15,30,60,120,240];
function grade(g){
  const w=currentWord(); if(!w) return;
  const p=state.progress[w.id]||{rep:0,interval:1,due:0};
  if(g==='again'){ p.rep=0; p.interval=1; }
  else if(g==='hard'){ p.interval=Math.max(1,Math.round((p.interval||1)*1.2)); }
  else { p.rep=(p.rep||0)+1; p.interval=LADDER[Math.min(p.rep,LADDER.length-1)]; }
  p.due=Date.now()+p.interval*DAY; p.last=Date.now();
  state.progress[w.id]=p;
  const t=todayKey();
  state.days[t]=(state.days[t]||0)+1;
  if(state.lastDay!==t){ state.streak = state.lastDay===yesterdayKey()? state.streak+1 : 1; state.lastDay=t; }
  save();
  qIndex++; renderCard();
}
document.querySelectorAll('.grades button').forEach(b=>b.addEventListener('click',()=>grade(b.dataset.grade)));

/* ---------- AI 语境（示例占位，预留模型接口） ---------- */
const SAMPLE_CTX = {
 'Crust':{e:'After retanning and drying, the crust is sorted before the finishing line starts.',s:'一张皮从蓝湿皮走到成品，中间那站叫「皮胚 Crust」：水场结束、涂饰未开始。把 Crust 和 Wet blue、Finished leather 放进同一条时间线记，就不会混。',c:'Crust（皮胚/胚革）≠ Wet blue（蓝湿皮，仍含水）≠ Finished leather（成品皮，已完成涂饰）。'},
 'Top Coat':{e:'A thin top coat was sprayed to fix the gloss and improve rub resistance.',s:'底浆打底、面浆找色，最后一道才是「顶涂 Top Coat」。它是整张皮的门面，也是耐擦、耐光的最后防线。',c:'Top Coat（顶涂/光油）与 Top coat 只是大小写差异；不要和 Base Coat（底浆）、medium coat（中涂）混。'},
 'Buffing':{e:'Light buffing removed the grain defects before the sealer coat was applied.',s:'磨革 Buffing 决定粒面能不能被修掉；修完再封底 sealer coat，后面的涂层才吃得住。',c:'Buffing（磨革/磨面）是工序名；Buffing machine（磨皮机）是设备名，词书里两者都有。'},
 'Chrome-Free':{e:'The chrome-free upholstery leather was developed for the automotive specification.',s:'成品革品类里「无铬鞣 Chrome-Free」是一整组变体：沙发、鞋包、绒面、户外、羊皮、汽车革各有对应。按「革种 × 鞣法」二维表记，比逐条背快。',c:'Chrome-Free（无铬鞣）≠ Semi-Vegetable Tanned（半植鞣）；后者仍属植鞣体系。'},
 'Fullness':{e:'Fatliquoring was adjusted to improve the fullness and round handle of the crust.',s:'丰满度 Fullness、绵泡感 Sponginess、柔软度 Softness 是三个常被一起提起的手感指标：一个讲厚实、一个讲回弹、一个讲软硬。',c:'词书里「丰满度 Fullness」与「丰满性 Fullness」是同义重复；另有「肉感 round」也可对照记忆。'},
 'Iron':{e:'The grain was ironed after sealing to obtain a smooth, closed surface.',s:'封销涂之后烫平 Iron，再压平板 Plating，是让粒面平整的两道相邻动作。',c:'统一术语：烫平 = Iron / Ironing。词书里的 Plating 对应「压平板」，不是烫平。'},
 'patent leather':{e:'Patent leather requires a thick, high-gloss polyurethane film over the base coat.',s:'漆皮 patent leather 与漆革涂饰 Patent finish 是「成品」与「工艺」的一对；再往回接 PU finish 与 NC finish 两类成膜剂，整条线就串起来了。',c:'patent leather（漆皮，成品）≠ Patent finish（漆革涂饰，工艺）。'}
};
function contextFor(w){
  if(!w.en) return {e:'（纯中文术语 · 本词书无英文对照，暂无英文例句）',s:'「'+w.cn+'」属于毛皮工艺术语。'+(w.note||'')+' 先记住它出现在哪道工序，再记别称。',c:'本词书来自《毛皮工业术语汇总》原文，只有中文与别称，不参与中英互译判题。'};
  const key=w.en.replace(/[（(][^）)]*[）)]/g,'').trim();
  let hit=SAMPLE_CTX[w.en]||SAMPLE_CTX[key];
  if(!hit && /Chrome-Free|无铬鞣/i.test(w.en+w.cn)) hit=SAMPLE_CTX['Chrome-Free'];
  if(hit) return hit;
  const variants=[
    {e:'The technician recorded the '+w.en.toLowerCase()+' before moving to the next finishing step.',
     s:'今日生词里有「'+w.cn+'」('+w.en+')。先想它属于哪一段：水场、涂饰、物性检测，还是成品革品类？把它挂到工序线上，比孤立记忆牢。',
     c:'在同一词书里找形近或同义条目对照；'+w.en+' 可能与其他中文说法共用同一个英文词。'},
    {e:'In the process sheet, '+w.en.toLowerCase()+' is checked right after the preceding operation is confirmed.',
     s:'把「'+w.cn+'」放进一句现场话里：上一道工序做完，下一道开始前，师傅会确认这一项。场景越具体，越不容易忘。',
     c:'注意大小写与单复数不统一（如 Base Coat / Base coat），判题时已做忽略大小写的容错。'},
    {e:'A quality report listed '+w.en.toLowerCase()+' as one of the items to be verified before packing.',
     s:'想象检验台上摊开一张报告，「'+w.cn+'」是其中一行。它和同表的其他检测项一起出现时，记忆会互相带出来。',
     c:'一词多译（如 Matt / Dull、Thickness, Substance）在输入答案时接受任一写法。'}
  ];
  return variants[ctxVariant%variants.length];
}
function renderContext(w){
  const c=contextFor(w);
  document.getElementById('aiExample').textContent=c.e;
  document.getElementById('aiStory').textContent=c.s;
  document.getElementById('aiConf').textContent=c.c;
}
document.getElementById('regenBtn').addEventListener('click',()=>{ctxVariant++;const w=currentWord();if(w)renderContext(w);});

/* ---------- 统计 ---------- */
function dueCount(){ const n=Date.now(); return enabledWords().filter(w=>state.progress[w.id]&&state.progress[w.id].due<=n).length; }
function renderStats(){
  const words=enabledWords();
  const learned=words.filter(w=>state.progress[w.id]).length;
  const mastered=words.filter(w=>state.progress[w.id]&&state.progress[w.id].rep>=3).length;
  const fresh=words.length-learned;
  const mid=learned-mastered;
  const t=todayKey();
  const cards=[
    ['今日已学', state.days[t]||0],
    ['待复习', dueCount()],
    ['已掌握', mastered],
    ['连续天数', state.streak||0]
  ];
  document.getElementById('statsDate').textContent='共 '+words.length+' 条启用词条 · '+t;
  document.getElementById('statCards').innerHTML=cards.map(c=>'<div class="stat"><div class="n">'+c[1]+'</div><div class="l">'+c[0]+'</div></div>').join('');
  const total=words.length||1;
  const seg=[
    ['新词',fresh,'#C6D9F1'],['学习中',mid,'#4383D1'],['已掌握',mastered,'#1B416F']
  ];
  document.getElementById('distBar').innerHTML=seg.map(s=>{
    const pct=s[1]/total*100;
    return '<span style="width:'+pct+'%;background:'+s[2]+'" title="'+s[0]+' '+s[1]+'"></span>';
  }).join('');
  const days=[]; for(let i=6;i>=0;i--){const d=new Date(Date.now()-i*DAY);days.push([todayKey(d),state.days[todayKey(d)]||0]);}
  const mx=Math.max(1,...days.map(d=>d[1]));
  document.getElementById('weekChart').innerHTML=days.map(d=>'<div class="d"><div class="b"><i style="height:'+(d[1]/mx*100)+'%"></i></div><span>'+d[0].slice(5)+(d[1]?' · '+d[1]:'')+'</span></div>').join('');
}
document.getElementById('startReview').addEventListener('click',()=>{showView('study');startSession(true);});
document.getElementById('startNew').addEventListener('click',()=>{showView('study');startSession(false);});

/* ---------- 主题 / 重置 ---------- */
function applyTheme(){ document.documentElement.setAttribute('data-theme',state.settings.theme==='dark'?'dark':'light'); }
document.getElementById('themeBtn').addEventListener('click',()=>{
  state.settings.theme=state.settings.theme==='dark'?'light':'dark'; save(); applyTheme();
});
document.getElementById('resetBtn').addEventListener('click',()=>{
  if(!confirm('清空全部学习进度（词库和自定义词表会保留）？')) return;
  state.progress={};state.days={};state.streak=0;state.lastDay='';save();
  showView(document.querySelector('.tab.active').dataset.view);
});

applyTheme();
renderBooks();
renderSearch();

/* ===== PWA：安装引导 + 离线缓存 ===== */
let deferredInstall = null;
const installBtn = document.getElementById('installBtn');
const installModal = document.getElementById('installModal');
const helpBody = document.getElementById('installHelpBody');
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); deferredInstall = e;
  if (installBtn) installBtn.classList.add('ready');
});
window.addEventListener('appinstalled', () => {
  deferredInstall = null;
  if (installBtn) { installBtn.textContent = '已安装'; installBtn.classList.remove('ready'); }
});

function showInstallHelp() {
  if (!installModal) return;
  if (isStandalone()) {
    helpBody.innerHTML = '<b>已经安装好了</b><br>当前正以独立应用模式运行，有独立图标、全屏显示，断网也能继续背单词。';
  } else if (deferredInstall) {
    helpBody.innerHTML = '<b>可以一键安装</b><br>点「立即安装」，系统会把它添加到手机桌面；之后从图标打开即可，无需再输网址。';
  } else {
    helpBody.innerHTML = '<b>Android（Chrome / Edge / 三星浏览器）</b><br>打开本页 → 右上角菜单 → 「安装应用」或「添加到主屏幕」。<br><br>' +
      '<b>iPhone / iPad（Safari）</b><br>打开本页 → 底部「分享」按钮 → 下滑选「添加到主屏幕」。<br><br>' +
      '安装后有独立图标、全屏运行，词库与学习进度都存在本机，离线可用。';
  }
  installModal.style.display = 'flex';
}
if (installBtn) installBtn.addEventListener('click', async () => {
  if (deferredInstall) { deferredInstall.prompt(); await deferredInstall.userChoice; deferredInstall = null; }
  else showInstallHelp();
});
if (document.getElementById('installNow')) document.getElementById('installNow').addEventListener('click', async () => {
  if (deferredInstall) { deferredInstall.prompt(); await deferredInstall.userChoice; deferredInstall = null; installModal.style.display = 'none'; }
  else showInstallHelp();
});
if (document.getElementById('installModalClose')) document.getElementById('installModalClose').addEventListener('click', () => { installModal.style.display = 'none'; });
if (installModal) installModal.addEventListener('click', e => { if (e.target === installModal) installModal.style.display = 'none'; });
if (isStandalone() && installBtn) { installBtn.textContent = '已安装'; installBtn.disabled = true; }

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
