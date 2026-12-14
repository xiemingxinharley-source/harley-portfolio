const powerPlus = {
  demoUrl: "https://powerplus-ev-demo.mingxinxie777518.chatgpt.site/", githubUrl: "https://github.com/xiemingxinharley-source/PowerPlus",
  folder: "assets/projects/product-innovation/powerplus/",
  images: {
    hero: "cockpit.png", buddy: "charger.png", station: "hub.png", charging: "charging.webp",
    cell: "passport-pack.svg", app: "dashboard.svg", start: "welcome.svg",
    map: "buddy.svg", space: "buddy-space.svg", booking: "booking-screen.webp",
    care: "care-screen.webp", capacity: "capacity-screen.webp", value: "portfolio-p010.jpg"
  },
  pages: Array.from({length:9}, (_, i) => "portfolio-p" + String(i+3).padStart(3,"0") + ".jpg")
};

function renderPowerPlus(host, language) {
  const config = powerPlus;
  const {tr,list,img,icon,link,heading,cards} = projectParts(config,language);
  const modules = ["PowerPlus App","PowerPlus Buddy","PowerPlus Station",tr("Battery Recycling","电池回收","電池回收")];
  const descriptions = list("Read the battery passport and manage service bookings.|Request a mobile charger for a particular parking space and time.|Book diagnostics, repairs or a battery return at a service station.|Record collection and assess whether a retired pack can serve a second use.",
    "查看电池护照，管理充电和维修预约。|选定时间和车位，让移动充电机器人前来补电。|预约到站检测、维修或交回退役电池。|记录电池去向，评估退役电池能否转作储能。",
    "查看電池護照，管理充電和維修預約。|選好時間和車位，安排流動充電機械人到場。|預約到站檢查、維修或交回退役電池。|記錄回收去向，評估退役電池能否轉作儲能。");
  const stages = list("Production|Use|Maintenance|Collection|Second life","生产|使用|养护|回收|梯次利用","生產|使用|保養|回收|梯次利用");
  const cycle = `<div class="px-cycle"><svg viewBox="0 0 300 300" aria-hidden="true"><circle cx="150" cy="150" r="110" fill="none" stroke="#72cbb2" stroke-width="2" stroke-dasharray="7 5"/>${stages.map((_,i)=>`<path transform="rotate(${i*72+36} 150 150)" d="M143 33l11 7-11 7" fill="none" stroke="#145e51" stroke-width="3"/>`).join("")}</svg>${icon("battery")}${stages.map((s,i)=>`<b style="left:${50+37*Math.sin(i*2*Math.PI/5)}%;top:${50-37*Math.cos(i*2*Math.PI/5)}%">${s}</b>`).join("")}</div>`;
  const scan = tr("Scan Battery","扫描电池","掃描電池");
  const passport = tr("Battery Passport","电池护照","電池護照");
  const explore = tr("Explore PowerPlus","探索 PowerPlus","探索 PowerPlus");
  const close = tr("Close Portfolio ↑","收起作品集 ↑","收起作品集 ↑");
  const demo = tr("Try the prototype","体验交互原型","試用互動原型");
  const phone = key => `<span class="px-device">${img(key,"PowerPlus")}</span>`;
  const scenarios = list("Before a trip, check the latest readings and reserve a mobile charger at your parking bay.|Before making an offer, compare the pack’s original and usable capacity and review repair records.|Compare service needs across the fleet and stagger inspections around delivery schedules.",
    "出发前查看电池读数。附近没有空闲充电桩时，预约 Buddy 到停车位补电。|看车时对照原始容量与当前可用容量，再查维修记录，判断这块电池的使用情况。|对比车队中各辆车的保养需求，避开配送高峰，分批安排到站检测。",
    "出發前查看電池讀數。附近沒有空置充電樁時，預約 Buddy 到車位充電。|睇車時比較原有容量與現時可用容量，再查閱維修紀錄，了解電池狀況。|比較車隊各車的保養需要，避開送貨繁忙時段，分批安排到站檢查。");
  const feature = (title,body,visual) => `<section class="px-split">${heading(tr("Key features","核心功能","核心功能"),title,body)}<div class="px-visual">${visual}</div></section>`;
  host.innerHTML = `<div class="px">
    <section class="px-hero"><div><small>${tr("Product Concept","产品概念设计","產品概念設計")}</small><h2 id="work-page-title">PowerPlus</h2>
    <h3>${tr("Managing EV Batteries with a Digital Battery Passport","基于数字电池护照的电动汽车服务平台","以數碼電池護照為核心的電動車服務平台")}</h3>
    <p>${tr("A digital identity for each EV battery brings health checks, mobile charging, maintenance and recycling into one traceable record.","为每块电动汽车电池建立数字身份，把健康监测、移动充电、维修保养和回收串联起来，让车主随时了解电池的状态和去向。","每塊電動車電池都有自己的數碼身分。車主可追蹤電池狀況、安排流動充電和維修，直至電池回收再用。")}</p>
    <div class="px-links">${link(config.demoUrl,demo)}${link(config.githubUrl,"GitHub")}</div></div>
    <div class="px-cover">${img("hero","PowerPlus","eager")}</div>
    <ul class="px-tags">${["Design for the Future/Smart Mobility/Product Innovation/Service Design/Sustainability", "未来设计/智慧出行/产品创新/服务设计/可持续发展", "未來設計/智慧出行/產品創新/服務設計/可持續發展"][language].split('/').map(tag=>'<li>'+tag+'</li>').join('')}</ul></section>
    <section class="px-split">${heading(tr("Background","项目背景","項目背景"),tr("Charging is only part of the challenge.","未来电动汽车的挑战，不只是充电。","電動車未來的挑戰，不只在於充電。"),tr("As more EVs share limited urban space, drivers need access to charging, reliable battery histories and repairs across brands. What happens to a pack when it leaves the car? A passport could keep its record intact through each handover.","电动汽车越来越多，城市既要应对充电位紧张，也要处理电池老化、跨品牌维修和退役回收。电池离开原车后，谁还知道它的经历？电池护照让这份记录跟随电池流转，为再次利用提供依据。","電動車日漸普及，城市要面對充電位不足、電池老化、跨品牌維修及退役回收。電池離開原車後，如何保留它的履歷？電池護照讓紀錄隨電池轉手，為再用提供依據。"))}
    <div>${img("charging",tr("An EV at a public charger","公共充电场景","公共充電場景"))}<div class="px-chain">${["car","battery","station","loop"].map(icon).join(" → ")}</div></div></section>
    <section>${heading(tr("Primary users","核心用户","核心用戶"),tr("Who Is PowerPlus For?","谁会用 PowerPlus？","誰會用 PowerPlus？"))}
    <div class="px-grid px-users">${cards(["car","search","fleet"],list("EV owners|Used EV buyers|Fleet operators","私人电动车主|二手电动车买家|商业车队运营者","私人電動車車主|二手電動車買家|商用車隊營運者"),list("Check battery health and arrange charging or repairs.|Review past repairs and remaining capacity before buying.|Plan maintenance across vehicles without losing track of individual packs.","了解电池健康情况，及时安排充电和维修。|买车前核对维修记录和剩余容量，判断电池价值。|同时查看多辆车的电池状况，安排保养顺序。","掌握電池狀況，適時安排充電及維修。|買車前核對維修紀錄和剩餘容量，評估電池價值。|查看整支車隊的電池狀況，安排保養次序。"))}</div>
    <div class="px-example" aria-live="polite"><small>${tr("In practice","使用场景","使用情境")}</small><p></p></div>
    <h4>${tr("Service partners","服务合作方","服務夥伴")}</h4><p>${tr("Repair shops · Charging operators · Battery manufacturers · Recyclers","汽车维修商　·　充电运营商　·　电池制造商　·　电池回收企业","汽車維修商　·　充電營運商　·　電池製造商　·　電池回收商")}</p></section>
    <section>${heading(tr("Pain points","用户痛点","用戶痛點"),tr("What Problems Are We Solving?","车主在哪些环节遇到困难？","車主在哪些環節遇到困難？"))}
    <div class="px-grid four">${cards(["battery","station","tool","loop"],list("Missing history|Limited charging|Fragmented repairs|Unclear returns","电池信息不透明|充电位不足|维修服务分散|回收去向不明","電池資料不透明|充電位不足|維修服務分散|回收去向不明"),list("A charge indicator says little about ageing or prior repairs.|In Hong Kong, a parking space may be far from a fixed charger.|Each brand has its own service channel and battery records.|Drivers may not know where to return a pack or how it will be reused.","电量百分比无法说明电池老化程度和维修历史。|香港空间有限，停得到车的地方未必有充电桩。|不同品牌各有售后渠道，维修记录难以合并。|车主难以找到回收渠道，也难以追踪后续用途。","剩餘電量難以反映電池老化程度和維修歷史。|香港空間有限，有車位的地方未必有充電樁。|各品牌的售後渠道不同，維修紀錄難以整合。|車主未必知道去哪裏交回電池，亦難以追蹤後續用途。"))}</div></section>
    <section class="px-pass">${heading(passport,tr("One Battery. One Digital Identity.","一块电池，一个数字身份。","一塊電池，一個數碼身分。"),tr("Scan a unique QR code to pair the pack. A compatible battery management system, Bluetooth connection or authorised data interface would supply readings to the app.","扫描专属二维码绑定电池，再通过兼容的电池管理系统、蓝牙或授权数据接口向应用传送读数。","掃描專屬二維碼綁定電池，再透過兼容的電池管理系統、藍牙或獲授權的數據介面傳送讀數。"))}
    <div class="px-pair"><div class="px-cell"><button aria-label="${scan}" data-scan>${img("cell","BP-98247X","eager")}</button></div>
    <div class="px-connect">${icon("app")}<button class="px-action" data-scan>${scan}</button><p role="status"></p></div>
    <div class="px-phone">${img("start","PowerPlus")}</div></div>
    <p>${tr("Interactive simulation only. No vehicle is connected.","交互模拟，未连接真实车辆。","互動模擬，未有連接真實車輛。")}</p>
    <p>${tr("Passport records include origin and manufacture, health, capacity, voltage, temperature, charge cycles, service history and reuse.","护照记录生产来源、健康状态、容量、电压、温度、充电循环次数，以及维修、回收和再利用历史。","護照記錄生產來源、健康狀況、容量、電壓、溫度、充電循環次數，以及維修、回收和再用歷史。")}</p></section>
    <section>${heading(tr("Product ecosystem","产品系统","產品系統"),tr("Beyond a Battery Monitoring App","不只是一个电池监测 App","不只是一個電池監測 App"))}
    <div class="px-map"><svg viewBox="0 0 400 240" preserveAspectRatio="none" aria-hidden="true"><path d="M70 45L200 120 330 45M70 195L200 120 330 195" fill="none" stroke="#33947d" stroke-dasharray="5 5"/></svg><strong>${passport}</strong>
    ${modules.map((name,i)=>`<button data-module="${i}" aria-pressed="${i===0}">${icon(["app","car","station","loop"][i])}${name}</button>`).join("")}</div><p class="px-note" aria-live="polite">${descriptions[0]}</p></section>
    ${feature(tr("Battery Health","智能电池健康管理","智能電池健康管理"),tr("Start with a health score, then check capacity, voltage, temperature and cycle count. Charging history informs care suggestions.","先看健康评分，再查看容量、电压、温度和循环次数。结合充电记录，了解日常养护建议。","先看健康評分，再查看容量、電壓、溫度和循環次數，按充電紀錄了解日常保養建議。"),phone("app")+phone("capacity")+phone("care"))}
    ${feature(modules[1],tr("Find an available Buddy on the map, choose a time and mark the parking bay where the robot should meet the car.","在地图上找到空闲的移动充电机器人，预约时间并标记停车位，让 Buddy 到车旁补电。","在地圖上找到可用的流動充電機械人，預約時間及指定車位，讓 Buddy 到車旁充電。"),'<div class="px-robot">'+img("buddy","Buddy")+'</div>'+phone("map")+phone("space"))}
    ${feature(modules[2],tr("Link a battery, describe the issue and book an inspection. The station handles maintenance, repairs and collection of retired packs.","关联电池、描述问题并预约检测。服务站负责保养、维修，也接收退役电池。","連結電池、描述問題及預約檢查。服務站提供保養、維修及退役電池回收服務。"),'<div class="px-station-photo">'+img("station","PowerPlus Station")+'</div>'+phone("booking"))}
    ${feature(tr("Battery Lifecycle","电池全生命周期","電池全生命週期"),tr("A record starts at manufacture. Each service adds context for the next decision, including whether a retired pack could be used for stationary storage.","从生产开始，每次使用与维修都为电池履历补充信息。退役后，回收方可据此评估电池能否转作固定储能。","由生產開始，使用及維修紀錄逐步累積。電池退役後，回收商可據此評估能否轉作固定儲能。"),cycle)}
    <section class="px-value">${heading(tr("Project value","项目价值","項目價值"),tr("A Longer Life for Every Battery.","让每一块电池发挥更长久的价值。","讓每塊電池發揮更長久的價值。"),tr("The aim is to make battery histories easier to trust, charging easier to arrange and maintenance easier to plan, while keeping a route open for reuse.","让电池信息更透明、充电更方便、维护更好安排，也为退役电池找到合适的再利用途径。","讓電池資料更透明、充電更方便、保養更易安排，也為退役電池尋找合適的再用途徑。"))}<div>${img("value",tr("PowerPlus overview","PowerPlus 项目全景","PowerPlus 項目全景"))}<div class="px-chain">${["battery","car","tool","loop"].map(icon).join(" → ")}</div></div></section>
    <section class="px-explore">${heading("PowerPlus",explore)}<div class="px-grid">
    <article><div class="px-mini">${img("start")}</div><h4>Interactive App</h4><p>${tr("Try the interactive prototype.","体验交互原型。","試用互動原型。")}</p>${link(config.demoUrl,tr("Open app","打开应用","開啟應用"))}</article>
    <article>${icon("code")}<h4>GitHub Repository</h4><p>${tr("Explore the implementation.","查看项目代码和实现方式。","查看項目程式碼及實作方式。")}</p>${link(config.githubUrl,tr("View on GitHub","前往 GitHub","前往 GitHub"))}</article>
    <article>${icon("book")}<h4>${tr("Full Project Portfolio","完整项目作品集","完整項目作品集")}</h4><p>${tr("Read the research and design process.","阅读原始研究与设计过程。","閱讀原始研究與設計過程。")}</p><button class="px-action" aria-expanded="false" aria-controls="px-doc">${tr("View Full Portfolio","查看完整作品集","查看完整作品集")}</button></article></div></section>
    <div id="px-doc" hidden><div class="px-tools"><button>${close}</button></div><div class="px-pages"></div><button>${close}</button></div></div>`;
  const root = host.querySelector(".px");
  const find = selector => root.querySelector(selector);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  root.querySelectorAll("[data-module]").forEach(button => button.onclick = () => {
    root.querySelectorAll("[data-module]").forEach(item => item.setAttribute("aria-pressed",item===button));
    find(".px-note").textContent = descriptions[button.dataset.module];
  });
  const users = root.querySelectorAll(".px-users article");
  users.forEach((user,index) => {
    const select = document.createElement("button");
    select.innerHTML = user.innerHTML;
    user.replaceChildren(select);
    select.onclick = () => {
      users.forEach(item => item.querySelector("button").setAttribute("aria-pressed",item===user));
      find(".px-example p").textContent = scenarios[index];
    };
  });
  users[0].querySelector("button").click();
  const pair = find(".px-pair");
  const triggers = root.querySelectorAll("[data-scan]");
  triggers.forEach(button => button.onclick = () => {
    triggers.forEach(item => item.disabled=true);
    pair.classList.add("scanning");
    find(".px-phone").innerHTML=img("start");
    find('[role="status"]').textContent=tr("Scanning…","扫描中…","掃描中…");
    setTimeout(() => {
      pair.classList.remove("scanning");
      find(".px-phone").innerHTML=img("app",passport,"eager");
      find('[role="status"]').textContent=tr("Paired · Health 92% · 370.4 V · 31.5 °C","绑定成功 · 健康度 92% · 370.4 V · 31.5 °C","綁定成功 · 健康度 92% · 370.4 V · 31.5 °C");
      triggers.forEach(item => item.disabled=false);
    },motion.matches ? 0 : 1350);
  });
  bindProjectReader(root,config,"PowerPlus");
}

