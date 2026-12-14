const agarwood={
 folder:'assets/projects/creative-exploration/agarwood/',
 pages:Array.from({length:7},(_,i)=>'portfolio-p0'+(27+i)+'.jpg'),
 pdf:'Agarwood.pdf',video:'result.mp4',
 fields:['grow.jpg','harvest.jpg','incense.webp','collection.jpg'],
 gallery:['shadow','reach','stick','counter','vote','wall'],
 cards:[
 ['Wealth Magnet','A whisper of incense that invites fortune into your space.'],
 ['Creative Spark','Inspiring tendrils of smoke that awaken imagination.'],
 ['Protection Shield','A quiet smoke that guards against the unseen.'],
 ['Fresh Breeze','Airy curls of fragrance that lift away the stale and the mundane.'],
 ['Conflict Soother','Subtle fragrance that softens tension and eases discord.'],
 ['Romance Booster','Sensual tendrils of fragrance that spark attraction.'],
 ['Peaceful Sleep','A gentle smoke that soothes the mind and eases you into rest.'],
 ['Exam Luck','A hint of incense that sharpens focus and steadies nerves.'],
 ['Energy Reset','A fleeting aroma that clears fatigue and revitalizes.'],
 ['Focus Boost','Spirals of scent that sharpen thought and awaken clarity.'],
 ['Positive Aura','Wisps of aroma that lift spirits and radiate energy.'],
 ['Home Harmony','Warm, embracing scent that balances the energy around you.'],
 ['Friendship Charm','Notes that draw hearts closer and foster warm connections.'],
 ['Meditation Aid','Gentle, enveloping scent that guides inward reflection.'],
 ['Mind Purifier','A lingering aroma that clears the mind and calms the soul.']
 ]
};

