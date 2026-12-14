const translations = {
  en: {
    navAbout: "About", about: "About Me", work: "Work", contact: "Contact", myWork: "My Work", myContact: "Contact Me", portfolio: "Personal Portfolio", headline: "Curious about people, technology, and what’s possible.", greeting: "It’s a pleasure to meet you!", samples: "Sample photographs", learning: "Always curious, always learning.", meow: "Meow?", hi: "Oh, hi again!", bio: "My background is in Animation and Digital Arts at Lingnan University. I’m currently pursuing an MSc in Technology Leadership and Entrepreneurship at HKUST.", curious: "I’m interested in how people, technology, and business can come together to solve everyday problems.", interests: "Outside of work", hobbies: "I enjoy spending time with my cats and keeping a record of everyday moments with my camera.", experience: "Education and experience", workTitle: "Things I’ve worked on.", product: "Product & Innovation", commercial: "Commercial Experience", creative: "Creative Exploration", talk: "Let’s talk!", invite: "I'd love to connect with you.", name: "Name", email: "Email", message: "Message", send: "Open email draft", formNote: "Send from your email app.", received: "No draft? Use the envelope above.", invalid: "Please complete this field.", invalidEmail: "Please enter a valid email address.", close: "Close", language: "Language", navigation: "Main navigation", industries: "Selected industries", detailNote: "Project imagery is a placeholder."
  },
  "zh-CN": {
    navAbout: "关于我", about: "关于我", work: "作品集", contact: "联系我", myWork: "浏览作品", myContact: "与我联系", portfolio: "个人作品集", headline: "我喜欢了解人的需求，探索技术如何为日常生活带来更多可能。", greeting: "很高兴认识你！", samples: "示例照片", learning: "保持好奇，也保持学习。", meow: "喵？", hi: "您好，我是 Harley。", bio: "我曾在岭南大学学习动画与数码艺术，目前在香港科技大学修读科技领导力与创业理学硕士课程。", curious: "我关注人、技术与商业如何相互配合，解决生活中的实际问题。", interests: "工作之余", hobbies: "我喜欢陪伴家里的猫，也喜欢用相机记录日常。", experience: "教育与工作经历", workTitle: "我的项目与作品", product: "产品与创新", commercial: "商业实践", creative: "创意探索", talk: "聊聊吧！", invite: "期待与你交流，探索更多可能。", name: "你的姓名", email: "电子邮箱", message: "留言", send: "打开邮件草稿", formNote: "请在邮件应用中确认发送。", received: "未打开草稿？请点击信封图标。", invalid: "请填写此栏。", invalidEmail: "请输入有效的电子邮箱地址。", close: "关闭", language: "选择语言", navigation: "主导航", industries: "部分合作行业", detailNote: "项目图片为示意素材。"
  },
  "zh-HK": {
    navAbout: "關於我", about: "關於我", work: "作品集", contact: "聯絡我", myWork: "瀏覽作品", myContact: "與我聯絡", portfolio: "個人作品集", headline: "我喜歡了解人的需要，探索科技如何為日常生活帶來更多可能。", greeting: "很高興認識你！", samples: "示例相片", learning: "保持好奇，也保持學習。", meow: "喵？", hi: "您好，我是 Harley。", bio: "我曾於嶺南大學修讀動畫及數碼藝術，現於香港科技大學修讀科技領導力與創業理學碩士課程。", curious: "我關心人、科技與商業如何互相配合，解決生活中的實際問題。", interests: "工作以外", hobbies: "我喜歡陪伴家中的貓，也喜歡用相機記錄生活點滴。", experience: "學歷與工作經驗", workTitle: "我的項目與作品", product: "產品與創新", commercial: "商業實踐", creative: "創意探索", talk: "來聊聊吧！", invite: "期待與你交流，探索更多可能。", name: "你的姓名", email: "電郵地址", message: "留言", send: "開啟電郵草稿", formNote: "請在電郵應用程式中確認傳送。", received: "未能開啟草稿？請按信封圖示。", invalid: "請填寫此欄。", invalidEmail: "請輸入有效的電郵地址。", close: "關閉", language: "選擇語言", navigation: "主導覽", industries: "部分合作行業", detailNote: "項目圖片為示意素材。"
  }
};

