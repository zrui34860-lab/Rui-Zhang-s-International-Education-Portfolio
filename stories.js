const podcastExcerpt = [
  [
    "哈喽大家好，我是蕊老师。今天我们聊聊北京师范大学。听到“师范”两个字，你是不是先想到了当老师？如果你对心理学、历史或者地理感兴趣，这所大学也值得你仔细了解。",
    "Hi everyone, I’m Rui. Today we’re talking about Beijing Normal University. If the name makes you think of teacher training, you’re in good company. But if you’re drawn to psychology, history or geography, it’s worth a closer look, too."
  ],
  [
    "下一步，先找到你想学的专业，再翻到国际学生招生简章，确认今年是否招生、用什么语言上课。",
    "Next, pick a subject you’d like to study. Check the international admissions guide to see whether it’s open this year and which language you’ll study in."
  ]
];

function writingPage(root, label, title){
  function add(tag, text, cls='', parent=root) {
    const node=document.createElement(tag);
    if(text) node.textContent=t(text);
    if(cls) node.className=cls;
    parent.appendChild(node);
    return node;
  }
  add('div',label,'tag');
  add('h2',title).id='caseTitle';
  return add;
}

function episodePlayer(add,parent,slug,label) {
  const player=add('video','','episode-player',parent);
  player.setAttribute('aria-label',t(label));
  player.controls=true;
  player.playsInline=true;
  player.preload='none';
  player.poster=slug+'.jpg';
  player.src=slug+'.mp4';
  player.addEventListener('play',()=>{
    for(const other of body.querySelectorAll('video')) if(other!==player) other.pause();
  });
}

function renderPodcast(root,expanded){
  const add=writingPage(root,'内容创作  /  中文口播 · 中英双语字幕|Content creation  /  Mandarin with Chinese and English subtitles','《来华留学》播客|Study in China podcast');
  add('p','很多学生听过中国名校的名字，却拿不准哪一所适合自己。我想用一集播客的时间，陪他们读懂一所大学。除了介绍有哪些专业，我也会聊这所学校适合哪些学生，申请前又要留意什么。|Many students recognize the names of Chinese universities but are unsure which would suit them. I started this podcast to explore one university per episode, looking at its programs, who might thrive there and what to check before applying.');
  const feature=add('section','','episode-feature');
  episodePlayer(add,feature,'bnu','北京师范大学院校推荐|Beijing Normal University episode');
  const transcript=add('div','','episode-copy',feature);
  add('div','北京师范大学篇 · 双语改写节选|Beijing Normal University · Adapted excerpt','episode-label',transcript);
  add('h3','听到「师范」，你想到了什么？|What does “Normal University” mean?','',transcript);
  for(const lang of (english?[1,0]:[0,1])){
    const line=add('p',podcastExcerpt[0][lang],'',transcript);
    line.lang=lang?'en':'zh-CN';
  }
  const more=add('details','','episode-more',transcript);
  more.open=Boolean(expanded?.[0]);
  add('summary','继续阅读双语节选|Read the rest of the excerpt','',more);
  for(const lang of (english?[1,0]:[0,1])){
    const line=add('p',podcastExcerpt[1][lang],'',more);
    line.lang=lang?'en':'zh-CN';
  }
  add('h3','面对不同成绩的学生，我怎么选学校？|How I tailor recommendations to students’ grades');
  add('p','我用 GPA 帮学生缩小选校范围，再结合他们想学的专业，讲清楚一所学校值得了解的地方、学习成本和申请前要核对的条件。|I use GPA as a starting point for a shortlist. Then I look at what the student wants to study and explain the university’s strengths, costs and what to check before applying.');
  const levels=add('div','','creator-list');
  for(const [grade,school,reason] of [
    ['GPA 3.7–4.0','北京师范大学|Beijing Normal University','对心理学感兴趣的学生，我会从「师范」这个校名讲起，再提醒他们查看心理学院对中文水平和高中数学、物理成绩的要求。|For students interested in psychology, I start with what the university’s name suggests, then point them toward the faculty’s requirements for Chinese, mathematics and physics.'],
    ['GPA 3.3–3.69','浙江师范大学|Zhejiang Normal University','想学汉语国际教育的学生，我会带他们看看金华这座城市，了解学校的专业优势，再把学费和奖学金放在一起算一算。|For students interested in teaching Chinese, I introduce the city of Jinhua and the university’s strengths in the field, then look at tuition alongside scholarship options.']
  ]){
    const row=add('div','','',levels);
    add('span',grade,'',row);
    const text=add('div','','',row);
    add('h4',school,'',text);
    add('p',reason,'',text);
  }
  add('p','GPA 分段仅用于说明我的选校思路，具体申请条件以各校当年招生简章为准。|These GPA ranges illustrate my approach. Check each university’s current admissions guide for requirements.','episode-note');
  const scholarship=add('section','','episode-feature episode-scholarship');
  episodePlayer(add,scholarship,'csc','CSC 奖学金申请指南|CSC scholarship application guide');
  const guide=add('div','','episode-copy',scholarship);
  add('div','申请实务 · 2027–2028 学年|Application guide · 2027–2028','episode-label',guide);
  add('h3','CSC 奖学金怎么填报？|How do I apply for a CSC scholarship?','',guide);
  add('p','选好学校之后，申请表该怎么填？这一期我讲了 A 类和 B 类奖学金的区别，也梳理了申请系统的填报规则和需要准备的材料。|What comes after choosing a university? In this episode, I explain the difference between Type A and Type B scholarships, how the application system works and which documents to prepare.','',guide);
  const links=add('div','','creator-links');
  add('a','查看配套择校工具|Explore the companion tool','',links).href='#explorer';
  add('a','镜头里的中国 →|China through my lens →','',links).href='#stories';
}

