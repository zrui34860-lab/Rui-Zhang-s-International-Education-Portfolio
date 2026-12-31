const cases={
research:renderHanoi,
names:renderNames,
survey:renderNames, // Keep existing links to the second field note working.
explorer:renderProduct,
trial:[
"数字产品  /  15 所高校|Digital product  /  15 universities",
"试用择校网站|Try the University Explorer",
"招生简章按学校发布，学生却常常从专业、预算或授课语言开始选。我把 15 所高校的本科申请信息整理成中英文条目，设计了一套能从学生的问题出发查找信息的界面。|Universities publish individual admissions guides. Students often start with a subject, a budget or a preferred language. I organized undergraduate information for 15 Chinese universities into searchable profiles in English and Chinese.",
"#一个可以动手试的例子|Try a search",
">切到英文版，输入 media。打开一所大学的详情，查看专业目录、授课语言和学费，再通过招生简章核对申请条件。|In English, search for “media”. Open a university profile, check the programs, teaching language and tuition, then follow the admissions guide to verify entry requirements.",
"@demo;试用 15 校演示版|Try the 15-university demo",
"#设计时的取舍|Design decisions",
"我把中文和英文授课的费用及语言要求分开列出，把学校官网和招生简章放在校名附近。择校建议单独呈现，方便学生区分我的判断与校方要求。|I separated tuition and language requirements by teaching language and placed official links beside each university’s name. My recommendations appear separately so readers can distinguish my judgment from university requirements.",
"这是作品集中的试运营版本，供体验检索流程。最新申请条件以各校当年公布的简章为准。|This pilot illustrates the search experience. Check each university’s current admissions guide before applying."],
workshops:renderWorkshops,
media:renderMedia,
podcast:renderPodcast,
stories:renderStories
};
const $=s=>document.querySelector(s), modal=$('dialog'), body=$('article');
let english=new URLSearchParams(location.search).get('lang')==='en',lastHash='',fromLink=false;
function t(s){let arr=s.split('|');return arr[Number(english)]||arr[0]}
function pauseEpisodes(){
 for(const video of body.querySelectorAll('video'))video.pause();
}
function draw(){
 document.documentElement.lang=english?'en':'zh-CN';
 document.title=t('张蕊 Rui Zhang · 国际教育作品集|Rui Zhang · International Education Portfolio');
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
 const id=location.hash.slice(1),items=Object.hasOwn(cases,id)?cases[id]:null;
 if(!items){pauseEpisodes();if(modal.open)modal.close();lastHash=location.hash;return}
 const inWorkshop=modal.open&&modal.classList.contains('workshop')&&id==='workshops';
 const inMedia=modal.open&&modal.classList.contains('media-case')&&id==='media';
 const sameNote=modal.open && body.dataset.note===id && (id==='research'||id==='names'||id==='survey'||id==='explorer'||id==='trial'||id==='podcast'||id==='stories');
 const position=(inWorkshop||inMedia||sameNote)?modal.scrollTop:0;
 body.dataset.note=id;
 const expanded=(inWorkshop||inMedia||(sameNote&&id==='podcast'))?[...body.querySelectorAll("details")].map(d=>d.open):null;
 modal.classList.toggle('workshop',id==='workshops');
 modal.classList.toggle('media-case',id==='media');
 const playback=(sameNote&&id==='podcast')?[...body.querySelectorAll('video')].map(video=>({
  position:video.currentTime,playing:!video.paused,volume:video.volume,muted:video.muted,rate:video.playbackRate
 })):null;
 pauseEpisodes();
 body.replaceChildren();
 if(typeof items==='function'){
   items(body,expanded);
   if(playback)body.querySelectorAll('video').forEach((video,i)=>{
     const saved=playback[i];
     if(!saved)return;
     video.volume=saved.volume;
     video.muted=saved.muted;
     video.playbackRate=saved.rate;
     if(saved.position>0)video.currentTime=saved.position;
     if(saved.playing)video.play().catch(()=>{});
   });
   if(!modal.open)modal.showModal();
   modal.scrollTop=position;
   return;
 }
 items.forEach((s,i)=>{
  const el=document.createElement(i===0?'div':i===1?'h2':s[0]==='#'?'h3':s[0]==='>'?'aside':s[0]==='@'?'a':'p');
  if(!i)el.className='tag';if(i===1)el.id='caseTitle';
  if(s[0]==='@'){let [to,label]=s.slice(1).split(';');el.className='primary';if(to==='demo'){el.href='explorer.html#'+(english?'en':'zh');el.target='_blank';el.rel='noopener'}else el.href='#'+to;s=label}
  el.textContent=t(s.replace(/^[#>]/,''));
  body.appendChild(el);
 });
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}
function leave(){pauseEpisodes();modal.close();history.replaceState(null,'',location.pathname+location.search+lastHash);if(!fromLink&&lastHash==='')$('#work').scrollIntoView();fromLink=false}
function swap(){english=!english;history.replaceState(null,'',location.pathname+(english?'?lang=en':'')+location.hash);draw()}
$('#locale').onclick=$('#swap').onclick=swap;
$('#exit').onclick=leave;modal.oncancel=e=>{e.preventDefault();leave()};
modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)leave()}};
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||!a.getAttribute('href').startsWith('#')||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
 if(Object.hasOwn(cases,a.hash.slice(1))){e.preventDefault();fromLink=true;history[modal.open?'replaceState':'pushState'](null,'',a.hash);draw()}});
window.addEventListener('hashchange',draw);window.addEventListener('popstate',draw);draw();