const groups = {
  product: [
    ["rebeat", "ReBeat", "A sensor-equipped grip for practising hand control after stroke.", "为卒中后手部训练设计的智能握柄。", "為中風後手部訓練設計的智能握柄。"],
    ["vidance", "Vidance", "Exploring how AI can make dance practice more accessible and engaging.", "探索 AI 如何让舞蹈练习更容易上手，也更有趣。", "探索 AI 如何讓舞蹈練習更易入門，也更有趣。"],
    ["powerplus", "PowerPlus", "An EV battery care system connecting diagnostics, charging, maintenance and recycling.", "连接电池诊断、充电、维护和回收的电动车电池服务系统。", "連接電池診斷、充電、維護及回收的電動車電池服務系統。"],
    ["mira", "MIRA", "A wearable glucose-monitoring patch and supporting services for gestational diabetes.", "为妊娠期糖尿病设计的可穿戴血糖监测贴片及配套服务。", "為妊娠期糖尿病設計的可穿戴血糖監測貼片及配套服務。"]
  ],
  commercial: [
    ["dichat", "Social Media & Digital Marketing", "Cross-industry Commercial Experience", "跨行业商业设计经验", "跨行業商業設計經驗"],
    ["eteam", "eTeam", "Selected work from a graphic design internship.", "平面设计实习期间的代表作品。", "平面設計實習期間的精選作品。"]
  ],
  creative: [
    ["pika", "The Scene of a Pika’s Death", "An installation that uses the plateau pika to explore tensions between conservation and the outdoor industry.", "以高原鼠兔为线索，通过装置探讨生态保护与户外产业的张力。", "以高原鼠兔為線索，透過裝置探討生態保育與戶外產業的張力。"],
    ["agarwood", "Agarwood", "Field research, blind scent testing and an installation explore how stories shape the perceived value of agarwood.", "通过产地调研、盲闻测试和装置，探索叙事如何影响人们对沉香价值的判断。", "透過產地調研、盲聞測試與裝置，探索敘事如何影響人們對沉香價值的判斷。"],
    ["animation", "Animation", "Three 3D animations in Maya and two motion graphics pieces in After Effects.", "三部用 Maya 制作的三维动画和两部用 After Effects 制作的动态图形作品。", "三部以 Maya 製作的立體動畫及兩部以 After Effects 製作的動態圖像作品。"],
    ["final", "A Journey Within", "An interactive capstone installation about stress and self-reflection, guided by Anson.", "这件毕业作品邀请观众放慢节奏。跟随 Anson，通过呼吸、动作和色彩，觉察压力与情绪的变化。", "這件畢業作品邀請觀眾放慢步調。跟隨 Anson，透過呼吸、動作與色彩，覺察壓力與情緒的變化。"]
  ]
};



const languageControl = document.querySelector(".language-control");
const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const workOverview = document.querySelector("#work-overview");
const workPage = document.querySelector("#work-page");
const locales = ["en", "zh-CN", "zh-HK"];
const skillsList = document.querySelector("#skills-list");
const timeline = document.querySelector("#timeline");

let selectedStop = 0;
let lang = "en";
let submitted = false;

const journalCopy = {
  en: { projects: "Projects", personal: "Personal Projects", experimental: "Experimental Projects", resume: "Download CV", cat: "Pet the cat to open About Me", pet: "Pet the cat", meow: "Meow!", walk: "Walk to the next stop", resumeLabel: "Resume", reveal: "Drag the cat to add colour", next: "Next", software: "Software Skills", groups: ["Graphic & Visual Design", "3D & Animation", "Video Editing", "Interactive Development"], previousProject: "Previous project", nextProject: "Next project" },
  "zh-CN": { projects: "项目", personal: "个人项目", experimental: "实验项目", resume: "下载简历", cat: "摸一下猫咪，进入关于我", pet: "摸一下猫咪", meow: "喵！", walk: "让小猫走到下一站", resumeLabel: "简历", reveal: "拖动小猫上色", next: "下一站", software: "软件技能", groups: ["平面与视觉设计", "3D 与动画", "视频剪辑", "交互开发"], previousProject: "上一个项目", nextProject: "下一个项目" },
  "zh-HK": { projects: "項目", personal: "個人項目", experimental: "實驗項目", resume: "下載履歷", cat: "摸一下貓咪，進入關於我", pet: "摸一下貓咪", meow: "喵！", walk: "讓小貓走到下一站", resumeLabel: "履歷", reveal: "拖動小貓上色", next: "下一站", software: "軟件技能", groups: ["平面與視覺設計", "3D 與動畫", "影片剪輯", "互動開發"], previousProject: "上一個項目", nextProject: "下一個項目" }
};

const skillTools = {
  2: [['GPT','ChatGPT','#10866f'],['>_','Codex','#236dd4'],['GH','GitHub','#6555ac'],['Ⅱ','ElevenLabs','#444'],['Sd','Seedance','#087dac']],
  3: [['Fi','Figma','#8652da'],['Ai','Adobe Creative Suite','#cf4424'],['B','Blender','#de760e'],['M','Maya','#078396'],['U','Unity','#414e62'],['UE','Unreal Engine','#335980'],['Pc','Procreate','#b23b8a'],['∞','Arduino','#00868d'],['32','ESP32','#d44e36']]
};

function getCopy() {
  return { ...translations[lang], ...refinement[lang], work: journalCopy[lang].projects };
}

function journeyIcon(stop) {
  const marks = [
    '<path d="m2 9 10-5 10 5-10 5-10-5Zm5 3v5c3 2 7 2 10 0v-5m5-3v6"/>',
    '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 12h18m-11 0v3h4v-3"/>',
    '<path d="m4 20 4-1 11-11-3-3L5 16l-1 4Zm10-13 3 3"/>',
    '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3V9Z"/>',
    '<path d="M12 6C9 4 5 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-2-1-6-1-9 1Zm0 0v14"/>'
  ];
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    marks[stop] + '</svg>';
}

