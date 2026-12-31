function renderWorkshops(root, expanded) {
  const questions = [
    [
      '专业选择|Choosing a major',
      '想学传媒，新闻和影视哪个更好就业？选学校时要看什么？|Which has better job prospects, journalism or film? How should I choose a university?',
      '学生想知道两个方向毕业后具体做什么工作，在校期间又能做哪些准备。|The student wanted to picture the day-to-day work in each field and understand how to prepare for it at university.',
      '我用采访、品牌策划和内容运营说明新闻传播的工作，再用拍摄和剪辑介绍影视制作。喜欢策划，还是更想拿起摄像机？想清楚这一点，再去看学校的课程、城市里的实习机会和可以积累的作品。|I compared reporting, brand communications and content management with filming, editing and production. Would you rather plan a campaign or work behind a camera? That gives you a reason to compare courses, local internships and opportunities to build a portfolio.'
    ],
    [
      '升学路径|Choosing a degree path',
      '我在海外读书，影视实践不多。毕业后该先读一年中文再申请硕士，还是重读本科？|I’m studying abroad and have little production experience. Should I study Chinese for a year before a master’s, or start a second bachelor’s?',
      '同样是问传媒，这位学生担心的是现有基础够不够，值不值得再投入几年时间。|Here the decision hinged on preparation and the cost of spending several more years in school.',
      '我把中文水平和专业能力分开讨论。语言可以在当地准备，来华进修也可以同时积累作品。还要把本科课程、实践经历与目标硕士的要求逐项对照，才能判断是否有必要重读本科。|I separated language readiness from production skills. Chinese study could begin at home, or a language year in China could include practical projects. Before recommending another degree, I would compare prior coursework and portfolio work with the entry requirements of the intended master’s program.'
    ],
    [
      '申请背景|Application profile',
      'GPA 3.4，课外活动和科研经历都不多，怎么择校、写好学习计划？|My GPA is 3.4 and I have little research or extracurricular experience. How can I choose a school and write a convincing study plan?',
      '我理解，学生想知道缺少科研和课外活动时，已有的经历里还有什么值得写。|The student was unsure which experiences counted without formal research or competition awards.',
      '我建议先确定目标专业，再看已有经历能说明什么。比如做过视频剪辑，就写清自己负责哪一段、遇到什么问题、怎样解决。没有做过的事不必补写，欠缺的能力可以转化为具体学习目标。|I suggested starting with the intended major and looking for evidence in real experience. For a video project, describe the part you edited, a problem you faced and how you solved it. Skills you still need can become concrete study goals.'
    ],
    [
      '学习计划|Study plan',
      '怎样让自己的学习计划有吸引力？|What makes a study plan stand out?',
      '这位学生已经在准备材料，需要把个人经历、专业兴趣和下一步计划写成一条清楚的线索。|At the writing stage, the challenge was connecting past experience to an academic interest and a feasible next step.',
      '我请学生结合之前分享的学习计划资料，回看三个问题。我做过什么？这件事让我想继续学什么？到了目标学校，我准备怎样做？|I referred the student to the study plan materials I had shared. Three prompts sum up the approach. What have I done? What do I want to learn because of it? How will I pursue that at this university?'
    ],
    [
      '院校与奖学金|Universities and funding',
      '我学公共关系，准备考 HSK 六级，想申请中国政府奖学金。哪些学校适合我？|I study public relations and plan to take HSK 6. Which universities could fit my plans for a Chinese Government Scholarship?',
      '学生希望把语言优势、专业方向和经费需求放到同一份择校清单里。|The student needed a shortlist that took account of language skills, subject fit and funding together.',
      '我先列举有相关专业的学校，再说明还缺哪些信息。申请本科还是硕士？目前的成绩和项目经历如何？计划报考的等级也要和已取得的成绩分开看。明确这些条件后，才能逐校核对招生简章和奖学金要求。|I offered examples of universities with relevant programs and explained what was missing. Which degree level? What grades and project experience? A planned language test is different from a score already earned. With those details, the student could check the admissions and funding criteria for each program.'
    ]
  ];
  const resources = [
    ['奖学金匹配筛查表|Scholarship screening worksheet','把申请资格、专业匹配、授课语言和时间安排逐项列出，筛选后再写下每项任务的截止日期。|Check eligibility, subject fit, language and timing, then assign deadlines to the next steps.'],
    ['来华留学奖学金精选指南|Selected scholarships for study in China','按项目查看资助对象和查询入口，再回到高校官网核实申请条件。|Look up potential funding options and where to verify the current rules with each university.'],
    ['中国城市产业布局|Industries and living costs across China','用七大区域示意图比较产业特色和生活成本，再结合专业和预算缩小城市范围。|Compare regional industries and living costs to shortlist cities that fit a subject and budget.']
  ];
  const add=(tag,txt,cls='',parent=root)=>{
    const node=document.createElement(tag);
    if(txt)node.textContent=t(txt);
    if(cls)node.className=cls;
    parent.appendChild(node);
    return node;
  };
  add('div','教育项目  /  越南学生线上工作坊|Education projects  /  Online workshops for Vietnamese students','tag');
  add('h2','来华留学，从学生的问题讲起|Studying in China through students’ questions').id='caseTitle';
  add('p','我策划并主持了两场线上工作坊。第一场结束时，两位提问的学生都问到了择校。准备第二场时，我提前收集问题，专门留出时间讨论每个人做选择时遇到的困难。|I designed and led two online workshops. Both students who spoke up in the first session asked about choosing a university. Before the second, I collected questions in advance and set aside time to work through individual decisions.','ws-lead');
  const sessions=add('div',null,'ws-sessions');
  function session(label,title,desc){
    const s=add('section',null,'',sessions);
    add('span',label,'ws-meta',s);add('h3',title,'',s);add('p',desc,'',s);
  }
  session('第一场 · 约 50–60 人|First session · About 50–60 students','来华留学机会探索|Exploring opportunities in China','我演示了怎样查中国政府奖学金、地方政府奖学金和校级奖学金，用自己的田野考察与中希交流经历讲申请材料怎么写。最后，请学生在北京和上海之间做选择，说明专业、实习机会和生活预算如何影响决定。|I showed students how to find government and university scholarships and used my fieldwork and Sino-Greek exchange experience to illustrate application writing. Students then weighed Beijing against Shanghai in terms of their major, internships and living costs.');
  session('第二场 · 约 30–40 人|Second session · About 30–40 students','国际中文教育项目与专场答疑|Teaching Chinese internationally and a student Q&A','我用教学案例大赛、微课制作和线上教学说明怎样积累国际中文教育实践，也介绍了国际经贸竞赛。接着，我把学生提前提交的问题带进课堂，逐个讨论。|I introduced teaching case competitions, short video lessons and online teaching as ways to gain experience in Chinese language education. I also covered international trade competitions, then worked through questions submitted before the session.');
  const qa=add('section',null,'ws-qa');
  add('h3','学生问了什么，我如何回应|What students asked and how I responded','ws-title',qa);
  add('p','两位同学都想学传媒。一位在选职业方向，另一位在考虑是否值得重读本科。他们需要的建议很不一样。|Two students were interested in media. One was weighing careers. The other was deciding whether to start another undergraduate degree. They needed very different advice.','',qa);
  add('p','经过观察，我发现他们的问题主要集中在以下5个方面。|I found that students’ questions centered on five main areas.','ws-note',qa);
  questions.forEach(([tag,q,need,answer],i)=>{
    const box=add('details',null,'ws-question',qa);box.open=expanded?expanded[i]:i===0;
    const summary=add('summary',null,'',box);
    add('span',tag,'ws-meta',summary);
    add('strong',q,'',summary);
    add('h4','我听到的需求|What the student needed','',box);
    add('p',need,'',box);
    add('h4','我的回应|My response','',box);
    add('p',answer,'',box);
  });
  add('h3','我的反思与课后问卷|Reflections and the follow-up survey','ws-title');
  add('p','第一场我讲得有些快，现场只有两位学生提问。第二场我放慢语速，用提前收集的具体问题开场讨论，约有 5–8 位学生参与互动。两场的规模不同，单看发言人数，还不能判断学生离开时是否更清楚该怎么选。|I spoke quite quickly in the first session, and only two students asked questions. In the second, I slowed down and opened the discussion with submitted questions. Around five to eight students joined in. The groups differed in size, and participation alone could not tell me whether students left better equipped to decide.');
  const note=add('div',null,'ws-survey');
  add('h4','我在反馈问卷里接着问|What I asked in the feedback survey','',note);
  const list=add('ul',null,'',note);
  for(const q of ['听完以后，你现在最想解决的一个问题是什么？|What is the one question you most want to resolve after the workshop?','哪里讲得不够清楚，或者留给你提问的时间不够？|What was unclear, or where did you need more time to ask questions?','如果再参加一场，你希望我们具体讲什么？|Which topic would you like us to explore next?'])add('li',q,'',list);
  add('p','以上为问卷主题概述。我也希望听到没有在现场发言的同学的想法。|These prompts summarize the survey themes. I wanted students who hadn’t spoken during the session to have a chance to contribute, too.','ws-note',note);
  add('h3','给问卷参与者的三份指南|Three resources for survey participants','ws-title');
  add('p','为了感谢同学填写反馈问卷，我准备了一套留学指南，让他们课后可以自己筛选奖学金、查找项目，再比较目标城市。|As a thank-you for completing the survey, I prepared a toolkit students could use to screen scholarships, look up programs and compare cities after the workshop.');
  const diagrams=[
    `<g stroke="#214aa4" fill="#fff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
      <rect x="32" y="13" width="53" height="64" rx="6"/>
      <rect x="46" y="8" width="25" height="10" rx="4" fill="#a8c9ff"/>
      <path d="M43 32l3 3 6-7m-9 19 3 3 6-7m-9 18 3 3 6-7" fill="none" stroke="#08725e"/>
      <path d="M59 32h15m-15 14h13M59 60h8"/>
      <circle cx="85" cy="62" r="13" fill="#ffda91"/><path d="M85 56v7l5 2" fill="none"/>
    </g>`,
    `<g stroke="#214579" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M19 22h30q8 0 11 5 3-5 11-5h30v47H72q-9 0-12 5-3-5-12-5H19Z" fill="#fac889"/>
      <path d="M25 16q27-2 35 6 8-8 35-6v46q-25-2-35 6-10-8-35-6Z" fill="#fff"/>
      <path d="M60 22v46M34 31h16M34 40h12M34 49h16M70 51h16" fill="none"/>
      <path d="M78 24l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z" fill="#ffb140"/>
    </g>`,
    `<g stroke="#176552" fill="#fff" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.5">
      <path d="M12 71h96M19 71V38h22v33m0 0V20h25v51m0 0V47l14-8v8l17-8v32"/>
      <path d="M26 47h7m-7 8h7m17-24h7m-7 10h7m-7 10h7m18 6h5m7 0h4M50 71V61h7v10"/>
      <path d="M96 19c0 8-12 19-12 19S72 27 72 19a12 12 0 1 1 24 0Z" fill="#ffb779"/><circle cx="84" cy="19" r="4"/>
    </g>`
  ];
  const guides=add('div',null,'ws-guides');
  resources.forEach(([title,desc],i)=>{
    const box=add('section',null,'ws-guide',guides);
    const icon=add('div',null,'ws-icon',box);
    icon.innerHTML='<svg viewBox="0 0 120 84" aria-hidden="true" focusable="false">'+diagrams[i]+'</svg>';
    const text=add('div',null,'',box);
    add('h4',title,'',text);
    add('p',desc,'',text);
  });
  add('p','以上简图仅用于展示工作坊成果。自筛表用于个人规划，奖学金要求请以当年官方通知为准。产业图为教学示意。|These illustrations show the types of materials prepared for the workshops. The worksheet is a planning aid. Refer to current official notices for eligibility. The regional graphic is illustrative.','ws-note');
}