function renderStories(root){
  const add=writingPage(root,'内容创作  /  镜头里的中国|Content creation  /  China through my lens','没想到，点赞最多的是天安门和故宫|My most-liked post was about Tiananmen and the Forbidden City');
  add('p','做播客之外，我也会分享最近觉得有意思的网络热梗，发几张旅行时拍的照片，聊聊沿途遇见的中国历史和文化。|Between podcast episodes, I share internet jokes that make me laugh, photos from my travels and stories about the history and culture of the places I visit.');
  const gallery=add('div','','story-gallery');
  for(const [src,alt,title,story,place,date,shortDate] of [
    ['beijing.webp','冬日的北京，我在天安门城楼前的侧影|My profile in front of Tiananmen Gate in winter','北京的冬天|Winter in Beijing','发天安门和故宫这组照片时，我只配了一句「北京的冬天❄️」。|I shared photos of Tiananmen Square and the Forbidden City with a simple caption, “Winter in Beijing ❄️.”','北京 · 天安门广场|Tiananmen Square, Beijing','2026-12-13','12 月 13 日|Dec 13'],
    ['fuzhou.jpg','福州街头的传统建筑与现代楼宇|Traditional rooflines against modern towers in Fuzhou','福州古厝，河内记忆|Fuzhou rooftops, memories of Hanoi','翻看夏天在福州拍的照片，古厝翘起的屋檐让我想起了河内的文庙和玉山祠。|Looking back at my summer photos of Fuzhou, the upturned eaves reminded me of the Temple of Literature and Ngọc Sơn Temple in Hanoi.','福建 · 福州|Fuzhou, Fujian','2026-12-20','12 月 20 日|Dec 20']
  ]){
    const frame=add('figure','','social-post',gallery);
    const head=add('div','','social-head',frame);
    add('span','RZ','social-avatar',head).setAttribute('aria-hidden','true');
    const profile=add('div','','',head);
    add('strong','Rui Zhang','',profile);
    add('span',place,'social-location',profile);
    add('time',shortDate,'',head).dateTime=date;
    const preview=add('button','','social-photo',frame);
    preview.type='button';
    preview.setAttribute('aria-label',t('放大照片|Enlarge photo')+' · '+t(title));
    preview.setAttribute('aria-haspopup','dialog');
    const img=add('img','','',preview);
    img.src=src;
    img.alt=t(alt);
    add('span','','zoom-mark',preview).setAttribute('aria-hidden','true');
    const caption=add('figcaption','','',frame);
    add('strong',title,'',caption);
    add('p',story,'',caption);
    preview.onclick=()=>{
      const viewer=add('dialog','','photo-viewer',frame);
      viewer.setAttribute('aria-label',t(title));
      const close=add('button','关闭 ×|Close ×','',viewer);
      const large=add('img','','',viewer);
      large.src=img.src;
      large.alt=img.alt;
      close.onclick=()=>viewer.close();
      viewer.onclick=event=>{if(event.target===viewer)viewer.close()};
      viewer.onclose=()=>{viewer.remove();preview.focus({preventScroll:true})};
      viewer.showModal();
    };
  }
  add('h3','谁在关注我？他们想聊什么？|The people who get in touch');
  add('p','随着关注我的人越来越多，聊起的话题也从留学申请延伸到了电影和旅行。|As more people have started following my work, our conversations have expanded from university applications to films and travel.');
  const replies=add('div','','creator-list story-list');
  for(const [who,subject,note] of [
    ['准备留学的学生|Prospective students','怎样申请中国大学|Applying to university in China','有准备来中国读书的学生，来找我聊自己的申请计划，希望听听我的建议。|Students planning to study in China have shared their application plans with me and asked for advice.'],
    ['越南研究生|A graduate student in Vietnam','一部关于丝绸之路的影片|A film about the Silk Road','一位越南研究生正在制作一部关于中国丝绸之路的影片，想听听我的意见。他对中国相当了解，称得上是个「中国通」。|A Vietnamese graduate student working on a film about the Silk Road in China asked for my perspective. He already knew China remarkably well.'],
    ['想看雪的读者|A reader dreaming of snow','想亲眼看看北京的雪|Seeing snow in Beijing','一位越南读者告诉我，自己从没见过雪，看到北京的雪景这么美，很想有一天来亲眼看看。|A reader from Vietnam told me how beautiful Beijing looked in the snow. They had never seen snow in person and hoped to visit Beijing one day to see it for themselves.']
  ]){
    const item=add('div','','',replies);
    add('span',who,'',item);
    const text=add('div','','',item);
    add('h4',subject,'',text);
    add('p',note,'',text);
  }
  add('aside','我在播客里讲过许多选择一所大学的理由。这条留言让我记住了一个人向往一座城市的理由——想亲眼看一场雪。|I talk about Beijing’s universities on the podcast. A reader reminded me that a reason to dream about visiting a city can be as simple as wanting to see snow.','story-end');
  add('a','← 来华留学播客|← Study in China podcast','creator-back').href='#podcast';
}
