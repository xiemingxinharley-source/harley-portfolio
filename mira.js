const mira = {
  demoUrl:"./mira-demo/index.html", githubUrl:"https://github.com/xiemingxinharley-source/Mira", pdfUrl:"MIRA.pdf",
  folder:"assets/projects/product-innovation/mira/",
  pages:Array.from({length:8},(_,i)=>"portfolio-p0"+(12+i)+".jpg"),
  images:{layers:"layers.png",canteen:"canteen.png",logo:"mark.svg",hero:"MAINSCENE.webp",phone:"phone_035.webp",meal:"packge.webp",tags:"card.webp",
    low:"0901.webp",normal:"0902.webp",high:"0903.webp",day1:"0920.webp",day2:"0921.webp",day3:"0922.webp",
    move:"scene1.webp",eat:"scene2.webp",visit:"scene3.webp"},
  icons:{
    mother:"M21 14a5 5 0 1 0-5-5q-9 7-6 20m4 9q-3-24 8-21l6 6q11 5 5 15M18 24q1 8 12 8",
    drop:"M21 4Q-3 34 21 37Q45 34 21 4ZM14 26q0 4 4 5",
    meal:"M3 21h36q-4 15-18 15T3 21M8 16q0-10 11-7 7 2 6 8m0-6 11-8m-7 12 10-6",
    patch:"M8 5h26q4 0 4 5v23q0 4-5 4H9q-5 0-5-5V10Q4 5 8 5ZM15 24q-9-13 4-7t2 6c-7-9 7-18 9 5",
    heart:"M21 36Q-7 14 10 7q6-2 11 5 6-7 12-5 16 8-12 29M10 21h7l3-6 4 12 3-6h6",
    bag:"M4 14h34v21H4zM14 14V8h14v6M4 22q17 6 34 0M21 22v6",
    cross:"M16 5h10v11h11v10H26v11H16V26H5V16h11z",
    split:"M5 5h11v11H5zM26 26h11v11H26zM23 10h9v9M10 23v9h9"
  }
};

