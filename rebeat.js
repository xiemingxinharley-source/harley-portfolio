const rbBase='assets/projects/product-innovation/rebeat/';
function renderReBeat(root,lang){
 const t=s=>s.split('|')[lang]||s.split('|')[0];
 const photo=(file,label)=>`<img loading="lazy" src="${rbBase+file}" alt="${t(label)}">`;
 const title=(tag,h,p)=>`<header><small>${t(tag)}</small><h3>${t(h)}</h3>${p?'<p>'+t(p)+'</p>':''}</header>`;
 const hand=i=>`<svg viewBox="0 0 102 90" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><g transform="rotate(-10 42 50)"><path fill="#fff" d="${i===1?'M33 80Q29 69 23 61L10 42Q9 35 16 37L29 49 27 18Q30 11 35 17L38 38 39 10Q44 4 48 11L49 37 52 16Q57 11 60 18L59 41 65 28Q72 25 72 33L67 57Q66 67 59 79':'M31 79Q30 70 21 62L13 39Q14 31 22 35L28 42 27 24Q31 17 37 23L38 19Q44 13 49 21Q56 15 60 24Q67 20 70 29L70 54Q69 67 60 79'}"/>${i===1?'<path d="M29 49Q42 49 44 62"/>':'<path fill="#b5ece5" d="M28 31Q46 22 64 31L64 57Q48 65 30 56Z"/><path fill="white" d="M37 23V36Q35 45 28 39M49 21V35Q44 45 37 36M60 24V36Q55 44 49 35M70 29V38Q66 44 60 36M22 36L32 46 49 44Q57 51 48 55L36 59"/>'}</g><path stroke="#4b8bc0" d="${['M78 38h17m-5 -5 5 5 -5 5M19 22H4l5 -5M4 22l5 5','M73 15l9 -9M80 23l13 -3M62 8V3','M73 48h5l4 -14 6 25 4 -11h8','M73 19a12 12 0 1 1 0 15m0 6v-6h7'][i]}"/></svg>`;
 const cards=(rows,icons=false)=>`<div class="rb-cards">${rows.map(([a,b],i)=>`<article>${icons?hand(i):'<small>0'+(i+1)+'</small>'}<h4>${t(a)}</h4><p>${t(b)}</p></article>`).join('')}</div>`;
 const features=[
 ['Four finger grooves|四指凹槽|四指凹槽','The curved edge gives each finger a place to rest.|手指沿弧形边缘依次落入四个凹槽。|手指沿弧形邊緣依次放入四個凹槽。',74,48],
 ['Thumb support|拇指支撑|拇指支撐','A separate pad supports the thumb opposite the fingers.|独立支撑面托住拇指，与其余四指相对。|獨立支撐面托住拇指，與其餘四指相對。',31,61],
 ['Pressure sensing|多点压力感知|多點壓力感知','Sensors at the contact surfaces follow changes as the grip tightens and relaxes.|接触面上的传感器记录握紧、保持和松开时的压力变化。|接觸面上的感測器記錄握緊、保持和鬆開時的壓力變化。',57,22],
 ['IMU · ESP32 · BLE','The IMU tracks motion. The ESP32 sends motion and pressure readings over Bluetooth for visual feedback.|IMU 感知移动，ESP32 通过低功耗蓝牙传出运动和压力数据，用于视觉反馈。|IMU 感知移動，ESP32 透過低功耗藍牙傳出動作和壓力數據，用於視覺回饋。',48,69]];
 const concept='Future product render|未来产品渲染图|未來產品效果圖';
 const watch='Watch Product Video|观看产品视频|觀看產品影片';
 root.innerHTML=`<div class="px rb">
 <section class="px-hero"><div><small>${t('HKUST Team Project|香港科技大学团队项目|香港科技大學小組項目')} · ${t('Functional Hardware Prototype|可操作的硬件原型|可操作的硬件原型')}</small>
 <h2 id="work-page-title">ReBeat</h2><h3>${t('Smart Grip Rehabilitation System|智能握力控制康复训练设备|智能握力控制康復訓練設備')}</h3>
 <p>${t('Making Home Rehabilitation More Engaging.|在家练习，也能实时看到动作反馈。|在家進行復康訓練，也能即時查看動作回饋。')}</p>
 <p>${t('ReBeat explores grip control at home after stroke. Its contoured shell combines pressure and motion sensing with wireless feedback so a learner can see both the squeeze and the release.|ReBeat 为卒中后的居家手部训练而设计。握柄贴合手掌，通过压力和运动传感器记录动作，再无线传出数据，让使用者看见自己如何握紧、怎样松开。|ReBeat 為中風後的居家手部訓練而設計。握柄貼合手掌，透過壓力和動作感測器記錄動作，再無線傳送數據，讓使用者看見自己如何握緊、怎樣鬆開。')}</p>
 <button class="px-action rb-play" aria-haspopup="dialog">${t(watch)} ▶</button></div>
 <div class="rb-film"><button class="rb-cover" aria-haspopup="dialog" aria-label="${t(watch)}"><img src="${rbBase}grip.png" alt="ReBeat"><span>▶</span></button><small>${t(concept)}</small></div>
 <dialog class="rb-modal" aria-label="${t(watch)}"><button aria-label="${t('Close video|关闭视频|關閉影片')}">×</button><video controls playsinline preload="none" aria-label="${t(watch)}" src="${rbBase}product.mp4"></video></dialog>
 <ul class="px-tags">${["Healthcare Innovation/AIoT/Hardware Development/3D Modeling/Physical Prototyping/Product Development", "医疗创新/AIoT/硬件开发/三维建模/实体原型/产品开发", "醫療創新/AIoT/硬件開發/3D 建模/實體原型/產品開發"][lang].split('/').map(tag=>'<li>'+tag+'</li>').join('')}</ul></section>
 <section class="px-split"><div>${title('Background|项目背景|項目背景','Rehabilitation Does Not End at the Hospital.|康复不止发生在医院。|康復不止在醫院進行。','Holding a cup is one part of the task. How much pressure keeps it steady? Can the fingers let go smoothly once it touches the table? After discharge, these changes can be hard to judge without feedback.|能拿起杯子，握多紧才稳？杯底碰到桌面时，手指能不能慢慢松开？出院后在家练习，缺少即时反馈，这些细小的变化往往很难判断。|拿起杯子後，要握多緊才穩？杯底碰到桌面時，手指能否慢慢鬆開？出院後在家練習，缺少即時回饋，這些細微變化往往很難判斷。')}
 <div class="rb-cycle">${hand(0)} ${t('Grip|握紧|握緊')} → ${hand(1)} ${t('Release|松开|鬆開')}</div></div>
 <div><div class="rb-home">${photo('home.png','Home use concept|居家握持场景设想|居家握持情境構想')}</div><small>${t('Home use concept|居家使用场景设想|居家使用情境構想')}</small></div></section>
 <section>${title('People|目标用户|目標用戶','Designed for Recovery.|为康复训练而设计。|為康復訓練而設計。')}
 <div class="rb-people">${photo('trials.jpg','Prototype grip trials|原型试握记录|原型試握記錄')}${cards([
 ['Stroke survivors|卒中康复者|中風康復者','Practise controlling pressure, coordinating fingers and releasing on purpose.|练习控制力度、协调手指，主动松开握柄。|練習控制力度、協調手指，主動鬆開握柄。'],
 ['Family caregivers|家庭照护者|家庭照顧者','Support practice at home and follow the session.|陪伴家人练习，了解每次训练的情况。|陪伴家人練習，了解每次訓練的情況。'],
 ['Therapists|康复治疗师|復康治療師','Future records could help review movement patterns.|未来可参考训练记录，回顾动作表现。|日後可參考訓練記錄，回顧動作表現。']])}</div><small>${t('Prototype grip trials · Design team documentation|实体原型试握记录|實體原型試握記錄')}</small></section>
 <section>${title('Training challenges|训练难点|訓練難點','Rehabilitation Is More Than Gripping Harder.|康复训练不只是握得更用力。|康復訓練不只是握得更用力。')}
 ${cards([['Grip control|控制力度|控制力度','How much pressure is enough to hold an object steady?|握住物品时，很难判断用力是否合适。|握住物件時，很難判斷用力是否合適。'],['Controlled release|主动放松|主動放鬆','A secure grip can still be difficult to release smoothly.|握得住，也可能很难平稳松手。|握得住，也可能很難平穩鬆手。'],['Limited feedback|反馈有限|回饋有限','A basic squeeze ball leaves no record of changing pressure.|普通握力球无法记录一次握持中的压力变化。|普通握力球無法記錄一次握持中的壓力變化。'],['Repetition|重复训练|重複訓練','Repeating a movement without seeing a change can make it hard to stay engaged.|反复练习却看不到变化，容易失去继续练习的动力。|反覆練習卻看不到變化，容易失去繼續練習的動力。']],true)}</section>
 <section class="rb-detail"><div>${title('Hardware|硬件方案|硬件方案','A Smarter Way to Grip.|更智能的握力控制训练方式。|更智能的握力控制訓練方式。')}
 <div class="rb-options">${features.map(([a],i)=>`<button aria-pressed="${!i}">0${i+1}　${t(a)}</button>`).join('')}</div><p aria-live="polite"></p>
 <div class="rb-flow">${t('Pressure + motion|压力与运动|壓力與動作')} → ESP32 → BLE → <svg viewBox="0 0 44 38" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="40" height="27" rx="5"/><path d="M7 17h7l5-9 5 14 5-7h8M22 29v6m-9 0h18"/></svg></div></div>
 <div><div class="rb-mark">${photo('grip.png',concept)}<svg viewBox="0 0 100 125" aria-hidden="true"><path stroke="white" stroke-width=".65" fill="none"/><circle r="3" stroke="white" fill="#087f76"/></svg></div><small>${t(concept)} · ${t('Illustrative sensor locations|感应位置示意|感應位置示意')}</small></div></section>
 <section>${title('3D modeling · Blender|三维建模 · Blender|三維建模 · Blender','From Digital Form to Physical Product.|从数字模型到实体产品。|從數碼模型到實體產品。')}
 ${photo('model.png','Six views of the initial form|初始造型六视图|初始造型六視圖')}
 ${cards([['Form exploration|初始形态|初始形態','Model the palm curve, grooves and thumb rest in Blender.|在 Blender 中沿掌心弧度建立外形，确定指槽和拇指支撑区。|在 Blender 中沿掌心弧度建立外形，確定指槽和拇指支撐區。'],['Ergonomic fit|人体工学调整|人體工學調整','Review finger spacing and leave room for sensors during grip trials.|试握时检查手指间距，调整轮廓，预留传感器空间。|試握時檢查手指間距，調整輪廓，預留感測器空間。']])}</section>
 <section class="rb-detail"><div>${title('03 / 04 · 3D printing|03 / 04 · 3D 打印|03 / 04 · 3D 打印','Inside the two shells.|拆开上下壳。|拆開上下殼。','Splitting the print gives access to the electronics. Openings route the sensor leads from the grip surface to the controller.|分成上下壳打印，方便装入和检修电子元件。接触面上的传感器引线穿过预留孔位，接入壳内的控制板。|分成上下殼打印，方便裝入和檢修電子元件。接觸面上的感測器導線穿過預留孔位，接入殼內的控制板。')}
 <div class="rb-parts">${photo('upper.png','Upper shell|上壳|上殼')}${photo('lower.png','Lower shell|下壳|下殼')}</div></div>
 <div class="rb-view"><canvas width="1024" height="1024" aria-label="${t('Rotatable print model|可旋转打印模型|可旋轉打印模型')}"></canvas>
 <div style="visibility:hidden"><label>${t('Rotate|旋转|旋轉')}<input type="range" min="-180" max="180" value="48"></label><label>${t('Separate|拆分|拆分')}<input type="range" min="0" max="40" value="25"></label></div></div></section>
 <section>${title('Physical prototyping|实体原型|實體原型','From loose parts to a working grip.|把电路装进握柄。|把電路裝進握柄。','A rechargeable battery powers the ESP32 assembly. Two FSR402 sensors and five additional pressure sensors capture contact at multiple points. The thumb rests on one FSR402.|充电电池为 ESP32 控制组件供电。两枚 FSR402 和另外五枚压力传感器采集多点压力，其中一枚 FSR402 位于拇指下方。|充電電池為 ESP32 控制組件供電。兩枚 FSR402 和另外五枚壓力感測器採集多點壓力，其中一枚 FSR402 位於拇指下方。')}
 <div class="rb-photos">${photo('components.jpg','Components|零件|零件')}${photo('board.jpg','ESP32')}<div class="rb-wiring" role="img" aria-label="${t('Wiring and assembly|接线与组装|接線與組裝')}"><span></span><span></span><span></span><span></span><span></span></div></div>
 <small>${t('Printed shells → sensor leads → controller fit check|打印外壳 → 连接传感器引线 → 核对控制板安装位置|打印外殼 → 連接感測器導線 → 核對控制板安裝位置')}</small></section>
 <section>${title('Final prototype|最终原型展示|最終原型展示','Release and grip.|从松开到握紧。|從鬆開到握緊。')}
 ${photo('grip-result.png','Open hand on the left, active grip on the right|左图为张手释放，右图为主动握紧|左圖為張手釋放，右圖為主動握緊')}
 ${cards([['Release|张手释放|張手釋放','The fingers open while the grip rests in the palm. The sensors register the drop in pressure.|手指张开，握柄留在掌心，传感器记录压力下降的过程。|手指張開，握柄留在掌心，感測器記錄壓力下降的過程。'],['Active grip|主动握紧|主動握緊','The fingers curl around the grip. The display responds as pressure increases.|手指沿凹槽收拢，握力增加，屏幕画面随之变化。|手指沿凹槽收攏，握力增加，螢幕畫面隨之變化。']])}
 <aside>${t('Four healthy participants simulated different fatigue levels. This was a usability test and provides no evidence of clinical benefit.|四名健康参与者模拟不同疲劳状态。这次测试只考察可用性，不能证明临床康复效果。|四名健康參與者模擬不同疲勞狀態。這次測試只考察可用性，不能證明臨床復康效果。')}</aside></section>
 <section>${title(concept,'A softer finish for everyday use.|让握柄更适合日常使用。|讓握柄更適合日常使用。','The concept pairs a translucent mint shell with soft contact pads. Next steps include testing different hand sizes, calibrating sensors and checking wiring under repeated use.|概念设计采用薄荷色半透明外壳和柔软触垫。下一步要验证不同手型的适配性、校准传感器，并检查反复握持后的接线稳定性。|概念設計採用薄荷色半透明外殼和柔軟觸墊。下一步要驗證不同手型的適配性、校準感測器，並檢查反覆握持後的接線穩定性。')}
 <div class="rb-switch"><button aria-pressed="true">${t('Materials|材质细节|材質細節')}</button><button aria-pressed="false">${t('Product views|多视图|多視圖')}</button></div>${photo('finish.png',concept)}</section></div>`;
 const page=root.querySelector('.rb'),q=s=>page.querySelector(s),video=q('video');
 const modal=q('.rb-modal');
 q('.rb-play').onclick=q('.rb-cover').onclick=()=>{
  modal.showModal();
  video.play().catch(()=>video.focus());
 };
 modal.querySelector('button').onclick=()=>modal.close();
 modal.onclick=e=>{if(e.target===modal)modal.close()};
 modal.onclose=()=>video.pause();
 const bind=(s,fn)=>{
  const buttons=page.querySelectorAll(s+' button');
  buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));fn(i)});
 };
 bind('.rb-options',i=>{
  const [,note,x,y]=features[i],cy=y*1.25;
  q('.rb-options+p').textContent=t(note);
  q('.rb-mark path').setAttribute('d',`M${x} ${cy}l${x>50?10:-10} -10H${x>50?97:3}`);
  const dot=q('.rb-mark circle');dot.setAttribute('cx',x);dot.setAttribute('cy',cy);
 });
 q('.rb-options button').click();
 bind('.rb-switch',i=>q('.rb-switch+img').src=rbBase+(i?'views.png':'finish.png'));
 const view=q('.rb-view');
 const observer=new IntersectionObserver(entries=>{
  if(!entries.some(e=>e.isIntersecting))return;
  observer.disconnect();
  if(window.rebeatShells)return rbModel(view);
  const script=document.createElement('script');
  script.src=rbBase+'shells.js';script.onload=()=>{if(view.isConnected)rbModel(view)};document.head.append(script);
 },{rootMargin:'500px'});
 observer.observe(view);
}