function renderAgarwood(host,language){
 const config=agarwood,base=config.folder;
 const {tr:t,list:l,heading:h}=projectParts(config,language);
 const img=(file,alt='')=>`<img loading="lazy" src="${base+file}" alt="${alt}">`;
 const flow=items=>`<ol class="ag-flow">${items.map(x=>'<li>'+x+'</li>').join('')}</ol>`;
 const tabs=items=>items.map(x=>'<button aria-pressed="false">'+x+'</button>').join('');
 const photos=files=>files.map(([file,alt])=>`<button class="ag-zoom">${img(file,alt)}</button>`).join('');
 const close=t('Close portfolio','收起作品集','收起作品集');
 const watch=t('Watch visual works','观看数字作品','觀看數碼作品');
 const chain=l('Raw materials|Processing|Products|Consumer markets','原料|加工|产品|消费市场','原料|加工|產品|消費市場');
 const stages=l('Upstream · Growers work with both natural and induced resin formation.|Midstream · Wood can be carved, ground for incense or distilled for oil. Even small pieces find a use.|Midstream · Beads, incense sticks and oils offer different ways to carry the scent home.|Downstream · Display cases and gift packaging frame the same material for collectors, gift buyers and everyday use.','上游 · 从种植到取材，观察树木如何自然结香，以及种植户如何人工诱导结香。|中游 · 木料可雕刻、研粉制香，也能蒸馏提油，边角料也有去处。|中游 · 手串、线香和精油，让同一种材料以不同方式进入日常生活。|下游 · 从展柜里的收藏摆件到礼盒和日用香品，商家如何向不同消费者介绍沉香？','上游 · 從種植到取材，觀察樹木如何自然結香，以及種植戶如何人工誘導結香。|中游 · 木料可雕刻、研粉製香，也能蒸餾提油，餘料亦有用途。|中游 · 手串、線香和精油，讓同一種材料以不同方式進入日常生活。|下游 · 從展櫃裏的收藏擺件到禮盒和日用香品，商家如何向不同消費者介紹沉香？');
 const groups=l('Traditional buyers|Lifestyle buyers|Premium and gift buyers|Newcomers','传统沉香消费者|生活方式消费者|高端及礼品消费者|普通消费者','傳統沉香消費者|生活方式消費者|高端及禮品消費者|一般消費者');
 const interests=l('Origin, quality, rarity and the character of the scent.|How fragrance fits a moment of rest at home.|Craft, identity and what the gift says to its recipient.|A first impression formed by smell and a few words.','留意产地、品质、稀缺性和香气层次。|关心回家后点一支香，能否让自己放松。|看重工艺、身份表达和礼物传递的心意。|初次接触沉香，往往先闻香气，再读介绍。','留意產地、品質、稀有程度和香氣層次。|關心回家後點一支香，能否讓自己放鬆。|看重工藝、身份表達和禮物傳遞的心意。|初次接觸沉香，往往先聞香氣，再讀介紹。');
 const questions=l('Does quality alone decide what a piece is worth?|Can a story change which scent we prefer?|What guides us when price, grade and origin disappear?|Can an expectation change what we smell?','只看品质，能判断一块沉香值多少钱吗？|读完一个故事，会更喜欢某种香气吗？|看不到价格、等级和产地时，我们凭什么选？|心里的期待会改变闻到的气味吗？','只看品質，能判斷一塊沉香值多少錢嗎？|讀完一個故事，會更喜歡某種香氣嗎？|看不到價格、等級和產地時，我們憑甚麼選？|心裏的期待會改變聞到的氣味嗎？');
 const meanings=l(config.cards.map(x=>x[0]).join('|'),'财富|创造力|守护|清新|缓和冲突|浪漫|安稳睡眠|考试好运|恢复活力|专注|积极能量|家庭和谐|友谊|冥想|内心平静','財富|創造力|守護|清新|緩和衝突|浪漫|安穩睡眠|考試好運|恢復活力|專注|積極能量|家庭和諧|友誼|冥想|內心平靜');
 const reasons=l('An emotional need|The story resonated|Cultural curiosity|An expected effect','个人情感需求|认同文字故事|对文化意义感兴趣|期待某种效果','個人情感需要|認同文字故事|對文化意義感興趣|期待某種效果');
 const themes=l('Perception & Being|Existence & Authenticity|Consumption & Capital','感知与存在|存在与真实性|消费与资本','感知與存在|存在與真實性|消費與資本');
 const readings=l('Follow the grain as it dissolves into particles. Where do you stop recognising the wood?|If the outline survives but the scent is gone, what still feels authentic?|What happens to value when the image circulates more widely than the material?','看着纹理逐渐化成粒子，在哪一刻你认不出木头了？|轮廓还在，香气却消失了。什么让人觉得它依然真实？|当影像比实物传播得更远，市场会如何为故事定价？','看着紋理逐漸化成粒子，在哪一刻你認不出木頭了？|輪廓還在，香氣卻消失了。甚麼讓人覺得它依然真實？|當影像比實物傳播得更遠，市場會如何為故事定價？');
 const captions=l('Digital projection|Visitor at the central sculpture|Incense and meaning card|Counter|Recording a choice|Blind scent installation','数字投影|观众与中央装置|线香与意义卡|计数器|记录选择|盲闻体验区','數碼投影|觀眾與中央裝置|線香與意義卡|計數器|記錄選擇|盲聞體驗區');
 const portraits=['M18 24Q20 7 34 11T46 24Q34 30 28 19L18 25M23 34h8v6h-8zm12 0h8v6h-8zm-4 2h4','M15 52Q6 6 32 10Q57 5 50 54M18 28Q26 29 36 16L47 27','M17 24Q22 2 47 15L44 24 25 20ZM20 55l12 13 12-13','M17 24Q10 15 22 13Q29 1 35 12Q50 7 47 25L35 21 27 26Z'];
 host.innerHTML=`<div class="px ag">
 <section class="ag-hero"><div><img src="${base}shadow.webp" alt="${captions[1]}"></div>
 <div class="ag-intro"><header><small>${t('Are we buying the object itself, or the meaning behind it?','我们买的是沉香，还是它背后的故事？','我們買的是沉香，還是背後的故事？')}</small><h2 id="work-page-title">${t('Agarwood','沉香','沉香')}</h2><h4>${t('An Exploration of Consumer Perception, Belief and Product Value','消费者价值认知与感官体验研究','消費者價值認知與感官體驗研究')}</h4></header>
 <div><p>${t('From a growing region in Guangdong to a blind scent installation, this study follows how a piece of wood acquires meaning through smell, words and expectation.','从广东的沉香产区走到展厅，通过盲闻、选择实验和数字投影，观察香气、文字与期待怎样改变人们对价值的判断。','從廣東的沉香產區走到展廳，透過盲聞、選擇實驗和數碼投影，觀察香氣、文字與期待怎樣改變人們對價值的判斷。')}</p><button class="px-action ag-watch">${watch}</button></div></div>
 <ul class="px-tags">${["Consumer Insights/Behavioral Research/Market Research/Critical Design/Experience Design/Creative Technology", "消费者洞察/行为研究/市场调研/批判性设计/体验设计/创意技术", "消費者洞察/行為研究/市場研究/批判設計/體驗設計/創意科技"][language].split('/').map(tag=>'<li>'+tag+'</li>').join('')}</ul></section>
 <section>${h(t('Background','背景','背景'),t('How Does a Piece of Wood Become Valuable?','一块木头，为什么能够拥有如此高的价值？','一塊木頭，為甚麼能夠擁有如此高的價值？'),t('Agarwood is fragrant wood rich in resin. Its scent and scarcity are part of its appeal. As incense moved from rituals to collectors’ cabinets and perfume bottles, cultural traditions and brand stories also shaped what buyers saw in it.','沉香是含有芳香树脂的木材。它的香气和稀缺性吸引人们。从仪式用香、文人品香到收藏摆件和香水，传统、定价与品牌故事也在影响人们怎么看待它。','沉香是含有芳香樹脂的木材。它的香氣和稀有程度吸引人們。從儀式用香、文人品香到收藏擺件和香水，傳統、定價與品牌故事也在影響人們怎樣看待它。'))}
 <div class="ag-strip">${img('specimen.jpg')}${img('fld14.jpg')}${img('fld20.jpg')}</div>
 ${flow(l('Traditional rituals|Cultural life|Luxury & collectibles|Everyday products','传统仪式|文化生活|高端消费与收藏|现代消费产品','傳統儀式|文化生活|高端消費與收藏|現代消費產品'))}</section>
 <section>${h(t('Field research · Guangdong','实地调研 · 广东','實地調研 · 廣東'),t('From Nature to Market.','从天然原料到消费市场。','從天然原料到消費市場。'))}
 <div class="ag-stages">${tabs(chain)}</div><div class="ag-field"><div></div><p role="status" class="ag-field-note"></p></div></section>
 <section>${h(t('Consumer perspectives','消费视角','消費視角'),t('Who Are We Exploring?','我们在研究哪些消费者？','我們在研究哪些消費者？'),t('Four perspectives guided the research. They describe potential audiences, not survey results.','这四类人是调研时考虑的潜在受众，分类仅用于提出问题。','這四類人是調研時考慮的潛在觀眾，分類僅用於提出問題。'))}
 <div class="px-grid four">${groups.map((g,i)=>`<article><svg aria-hidden="true" viewBox="0 0 64 72"><path d="M18 24Q16 51 32 51T46 24M6 70Q8 55 25 53M39 53Q55 54 58 70M26 33v2m12-2v2m-9 8q3 2 6 0${portraits[i]}"/></svg><h4>${g}</h4><p>${interests[i]}</p></article>`).join('')}</div></section>
 <section>${h(t('Research questions','研究问题','研究問題'),t('What Makes Us Believe Something Is Valuable?','是什么让我们相信一件商品具有价值？','是甚麼讓我們相信一件商品具有價值？'))}
 <div class="ag-contrast"><div><h4>${t('Physical value','物质价值','物質價值')}</h4>${t('Material · Scent · Quality · Rarity · Craft','原料、香气、品质、稀缺性、工艺','原料、香氣、品質、稀有程度、工藝')}</div>${img('wood.png','Agarwood')}<div><h4>${t('Perceived value','感知价值','感知價值')}</h4>${t('Culture · Emotion · Identity · Expectations · Branding','文化故事、情感需求、身份认同、心理预期、品牌叙事','文化故事、情感需要、身份認同、心理預期、品牌敘事')}</div></div>
 <ol class="ag-questions">${questions.map(q=>'<li>'+q+'</li>').join('')}</ol></section>
 <section><div class="ag-intro">${h(t('Design concept','实验构想','實驗構想'),t('Remove the Label. Keep the Experience.','去掉标签，保留体验。','去掉標籤，保留體驗。'),t('Hide the price, grade and origin. Pair each incense stick with a short story. Drawing on Jean Baudrillard’s writing on sign value, the experiment asks whether people also choose the identity or feeling an object represents.','遮住价格、等级和产地，给每种线香配上一段文字。受让·鲍德里亚关于符号价值的讨论启发，我想知道，人们挑选香气时，会不会也在挑选它所代表的身份或心情？','遮住價格、等級和產地，給每種線香配上一段文字。受 Jean Baudrillard 關於符號價值的討論啟發，我想知道，人們挑選香氣時，會否也在挑選它所代表的身份或心情？'))}${img('stick.webp',captions[2])}</div>
 ${flow(l('Object|Sensation|Story|Perceived value|Choice','商品本身|感官体验|故事与意义|感知价值|消费者选择','商品本身|感官體驗|故事與意義|感知價值|消費者選擇'))}</section>
 <section class="ag-test">${h(t('Blind scent test','盲闻实验','盲聞實驗'),t('Would You Choose the Scent or the Story?','你选择的是香气，还是故事？','你選擇的是香氣，還是故事？'))}
 ${flow(l('Hide labels|Smell incense|Read a card|Choose a scent|Press the counter','隐藏信息|闻线香|读意义卡|选出喜欢的香气|按键记录选择','隱藏資料|聞線香|讀意義卡|選出喜歡的香氣|按掣記錄選擇'))}
 <p>${t('Pick a card. These symbolic descriptions make no claims about effects. This online exercise explores words alone and cannot reproduce the scent test.','选一张最吸引你的卡片。卡上的寓意是实验用的象征性描述，不代表实际功效。网页只能体验文字选择，无法替代现场盲闻。','選一張最吸引你的卡片。卡上的寓意是實驗用的象徵性描述，不代表實際功效。網頁只能體驗文字選擇，無法取代現場盲聞。')}</p>
 <div class="ag-deck">${config.cards.map(([name,quote],i)=>`<button aria-pressed="false"><b>${String(i+1).padStart(2,'0')}<br>${name}</b><em>“${quote}”</em></button>`).join('')}</div>
 <div class="ag-reply" hidden><small></small><h4>${t('What influenced your choice?','是什么影响了你的选择？','是甚麼影響了你的選擇？')}</h4><div>${tabs(reasons)}</div><p role="status"></p></div></section>
 <section class="ag-digital">${h('TouchDesigner',t('When Material Becomes Meaning.','当物质转化为意义。','當物質轉化為意義。'),t('A 360° recording of the wood became the source for a particle study in TouchDesigner. Watch the piece through three different questions.','用 360° 影像记录沉香实物，再导入 TouchDesigner，以粒子重组木纹和轮廓。从下面三个角度观看同一件作品。','用 360° 影像記錄沉香實物，再匯入 TouchDesigner，以粒子重組木紋和輪廓。從以下三個角度觀看同一件作品。'))}
 <video playsinline controls preload="none" poster="${base}visual.jpg" src="${base+config.video}"></video><div class="ag-themes">${tabs(themes)}</div><p role="status"></p></section>
 <section>${h(t('Exhibition','展览现场','展覽現場'),t('An Experience Beyond the Object.','超越商品本身的体验。','超越商品本身的體驗。'),t('In the centre, a piece of wood stands in a pool of light. Along the wall, visitors smell incense, read the cards and press a counter. The projection returns their attention to the object.','灯光落在中央的沉香摆件上。观众沿墙闻香、读卡，按下计数器留下选择。抬头时，投影把视线带回那块木头。','燈光落在中央的沉香擺件上。觀眾沿牆聞香、讀卡，按下計數器留下選擇。抬頭時，投影把視線帶回那塊木頭。'))}
 <div class="ag-gallery">${photos(config.gallery.map((x,i)=>[x+'.webp',captions[i]]))}</div>
 <p>${t('A click records a preference in this room. It leaves open how scent, a personal wish and a brand story might interact in another setting.','计数器留下了现场的偏好，却无法说明所有消费者会怎么选。换个场合，香气、个人愿望和品牌故事又会怎样影响彼此？','計數器留下了現場的偏好，卻無法說明所有消費者會怎樣選。換個場合，香氣、個人願望和品牌故事又會怎樣影響彼此？')}</p>
 <footer>${t('When scent is separated from its stories, can belief still be priced?','当香气与故事分离，信念是否依然能够被定价？','當香氣與故事分離，信念是否依然能夠被定價？')}</footer></section>
 <section class="px-explore"><div class="ag-intro"><div>${h('Agarwood',t('Explore Agarwood','探索沉香','探索沉香'))}<div class="px-links"><button class="px-action ag-watch">${watch}</button><button class="px-action" aria-controls="px-doc" aria-expanded="false">${t('View Full Portfolio','查看完整作品集','查看完整作品集')}</button></div></div>${img('plinth.webp','Agarwood')}</div></section>
 <div id="px-doc" hidden><div class="px-tools"><button>${close}</button></div><div class="px-pages"></div><button>${close}</button></div>
 <dialog><button>${t('Close','关闭','關閉')} ×</button><img alt=""></dialog></div>`;
 const root=host.querySelector('.ag'),find=s=>root.querySelector(s);
 const move=el=>el.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
 function choose(sel,fn,initial=true){
   const buttons=root.querySelectorAll(sel+' button');
   buttons.forEach((b,i)=>b.onclick=()=>{
     buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));
     fn(i);
   });
   if(initial)buttons[0].click();
 }
 choose('.ag-stages',i=>{
   find('.ag-field>div').innerHTML=photos([[config.fields[i],chain[i]]]);
   find('.ag-field-note').textContent=stages[i];
 });
 const reply=find('.ag-reply');
 choose('.ag-deck',i=>{
   reply.hidden=false;
   find('.ag-reply small').textContent=config.cards[i][0]+(language?' · '+meanings[i]:'');
   reply.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'));
   find('.ag-reply p').textContent='';
   move(reply);
 },false);
 choose('.ag-reply',()=>find('.ag-reply p').textContent=t('Even without experiencing the actual scent, a story can shape our expectations.','即使还没有闻到真实的香气，故事也可能影响我们对产品的期待。','即使還沒有聞到真實的香氣，故事也可能影響我們對產品的期待。'),false);
 choose('.ag-themes',i=>find('.ag-digital>p').textContent=readings[i]);
 const video=find('video');
 root.querySelectorAll('.ag-watch').forEach(b=>b.onclick=()=>{move(video);video.play().catch(()=>video.focus())});
 const dialog=find('dialog');
 root.addEventListener('click',e=>{
   const image=e.target.closest('.ag-zoom')?.querySelector('img');
   if(image){find('dialog img').src=image.src;find('dialog img').alt=image.alt;dialog.showModal()}
 });
 find('dialog button').onclick=()=>dialog.close();
 bindProjectReader(root,config,'Agarwood');
}