// Each row holds English, simplified Chinese and traditional Chinese.
function miraContent(language) {
  const {tr,list}=projectParts(mira,language);
  return {
    intro:tr("A Wearable System for Managing Gestational Diabetes","妊娠期血糖管理系统","妊娠糖尿病管理系統"),
    line:tr("Wearing MIRA at home","在家佩戴 MIRA 贴片","在家佩戴 MIRA 貼片"),
    about:tr("MIRA pairs a colour-changing wearable with a mobile app and meal service. The concept explores how a glance at a patch could make daily glucose checks easier to fit into pregnancy.","MIRA 将可穿戴传感技术、智能变色贴片、手机 App 和健康餐饮服务结合起来，探索如何让孕期血糖管理更直观、更省心。","MIRA 結合穿戴式感測技術、智能變色貼片、流動應用程式 和健康餐飲服務，探索如何讓孕期血糖管理更直觀、更省心。"),
    labels:list("Background|Primary users|Everyday challenges|Core innovation|Technology concept|Service ecosystem|Key features|Project value","项目背景|核心用户|日常困扰|核心创意|技术构想|服务系统|核心功能|项目价值","項目背景|核心用戶|日常困擾|核心創意|技術構想|服務系統|核心功能|項目價值"),
    titles:list("Pregnancy Care Should Fit into Everyday Life.|Who Is MIRA For?|What Problems Are We Solving?|Your Skin, Your Health Interface.|Small Patch. Smarter Care.|Beyond Glucose Monitoring.|A More Human Future for Healthcare.","未来的孕期健康管理，需要更轻松的方式。|谁会用 MIRA？|哪些事情让血糖管理变得麻烦？|让皮肤成为直观的健康信息界面。|小小的贴片，更智能的健康管理方式。|不只是血糖监测。|让未来医疗更有人情味。","未來的孕期健康管理，需要更輕鬆的方式。|誰會用 MIRA？|甚麼讓血糖管理變得麻煩？|讓皮膚成為直觀的健康資訊介面。|小小的貼片，更智能的健康管理方式。|不只是血糖監測。|讓未來醫療更有人情味。"),
    background:tr("Work, family plans and changing attitudes shape when people decide to have children. MIRA looks at pregnancy later in life and the daily demands of managing gestational diabetes. How can someone check glucose, plan lunch and keep a useful record on a busy workday?","工作、家庭计划和生育观念的变化，让一些女性选择更晚生育。MIRA 从高龄妊娠与妊娠期糖尿病风险出发，关注一个日常问题。忙碌的工作日里，怎样才能兼顾血糖监测、午餐选择和健康记录？","工作、家庭計劃和生育觀念的轉變，讓一些女性選擇較晚生育。MIRA 從高齡妊娠與妊娠糖尿病風險出發，關注一個日常問題。繁忙的工作日裏，怎樣才能兼顧血糖監測、午餐選擇和健康紀錄？"),
    life:list("Working life|Pregnancy|Monitoring|Wearable care","日常工作|孕期生活|血糖监测|随身贴片","日常工作|孕期生活|血糖監測|隨身貼片"),
    users:list("Managing gestational diabetes|Following glucose changes|At higher risk","已确诊妊娠期糖尿病的孕妇|需要监测血糖的孕妇|妊娠期糖尿病风险较高的孕妇","已確診妊娠糖尿病的孕婦|需要監測血糖的孕婦|妊娠糖尿病風險較高的孕婦"),
    needs:list("Keep track of meals and glucose changes throughout pregnancy.|See what has changed without studying a chart every time.|Follow a monitoring plan agreed with a healthcare professional.","每天都要留意血糖变化，也要安排好一日三餐。|想随时了解变化，不必每次都打开图表查数字。|需要按医护人员的建议定期监测，复诊时方便回顾。","每天都要留意血糖變化，也要安排好一日三餐。|想隨時了解變化，毋須每次都打開圖表查數字。|需要按醫護人員的建議定期監測，覆診時方便回顧。"),
    partners:tr("Obstetricians · Dietitians · Clinics · Meal providers · Delivery platforms · Wearable device and recycling providers","产科医生、营养师、医疗机构、健康餐饮供应商、外卖平台、可穿戴设备与回收服务商","產科醫生、營養師、醫療機構、健康餐飲供應商、外賣平台、穿戴式裝置與回收服務商"),
    pain:list("Repeated finger pricks|Hard-to-read numbers|Deciding what to eat|Disconnected records","反复采血不舒服|数字看不懂|每餐都难选|信息散在各处","反覆採血不舒服|數字難理解|每餐都難選|資料散落各處"),
    detail:list("Finger sticks can hurt and interrupt a busy day.|A list of readings can make a pattern hard to spot.|Knowing what to look for still leaves the work of finding a suitable meal.|Meals, readings and questions for a clinician often live in different places.","反复扎手指可能带来疼痛，也常常打断手头的事。|面对一串读数，很难一眼看出最近的变化。|即使知道要留意饮食，也很难马上找到合适的餐食。|血糖记录、饮食日志和问诊信息分散在不同平台，复诊前还要重新整理。","反覆刺手指可能帶來疼痛，也常常打斷手上的事。|面對一連串讀數，很難一眼看出最近的變化。|即使知道要留意飲食，也很難即時找到合適的餐膳。|血糖紀錄、飲食日誌和問診資料分散在不同平台，覆診前還要重新整理。"),
    idea:tr("What if a patch could turn a glucose signal in sweat into a colour you could see on your arm? Choose a state to see the patch and app change together.","如果把汗液中的葡萄糖信号转成颜色，抬手就能看到提示。切换下方状态，看看贴片和 App 如何同步变化。","如果把汗液中的葡萄糖訊號轉成顏色，抬手就能看到提示。切換下方狀態，看看貼片和 App 如何同步變化。"),
    simulation:tr("Simulation · All app data is illustrative. No glucose is measured.","模拟演示 · App 数据均为示例，不代表实际血糖检测结果。","模擬示範 · App 數據均為示例，不代表實際血糖檢測結果。"),
    states:list("Low|Normal|High","偏低|正常|偏高","偏低|正常|偏高"),
    layers:list("Protection layer|Flexible electrode layer|Colorimetric reaction zone|Reaction and sweat rate channel layer|Sweat collection layer|Adhesive layer","保护层|柔性电极层|显色反应区|反应与汗速通道层|汗液收集层|粘贴层","保護層|柔性電極層|顯色反應區|反應與汗速通道層|汗液收集層|黏貼層"),
    tech:list("A protective film covers the patch while keeping the colour visible.|Flexible electrodes follow the arm’s curve and relay signals to a device.|The coloured mark gives a visual cue as the signal changes.|Separate paths guide sweat to the sensing area and track its flow.|Small openings collect sweat from the skin.|The base holds the patch against the skin during movement.","透明外膜保护贴片，同时让颜色清晰可见。|电极随手臂弧度弯曲，将信号传给设备。|标记随信号变化而变色，方便一眼查看。|不同通道引导汗液流向感应区，并记录流速。|微孔从皮肤表面收集汗液。|底层让贴片在活动时保持贴合。","透明外膜保護貼片，同時讓顏色清晰可見。|電極隨手臂弧度彎曲，將訊號傳給裝置。|標記隨訊號變化而變色，方便一眼查看。|不同通道引導汗液流向感應區，並記錄流速。|微孔從皮膚表面收集汗液。|底層讓貼片在活動時保持貼合。"),
    note:tr("Functional schematic. The accuracy of estimating blood glucose from sweat and its clinical use still need validation.","示意图仅展示功能构想。通过汗液推算血糖的准确性和临床适用性仍需验证。","示意圖僅展示功能構想。透過汗液推算血糖的準確性和臨床適用性仍需驗證。"),
    modules:["MIRA Patch","MIRA App","MIRA Canteen",tr("Healthcare & Recycling","医疗与回收","醫療與回收")],
    services:list("A glance at the colour gives a simple visual cue.|Review trends, reminders and reports together.|The app connects a separate meal service with restaurants and delivery partners.|Share a report with a clinician or find a return point for used patches.","抬手看一眼贴片颜色，就能获得直观提示。|在手机上回顾变化趋势、提醒和健康报告。|独立餐饮服务通过 App 连接餐厅和外卖平台，方便选餐和配送。|复诊时向医生分享报告，用完贴片后查询回收点。","抬手看一眼貼片顏色，就能獲得直觀提示。|在手機上回顧變化趨勢、提醒和健康報告。|獨立餐飲服務透過 App 連接餐廳和外賣平台，方便選餐和配送。|覆診時向醫生分享報告，用完貼片後查詢回收點。"),
    features:list("MIRA Smart Patch|MIRA App|MIRA Canteen|Sustainable Healthcare","智能变色血糖贴片|数字健康管理|低 GI 健康餐饮服务|可持续医疗产品设计","智能變色血糖貼片|數碼健康管理|低 GI 健康餐飲服務|可持續醫療產品設計"),
    copy:list("A soft patch sits on the upper arm. Three days of prototype photos show where the film starts to lift, a detail to revisit for everyday wear.|See glucose readings and trends, review alerts and bring a health report to the next appointment to discuss changes with a clinician.|Browse low-GI meals in the app and order through a delivery partner. Ingredient tags make the contents visible before opening the box. Meal suggestions complement medical care.|Plan for the end of each patch’s use. The concept pairs dedicated collection points with specialist processing and explores materials that could reduce waste.","贴片贴在上臂，抬手就能看到颜色。连续三天的原型照片记录了透明膜边缘逐渐翘起的过程，为改善日常佩戴体验提供线索。|查看血糖读数、趋势和异常提醒。复诊时，带上健康报告，和医生一起回顾近期变化。|在 App 里挑选低 GI 餐食，通过合作外卖平台下单。餐盒上的食材吊牌让人打开前就能了解搭配。餐食建议不能替代医疗管理。|从领取到用完，把回收也纳入设计。设想通过专门的回收点交给专业机构处理，同时探索能减少一次性废弃物的材料。","貼片貼在上臂，抬手就能看到顏色。連續三天的原型照片記錄了透明膜邊緣逐漸翹起的過程，為改善日常佩戴體驗提供線索。|查看血糖讀數、趨勢和異常提醒。覆診時，帶上健康報告，和醫生一起回顧近期變化。|在 App 裏挑選低 GI 餐膳，透過合作外賣平台下單。餐盒上的食材吊牌讓人打開前就能了解配搭。餐膳建議不能取代醫療管理。|從領取到用完，把回收也納入設計。構想透過專門的回收點交給專業機構處理，同時探索能減少一次性廢物的物料。"),
    value:tr("MIRA aims to ease the physical and emotional strain of daily checks. A clear colour cue, simpler meal choices and a shared record could make everyday decisions and appointments easier. A return route keeps the used patch in view, too.","MIRA 希望减轻反复检测带来的不适与焦虑。抬手能看懂提示，午餐时更容易做选择，复诊时也能把变化说清楚。贴片用完后，还有明确的回收去处。","MIRA 希望減輕反覆檢測帶來的不適與焦慮。抬手能看懂提示，午餐時更容易做選擇，覆診時也能把變化說清楚。貼片用完後，還有明確的回收去處。"),
    quote:tr("Healthcare should adapt to people's lives, not the other way around.","医疗服务应该适应人的生活，而不是让人不断适应医疗服务。","醫療服務應該適應人的生活，而不是讓人不斷適應醫療服務。")
  };
}