let selectedSkill=null;
function renderKeywords(){
  const detail=document.querySelector('#skill-detail');
  skillsList.querySelectorAll('button').forEach(button=>{
    button.setAttribute('aria-pressed',Number(button.dataset.skill)===selectedSkill);
  });
  detail.hidden=selectedSkill===null;
  const words=detail.hidden?[]:skillGroups[selectedSkill][locales.indexOf(lang)].slice(1);
  detail.innerHTML=words.map(word=>`<span>${word}</span>`).join('');
}
skillsList.addEventListener('click',event=>{
  const button=event.target.closest('[data-skill]');
  if(!button) return;
  const choice=Number(button.dataset.skill);
  selectedSkill=choice===selectedSkill?null:choice;
  renderKeywords();
});
function renderSkills(index) {
  skillsList.innerHTML=skillGroups.map((group,i)=>
    `<button type="button" data-skill="${i}" aria-controls="skill-detail">
      <span class="skill-icon">${journeyIcon([1,4,0,2][i])}</span>
      <span class="skill-name">${group[index][0]}</span>
    </button>`).join('');
  renderKeywords();
  const [ai,design]=[skillTools[2],skillTools[3]];
  const software=[
    [['AI & Coding','AI 与开发','AI 與開發'],ai],
    [['Visual Design','视觉设计','視覺設計'],[design[0],design[1],design[6]]],
    [['3D & Interaction','三维与交互','三維與互動'],design.slice(2,6)],
    [['Hardware','硬件开发','硬件開發'],design.slice(7)]
  ];
  document.querySelector('#software-list').innerHTML=software.map(([titles,tools])=>
    `<section><h4>${titles[index]}</h4><ul>${tools.map(([symbol,name,color])=>
      `<li><span aria-hidden="true" style="--tool-color:${color}">${symbol}</span>${name}</li>`).join('')}</ul></section>`).join('');
  const [title,...languages]=skillLanguages[index];
  document.querySelector('#skill-languages').innerHTML=
    `<h3>${title}</h3><div>${languages.map(name=>`<span>${name}</span>`).join(' · ')}</div>`;
}

function renderJourneyDetail() {
  const [date, place, role, extra, description] = journeyItems[selectedStop][locales.indexOf(lang)];
  document.querySelector("#journey-detail").innerHTML = '<span class="eyebrow">' + date + '</span><h3>' + place +
    '</h3><p>' + role + '</p>' + [extra, description].filter(Boolean).map(line => '<p>' + line + '</p>').join('');
}

function setLanguage(value) {
  lang = Object.hasOwn(translations, value) ? value : "en";
  const copy = getCopy();
  const index = locales.indexOf(lang);
  const resumeCode = ['EN','SC','TC'][index];
  document.querySelectorAll('.hero-cv, #resume').forEach(link => {
    link.href = 'assets/Harley_Resume_' + resumeCode + '.pdf';
  });
  languageControl.querySelectorAll("[data-locale]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.locale === lang));
  });
  const journal = journalCopy[lang];
  document.querySelectorAll("[data-journal]").forEach(el => el.textContent = journal[el.dataset.journal]);
  document.querySelectorAll("[data-journal-aria]").forEach(el => el.setAttribute("aria-label", journal[el.dataset.journalAria]));
  document.documentElement.lang = lang;
  document.title = "HARLEY. — " + copy.portfolio;
  document.querySelectorAll("[data-t]").forEach(el => el.textContent = copy[el.dataset.t]);
  document.querySelectorAll('.about-copy p[data-t]').forEach(el => {
    if (!el.textContent.includes('\n')) return;
    el.replaceChildren(...el.textContent.split('\n').map(line => {
      const span = document.createElement('span');
      span.className = 'about-line';
      span.textContent = line;
      return span;
    }));
  });
  if(lang!=='en') for(const key of ['headline','intro','workLine','workIntro']){
    document.querySelector('[data-t="'+key+'"]').innerHTML=phrased(copy[key],locales.indexOf(lang));
  }

  document.querySelectorAll("[data-t-label]").forEach(el => el.setAttribute("aria-label", copy[el.dataset.tLabel]));
  document.querySelector("#home .professional").replaceChildren(...copy.professional.split(" · ").map(text => {
    const tag = document.createElement("span");
    tag.textContent = text;
    return tag;
  }));
  languageControl.setAttribute("aria-label", copy.language);
  document.querySelector("#cat-slider-hint").textContent = journal.reveal;
  document.querySelector("nav").setAttribute("aria-label", copy.navigation);
  const stops = journeyItems.map((item, stop) => {
    const [date, place] = item[index];
    return '<li><button type="button" data-stop="' + stop + '" aria-controls="journey-detail" aria-pressed="' +
      (selectedStop === stop) + '"><span class="stop-icon" aria-hidden="true"></span><span class="stop-date">' +
      date + '</span><strong>' + (stop === 0 && !index ? 'HKUST' : place) + '</strong></button></li>';
  });
  timeline.innerHTML = stops.reverse().join("");
  updateJourneyProgress();
  renderSkills(index);
  renderJourneyDetail();
  renderWork();
  refreshTypography();
  localizeNavigation();
  document.querySelectorAll(".chime-button").forEach(button => {
    button.setAttribute("aria-label", copy.swingLetter + " " + button.textContent.trim());
  });
  if (submitted) status.textContent = copy.received;
  for (const field of form.querySelectorAll("input, textarea")) field.setCustomValidity("");
}

const portfolioPages = {
  powerplus: { folder: "product-innovation", first: 3, last: 11, cover: 10, sourceCount: 11 },
  mira: { folder: "product-innovation", first: 12, last: 19, cover: 17, sourceCount: 8 },
  pika: { folder: "creative-exploration", first: 20, last: 26, cover: 20, sourceCount: 7 },
  agarwood: { folder: "creative-exploration", first: 27, last: 33, cover: 33, sourceCount: 7 }
};

function portfolioPagePath(slug, page) {
  return "assets/projects/" + portfolioPages[slug].folder + "/" + slug + "/portfolio-p" +
    String(page).padStart(3, "0") + ".jpg";
}