function rbModel(view){
 const canvas=view.querySelector('canvas'),gl=canvas.getContext('webgl2',{alpha:true,antialias:true});
 if(!gl)return;
 const program=gl.createProgram();
 function shader(type,src){
  const s=gl.createShader(type);gl.shaderSource(s,'#version 300 es\n'+src);gl.compileShader(s);gl.attachShader(program,s);
 }
 shader(gl.VERTEX_SHADER,`layout(location=0) in vec3 pos;
 uniform float angle,offset;
 out vec3 position;
 void main(){
 vec3 p=pos/500.; p.z+=offset;
 float c=cos(angle),s=sin(angle);
 vec3 r=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);
 position=vec3(r.x,.96*r.y-.28*r.z,.28*r.y+.96*r.z);
 gl_Position=vec4(position.xy/68.,-position.z/120.,1.);
 }`);
 shader(gl.FRAGMENT_SHADER,`precision highp float;
 in vec3 position;uniform float offset;out vec4 color;
 void main(){
 vec3 n=normalize(cross(dFdx(position),dFdy(position)));
 float light=.42+.55*max(0.,dot(n,normalize(vec3(-.55,.8,.68))));
 vec3 base=offset>0.?vec3(.72,.96,.93):vec3(.48,.76,.86);
 color=vec4(base*light+vec3(.14*pow(max(0.,dot(n,normalize(vec3(-.4,.4,1.)))),24.)),1.);
 }`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
 const meshes=window.rebeatShells.map(([v,f])=>{
  const vao=gl.createVertexArray();gl.bindVertexArray(vao);
  function upload(target,data){
   const bytes=Uint8Array.from(atob(data),s=>s.charCodeAt(0));
   gl.bindBuffer(target,gl.createBuffer());gl.bufferData(target,bytes,gl.STATIC_DRAW);return bytes.length;
  }
  upload(gl.ARRAY_BUFFER,v);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.SHORT,false,0,0);
  return [vao,upload(gl.ELEMENT_ARRAY_BUFFER,f)/4];
 });
 const [angle,gap]=view.querySelectorAll('input');
 gl.viewport(0,0,1024,1024);
 const a=gl.getUniformLocation(program,'angle'),z=gl.getUniformLocation(program,'offset');
 function draw(){
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniform1f(a,angle.value*Math.PI/180);
  meshes.forEach(([vao,n],i)=>{gl.bindVertexArray(vao);gl.uniform1f(z,(i?-1:1)*(gap.value/2+.001));gl.drawElements(gl.TRIANGLES,n,gl.UNSIGNED_INT,0)});
 }
 gap.closest('div').style.visibility='visible';
 angle.oninput=gap.oninput=draw;
 let start;
 canvas.onpointerdown=e=>{start=e.clientX-Number(angle.value);canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){angle.value=((e.clientX-start+900)%360)-180;draw()}};
 draw();
}
