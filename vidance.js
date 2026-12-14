const vidanceConfig={
 base:'assets/projects/product-innovation/vidance/',repo:'https://github.com/yuzhou-cloud/Vidance',
 clips:['intro.mp4','demo.mp4'],steps:[14,25,175,192,416,225,258,375],
};
function renderVidance(root,lang){
 const c=vidanceConfig,t=s=>s.split('|')[lang]||s.split('|')[0];
 const img=(file,alt='')=>`<img loading="lazy" src="${c.base+file}" alt="${t(alt)}">`;
 const head=(a,b,p='')=>`<header><small>${t(a)}</small><h3>${t(b)}</h3>${p?'<p>'+t(p)+'</p>':''}</header>`;
 const cards=rows=>`<div class="vd-grid">${rows.map(([a,b,f],i)=>`<article>${f?img(f,a):'<small>0'+(i+1)+'</small>'}<h4>${t(a)}</h4><p>${t(b)}</p></article>`).join('')}</div>`;
 const tabs=(id,labels)=>`<div class="vd-tabs" data-tabs="${id}">${labels.map((a,i)=>`<button aria-pressed="${!i}">${t(a)}</button>`).join('')}</div>`;
 const play=`<button class="px-action vd-watch">${t('Watch video|观看视频|觀看影片')} ▷</button>`;
 const pain=['One angle|视角单一|視角單一','Hidden posture|衣服挡住身体|衣服遮擋身體','Fast transitions|转身太快|轉身太快','No feedback|缺少反馈|缺少回饋'];
 const steps=['Upload|上传|上傳','Select a dancer|选择舞者|選擇舞者','Break down|拆分八拍|拆分八拍','Explore in 3D|切换视角|切換視角','AI enhancement|AI 增强|AI 增強','Practice|叠加练习|疊加練習','Record & review|录制回看|錄製重溫','My library|舞蹈库|舞蹈庫'];
 const notes=['Choose a dance clip. The local prototype analyses the first eight seconds.|上传舞蹈视频，原型只分析开头 8 秒。|上傳舞蹈影片，原型只分析開首 8 秒。','Pick one person in the group to follow.|从团舞中点选想跟练的人。|從群舞中點選想跟練的人。','Choose one of two eight-count phrases to repeat.|选一个八拍反复练习，熟悉后再连起来跳。|選一個八拍反覆練習，熟悉後再連起來跳。','Switch between left, front and right to see where a step lands.|从左侧、正面和右侧观察落脚位置。|從左側、正面和右側觀察落腳位置。','Explore a realistic or cartoon dancer using prepared examples.|用预生成片段看看真人或卡通角色如何演绎动作。|用預先生成的片段看看真人或卡通角色如何演繹動作。','Overlay the camera feed. Adjust speed and opacity separately.|叠加摄像头画面，分别调节播放速度和透明度。|疊加鏡頭畫面，分別調節播放速度和透明度。','Record a phrase, compare it side by side and review suggested changes.|录下一组动作，并排对比，查看练习建议。|錄下一組動作，並排比較，查看練習建議。','Return to a saved dance and continue practising.|在个人舞蹈库里找到处理过的视频，继续上次的练习。|在個人舞蹈庫裏找到處理過的影片，繼續上次的練習。'];
 const versions=['V1 · AI Dance Mirror','V2 · Interactive Learning','V3 · Motion Intelligence'];
 const learn=['Mirroring made it easier to follow along. Could learners repeat the step without the video?|镜像对照让人跟得上，但关掉视频，还能自己跳吗？|鏡像對照讓人跟得上，但關掉影片，還能自己跳嗎？','Short lessons made repetition easier, but a hidden shoulder stayed hidden on every replay.|分段课程方便反复练习，但被挡住的肩膀，重播几遍也看不见。|分段課程方便反覆練習，但被擋住的肩膀，重播幾遍也看不見。','Rotating the reconstructed body reveals how shoulders and hips turn between beats.|用三视角模型观察两拍之间肩膀和胯部怎样转动。|用三視角模型觀察兩拍之間肩膀和胯部怎樣轉動。'];
 const movie=(i,poster)=>`<video playsinline controls preload="none" poster="${c.base+poster}" src="${c.base+c.clips[i]}"></video>`;
 const flow=['Video|视频|影片','YOLO26','3D','3 views|三视角|三視角','AI','Compare|对比|比較'];
 const vision='From Watching Dance to Believing You Can Dance.|从观看舞蹈，到相信自己也能够跳舞。|從觀看舞蹈，到相信自己也能夠跳舞。';
 root.innerHTML=`<div class="px vd">
 <section class="vd-pair"><div><small>${t('HKUST Team Project|香港科技大学团队项目|香港科技大學小組項目')}</small><h2 id="work-page-title">Vidance</h2><h4>${t('AI-Powered Dance Learning Platform|AI 辅助舞蹈学习平台|AI 輔助舞蹈學習平台')}</h4><p>${t('From Watching Dance to Believing You Can Dance.|从观看舞蹈，到理解动作，再到自信地跳舞。|從觀看舞蹈，到理解動作，再到自信地跳舞。')}</p><p>${t('Choose a dancer, study a turn from three angles and practise at your own pace with AI pose tracking and 3D reconstruction.|选定一名舞者，借助 AI 动作识别和 3D 重建，从三个角度看清每一次转身，再按自己的节奏跟练。|選定一名舞者，借助 AI 動作識別和 3D 重建，從三個角度看清每一次轉身，再按自己的節奏跟練。')}</p><div class="px-links">${play}</div></div>
 <div class="vd-stage">${img('175.jpg','Vidance')}${movie(0,'192.jpg')}</div>
 <ul class="px-tags">${["AI Product/Product Strategy/Customer Discovery/Motion Intelligence/Entrepreneurship", "AI 产品/产品策略/用户需求调研/动作分析/创业实践", "AI 產品/產品策略/用戶需求研究/動作分析/創業實務"][lang].split('/').map(tag=>'<li>'+tag+'</li>').join('')}</ul></section>
 <section>${head('Background|背景|背景','Watching Is Not the Same as Learning.|看视频，不等于学会舞蹈。|看影片，不等於學會舞蹈。','A dance on TikTok, Douyin, Xiaohongshu or Bilibili can be replayed endlessly. What if the move you need is just out of view?|在抖音、TikTok、小红书或 B 站刷到喜欢的舞，反复回放，却总有一步看不懂。|在抖音、TikTok、小紅書或 B 站看到喜歡的舞，反覆重播，卻總有一步看不懂。')}
 <div class="vd-grid">${pain.map((a,i)=>`<article>${vidanceMotion(i)}<h4>${t(a)}</h4><p>${t(['Which foot moves back?|哪只脚往后退？|哪隻腳往後退？','Is the waist turning too?|腰也跟着转了吗？|腰也跟着轉了嗎？','When does the weight shift?|哪一拍换重心？|哪一拍換重心？','Did I get it right?|我跳对了吗？|我跳對了嗎？'][i])}</p></article>`).join('')}</div></section>
 <section>${head('Customer discovery|用户研究|用戶研究','Understanding How People Actually Learn Dance.|大家平时怎么学舞？|大家平時怎樣學舞？')}
 <div class="vd-grid vd-methods" data-tabs="research">${[['Media research|社交媒体|社交媒體','Read comments under dance tutorials across four platforms.|对照四个平台的教学视频和评论。|對照四個平台的教學影片和留言。'],['Observation|实地观察|實地觀察','Watched older dancers repeat short sequences in parks.|观察公园和社区里的中老年人怎样拆动作、记舞步。|觀察公園和社區裏的中老年人怎樣拆動作、記舞步。'],['Interviews|访谈|訪談','Spoke with beginners, hobbyists and trained dancers.|访谈新手、爱好者和专业学习者。|訪談新手、愛好者和專業學習者。'],['Survey|问卷|問卷','Compared obstacles, feature preferences and willingness to pay.|比较学习难点、功能偏好与付费意愿。|比較學習難點、功能偏好與付費意願。']].map(([a,b],i)=>`<button aria-controls="vd-result"><small>0${i+1}</small><strong>${t(a)}</strong><span>${t(b)}</span></button>`).join('')}</div>
 <div id="vd-result" aria-live="polite"><div class="vd-insight"></div><div class="vd-data"><div>${['Unclear details|细节看不清|細節看不清',pain[3],'Too fast|速度太快|速度太快','Left/right · beginners|左右混淆 · 零基础|左右混淆 · 零基礎','Left/right · trained|左右混淆 · 有基础|左右混淆 · 有基礎'].map((a,i)=>{let v=[4.38,4.29,3.79,4.41,2.53][i];return `<div>${t(a)} <b>${v}</b><i style="width:${v*20}%"></i></div>`}).join('')}</div><div><strong>82.35%</strong><p>${t('said current tools only helped with basic imitation. Slowing down still leaves learners looking for spatial cues and feedback.|的受访者认为现有工具只能帮助基本模仿。除了慢放，他们还需要方向参照和具体反馈。|的受訪者認為現有工具只能幫助基本模仿。除了慢播，他們還需要方向參照和具體回饋。')}</p></div></div>
 <aside>Vidance Customer Discovery, MTLE5001, Group 12. · ${t('Small exploratory sample, mostly students aged 18–25. Results do not represent the whole market.|探索性调查，样本有限，以 18–25 岁学生为主，不能代表整个市场。|探索性調查，樣本有限，以 18–25 歲學生為主，不能代表整個市場。')}</aside></div></section>
 <section>${head('Learners|目标用户|目標用戶','Different Learners. Different Needs.|不同的舞蹈基础，不同的学习需求。|不同的舞蹈基礎，不同的學習需求。')}
 ${cards([['Primary · Beginners|核心 · 自学新手|核心 · 自學新手','Start with left and right, a clear eight-count and feedback when practising alone.|先分清左右，把复杂动作拆成八拍，独自练习也能知道哪里要改。|先分清左右，把複雜動作拆成八拍，獨自練習也能知道哪裏要改。'],['Dance hobbyists|舞蹈爱好者|舞蹈愛好者','Study weight shifts and reconnect difficult transitions.|看清重心移动，把难点拆开，再把前后动作接起来。|看清重心移動，把難點拆開，再把前後動作接起來。'],['Future · Creators & studios|未来 · 进阶舞者与工作室|未來 · 進階舞者與工作室','Detailed 3D references could support choreography and adaptation.|未来可为舞者和创作者提供更细的 3D 参考，辅助编舞和改编。|未來可為舞者和創作者提供更細的 3D 參考，輔助編舞和改編。']])}</section>
 <section>${head('Problem → Solution|问题与方案|問題與方案','See More. Understand Better. Dance with Confidence.|看清动作，理解舞步，自信练习。|看清動作，理解舞步，自信練習。')}
 ${cards(pain.map((a,i)=>[a,'→ '+t(['Left, front and right views|左、正、右三视角|左、正、右三視角','Reconstructed 3D posture|用 3D 模型看姿态|用 3D 模型看姿態','Loop eight counts at half speed|按八拍拆分，慢放重复|按八拍拆分，慢播重複','Compare keypoints after recording|录制叠加画面，对比关节点|錄製疊加畫面，對比關節點'][i]),[185,192,175,258][i]+'.jpg']))}
 <aside>${t('Similarity is a practice cue, not a teacher’s assessment.|相似度只提示动作差异，不能代替老师的专业评价。|相似度只提示動作差異，不能代替老師的專業評價。')}</aside></section>
 <section class="vd-pair"><div>${head('Software prototype|软件原型|軟件原型','Upload. Break Down. Explore. Practice.|从一段视频开始，练好两个八拍。|從一段影片開始，練好兩個八拍。')}${tabs('steps',steps.map((s,i)=>'0'+(i+1)+'  '+t(s)))}<p aria-live="polite" class="vd-note"></p><button class="px-action vd-reel">${t('Play highlights|播放精剪|播放精剪')} · 02:02 ▷</button></div>
 <div class="vd-player"><img alt="Vidance">${movie(1,'185.jpg')}</div></section>
 <section>${head('Architecture|技术架构|技術架構','The Intelligence Behind Vidance.|Vidance 背后的 AI 技术。|Vidance 背後的 AI 技術。')}
 <div class="vd-scroll"><svg viewBox="0 0 900 126" role="img" aria-label="${flow.map(t).join(' → ')}">${flow.map((x,i)=>`<g transform="translate(${75+i*150},55)"><path d="M-60 2Q-63 -30 0 -28T60 2Q59 30 0 28T-60 2" fill="#f1ebff" stroke="currentColor"/><text y="6" text-anchor="middle" fill="currentColor">${t(x)}</text>${i<5?'<path d="M62 1l23 0 -6 -5 m6 5 -6 5" fill="none" stroke="currentColor"/>':''}</g>`).join('')}</svg></div>
 ${cards([['YOLO26','Detect dancers, select one and locate body joints.|识别多人、选定目标，提取人体关键点。|識別多人、選定目標，提取人體關鍵點。'],['VideoPose3D → GVHMR','An early 3D skeleton evolved into a body mesh with hand pose estimates.|从早期三维骨架转向人体模型，结合手部关键点预测，呈现更多细节。|從早期三維骨架轉向人體模型，結合手部關鍵點預測，呈現更多細節。'],['AI video|角色增强|角色增強','Tested a video API for new character styles. Some examples are pre-rendered.|尝试用视频生成 API 改变角色风格，部分演示已预先生成。|嘗試用影片生成 API 改變角色風格，部分示範已預先生成。'],['Motion comparison|动作对比|動作對比','Compare joint positions and the directions of visible limbs.|比较关键点位置和可见肢体的方向。|比較關鍵點位置和可見肢體的方向。']])}
 <p>${t('This local prototype can miss occluded or fast moves. Camera angle affects reconstruction. New three-view renders require compatible CUDA hardware and model dependencies.|原型在本地运行。遮挡和快速动作会影响识别，拍摄角度会影响重建。生成新的三视角视频需要兼容 CUDA 的设备和配套模型。|原型在本機運行。遮擋和快速動作會影響識別，拍攝角度會影響重建。生成新的三視角影片需要兼容 CUDA 的設備和配套模型。')}</p></section>
 <section class="vd-pair"><div>${head('Iteration|产品迭代|產品迭代','From Following to Understanding.|从跟跳到理解动作。|從跟跳到理解動作。')}${tabs('versions',versions)}<p class="vd-learn" aria-live="polite"></p>
 <h4>${t('Engineering tests|工程测试与调整|工程測試與調整')}</h4>${['Inference lag → preprocess clips|实时推理卡顿 → 先处理视频|即時推理卡頓 → 先處理影片','Flat skeleton → 3D reconstruction|平面骨架难辨前后 → 重建 3D 姿态|平面骨架難辨前後 → 重建 3D 姿態','Multiple dancers → choose one|多人画面目标不清 → 手动选人|多人畫面目標不清 → 手動選人','Crowded controls → guided practice|界面拥挤 → 按练习顺序整理操作|介面擁擠 → 按練習順序整理操作','Reference drift → fixed video overlay|骨架跟着用户移动 → 固定参考视频，叠加镜头|骨架跟着用戶移動 → 固定參考影片，疊加鏡頭'].map(x=>'<p>'+t(x)+'</p>').join('')}</div><div class="vd-player"><img alt="Vidance"></div></section>
 <section>${head('Business model|商业模式|商業模式','Free to Start. Pay for More.|免费开始，按需求升级。|免費開始，按需求升級。','Proposed pricing in USD · No plans are on sale.|以下均为美元建议定价，尚未上线收费。|以下均為美元建議定價，尚未推出收費方案。')}
 ${cards([['Freemium','$0 · '+t('Basic viewing and practice|基础观察和练习|基礎觀察和練習')],['Creator Pro',t('$9.99/month or $99.99/year · Advanced tools and monthly AI credits|每月 $9.99 或每年 $99.99，含高级工具和每月 AI 积分|每月 $9.99 或每年 $99.99，含進階工具和每月 AI 積分')],['AI Credits',t('From $4.99 · One-time top-up|$4.99 起，单次购买生成积分|$4.99 起，單次購買生成積分')],['Studio & Team',t('Future plan from $29.99/month|未来团队方案，每月 $29.99 起|未來團隊方案，每月 $29.99 起')]])}</section>
 <section>${head('Future Hardware Concept · Not a Manufactured Product|未来硬件概念 · 尚未制造|未來硬件概念 · 尚未製造','Beyond the Screen.|从软件走向未来智能硬件。|從軟件走向未來智能硬件。','Vidance Smart Dance Mirror')}<div class="vd-mirror">${img('mirror-cover.png','Vidance Smart Dance Mirror')}</div>
 ${cards([['Gesture pause|手势暂停|手勢暫停','Pause or replay with a raised hand.|抬手即可暂停或回放。|舉手即可暫停或重播。'],['Smart wristbands|智能腕带|智能腕帶','Colour cues for left and right, paired with a phone or mirror.|用颜色区分左右手，探索连接手机和舞蹈镜。|用顏色區分左右手，探索連接手機和舞蹈鏡。'],['Adaptive rhythm coach|AI 节奏教练|AI 節奏教練','Adjust tempo as the learner progresses.|根据练习进度调整教学速度。|根據練習進度調整教學速度。']])}</section>
 <section>${head('Future vision|未来愿景|未來願景',vision,'01 See the movement · 02 Understand the steps · 03 Practise with confidence|01 看清动作　02 理解舞步　03 自信练习|01 看清動作　02 理解舞步　03 自信練習')}${img('vi20-0.jpg','Dance at home|在家练舞|在家練舞')}</section>
 <section class="vd-more">${head('Vidance','Explore more|探索项目|探索項目')}<div class="px-links"><a class="px-action" href="${c.repo}" target="_blank" rel="noopener noreferrer">GitHub</a></div></section></div>`;
 const page=root.querySelector('.vd'),q=s=>page.querySelector(s),move=e=>e.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'});
 function bind(name,fn){
  const btns=page.querySelectorAll('[data-tabs='+name+'] button');
  btns.forEach((b,i)=>b.onclick=()=>{btns.forEach(x=>x.setAttribute('aria-pressed',x===b));fn(i)});
  btns[0].click()
 }
 const reel=q('.vd-player video'),frame=q('.vd-player img');
 const findings=[
 ['Remembering the sequence|记住动作顺序|記住動作順序','Tutorials on Bilibili teach routines in phrases. Can learners recall the order once the video stops?|B 站上有教程从编舞顺序教人记动作。我们想验证，分段回放加上顺序提示，能否让人关掉视频也跳完一段？|B 站有教學從編舞順序教人記動作。我們想驗證，分段重播加上順序提示，能否讓人關掉影片也跳完一段？'],
 ['One eight-count at a time|先练熟一个八拍|先練熟一個八拍','Dancers repeated one phrase before moving on. When the leader turned, several mixed up left and right.|公园里的舞者会反复练同一个八拍，熟了再接下一段。领舞一转身，跟练的人就容易把左右弄反。|公園裏的舞者會反覆練同一個八拍，熟了再接下一段。領舞一轉身，跟練的人就容易把左右弄反。'],
 ['Three kinds of spatial cues|三种不同的空间参照|三種不同的空間參照','The beginner needed left and right cues. The hobbyist followed shifts in weight. The trained dancer wanted to trace movement in 3D.|三位受访者关注的细节不同。新手想分清左右，爱好者想看重心怎样移动，专业舞者则想追踪三维动作轨迹。|三位受訪者關注的細節不同。新手想分清左右，愛好者想看重心怎樣移動，專業舞者則想追蹤三維動作軌跡。']
 ];
 bind('research',i=>{
  const panel=q('.vd-insight');
  panel.hidden=i===3;
  q('.vd-data').hidden=i!==3;
  panel.innerHTML=i===3?'':head('0'+(i+1),...findings[i]);
 });
 q('.vd-methods button:last-child').click();
 bind('steps',i=>{reel.pause();reel.hidden=true;frame.hidden=false;frame.src=c.base+c.steps[i]+'.jpg';frame.alt=t(steps[i]);q('.vd-note').textContent=t(notes[i])});
 bind('versions',i=>{q('.vd-learn').textContent=t(learn[i]);q('.vd-learn').closest('section').querySelector('img').src=c.base+[225,175,185][i]+'.jpg'});
 page.querySelectorAll('.vd-watch,.vd-reel').forEach(b=>b.onclick=()=>{q('.vd-stage video').pause();frame.hidden=true;reel.hidden=false;move(matchMedia("(max-width:760px)").matches?reel:reel.closest("section"));reel.play().catch(()=>reel.focus())});
}