function projectCover(slug) {
  if (slug === "animation") return "assets/films/ball.jpg";
  if (slug === "final") return "assets/films/short.jpg";
  if (slug === "dichat") return "assets/dichat/1461.webp";
  if (slug === "rebeat") return "assets/projects/product-innovation/rebeat/grip.png";
  if (slug === "vidance") return "assets/projects/product-innovation/vidance/vi20-0.jpg";
  if (slug === "eteam") return eteamImage(eteamProjects[0], eteamProjects[0].cover);
  const original = portfolioPages[slug];
  if (original) return portfolioPagePath(slug, original.cover);
  return "assets/cover-" + slug + ".svg";
}

const categoryList = document.querySelector("#categories");
const workOffsets = new Map();
if ("scrollRestoration" in history) history.scrollRestoration="manual";
let openCollection='';
function displayCollection(id){
  openCollection=id;
  for(const button of categoryList.querySelectorAll('[data-jump]')){
    const selected=button.dataset.jump===id;
    button.setAttribute('aria-expanded',String(selected));
    document.getElementById(button.getAttribute('aria-controls')).hidden=!selected;
  }
}
categoryList.addEventListener('click',event=>{
  const link=event.target.closest('[data-jump]');
  if(!link) return;
  displayCollection(link.dataset.jump);
  const group=document.getElementById(link.getAttribute('aria-controls'));
  group.querySelector('h2').focus({preventScroll:true});
  group.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
});
function sourcePagePath(slug, page) {
  return "assets/projects/" + portfolioPages[slug].folder + "/" + slug + "/source-p" +
    String(page).padStart(2, "0") + ".jpg";
}

function caseAssetPath(slug, file) {
  return "assets/projects/" + portfolioPages[slug].folder + "/" + slug + "/" + file;
}


function renderPortfolioCase(project, locale) {
  const [slug, title] = project;
  const { first, last } = portfolioPages[slug];
  const sourceCount = last - first + 1;
  const story = portfolioCaseStories[slug];
  const copy = caseCopy[locales[locale]];
  const pageTitle = story.title[locale] || title;
  const pick = values => values[locale];
  const img = (reference, alt, extra = "") => '<img class="case-image ' + extra + '" src="' +
    (typeof reference === "number" ? sourcePagePath(slug, reference) : caseAssetPath(slug, reference)) +
    '" alt="' + alt + '" loading="lazy">';
  const sections = story.sections.map((section, sectionIndex) => {
    const heading = pick(section.title);
    const body = pick(section.body);
    const label = pick(section.label);
    const original = slug === "powerplus" && section.asset ? caseAssetPath(slug, section.asset) : sourcePagePath(slug, section.page);
    const artwork = section.asset || section.page;
    const src = typeof artwork === "number" ? original : caseAssetPath(slug, artwork);
    const image = img(artwork, heading);
    if (section.type === "spread") {
      const art = section.frames.map((frame, i) => {
        const caption = pick(section.captions[i]);
        return '<figure><a href="' + caseAssetPath(slug, frame.asset) + '" target="_blank" rel="noopener">' +
          img(frame.asset, caption) + '</a><figcaption>' + caption + '</figcaption></figure>';
      }).join("");
      const cutout = section.layout === "buddy" ? img("buddy-study.svg", "Buddy", "pp-buddy") : "";
      return '<section class="pp-spread pp-' + section.layout + '"><header><h3>' + heading +
        '</h3><p>' + body + '</p>' + cutout + '</header><div class="pp-art">' + art + '</div></section>';
    }
    if (section.type === "viewer") {
      const captions = section.captions.map(item => pick(item));
      const slides = section.frames || section.pages.map(page => ({ page }));
      const slideSrc = frame => frame.asset ? caseAssetPath(slug, frame.asset) : sourcePagePath(slug, frame.page);
      const isPhoneViewer = slides.some(frame => frame.device === "phone");
      const firstFrame = slides[0];
      const firstImage = firstFrame.device === "phone" ? '<div class="case-phone"><div class="case-phone-screen">' + img(firstFrame.asset || firstFrame.page, captions[0]) + '</div></div>' : img(firstFrame.asset || firstFrame.page, captions[0]);
      return '<section class="case-section case-section--viewer"><div class="case-section-copy"><p class="case-kicker">' + label +
        '</p><h3>' + heading + '</h3><p>' + body + '</p></div><div class="case-viewer" data-case-viewer data-index="0" data-count="' +
        slides.length + '"><div class="case-viewer-frame' + (isPhoneViewer ? ' case-viewer-frame--phones' : '') + '"><a class="case-viewer-original" href="' + slideSrc(firstFrame) +
        '" target="_blank" rel="noopener" aria-label="' + copy.open + ' · ' + captions[0] + '">' + firstImage +
        '</a><button class="case-viewer-arrow is-prev" type="button" data-case-step="-1" aria-label="' +
        copy.previous + '">‹</button><button class="case-viewer-arrow is-next" type="button" data-case-step="1" aria-label="' + copy.next +
        '">›</button></div><div class="case-viewer-caption"><span data-case-caption>' + captions[0] + '</span><span data-case-count>01 / ' +
        String(slides.length).padStart(2, "0") + '</span></div><div class="case-viewer-dots">' + slides.map((frame, i) =>
          '<button type="button" data-case-page="' + i + '" aria-label="' + captions[i] + '" aria-pressed="' + (i === 0) + '" data-src="' +
          slideSrc(frame) + '" data-original="' + slideSrc(frame) + '" data-alt="' + captions[i] + '" data-caption="' + captions[i] + '" data-device="' + (frame.device || '') + '"></button>'
        ).join("") + '</div></div></section>';
    }
    if (section.type === "wide") {
      return '<section class="case-section case-section--wide"><header class="case-section-copy"><p class="case-kicker">' + label +
        '</p><h3>' + heading + '</h3><p>' + body + '</p></header><figure class="case-art case-art--wide"><a href="' + original +
        '" target="_blank" rel="noopener" aria-label="' + copy.open + ' · ' + heading + '">' + image +
        '</a><figcaption>' + label + ' · ' + heading + '</figcaption></figure></section>';
    }
    return '<section class="case-section case-section--editorial"><div class="case-section-copy"><p class="case-kicker">' + label +
      '</p><h3>' + heading + '</h3><p>' + body + '</p></div><figure class="case-art case-art--editorial"><a href="' + original +
      '" target="_blank" rel="noopener" aria-label="' + copy.open + ' · ' + heading + '">' + image +
      '</a><figcaption>' + label + '</figcaption></figure></section>';
  }).join("");
  const category = copy.project + " · " + (portfolioPages[slug].folder === "product-innovation" ? getCopy().product : getCopy().creative);
  const heroArt = story.heroAsset || story.hero;
  const sourcePages = Array.from({ length: sourceCount }, (_, i) => {
    const page = i + 1;
    const pageLabel = locale === 0 ? "Page " + page + " of " + sourceCount :
      locale === 1 ? "第 " + page + " 页，共 " + sourceCount + " 页" : "第 " + page + " 頁，共 " + sourceCount + " 頁";
    return '<figure class="case-pdf-page"><img src="' + portfolioPagePath(slug, first + i) + '" alt="' + pageLabel + '" loading="lazy"><figcaption>' + pageLabel + '</figcaption></figure>';
  }).join("");
  return '<div class="portfolio-case case-type-' + story.mode + '"><header class="case-heading"><p class="case-kicker">' + category +
    '</p><h2 id="work-page-title">' + pageTitle + '</h2><section class="case-overview"><p class="case-kicker">' + copy.overview +
    '</p><p class="case-intro">' + pick(story.intro) + '</p></section></header><figure class="case-hero"><a href="' +
    (story.heroAsset ? caseAssetPath(slug, story.heroAsset) : sourcePagePath(slug, story.hero)) + '" target="_blank" rel="noopener" aria-label="' + copy.open + ' · ' + pageTitle + '">' + img(heroArt, pageTitle) +
    '</a><figcaption>' + pick(story.heroCaption) + '</figcaption></figure>' + sections +
    '<section class="case-original"><div class="case-pdf-heading"><p class="case-kicker">' +
    copy.pdf + ' · ' + sourceCount + (locale === 0 ? " pages" : locale === 1 ? " 页" : " 頁") + '</p><h3>' + pageTitle +
    '</h3></div><div class="case-pdf-pages" aria-label="' + copy.pdf + ' · ' + pageTitle + '">' + sourcePages + '</div></section></div>';
}

