function renderMedia(root,expanded){
  function add(parent,tag,copy='',cls=''){
    const e=document.createElement(tag);
    if(copy)e.textContent=t(copy);
    if(cls)e.className=cls;
    parent.appendChild(e);
    return e;
  }
  add(root,'div','教育项目  /  分专业文书指导  ·  两次课|Education projects  /  Discipline-Specific Writing  /  Two classes','tag');
  add(root,'h2','不同专业，如何写好学习计划？|How to Tailor a Study Plan to Different Fields of Study').id='caseTitle';
  add(root,'p','同样是写个人经历，我会根据专业追问不同的问题。我请传媒申请者思考，自己从受众的反应中发现了什么。面对想当中文教师的学生，我更关心他们希望帮学习者解决什么困难，以及为此需要学会哪些教学方法。|I use different questions to help students write about their experiences. For media applicants, I ask what they noticed about their audience’s reactions. For future Chinese language teachers, I ask which difficulties they want to help learners overcome and how they plan to develop the skills to teach them.','mc-intro');

  const lesson=add(root,'section','','mc-first');
  add(lesson,'div','第一节课  /  传媒类专业 · 案例导入与写作框架|Class one  /  Media Studies · Case analysis and writing framework','mc-label');
  add(lesson,'h3','运营账号积累了上千粉丝，接下来写什么？|You’ve gained 1,000 followers. What comes next?');
  add(lesson,'p','我用中越双语课件展示两种写法。第一种写自己会剪辑、会修图，账号也有了流量。读到这里，我们知道了申请者做过什么，却还不知道这段经历为什么值得继续研究。|Using slides in Chinese and Vietnamese, I compared two approaches. The first listed editing skills and follower growth. It told us what the applicant had done, but left the academic question open.');
  add(lesson,'p','第二种从一个观察切入。同一个热点，为什么 TikTok 和 Facebook 上的用户反应不同？从受众差异谈到内容设计，就能解释为什么想学数字营销，以及未来怎样把它用在中越跨文化传播中。|The second started with an observation. Why did people on TikTok and Facebook respond differently to the same topic? Comparing audiences led to a reason to study digital marketing and an ambition to work in cross-cultural communication between China and Vietnam.');
  add(lesson,'p','我把写作框架归纳为专业兴趣、个人优势、独立思考、学习规划和未来方向五个部分。|The framework covers academic interests, personal strengths, independent thinking, study plans and future goals.','mc-framework');
  const prompts=add(lesson,'details','','mc-prompts');
  prompts.open=expanded?expanded[0]:false;
  add(prompts,'summary','五个写作问题与个人探索卡|Five writing prompts and a self-assessment card');
  const plan=add(prompts,'ol');
  for(const [a,b] of [
    ['专业兴趣|Interest','哪一次经历让你开始关注这个专业？|Which experience drew you to this field?'],
    ['个人优势|Strengths','你具体做了什么？有什么成果能说明你的能力？|What did you do, and what demonstrates your ability?'],
    ['创意与独立思考|Independent thinking','你发现了什么现象？你怎么解释它？|What pattern did you notice? How would you explain it?'],
    ['学习规划|Study plan','还缺哪些能力？准备用什么课程和实践来补足？|Which skills do you need, and which courses and projects could help you acquire them?'],
    ['未来方向|Future goals','学成之后，你想为谁解决什么问题？|Who would benefit from what you learn, and how?']
  ]){
    const item=add(plan,'li');add(item,'strong',a);add(item,'span',b);
  }
  add(prompts,'p','我还设计了一张个人探索卡，让学生写下感兴趣的传媒方向、能证明优势的经历、能力短板和下一步行动，并用 1–5 分评估自己对专业选择的信心。|I also designed a self-assessment card. Students could record their preferred media field, evidence of their strengths, skills to develop and a next step, then rate their confidence in the choice from 1 to 5.');
  const review=add(root,'section','','mc-second');
  add(review,'div','第二节课  /  国际中文教育专业 · 学生作业与我的点评|Class two  /  International Chinese Language Education · Draft review and feedback','mc-label');
  add(review,'h3','为什么想当老师，写清楚了。来华后怎么学呢？|The motivation to teach was clear. What would the student study in China?');
  add(review,'p','这份作业申请的是国际中文教育。学生写到，小时候很难在家附近找到合适的中文课，后来上课又要走很远。正因如此，学生希望将来能让家乡的孩子就近学中文。|This draft was for a degree in international Chinese language education. The student had struggled to find Chinese classes nearby and later had to travel a long way for lessons. That experience inspired a wish to teach children closer to home.');
  const verdict=add(review,'div','','mc-verdict');
  add(verdict,'strong','我的整体判断|My assessment');
  add(verdict,'p','这段经历把个人困难和未来想做的事连了起来，最值得保留。初稿把太多篇幅留给了成长故事，反复解释留学动机，却没有写出到中国以后打算怎样一步步成为老师。|The most compelling passage connected a personal obstacle to a future teaching goal. The draft spent so much space on childhood and repeated reasons for studying abroad that it never explained how the student would prepare to teach once in China.');
  add(review,'p','以下根据一份学生作业和我的逐段批注整理，已隐去个人信息。|Adapted from one student draft and my written comments. Identifying details have been removed.','mc-note');
  const rows=[
    ['保留|Keep','有说服力的选校和专业动机|Personal reasons for the choice','学生从自己的中文老师谈到目标大学，又写出希望改善家乡孩子学中文的条件。|A Chinese teacher inspired the university choice. A lack of local classes shaped the decision to teach.','我肯定了这两处细节。老师的故事回答了为什么选这所学校，孩子上课难的经历回答了为什么选这个专业。|I highlighted both details. One explained the choice of university. The other explained the choice of subject.'],
    ['压缩|Trim','童年故事占了太多篇幅|Too much childhood detail','从小时候模仿老师到给亲友讲题，几个故事都在说明自己从小喜欢教别人。|Several anecdotes about playing teacher and tutoring others made the same point.','把童年经历缩到一两句。把篇幅留给后来求学遇到的实际困难，以及由此产生的教学目标。|I suggested reducing the early stories to one or two sentences, leaving room for the difficulty of finding classes and the teaching goal it inspired.'],
    ['合并|Merge','来华理由与前文重复|A repeated explanation','写完专业动机后，学生又用一整段设问，解释为什么要到中国学中文。|After explaining the choice of major, the student opened a new paragraph to ask why studying in China mattered.','把理由压成一句，接在教学目标之后。这样读者就能看出，学生想系统学习汉语，是为了将来教得更好。|I suggested one sentence directly after the teaching goal, linking systematic language study in China to the kind of teacher the student hoped to become.'],
    ['补写|Add','还缺一份来华后的学习安排|The missing study plan','初稿写出了将来想做什么，却没有说明大学期间要学什么、怎样学。|The draft described a career goal without explaining what the student would study or how.','我建议补上来华后的具体学习计划，再检查各段详略。这份作业的篇幅目标是约 800 字。|I asked the student to add a concrete plan for studying in China and rebalance the sections. For this assignment, I suggested about 800 Chinese characters in total.']
  ];
  const list=add(review,'div','','mc-list');
  for(const [action,point,draft,comment] of rows){
    const item=add(list,'section','','mc-row');
    const head=add(item,'div','','mc-head');add(head,'span',action);add(head,'h4',point);
    const dl=add(item,'dl');
    add(dl,'dt','初稿|Draft');add(dl,'dd',draft);
    add(dl,'dt','我的点评|Feedback');add(dl,'dd',comment);
  }
  const end=add(review,'div','','mc-end');
  add(end,'h4','我在作业上留下的批注|From my written feedback');
  add(end,'blockquote','“这里写的非常好，是非常具体真实的，很打动人，一定要保留”|“This passage works beautifully. It’s specific, honest and moving. Keep it.”');
  add(end,'p','这句话写在学生希望让孩子就近学中文、也希望把课堂设计得更有趣的段落旁。|I wrote this beside the passage about making classes easier for children to reach and more engaging once they got there.');
}