function vidanceMotion(i){
 const dancer=`<g stroke-linecap="round" stroke-linejoin="round" fill="none">
 <path stroke="#493082" stroke-width="12" d="M108 100l10 26 12 26"/>
 <g class="vd-leg"><path stroke="#271946" stroke-width="12" d="M94 100l-17 24 -6 28"/><path stroke="#8855f6" stroke-width="7" d="M71 155h-10"/></g>
 <path stroke="#8855f6" stroke-width="7" d="M130 155h10"/>
 <g class="vd-torso"><path stroke="#ea9b78" stroke-width="9" d="M112 66l20 14 16-16"/>
 <path fill="#7843d8" d="M84 62Q97 55 116 62L112 102Q99 108 87 100Z"/>
 <circle fill="#ffbb93" cx="99" cy="45" r="13"/><path fill="#2d194e" d="M86 48a14 14 0 1 1 27-7q-11 2-15-4l-9 15Z"/><circle fill="#2d194e" cx="86" cy="34" r="8"/>
 <path class="vd-arm" stroke="#ffb38e" stroke-width="10" d="M88 66L66 79 51 60"/>
 ${i===1?'<path class="vd-shirt" fill="#ad91fc" d="M84 58L62 70 74 90 80 86 72 114Q100 123 128 111L120 86 126 89 138 69 115 59Q100 68 84 58"/><path stroke="white" stroke-width="2" stroke-dasharray="4 4" d="M80 97Q100 105 122 96"/>':''}</g></g>`;
 const scene=[
 `<path d="M36 56V24H68M132 24H164V56M36 132V167H68M132 167H164V132" stroke="#976ce5" stroke-width="3" fill="none"/>${dancer}<ellipse class="vd-pulse" cx="71" cy="153" rx="22" ry="11" fill="none" stroke="#fa875b" stroke-width="3"/>`,
 `${dancer}<path class="vd-scan" d="M53 96H147" stroke="#fc805e" stroke-width="3"/>`,
 `<g opacity=".16" transform="translate(-30 0)">${dancer}</g><g opacity=".26" transform="translate(30 0)">${dancer}</g><g class="vd-rush">${dancer}</g><path d="M24 90H58M19 101H45M141 85H176" stroke="#945bdf" stroke-width="3" stroke-linecap="round"/>`,
 `<g transform="translate(-23 8)">${dancer}</g><g transform="translate(230 35) scale(-.72 .72)" opacity=".38">${dancer}</g><g class="vd-pulse"><circle cx="145" cy="37" r="18" fill="#7542ca"/><text x="145" y="45" font-size="24" text-anchor="middle" fill="white">?</text></g>`
 ];
 return `<svg class="vd-motion" viewBox="0 0 200 190" aria-hidden="true"><circle cx="100" cy="94" r="73" fill="#e8defd"/><ellipse cx="100" cy="157" rx="68" ry="7" fill="#dacef5"/>${scene[i]}</svg>`;
}