workPage.addEventListener("click", event => {
  const viewer = event.target.closest("[data-case-viewer]");
  if (!viewer) return;
  const dots = [...viewer.querySelectorAll("[data-case-page]")];
  if (!dots.length) return;
  const dot = event.target.closest("[data-case-page]");
  const step = event.target.closest("[data-case-step]");
  if (!dot && !step) return;
  const current = Number(viewer.dataset.index || 0);
  const next = dot ? Number(dot.dataset.casePage) :
    (current + Number(step.dataset.caseStep) + dots.length) % dots.length;
  const choice = dots[next];
  if (!choice || next === current) return;
  viewer.dataset.index = String(next);
  dots.forEach((button, index) => button.setAttribute("aria-pressed", String(index === next)));
  const image = viewer.querySelector(".case-viewer-frame img");
  const originalLink = viewer.querySelector(".case-viewer-original");
  const caption = viewer.querySelector("[data-case-caption]");
  const count = viewer.querySelector("[data-case-count]");
  const fade = image.animate([{ opacity: 1 }, { opacity: .25 }], { duration: 120, easing: "ease-out" });
  fade.onfinish = () => {
    image.src = choice.dataset.src;
    image.alt = choice.dataset.alt;
    if (originalLink) originalLink.href = choice.dataset.original;
    caption.textContent = choice.dataset.caption;
    count.textContent = String(next + 1).padStart(2, "0") + " / " + String(dots.length).padStart(2, "0");
    image.animate([{ opacity: .25 }, { opacity: 1 }], { duration: 220, easing: "ease-out" });
  };
});

