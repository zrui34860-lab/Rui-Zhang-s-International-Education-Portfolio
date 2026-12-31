function fieldNote(root, label, title) {
  function add(tag, copy, cls='', parent=root) {
    const node=document.createElement(tag);
    if(copy) node.textContent=t(copy);
    if(cls) node.className=cls;
    parent.appendChild(node);
    return node;
  }
  add('div',label,'tag');
  add('h2',title).id='caseTitle';
  return add;
}

function renderHanoi(root) {
  const add=fieldNote(root,'实地调研  /  越南河内|Field research  /  Hanoi, Vietnam','河内调研手记|Hanoi field notes');
  add('p','在两场来华留学工作坊和分专业文书指导课之前，我在河内做了两轮问卷。那时我最想知道，越南学生最初是怎么对中国产生兴趣的？现在，他们又想多了解些什么？|Before I held two study-in-China workshops and taught students how to write study plans for different disciplines, I ran two surveys in Hanoi. What first sparked students’ interest in China? What were they curious about now?');
  add('h3','我问了什么|What I asked');
  add('p','其中一份问卷有 11 道题。这里摘出三组问题，按主题归纳。|I grouped the 11 questions from one of the surveys into three themes.','fn-meta');
  const outline=add('ul','','fn-outline');
  for (const [label,question] of [
    ['兴趣的起点|First encounters','最早是什么吸引了你？现在又通过哪些渠道了解中国？|What first drew you to China? How do you learn about it now?'],
    ['语言与文化|Language and culture','你喜欢中国文化的哪些方面？这和你学中文有什么关系？|Which aspects of Chinese culture interest you? How does that relate to learning Chinese?'],
    ['想要的体验|Experiences','如果有免费的中国主题课，你想学什么？如果语言不成问题，你想怎样了解中国？|What would you like to learn in a free class about China? Without a language barrier, how would you explore China?']
  ]) {
    const row=add('li','','',outline);
    add('strong',label,'',row);
    add('span',question,'',row);
  }
  add('h3','两个让我惊喜的发现|Two things that surprised me');
  add('p','问起对中国文化的兴趣，音乐和旅行排在前两位。可当我问大家最想上什么主题的课时，排在第一位的却是传统文化。把两道题放在一起看，我才发现，平时喜欢听什么、玩什么，和愿意花时间坐下来学什么，答案可以很不一样。|Music and travel topped the list of cultural interests. When I asked what students would most like to take a class on, traditional culture came first. Seeing the answers side by side made me realize how much the question mattered. What you enjoy in your free time can be quite different from what you’d choose to study.');
  add('p','还有一道题，问的是如果没有语言障碍，大家想怎样进一步了解中国。在回答这道题的 38 人中，有 25 人选了和中国人交流或交朋友。|Another question asked how people would get to know China if language were no obstacle. Of the 38 people who answered, 25 chose talking to people from China or making friends with them.');
  add('aside','有人从一首歌开始认识中国，有人从一次旅行开始。读着这些回答，我仿佛看见一条条溪流，从不同的地方出发，最终汇入中华传统文化这条大河。而我也透过他们的眼睛，重新认识了自己熟悉的文化。那一刻，「文明交流互鉴」对我而言有了具体的模样。|For some, getting to know China began with a song. For others, it began with a journey. Reading their answers, I pictured streams flowing from different places into the great river of Chinese cultural tradition. Through their eyes, I saw my own culture anew. In that moment, I understood what it means for people from different cultures to learn from one another.','fn-thought');
  add('a','从「蕊」聊起 →|A story about names →','fn-next').href='#names';
}

function renderNames(root) {
  const add=fieldNote(root,'实地调研  /  文化交流|Field research  /  Cultural exchange','从「蕊」聊起|It started with my name');
  const letter=add('div','','fn-letter');
  letter.setAttribute('aria-hidden','true');
  add('span','蕊','',letter);
  add('i','Rui','',letter);
  add('p','完成这项调查不久，我在河内文庙附近的一家咖啡馆里偶遇了一位越南学生。闲聊时，她告诉我，她很喜欢我的名字 Rui。她说，「蕊」在越南语里读起来很好听，寓意也很美。|Shortly after I finished the survey, I happened to meet a Vietnamese student at a café near the Temple of Literature in Hanoi. We struck up a conversation, and she told me how much she liked my name, Rui (蕊). She loved both the sound of it in Vietnamese and what it meant.');
  add('p','聊着聊着，她也说起了自己的名字。她是佛教徒，除了平时用的名字，还有一个法名。|As we talked, she told me about her own names. She’s a Buddhist, and alongside her everyday name she has a Dharma name.');
  add('p','最让我意外的是这个法名的来历。听她说，我才知道，她的法名先由梵文译成中文，再从中文进入越南语，并没有直接照着梵文的读音来取。我们从一个「蕊」字，聊到了一个名字在三种语言之间走过的路。|What surprised me was how her Dharma name had reached her. As she explained it, the name was first translated from Sanskrit into Chinese and then passed into Vietnamese, with no direct transliteration from Sanskrit. We’d started with a single character in my name and ended up tracing hers through three languages.');
  const thought=add('aside','','fn-thought');
  add('strong','原来，文化之间有这样千丝万缕的联系。|I hadn’t realized how many threads connect our cultures.','',thought);
  add('p','做问卷时，我一直在问越南学生想了解中国的什么。那天，轮到我想多听一点了。|In my surveys, I’d kept asking Vietnamese students what they wanted to know about China. That day, I was the one who wanted to hear more.','',thought);
  add('a','← 河内调研手记|← Hanoi field notes','fn-next').href='#research';
}