function projectParts(config,language) {
  const tr = (en, cn, tw) => [en,cn,tw][language];
  const list = (...texts) => tr(...texts).split("|");
  const img = (key, alt="", loading="lazy") =>
    `<img src="${config.folder + config.images[key]}" alt="${alt}" loading="${loading}">`;
  const icons = { ...config.icons,
    car:"M5 29v-9l5-10h22l5 10v9H5zm1-9h30M9 29v5h4v-5m16 0v5h4v-5M10 24h4m14 0h4",
    battery:"M3 12h32v19H3z M35 18h4v7h-4 M21 15l-6 8h7l-3 5",
    station:"M5 35h21M8 35V6h16v29M12 11h8v8h-8zM24 22q5-2 5 4v4q0 6 6 2V14l-5-5M31 11v7h4",
    loop:"M6 17A15 15 0 0 1 33 12l2 4m0-9v9h-9M36 25A15 15 0 0 1 9 30l-2-4m0 9v-9h9",
    search:"M29 17a12 12 0 1 1-24 0 12 12 0 1 1 24 0M26 26l11 11M11 17h12m-6-6v12",
    fleet:"M4 5h22v23H4zM26 14h7l6 9v5H26M15 32a4 4 0 1 1-8 0 4 4 0 1 1 8 0m21 0a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
    tool:"M24 6q-9 3-6 13L5 32l5 5 13-13q13 3 14-11l-7 6-7-6 6-8z",
    app:"M11 3h20v36H11zM18 34h6M15 20h3l3-7 3 12 3-5",
    code:"M4 7h34v28H4zM4 14h34M15 20l-5 5 5 5m12-10 5 5-5 5m-4-12-4 14",
    book:"M4 7q9-2 17 3 8-5 17-3v27q-9-2-17 3-8-5-17-3zM21 10v27"
  };
  const icon = key => `<svg aria-hidden="true" viewBox="0 0 42 42"><path d="${icons[key]}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const link = (url,label) => url
    ? `<a class="px-action" href="${url}" target="_blank" rel="noopener">${label}</a>`
    : `<span class="px-pending">${label} <small>${tr("Coming Soon","即将开放","即將開放")}</small></span>`;
  const heading = (label,title,body="") => `<header><small>${label}</small><h3>${title}</h3>${body ? '<p>'+body+'</p>' : ''}</header>`;
  const cards = (symbols,titles,details) => symbols.map((key,i) =>
    `<article>${icon(key)}<h4>${titles[i]}</h4><p>${details[i]}</p></article>`).join("");
  return {tr,list,img,icon,link,heading,cards};
}

function bindProjectReader(root,config,name) {
  const find = selector => root.querySelector(selector);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const doc = find("#px-doc");
  const open = find("[aria-controls=px-doc]");
  function toggle(show) {
    doc.hidden=!show;
    open.setAttribute("aria-expanded",show);
    find(".px-pages").innerHTML=show ? config.pages.map((file,i)=>`<img src="${config.folder+file}" alt="${name} · ${i+1}" loading="lazy">`).join("") : "";
    (show ? doc.querySelector("button") : open).focus({preventScroll:true});
    (show ? doc : find(".px-explore")).scrollIntoView({behavior:motion.matches?"instant":"smooth",block:"start"});
  }
  open.onclick=()=>toggle(doc.hidden);
  doc.querySelectorAll("button").forEach(button=>button.onclick=()=>toggle(false));
}