function renderWork(navigate = false) {
  const copy = getCopy();
  const index = locales.indexOf(lang);
  const [section, group, requestedSlug, detailSlug] = location.hash.slice(1).split("/");
  const slug = group === "creative" && requestedSlug === "3d" ? "animation" : requestedSlug;
  const items = section === "work" && Object.hasOwn(groups, group) ? groups[group] : null;
  const project = items && slug ? items.find(item => item[0] === slug) : null;
  const showPage = Boolean(project);
  workOverview.hidden = showPage;
  workPage.hidden = !showPage;
  if (!showPage) {
    workPage.replaceChildren();
    if(categoryList.dataset.lang!==lang){
      categoryList.innerHTML=exhibitionMarkup(index);
      categoryList.dataset.lang=lang;
      displayCollection(openCollection);
    }
    return;
  }

  const back = '<a class="pill breadcrumb" href="#work">' + journalCopy[lang].projects + '</a>';
  if (project && slug === "eteam") {
    const detail = eteamProjects.find(item => item.slug === detailSlug);
    workPage.innerHTML = eteamPage(detail, index, journalCopy[lang]);
  } else if (slug === "animation" || slug === "final") {
    renderFilms(workPage, project, index);
  } else if (slug === "dichat") {
    renderDiChat(workPage, index);
  } else if (slug === "rebeat") {
    renderReBeat(workPage, index);
  } else if (slug === "vidance") {
    renderVidance(workPage, index);
  } else if (slug === "powerplus") {
    renderPowerPlus(workPage, index);
  } else if (slug === "mira") {
    renderMira(workPage, index);
  } else if (slug === "pika") {
    renderPika(workPage, index);
  } else if (slug === "agarwood") {
    renderAgarwood(workPage, index);
  } else if (Object.hasOwn(portfolioPages, slug)) {
    workPage.innerHTML = renderPortfolioCase(project, index);
  } else {
    const media = '<img class="detail-cover" src="' + projectCover(slug) + '" alt=""><p class="fine">' + copy.detailNote + '</p>';
    workPage.innerHTML = back + '<a class="pill breadcrumb" href="#work/' + group + '">' + copy[group] +
      '</a><h2 id="work-page-title">' + project[1] + '</h2><p class="lead">' + project[index + 2] +
      '</p>' + media;
  }
  updateEteamDetailArrows();
  if (navigate) workPage.focus();
}



function selectDetail(container, button) {
  container.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
  button.setAttribute("aria-pressed", "true");
}

timeline.addEventListener("click", event => {
  const button = event.target.closest("button[data-stop]");
  if (!button) return;
  if (!reduced.matches) button.querySelector(".stop-icon").animate(
    [{ boxShadow: "0 0 0 0 #62669daa" }, { boxShadow: "0 0 0 11px #62669d00" }],
    { duration: 440, easing: "ease-out" }
  );
  if (selectedStop === Number(button.dataset.stop)) return;
  selectedStop = Number(button.dataset.stop);
  selectDetail(timeline, button);
  renderJourneyDetail();
  updateJourneyProgress();
  const cat = document.querySelector(".journey-next img");
  if (!reduced.matches) cat.animate(
    [{ translate: "0 0" }, { translate: "0 -3px" }, { translate: "0 0" }],
    { duration: 120, iterations: 4 }
  );
  if (!reduced.matches) {
    document.querySelector("#journey-detail").animate(
      [{ scale: .975, opacity: .75 }, { scale: 1, opacity: 1 }],
      { duration: 240, easing: "ease-out" }
    );
  }
});

function updateJourneyProgress() {
  const current = journeyItems.length - 1 - selectedStop;
  document.querySelector(".journey-track").style.setProperty("--journey-progress", current / (journeyItems.length - 1));
  timeline.querySelectorAll("button").forEach(button => {
    button.classList.toggle("is-stamped", Number(button.dataset.stop) >= selectedStop);
  });

}

document.querySelector(".journey-next").onclick = () =>
  timeline.querySelector('[data-stop="' + ((selectedStop + journeyItems.length - 1) % journeyItems.length) + '"]')?.click();

const navigationCopy = {
  en: { home: "Home", interests: "Personal Interests", back: "Back", skills: "Skills", closing: "Wind chimes" },
  "zh-CN": { home: "首页", interests: "个人兴趣", back: "返回", skills: "能力与专长", closing: "字母风铃" },
  "zh-HK": { home: "首頁", interests: "個人興趣", back: "返回", skills: "能力與專長", closing: "字母風鈴" }
};
const stage = document.querySelector("#page-stage");
const toolbar = document.querySelector(".page-toolbar");
const backLink = document.querySelector("#page-back");
const closingFooter = document.querySelector("#closing");
const pages = new Map([...stage.children].map(section => {
  const screen = document.createElement("div");
  screen.className = "portfolio-screen";
  screen.hidden = true;
  stage.insertBefore(screen, section);
  screen.append(section);
  return [section.id, screen];
}));
let activeScreen;
let activeRoute;
let transition;

function localizeNavigation() {
  backLink.setAttribute("aria-label", navigationCopy[lang].back);
  document.querySelectorAll("[data-nav-label]").forEach(item => {
    item.textContent = navigationCopy[lang][item.dataset.navLabel];
  });
}

function routeParent(route) {
  const segments = route.split("/");
  if (segments.length > 1) return segments.slice(0, -1).join("/");
  return ["#skills", "#journey", "#interests"].includes(route) ? "#about" : route === "#closing" ? "#contact" : "#home";
}

function fitScreen() {
  if (!activeScreen || stage.classList.contains("scrollable-stage")) return;
  const section = activeScreen.firstElementChild;
  const ratio = Math.min(1, stage.clientHeight / Math.max(1, section.offsetHeight));
  activeScreen.style.setProperty("--screen-scale", String(ratio));
}

function updateEteamDetailArrows() {
  const overview = workPage.querySelector(".eteam-detail > section");
  if (!overview) return;
  const viewport = stage.getBoundingClientRect();
  const atEnd = stage.scrollHeight - stage.clientHeight - stage.scrollTop <= 1;
  const visible = !workPage.hidden && stage.scrollTop > 0 &&
    (overview.getBoundingClientRect().top <= viewport.top + viewport.height / 2 || atEnd);
  workPage.querySelectorAll(".eteam-detail-arrow").forEach(arrow => {
    arrow.hidden = !visible;
  });
}

stage.addEventListener("scroll", updateEteamDetailArrows, { passive: true });

