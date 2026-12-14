const pikaEnergy = [[0,49,54,54,54,56,55,57,57,57,58,57,57,58,59,59,59,61,62,62,62,62,62,63,62,63,63,63,63,64,63,64,63,64,62,69,61,68,62,67,61,60,63,62,63,63,64,64,64,66,65,66,65,66,67,68,68,68,68,69,68,69,68,69,68,68,67,67,67,65,62,55,40],[53,57,63,65,67,67,67,70,67,65,70,68,73,76,71,71,71,72,74,74,75,75,76,74,72,71,72,71,74,72,74,76,76,79,79,78,79,79,81,81,82,81,81,80,76,76,76,73,75,74,73,72,73,78,73,71,81,71,71,70,70,73,72,68],[0,86,85,80,90,89,88,89,90,88,81,75,89,89,88,89,90,88,86,83,82,80,90,89,88,89,90,88,81,75,72,89,88,76,61,61,57,54,88,88,84,77,77,77,78,76,69,63,61,89,89,88,89,90,88,81,75,73,84,82,81,80,78,72,57,57,51]];
const pikaPath="assets/projects/creative-exploration/pika/";
function renderPika(host,lang){
  const t=(...a)=>a[lang], rows=(...a)=>t(...a).split('|');
  const photo=(name,alt)=>`<img src="${pikaPath+name}.jpg" alt="${alt}">`;
  const title=(label,h,p='')=>`<header><small>${label}</small><h3>${h}</h3>${p?'<p>'+p+'</p>':''}</header>`;
  const icons=['M11 56Q11 31 30 31T49 56M19 18a11 11 0 1 0 22 0a11 11 0 1 0-22 0M19 16q8 2 12-6 4 7 10 6','M15 55q1-24 16-24t14 24M20 16q1-12 11-12t11 12H20m-8 0h38M21 16q0 13 10 13t10-13M12 50Q3 26 21 32m22 21 9-23','M13 55q0-23 14-23l10 4 7-11 6 4-10 18-12-4v12M16 18a10 10 0 1 0 20 0a10 10 0 1 0-20 0M36 9l12-4v13H37'];
  const cards=(texts,people=false)=>`<div class="px-grid pk-cards">${texts.map((v,i)=>`<article>${people?`<svg viewBox="0 0 60 60" aria-hidden="true"><path d="${icons[i]}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`:'<small>0'+(i+1)+'</small>'}<h4>${v.split('~')[0]}</h4><p>${v.split('~')[1]}</p></article>`).join('')}</div>`;
  const question=t("If we could sense the world as an animal does, what would we do differently?","如果我们能够从动物的角度感受世界，会如何重新看待自己的行为？","如果我們能從動物的角度感受世界，會如何重新看待自己的行為？");
  const bg="A fireworks display on the plateau sparked a public debate. When a landscape becomes a stage for art and advertising, what happens to the animals that live there?";
  const cn=lang===2?"一場高原煙花表演引發了生態保育爭議。當山野成了藝術與商業活動的舞台，住在這裏的動物會經歷甚麼？":"一场高原烟花表演引发了生态保护争议。当山野成了艺术与商业活动的舞台，住在这里的动物会经历什么？";
  const zoom=t('Enlarge research page','放大阅读研究页','放大閱讀研究頁');
  const close=t('Close portfolio','收起作品集','收起作品集');
  const modes=rows('Quiet|Human activity|Fireworks','安静环境|人群活动|烟花声','安靜環境|人群活動|煙花聲');
  const camera=t('Enable camera','开启摄像头','開啟鏡頭');
  host.innerHTML=`<div class="px pika">
  <section class="pk-first"><div class="pk-hero">${photo('case-installation',t('Installation view','展览现场','展覽現場'))}<div><small>${t('Speculative Design / Interactive Installation','思辨设计 / 互动装置','思辨設計 / 互動裝置')}</small><h2 id="work-page-title">${t('The Scene of a Pika’s Death','鼠兔之死','鼠兔之死')}</h2><p>${t('An Interactive Installation Exploring Human Impact on Plateau Ecosystems.','从动物感知出发的高原生态互动装置','從動物感知出發的高原生態互動裝置')}</p></div></div>
  <div class="pk-intro"><footer>${question}</footer><p>${t('A moss-covered burrow draws visitors close. A physical model, sensors and simulated sound bring the disturbance of a plateau habitat into the exhibition space.','俯身靠近苔藓覆盖的洞口，听一场从地面传来的烟花。装置用实体模型、传感器和声音模拟，把高原动物可能经历的干扰带进展厅。','俯身靠近苔蘚覆蓋的洞口，聽一場從地面傳來的煙花。裝置用實體模型、感應器和聲音模擬，把高原動物可能經歷的干擾帶進展廳。')}</p></div>
  <ul class="px-tags">${["Design for the Future/Speculative Design/Ecological Research/Interactive Installation/Physical Prototyping/Creative Technology", "未来设计/思辨设计/生态研究/互动装置/实体原型/创意技术", "未來設計/思辨設計/生態研究/互動裝置/實體原型/創意科技"][lang].split('/').map(tag=>'<li>'+tag+'</li>').join('')}</ul></section>
  <section>${title(t('Background','事件背景','事件背景'),t('It Started with a Firework.','故事始于一场烟花。','故事始於一場煙花。'))}
  <div class="pk-intro"><p>${lang?cn:bg}</p><p>${lang?bg:cn}</p></div>
  <button class="pk-open"><img src="${pikaPath}background.png" alt="${zoom}"><span>${zoom} ＋</span></button>
  <dialog><button>${t('Close','关闭','關閉')} ×</button><div><img alt=""></div></dialog></section>
  <section>${title(t('Ecological research','生态研究','生態研究'),t('Why the Plateau Pika?','为什么选择高原鼠兔？','為甚麼選擇高原鼠兔？'))}
  <button class="pk-open"><img src="${pikaPath}ecology.png" alt="${zoom}"><span>${zoom} ＋</span></button>
  ${cards(rows("A burrow in the grassland~Digging moves soil among plant roots. Above ground, the pika is also prey for birds of prey and other predators.|Listening for change~What can a pika hear from the mouth of a burrow when footsteps approach?|Human activity~Could repeated noise interrupt feeding or change when a pika comes out?","草地下的洞穴~鼠兔挖洞时翻动草根周围的土壤。回到地面，它又是猛禽等动物的猎物。|洞口的声音~脚步由远及近，洞口的鼠兔能听到哪些变化？|人的到来~如果噪声反复出现，鼠兔会不会中断觅食，改变出洞时间？","草地下的洞穴~鼠兔挖洞時翻動草根周圍的土壤。回到地面，牠又是猛禽等動物的獵物。|洞口的聲音~腳步由遠及近，洞口的鼠兔能聽到哪些變化？|人的到來~如果噪音反覆出現，鼠兔會否中斷覓食，改變出洞時間？"))}</section>
  <section class="pk-play">${title(t('Interactive interlude','互动实验','互動實驗'),t('A gesture above the burrow.','洞穴上方，一场烟花。','洞穴上方，一場煙花。'),t('Tap the sky or enable the camera. Aim with your index finger, then pinch your thumb and index finger to release a burst.','轻点天空，或开启摄像头，用食指瞄准，再捏合拇指与食指放出烟花。','輕點天空，或開啟鏡頭，用食指瞄準，再捏合拇指與食指放出煙花。'))}
  <button class="pk-sky" aria-label="${modes[2]}"><canvas></canvas><i hidden></i></button>
  <div class="pk-controls"><button class="px-action">${camera}</button><span role="status"></span></div>
  <small>${t('Video stays on this device. No recording. Scroll away to stop.','画面只在本机处理，不录制。离开这一幕自动关闭。','畫面只在本機處理，不錄影。離開這一幕自動關閉。')}</small></section>
  <section>${title(t('Audience','目标受众','目標觀眾'),t('Who Is This Experience For?','谁会走近这个洞口？','誰會走近這個洞口？'))}
  ${cards(rows('The public~A familiar sound offers a way into ecology without technical language.|Outdoor enthusiasts~Consider what a walk across the grassland might sound like underground.|Art and technology visitors~Trace the link between a physical action, a signal and a social question.','普通公众~从熟悉的声音开始，不懂生态学也能想象动物面临的困扰。|户外与自然爱好者~走过草地时，想一想自己的脚步传到地下是什么声音。|艺术与科技展观众~从一次操作到屏幕上的变化，看看技术如何呈现一个社会问题。','普通公眾~從熟悉的聲音開始，不懂生態學也能想像動物面臨的困擾。|戶外與自然愛好者~走過草地時，想一想自己的腳步傳到地下是甚麼聲音。|藝術與科技展觀眾~從一次操作到屏幕上的變化，看看技術如何呈現一個社會問題。'),true)}</section>
  <section>${title(t('Core problem','核心问题','核心問題'),t('What We Cannot See, We Often Ignore.','看不见的影响，往往容易被忽视。','看不見的影響，往往容易被忽視。'))}
  ${cards(rows('Different senses~We look up at light. What reaches an animal sheltered below ground?|Different timescales~The crowd leaves in minutes. Any change in feeding or sheltering may be harder to observe.|Distance~A map shows where an event happened. How can a visitor feel its proximity?','感知差异~人抬头看见光，藏在地下的动物又感受到了什么？|时间差~人群很快散去。动物觅食和躲藏的习惯是否改变，需要更长时间观察。|距离感~地图能标出烟花的位置，却很难让人感受到声音离洞口有多近。','感知差異~人抬頭看見光，藏在地下的動物又感受到了甚麼？|時間差~人群很快散去。動物覓食和躲藏的習慣有否改變，需要更長時間觀察。|距離感~地圖能標出煙花的位置，卻很難讓人感受到聲音離洞口有多近。'))}
  <footer>${t('Imagine the same slope hosting a show every season. When would the grassland fall quiet again?','假如这片山坡每个季节都要办一场演出，草地什么时候才能重新安静下来？','假如這片山坡每個季節都要辦一場演出，草地甚麼時候才能重新安靜下來？')}</footer></section>
  <section class="px-split">${title(t('Physical prototype','实体原型','實體原型'),t('At eye level with the burrow.','把视线降到洞口。','把視線降到洞口。'),t('Moss follows the uneven slope. A soft form nearly fills the opening. Moving closer, you lose sight of the landscape and start to notice the space inside.','苔藓沿着坡面起伏，柔软的团块几乎填满洞口。俯身靠近时，远处的山景退出视野，只剩洞里狭小的空间。','苔蘚沿着坡面起伏，柔軟的團塊幾乎填滿洞口。俯身靠近時，遠處的山景退出視野，只剩洞裏狹小的空間。'))}${photo('moss',t('Burrow model','洞穴模型','洞穴模型'))}</section>
  <section class="px-split"><div>${title(t('Technical study','技术实践','技術實踐'),t('Three sounds, one display.','三种声音，一块屏幕。','三種聲音，一塊屏幕。'),t('Three buttons select stored sound energy sequences on the Arduino prototype. Compare the traces below. These are programmed values, not live readings of a pika’s hearing.','原型的三个按钮分别调用 Arduino 程序中预存的声音能量序列。切换下方按钮，对比屏幕上的波形。这些是程序模拟值，并非鼠兔听觉实测数据。','原型的三個按鈕分別調用 Arduino 程式中預存的聲音能量序列。切換下方按鈕，對比屏幕上的波形。這些是程式模擬值，並非鼠兔聽覺實測數據。'))}
  <div class="pk-modes">${modes.map(x=>'<button>'+x+'</button>').join('')}</div><svg class="pk-wave" viewBox="0 0 400 110"><path/></svg></div>
  <div class="pk-build">${photo('circuit','Arduino')}</div></section>
  <section class="pk-show"><small>${t("Exhibition views","展览现场","展覽現場")}</small><div>${["visitor","hands","side","wide"].map(key=>`<button class="pk-open"><img loading="lazy" src="${pikaPath+key}.webp" alt="${t("Installation view","现场照片","現場照片")}"></button>`).join("")}</div></section>
  <section class="px-explore"><small>The Scene of a Pika’s Death</small>
    <button class="px-action" aria-expanded="false" aria-controls="px-doc">${t('View Full Portfolio','查看完整作品集','查看完整作品集')}</button>
  </section>
  <div id="px-doc" hidden><div class="px-tools"><button>${close}</button></div>
    <div class="px-pages"></div><button>${close}</button>
  </div></div>`;
  const root=host.querySelector('.pika'),dialog=root.querySelector('dialog');
  bindProjectReader(root,{folder:pikaPath,pages:Array.from({length:7},(_,i)=>'portfolio-p0'+(20+i)+'.jpg')},'Pika');
  root.querySelectorAll('.pk-open').forEach(button=>button.onclick=()=>{
    const source=button.querySelector('img'),large=dialog.querySelector('img');
    large.src=source.src;large.alt=source.alt;
    dialog.showModal();
    large.parentElement.scrollTo(0,0);
  });
  dialog.querySelector('button').onclick=()=>dialog.close();
  const buttons=root.querySelectorAll('.pk-modes button');
  buttons.forEach((b,i)=>b.onclick=()=>{
    buttons.forEach(x=>x.setAttribute('aria-pressed',b===x));
    root.querySelector('.pk-wave path').setAttribute('d',pikaEnergy[i].map((v,j,a)=>'M'+(j+1)*400/(a.length+1)+' '+(55-v/2)+'v'+v).join(''));
  });
  buttons[0].click();
  pikaSky(root,t,camera);
}
let pikaLibrary;
async function pikaTracker(){
  if(!window.pikaVision) await (pikaLibrary ||= new Promise((resolve,reject)=>{
    const s=document.createElement('script');
    s.src=pikaPath+'vision.js';s.onload=resolve;s.onerror=reject;document.head.append(s);
  }));
  const {Hand,wasm,model}=window.pikaVision;
  return Hand.createFromOptions({wasmLoaderPath:window.pikaVision.loader,wasmBinaryPath:wasm},{
    baseOptions:{modelAssetBuffer:Uint8Array.from(atob(model),c=>c.charCodeAt(0))},runningMode:'VIDEO',numHands:1
  });
}
function pikaSky(root,t,label){
  const sky=root.querySelector('.pk-sky'),canvas=sky.querySelector('canvas'),ctx=canvas.getContext('2d');
  const marker=sky.querySelector('i'),control=root.querySelector('.pk-controls button'),note=root.querySelector('[role=status]');
  const video=document.createElement('video');video.muted=true;video.playsInline=true;video.hidden=true;sky.append(video);
  let session=0,active=false,tracker,frame,anim,last=0,pinched=false,particles=[];
  const resize=new ResizeObserver(()=>{
    canvas.width=sky.clientWidth*2;canvas.height=sky.clientHeight*2;ctx.scale(2,2);
  });resize.observe(sky);
  function draw(now){
    const dt=Math.min(2,(now-last)/16.67);last=now;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(const p of particles){
      p.life-=dt;p.x+=p.dx*dt;p.y+=p.dy*dt;p.dy+=.034*dt;p.dx*=.97**dt;p.dy*=.97**dt;
      ctx.globalAlpha=Math.max(0,p.life/p.total)*p.opacity;ctx.fillStyle=p.color;
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
    }
    particles=particles.filter(p=>p.life>0);
    anim=particles.length?requestAnimationFrame(draw):0;
  }
  function burst(x,y){
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    for(let j=0;j<42;j++){
      const a=Math.random()*Math.PI*2,s=(1.7+Math.random()*6)*Math.min(1,sky.clientWidth/650);
      for(let k=1;k<=18;k++){
        const speed=s*k/18,life=45+Math.random()*65,vx=Math.cos(a)*speed,vy=Math.sin(a)*speed;
        particles.push({x:x+(reduced?12:1)*vx,y:y+(reduced?12:1)*vy,dx:reduced?0:vx+Math.random()*.35,dy:reduced?0:vy,life,total:life,r:k%4?Math.random()*2+.5:4+Math.random()*10,opacity:k%4?.95:.09,color:k%5?'#4c382b':'#c16a29'});
      }
    }
    particles=particles.slice(-3500);
    if(!anim){last=performance.now();anim=requestAnimationFrame(draw)}
  }
  sky.onclick=e=>{
    const r=sky.getBoundingClientRect();
    burst(e.detail?e.clientX-r.left:r.width*.5,e.detail?e.clientY-r.top:r.height*.35);
  };
  function stop(){
    session++;active=false;cancelAnimationFrame(frame);marker.hidden=true;pinched=false;
    video.srcObject?.getTracks().forEach(track=>track.stop());video.hidden=true;video.srcObject=null;
    tracker?.close();tracker=null;control.textContent=label;note.textContent='';
  }
  function fail(){
    stop();note.textContent=t('Camera unavailable. Tap the sky to continue.','摄像头或手势识别不可用，请轻点天空体验。','鏡頭或手勢辨識無法使用，請輕點天空體驗。');
  }
  let previous=-1;
  function track(now){
    if(!active)return;
    if(video.currentTime!==previous && video.readyState>=2){
      previous=video.currentTime;
      let hand;
      try {hand=tracker.detectForVideo(video,now).landmarks[0]} catch {fail();return}
      marker.hidden=!hand;
      if(hand){
        const x=1-hand[8].x,y=hand[8].y;
        marker.style.left=x*100+'%';marker.style.top=y*100+'%';
        const dist=(a,b)=>Math.hypot(hand[a].x-hand[b].x,hand[a].y-hand[b].y);
        const gap=dist(4,8)/dist(0,9);
        if(!pinched&&gap<.32){pinched=true;burst(x*sky.clientWidth,y*sky.clientHeight)}
        if(gap>.55)pinched=false;
      }else pinched=false;
    }
    frame=requestAnimationFrame(track);
  }
  control.onclick=async()=>{
    if(active)return stop();
    const id=++session;active=true;
    control.textContent=t('Stop camera','关闭摄像头','關閉鏡頭');
    note.textContent=t('Starting…','正在启动…','正在啟動…');
    try{
      const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:640},audio:false});
      if(id!==session)return stream.getTracks().forEach(track=>track.stop());
      video.srcObject=stream;video.hidden=false;stream.getVideoTracks()[0].onended=()=>{if(id===session)stop()};await video.play();
      if(id!==session)return;
      const model=await pikaTracker();
      if(id!==session)return model.close();
      tracker=model;note.textContent=t('Ready · Raise one hand','已就绪 · 请举起一只手','已就緒 · 請舉起一隻手');
      frame=requestAnimationFrame(track);
    }catch (err){console.warn(err);if(id===session)fail()}
  };
  const visibility=()=>{if(document.hidden)stop()};
  document.addEventListener('visibilitychange',visibility);
  window.addEventListener('pagehide',stop);
  const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting&&active)stop()});
  observer.observe(root.querySelector('.pk-play'));
  const cleanup=new MutationObserver(()=>{
    if(root.isConnected)return;
    stop();cancelAnimationFrame(anim);observer.disconnect();resize.disconnect();cleanup.disconnect();
    document.removeEventListener('visibilitychange',visibility);window.removeEventListener('pagehide',stop);
  });
  cleanup.observe(root.parentElement,{childList:true});
}
