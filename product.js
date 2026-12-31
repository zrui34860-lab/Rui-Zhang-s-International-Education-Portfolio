function renderProduct(root) {
  function add(tag, wording, cls='', parent=root) {
    const el=document.createElement(tag);
    if (wording) el.textContent=t(wording);
    if (cls) el.className=cls;
    parent.appendChild(el);
    return el;
  }
  add('div','数字产品  /  网站设计|Digital tools  /  Website design','tag');
  add('h2','知道哪些大学有名，怎么选出适合自己的？|Which university is right for me?').id='caseTitle';
  add('p','和准备来中国读本科的国际学生交流时，我发现，很多人能说出几所中国名校。可一说到自己的成绩、想学的专业和能负担的学费，就很难判断该优先申请哪几所。这是我做这个双语择校网站的起点。|Many international students I spoke with could name several well-known universities in China. Once we started talking about their grades, what they wanted to study and what they could afford, it was much harder to decide where to apply. That’s why I built this bilingual website.');
  add('h3','这条招生信息，今年还适用吗？|Does this information still apply this year?');
  add('p','学生常从 Facebook 等社交平台上了解留学信息。一篇经验帖也许写的是去年的要求，转发时还可能漏掉适用的专业。我把「高校网站」和「招生简章」两个链接放在校名旁，学生看到感兴趣的项目，就能直接打开学校的原文核对。|Students often start on Facebook or other social platforms. A post might describe last year’s requirements, and a repost can leave out which programs they apply to. I put the university website and admissions guide beside each university’s name so students can check a program at the source.');
  add('h3','比较两所学校时，学生想知道什么？|What do students need to compare?');
  const rows=add('dl','','product-compare');
  for (const [question, answer] of [
    ['在哪里读？|Where would I live?','列出省份、城市、院校层次和类型，让学生先了解学校和它所在的地方。|I show the province and city alongside the university’s institutional level and type.'],
    ['能学什么？|What could I study?','把优势学科和本科招生专业分开列，方便学生确认感兴趣的专业是否招生、用中文还是英文授课。|I separate academic strengths from undergraduate offerings so students can check whether a major is available and in which language.'],
    ['费用合适吗？|Can I afford it?','分别列出中文和英文授课项目的学费及语言要求，同时整理可申请的奖学金。|I list tuition and language requirements separately for Chinese- and English-taught programs, along with scholarship options.']
  ]) {
    add('dt',question,'',rows);
    add('dd',answer,'',rows);
  }
  const advice=add('section','','product-advice');
  add('h3','我如何给出申请建议|How I make recommendations','',advice);
  add('p','我先按学生的成绩范围整理院校，再结合专业优势、授课语言、学费和奖学金，标出「首推」「次选」或「备选」。在「Rui 的建议」里，我会解释推荐的理由，提醒学生下一步该核对什么。|I group universities by academic profile, then weigh subject strengths, language, tuition and scholarships to suggest first choices, second choices and alternatives. In “Rui’s advice,” I explain my reasoning and what to check next.','',advice);
  const pair=add('div','','product-pair',advice);
  for(const [grades,school,reason] of [
    ['GPA 3.3–3.69','浙江师范大学|Zhejiang Normal University','如果想学汉语国际教育，我会优先推荐这所学校。这个专业是它的优势之一，奖学金选择也比较多。我还会提醒学生提前核对申请所需的证明材料。|For students interested in teaching Chinese to speakers of other languages, this is a first choice. It’s a strength of the university, which also offers several scholarships. I suggest checking the required certificates early.'],
    ['GPA 3.7–4.0','北京师范大学|Beijing Normal University','如果对心理学感兴趣，我会优先推荐这所学校，同时提醒学生查阅心理学院的具体要求，尤其要核对中文水平和高中数学、物理成绩。|For students drawn to psychology, this is a first choice. I suggest checking the psychology faculty’s specific requirements for Chinese proficiency and high school mathematics and physics grades.']
  ]) {
    const item=add('div','','',pair);
    add('span',grades,'',item);
    add('h4',school,'',item);
    add('p',reason,'',item);
  }
  add('p','这里的 GPA 分段和推荐顺序是我的择校建议，不代表校方的录取标准。|These GPA ranges and preferences reflect my advice. Each university sets its own admissions criteria.','product-note',advice);
  add('a','试用择校网站 →|Try the website →','primary').href='#trial';
}