function showPage(focus = true) {
  const route = location.hash || "#home";
  if (route === activeRoute) return;
  const previousRoute = activeRoute || "";
  if(previousRoute.startsWith('#work')) workOffsets.set(workPage.hidden?'#work':previousRoute,stage.scrollTop);
  const returning = previousRoute.startsWith(route+'/');
  activeRoute = route;
  const id = route.slice(1).split("/")[0];
  const isAbout = ["about", "journey", "interests", "skills"].includes(id);
  const isContact = id === "contact" || id === "closing";
  const screen = pages.get(isAbout ? "about-screen" : isContact ? "contact-screen" : id) || pages.get("home");
  const sameScreen = screen === activeScreen;
  if (isAbout || isContact) screen.firstElementChild.append(closingFooter);
  const eteamView = route === eteamRoute || route.startsWith(eteamRoute + "/");
  document.body.classList.toggle("eteam-view", eteamView);
  if (id === "work") {
    renderWork();
    if(workPage.hidden) displayCollection(route.split('/')[1] || (returning ? previousRoute.split('/')[1] : ''));
  }
  if (id !== 'work') workPage.querySelector('.films video')?.pause();
  if (activeScreen) activeScreen.hidden = true;
  activeScreen = screen;
  screen.hidden = false;
  refreshTypography();
  stage.classList.toggle("scrollable-stage", id === "work" || isAbout || isContact);
  toolbar.hidden = id!=='work' || workPage.hidden;
  backLink.href = id==='work' && route.split('/').length===3 ? '#work' : routeParent(route);
  const subsection = ["journey", "interests", "skills", "closing"].includes(id) ? document.getElementById(id) : null;
  let offset = subsection ? subsection.getBoundingClientRect().top - stage.getBoundingClientRect().top + stage.scrollTop : 0;
  if(id==='work' && !workPage.hidden && returning) offset=workOffsets.get(route) || 0;
  if(id==='work' && workPage.hidden){
    const group=document.getElementById('works-'+route.split('/')[1]);
    if(group) offset=group.getBoundingClientRect().top-stage.getBoundingClientRect().top+stage.scrollTop-16;
    else if(returning) offset=workOffsets.get('#work') || 0;
  }
  stage.scrollTo({ top: offset, behavior: focus && sameScreen && subsection && !reduced.matches ? "smooth" : "instant" });
  updateEteamDetailArrows();
  for (const link of document.querySelectorAll(".top nav a")) {
    const current = isAbout ? "about" : isContact ? "contact" : id;
    if (link.getAttribute("href") === "#" + current) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  transition?.cancel();
  fitScreen();
  if (!reduced.matches && focus && (!sameScreen || id === "work")) {
    transition = screen.animate([{ opacity: 0, translate: "0 9px" }, { opacity: 1, translate: "0 0" }],
      { duration: 240, easing: "ease-out" });
  }
  if (focus) {
    const heading = (subsection || screen).querySelector(id === "work" && !workPage.hidden ? "#work-page-title" : "h1,h2,.closing-quote");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }
}

function openPage(route) {
  if (route === (location.hash || "#home")) return;
  history.pushState({ portfolioPrevious: location.hash || "#home" }, "", route);
  showPage();
}

document.addEventListener("click", event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  if (link === backLink && history.state?.portfolioPrevious === link.getAttribute("href")) history.back();
  else openPage(link.getAttribute("href"));
});
window.addEventListener("popstate", () => showPage());
window.addEventListener("hashchange", () => showPage());
new ResizeObserver(() => {
  fitScreen();
  updateEteamDetailArrows();
}).observe(stage);
const contentObserver = new ResizeObserver(fitScreen);
for (const screen of pages.values()) contentObserver.observe(screen.firstElementChild);
document.fonts?.ready.then(fitScreen);

try { lang = localStorage.getItem("harley-lang") || "en"; } catch {}
setLanguage(lang);
showPage(false);

languageControl.addEventListener("click", event => {
  const button = event.target.closest("[data-locale]");
  if (button) changeLanguage(button.dataset.locale);
});
function changeLanguage(value) {
  setLanguage(value);
  try { localStorage.setItem("harley-lang", lang); } catch {}
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const fields = new FormData(form);
  const body = [fields.get('message'), '', fields.get('name'), fields.get('email')].join('\r\n');
  window.location.href = emailLink.href + '?body=' + encodeURIComponent(body);
  submitted = true;
  status.textContent = translations[lang].received;
});
form.addEventListener("invalid", event => {
  const field = event.target;
  const copy = translations[lang];
  field.setCustomValidity(field.validity.valueMissing ? copy.invalid : copy.invalidEmail);
}, true);
form.addEventListener("input", event => event.target.setCustomValidity(""));

const trail = document.querySelector("#paw-trail");
let pawTimer;
function enterAboutWithPaws(onComplete) {
  clearTimeout(pawTimer);
  const origin = location.href;
  const count = reduced.matches ? 1 : 5;
  trail.replaceChildren(...Array.from({ length: count }, (_, i) => {
    const paw = document.createElement("span");
    paw.className = "paw";
    paw.style.setProperty("--x", count === 1 ? "76%" : (23 + i * 12) + "%");
    paw.style.setProperty("--y", (54 - i * 5 + (i % 2) * 5) + "%");
    paw.style.setProperty("--delay", i * 95 + "ms");
    paw.innerHTML = "<i></i><i></i><i></i><i></i><b></b>";
    return paw;
  }));
  if (reduced.matches) openPage("#about");
  pawTimer = setTimeout(() => {
    trail.replaceChildren();
    if (count > 1 && location.href === origin) openPage("#about");
    onComplete?.();
  }, count === 1 ? 550 : 850);
}

