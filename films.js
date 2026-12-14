function renderFilms(page,project,lang){
 const t=s=>s.split('|')[lang];
 const animation=project[0]==='animation';
 const base='assets/films/';
 const video=(id,title)=>`<video controls playsinline preload="none" aria-label="${title}" poster="${base}${id}.jpg" src="${base}${id}.mp4"></video>`;
 const clips=animation?[
 ['ball','Bouncing Ball','Two balls cross a series of platforms. Watch how their weight comes through in the timing of each landing.|两颗球在平台之间跳跃。留意它们落地和回弹的节奏，感受重量的差异。|兩顆球在平台之間跳躍。留意它們落地和回彈的節奏，感受重量的差異。'],
 ['sack','Flour Sack','A pause, a lean and a jump give a faceless sack a sense of curiosity.|停顿、探身，再起跳。没有五官的面粉袋也能表现出好奇心。|停頓、探身，再起跳。沒有五官的麵粉袋也能表現出好奇心。'],
 ['pumpkin','Pumpkin','A little squash and stretch turns a bouncing shape into a glowing pumpkin.|落地时压扁，弹起时拉长。几次弹跳后，南瓜亮起了表情。|落地時壓扁，彈起時拉長。幾次彈跳後，南瓜亮起了表情。'],
 ['ae1','Rapunzel','Lanterns, silhouettes and moving type carry the credits across a textured paper backdrop.|灯笼、剪影与动态文字在纸张纹理上交替出现，串起长发公主的字幕设计。|燈籠、剪影與動態文字在紙張紋理上交替出現，串起長髮公主的字幕設計。'],
 ['ae2','Starbucks','A coffee cup ties together a sequence of illustrated scenes and animated lettering.|以咖啡杯为线索，用插画和动态文字串起不同的咖啡场景。|以咖啡杯為線索，用插畫和動態文字串起不同的咖啡場景。']
 ]:[
 ['journey','A Journey Within','A minute inside the installation, cutting between the visitor’s gestures and the animated responses.|一分钟现场精剪，交替呈现观众的动作与屏幕上的动画反馈。|一分鐘現場精剪，交替呈現觀眾的動作與螢幕上的動畫回應。'],
 ['detail',t('Meet Anson|认识 Anson|認識 Anson'),'Anson invites the visitor to pause and take a deep breath.|跟着 Anson 暂停片刻，从一次深呼吸开始。|跟著 Anson 暫停片刻，從一次深呼吸開始。'],
 ['short',t('On-screen animation|屏幕动画|螢幕動畫'),'Colour, expression and balance give each feeling a shape.|颜色、表情和摇摇欲坠的平衡，让情绪有了形状。|顏色、表情與搖搖欲墜的平衡，讓情緒有了形狀。']
 ];
 const cards=['red','orange','green'];
 page.innerHTML=`<div class="px films">
 <section><header><small>${animation?t('3D Animation · Motion Graphics|三维动画 · 动态图形|立體動畫 · 動態圖像'):t('Final Project · Interactive installation|毕业作品 · 互动装置|畢業作品 · 互動裝置')}</small>
 <h2 id="work-page-title">${animation?t('Animation|动画作品|動畫作品'):project[1]}</h2><p>${project[lang+2]}</p></header>
 <div class="film-sets">${(animation?['Autodesk Maya','Adobe After Effects']:['']).map((label,g)=>
 `<div class="film-options" role="group" aria-label="${label||project[1]}">${label?`<b>${label}</b>`:''}
 ${clips.slice(g*3,g*3+3).map(([,title],i)=>`<button aria-pressed="${!g&&!i}">${!animation&&!i?t('60s edit|60 秒精剪|60 秒精剪'):title}</button>`).join('')}</div>`).join('')}</div>
 <div class="film-stage"></div></section>
 ${animation?'':`<section><header><small>Anson</small><h3>${t('A feeling to take home|把此刻的心情带走|把此刻的心情帶走')}</h3>
 <p>${t('Choose a face to turn the card over and read Anson’s note.|点一下最像你此刻心情的表情，翻到背面读读 Anson 留下的话。|點一下最像你此刻心情的表情，翻到背面讀讀 Anson 留下的話。')}</p></header>
 <div class="film-cards">${cards.map((color,i)=>`<button aria-pressed="false" aria-label="${t(['Red card|红色卡片|紅色卡片','Orange card|橙色卡片|橙色卡片','Green card|绿色卡片|綠色卡片'][i])}"><img src="${base}${color}.png" alt=""></button>`).join('')}</div></section>`}
 </div>`;
 const stage=page.querySelector('.film-stage'),tabs=page.querySelectorAll('.film-options button');
 function select(i){
   const [id,title,caption]=clips[i];
   stage.querySelector('video')?.pause();
   tabs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
   stage.innerHTML=video(id,title)+'<p>'+t(caption)+'</p>';
 }
 tabs.forEach((b,i)=>b.onclick=()=>{if(b.getAttribute('aria-pressed')==='false')select(i)});
 page.querySelectorAll('.film-cards button').forEach(b=>b.onclick=()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true'));
 select(0);
}