window.addEventListener("message",event=>{
  const frame=document.querySelector(".mira .mi-ui iframe");
  if(frame && event.source===frame.contentWindow && event.data==="mira-dashboard-ready") {
    frame.parentElement.classList.add("ready");
  }
});

function renderMira(host,language) {
  const {tr,img,icon,heading,cards,link}=projectParts(mira,language);
  const c=miraContent(language);
  const head=(i,body)=>heading(c.labels[i],c.titles[i],body);
  const flow=(labels,keys)=>`<div class="mi-flow">${labels.map((s,i)=>`<div>${icon(keys[i])}${s}</div>`).join("")}</div>`;
  const keys=["low","normal","high"];
  const phone=`<div class="mi-phone">${img("phone","MIRA App")}</div>`;
  const close=tr("Close Portfolio","收起作品集","收起作品集");
  const featureImages=[
    `<div class="mi-days">${["day1","day2","day3"].map((k,i)=>`<div>${img(k)}${tr("Day "+(i+1),"第 "+(i+1)+" 天","第 "+(i+1)+" 天")}</div>`).join("")}</div>`,
    `<div class="mi-ui"><a href="${mira.demoUrl}" target="_blank" rel="noopener">${phone}</a><iframe title="MIRA App" src="${mira.demoUrl}?preview=${language}#/home"></iframe></div>`,
    `<div class="mi-meal">${img("canteen",c.features[2])}${img("meal","MIRA Canteen")}${img("tags","Avocado & Blueberry")}</div>`,
    `<a class="mi-six" href="${mira.folder+mira.pdfUrl}#page=6" target="_blank" rel="noopener"><img loading="lazy" src="${mira.folder+mira.pages[5]}" alt="MIRA · 06"></a>`
  ];
  host.innerHTML=`<div class="px mira">
    <section class="px-hero"><div><small>${tr("Product Concept","产品概念设计","產品概念設計")}</small><h2 id="work-page-title">${img("logo")}MIRA</h2>
    <h3>${c.intro}</h3><p>${c.about}</p><div class="px-links">${link(mira.demoUrl,tr("Try the prototype","体验交互原型","試用互動原型"))}${link(mira.githubUrl,"GitHub")}</div></div>
    <div class="mi-cover">${img("hero",c.line,"eager")}${phone}<div class="mi-lens">${img("high")}</div></div>
    <ul class="px-tags">${["Design for the Future/Digital Healthcare/Wearable Technology/FemTech/Product Innovation/Service Design", "未来设计/数字医疗/可穿戴技术/女性健康科技/产品创新/服务设计", "未來設計/數碼醫療/穿戴式科技/女性健康科技/產品創新/服務設計"][language].split('/').map(tag=>'<li>'+tag+'</li>').join('')}</ul></section>
    <section class="px-split">${head(0,c.background)}${flow(c.life,["bag","mother","heart","patch"])}</section>
    <section>${head(1)}<div class="px-grid mi-cards">${cards(["mother","heart","cross"],c.users,c.needs)}</div><div><small>${tr("Service partners","服务合作方","服務合作方")}</small><p>${c.partners}</p></div></section>
    <section>${head(2)}<div class="px-grid four mi-cards">${cards(["drop","app","meal","split"],c.pain,c.detail)}</div></section>
    <section>${head(3,c.idea)}<div class="mi-sim" data-choice="1">
      <div class="mi-wear">${img("hero",c.line)}</div>
      <div class="mi-zoom">${keys.map((k,i)=>img(k,c.states[i])).join("")}</div>
      <div class="mi-switch">${c.states.map((s,i)=>`<button data-i="${i}">${s}</button>`).join("")}</div>
      <div class="mi-phone">${img("phone","MIRA App")}<output></output></div>
    </div><small>${c.simulation}</small></section>
    <section class="px-split">${head(4,c.note)}<div class="mi-stack"><div class="mi-layers">${img("layers",c.titles[4])}${c.layers.map((s,i)=>`<button aria-label="${s}" style="top:${[9.4,21.4,46.4,62.3,73.4,85.9][i]}%;width:${[23,30.5,35,32,30,21][i]}%;height:${i===3?7.2:4.9}%"></button>`).join("")}</div><p role="status"></p></div></section>
    <section>${head(5)}<div class="px-map"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M18 18L82 82M18 82L82 18M18 18H82V82" stroke="currentColor" stroke-dasharray="6 6" vector-effect="non-scaling-stroke" fill="none"/></svg>
    <strong>${icon("mother")}${tr("Expectant mother","孕妇","孕婦")}</strong>${c.modules.map((s,i)=>`<button data-i="${i}">${icon(["patch","app","meal","cross"][i])}${s}</button>`).join("")}</div><p class="mi-desc" role="status"></p></section>
    ${c.features.map((s,i)=>`<section class="px-split">${heading(c.labels[6]+" / 0"+(i+1)+" · "+[...c.modules.slice(0,3),"MIRA"][i],s,c.copy[i]+(i===1?"<br><small>"+c.simulation+"</small>":""))}${featureImages[i]}</section>`).join("")}
    <section>${heading(c.labels[7],c.titles[6],c.value)}<div class="mi-scenes">${["move","eat","visit"].map(k=>img(k)).join("")}</div><footer>${c.quote}</footer></section>
    <section class="px-explore">${heading("MIRA",tr("Explore MIRA","探索 MIRA","探索 MIRA"))}<div class="px-grid">
      <article>${icon("app")}<h4>Interactive App</h4><p>${tr("Try the interactive MIRA prototype.","体验 MIRA 交互原型。","試用 MIRA 互動原型。")}</p>${link(mira.demoUrl,tr("Open app","打开应用","開啟應用"))}</article>
      <article>${icon("code")}<h4>GitHub Repository</h4><p>${tr("Explore how MIRA is built.","查看项目代码和实现方式。","查看項目程式碼及實作方式。")}</p>${link(mira.githubUrl,tr("View on GitHub","前往 GitHub","前往 GitHub"))}</article>
      <article>${icon("book")}<h4>${tr("Full Project Portfolio","完整项目作品集","完整項目作品集")}</h4><p>${tr("Read the research, development and design process.","阅读原始研究、产品开发与设计过程。","閱讀原始研究、產品開發與設計過程。")}</p><button class="px-action" aria-expanded="false" aria-controls="px-doc">${tr("View Full Portfolio","查看完整作品集","查看完整作品集")}</button></article>
    </div></section><div id="px-doc" hidden><div class="px-tools"><button>${close}</button></div><div class="px-pages"></div><button>${close}</button></div></div>`;
  const root=host.querySelector(".mira");
  function choose(selector,initial,update) {
    const box=root.querySelector(selector),buttons=box.querySelectorAll("button");
    buttons.forEach((b,i)=>b.onclick=()=>{
      buttons.forEach(el=>el.setAttribute("aria-pressed",el===b));
      update(box,i);
    });
    buttons[initial].click();
  }
  choose(".mi-sim",1,(box,i)=>{
    box.dataset.choice=i;
    box.querySelectorAll(".mi-zoom img").forEach((el,n)=>el.setAttribute("aria-hidden",n!==i));
    box.querySelector("output").textContent=c.states[i];
  });
  choose(".mi-stack",2,(box,i)=>box.querySelector("p").textContent=c.layers[i]+" · "+c.tech[i]);
  choose(".px-map",0,(box,i)=>root.querySelector(".mi-desc").textContent=c.services[i]);
  bindProjectReader(root,mira,"MIRA");
}