document.querySelectorAll("[data-paw]").forEach(link => link.addEventListener("click", event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  if (location.hash === "#about" || trail.childElementCount) return;
  enterAboutWithPaws();
}));

const emailLink = document.querySelector("#direct-email");
if (publicEmail) {
  emailLink.title = publicEmail;
  emailLink.append(document.createTextNode(publicEmail));
  emailLink.href = "mailto:" + publicEmail;
  emailLink.hidden = false;
  document.querySelector("#email-pending").hidden = true;
}

const chimes = document.querySelector("#chimes");
const strandLengths = [45, 67, 52, 79, 59, 86, 53, 76, 42, 64];
const chimeCat = document.querySelector(".chime-cat");
let catMotion;
let strand = 0;
for (const word of ["DESIGN", "LIFE", "CREATIVE", "CURIOUS"]) {
  const group = document.createElement("div");
  group.className = "chime-word";
  group.style.flexGrow = String(word.length);
  for (const glyph of word) {
    const hanger = document.createElement("div");
    hanger.className = "chime-strand";
    hanger.style.setProperty("--strand", strandLengths[strand % strandLengths.length] + "%");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chime-button";
    button.dataset.chime = String(strand++);
    button.textContent = glyph;
    button.setAttribute("aria-describedby", "chime-hint");
    button.setAttribute("aria-label", getCopy().swingLetter + " " + glyph);
    hanger.append(button);
    group.append(hanger);
  }
  chimes.append(group);
}

const strands = [...chimes.querySelectorAll(".chime-strand")];
const motions = new WeakMap();
function swingChime(index, force, delay = 0) {
  const part = strands[index];
  if (!part) return;
  const amplitude = force * Math.min(1, part.offsetWidth / 42);
  const current = getComputedStyle(part).transform;
  motions.get(part)?.cancel();
  const keyframes = reduced.matches
    ? [{ opacity: 1 }, { opacity: .65 }, { opacity: 1 }]
    : [0, amplitude, -amplitude * .54, amplitude * .29, -amplitude * .11, 0].map((angle, step) => ({
        transform: step === 0 && !delay ? (current === "none" ? "rotate(0deg)" : current) : "rotate(" + angle + "deg)", easing: "ease-in-out"
      }));
  motions.set(part, part.animate(keyframes, {
    duration: reduced.matches ? 320 : 1400,
    delay: reduced.matches ? 0 : delay
  }));
}

function swayChimeCat() {
  if (reduced.matches || catMotion?.playState === "running") return;
  const frames = [0, -4, 3, -1.5, .7, 0].map(angle => ({
    transform: "rotate(" + angle + "deg)", easing: "ease-in-out"
  }));
  catMotion = chimeCat.animate(frames, { duration: 1450, delay: 110 });
}

function playChimes(target) {
  const index = Number(target.dataset.chime);
  swingChime(index, 13);
  swingChime(index - 1, 7, 65);
  swingChime(index + 1, 7, 90);
  swayChimeCat();
}

chimes.addEventListener("click", event => {
  const button = event.target.closest(".chime-button");
  if (button) playChimes(button);
});
chimes.addEventListener("pointerover", event => {
  const button = event.target.closest(".chime-button");
  if (button && event.pointerType === "mouse") playChimes(button);
});

if ("IntersectionObserver" in window && !reduced.matches) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    strands.forEach((_, index) => swingChime(index, 5, (index % 8) * 45));
    swayChimeCat();
    observer.disconnect();
  }, { threshold: .35 });
  observer.observe(chimes);
}

const journalCat = document.querySelector(".journal-cat");
journalCat.onclick = () => {
  if (trail.childElementCount) return;
  journalCat.classList.add("is-colored");
  enterAboutWithPaws(() => journalCat.classList.remove("is-colored"));
};

const polaroid = document.querySelector(".polaroid-reveal");
const photoSlider = document.querySelector("#cat-slider");
function syncPhotoReveal() {
  const amount = Number(photoSlider.value) / Number(photoSlider.max);
  polaroid.style.setProperty("--reveal", String(amount));
}
photoSlider.addEventListener("input", syncPhotoReveal);
syncPhotoReveal();

// Include text added by skill, journey and project interactions.
function refreshTypography(){
 if(lang==='en') return;
 typesetChinese(document.querySelector('.portfolio-screen:not([hidden])') || stage);
}
const typeObserver=new MutationObserver(changes=>{
 if(lang==='en'||!changes.some(change=>change.addedNodes.length &&
   !change.target.closest?.('#chimes') && (!change.target.closest?.('.cjk-copy') || !change.target.childElementCount) && change.target.closest?.('.portfolio-screen:not([hidden])'))) return;
 refreshTypography();
});
typeObserver.observe(stage,{childList:true,subtree:true});
refreshTypography();

(() => {
  const cover = document.querySelector('.scrapbook');
  const motion = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  cover.addEventListener('pointermove', event => {
    if (!motion.matches || event.pointerType === 'touch') return;
    const box = cover.getBoundingClientRect();
    cover.style.setProperty('--slide-x', ((event.clientX-box.left)/box.width-.5)*24+'px');
    cover.style.setProperty('--slide-y', ((event.clientY-box.top)/box.height-.5)*16+'px');
  });
  function resetCover() {
    cover.style.removeProperty('--slide-x');
    cover.style.removeProperty('--slide-y');
  }
  cover.addEventListener('pointerleave', resetCover);
  motion.addEventListener('change', resetCover);
})();
