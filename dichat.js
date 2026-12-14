function renderDiChat(page,lang){
 const t=s=>s.split('|')[lang]||s.split('|')[0];
 const sectors=dcIndustries.map((_,i)=>dcClients.filter(c=>c.sector===i));
 const work=sectors.flat().filter(c=>c.job);
 const names={sheraton:'Sheraton',four:'Four Points',v:'V Group'};
 const switcher=c=>`<div class="dc-tabs" role="group" aria-label="${t('Switch client|切换客户|切換客戶')}">${work.map(f=>
   `<button data-client="${f.id}" aria-controls="dc-${f.id}" aria-pressed="${f===c}">${names[f.id]||f.mark||f.name}</button>`).join('')}</div>`;
 const wx=t('WeChat Official Account|微信公众号|微信公眾號'), xhs=t('Xiaohongshu|小红书|小紅書');
 const prev=t('Previous|上一个|上一個'), next=t('Next|下一个|下一個'), close=t('Close|关闭|關閉');
 const motion=matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
 const path=id=>dcBase+dcMedia[id][0];
 const img=(id,alt='',lazy=true)=>`<img src="${path(id)}" width="${dcMedia[id][1]}" height="${dcMedia[id][2]}" alt="${alt}" loading="${lazy?'lazy':'eager'}">`;
 const stepButton=n=>`<button data-step="${n}" aria-label="${n<0?prev:next}">${n<0?prev:next}</button>`;
 const jump=(c,body)=>c.job?`<button data-client="${c.id}" aria-label="${c.name}" aria-controls="dc-${c.id}">${body}</button>`:`<span>${body}</span>`;
 function mark(c){
   if(!c.logo)return c.mark||c.name;
   const [id,box]=c.logo;
   return box?`<svg viewBox="${box}" role="img" aria-label="${c.name}"><image href="${path(id)}" width="${dcMedia[id][1]}" height="${dcMedia[id][2]}"/></svg>`:img(id,c.name);
 }
 const platform=c=>[c.stories&&wx,c.feed&&xhs,c.platform?t(c.platform):c.gallery&&t('Social graphics|社交媒体图文|社交媒體圖文')].filter(Boolean).join(' · ');
 const info=[
 ['Role|职位|職位','Digital Designer|数字设计师|數碼設計師'],['Company|公司|公司','DiChat'],['Period|时间|時間','Dec 2024 – Feb 2025|2024 年 12 月 – 2025 年 2 月|2024 年 12 月 – 2025 年 2 月'],
 ['Platforms|平台|平台',wx+', '+xhs],['Focus|方向|方向','Digital Campaigns, Interactive Content, Brand Communication|数字营销、互动内容、品牌传播|數碼營銷、互動內容、品牌傳播']];
 page.innerHTML=`<div class="dc">
 <div class="dc-intro"><div><small>${t('Cross-industry Commercial Experience|DiChat · 品牌项目|DiChat · 品牌項目')}</small>
 <h2 id="work-page-title">${t('Social Media &amp; Digital Marketing|社交媒体与数字营销|社交媒體及數碼推廣')}</h2>
 <p>${t('During my time as a Digital Designer at DiChat, I contributed to digital marketing campaigns across hospitality, retail, fashion, and financial services, translating brand requirements into engaging social media content and interactive digital experiences.|在 DiChat 担任数字设计师期间，我参与了酒店、零售、时尚与金融服务行业的数字营销活动，将不同品牌的需求转化为社交媒体内容与互动体验。|在 DiChat 擔任數碼設計師期間，我參與了酒店、零售、時尚與金融服務行業的數碼推廣活動，將不同品牌的需求轉化為社交媒體內容與互動體驗。')}</p></div>
 <div class="dc-stack">${['agnes','times','sport'].map((id,i)=>jump(work.find(c=>c.id===id),img([42,1561,347][i],'',false))).join('')}</div></div>
 <dl>${info.map(([a,b])=>`<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl>
 <h3>${t('Clients Across Industries|跨行业客户|跨行業客戶')}</h3>
 <div class="dc-directory">${dcIndustries.map((s,i)=>`<div><small>${t(s)}</small><div>${sectors[i].map(c=>jump(c,mark(c))).join('')}</div></div>`).join('')}</div>
 <h3>${t('Selected Commercial Work|商业作品精选|商業作品精選')}</h3>
 ${work.map(c=>`<details id="dc-${c.id}"><summary><b data-sector="${t(dcIndustries[c.sector])}">${c.name}</b><span>${t(dcIndustries[c.sector])}</span></summary><div class="dc-body"></div></details>`).join('')}
 <dialog aria-label="${t('Artwork|作品大图|作品大圖')}"><button class="dc-close" aria-label="${close}">×</button><div></div></dialog></div>`;
 const root=page.querySelector('.dc'), modal=root.querySelector('dialog'), stage=modal.querySelector('div');
 const at=c=>root.querySelector('#dc-'+c.id);
 const scroll=el=>el.scrollIntoView({block:'start',behavior:motion});
 function steps(el,count,draw,start=0){
   let i=start;
   function show(delta){
     i=(i+delta+count)%count;
     el.querySelector('output').textContent=(i+1)+' / '+count;
     draw(i);
   }
   el.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>show(+b.dataset.step));
   show(0);
   return show;
 }
 function zoom(ids,index,label){
   stage.innerHTML=`<div class="dc-photo"></div><div class="dc-tools">${stepButton(-1)}<output></output>${stepButton(1)}</div>`;
   const photo=stage.firstChild;
   const move=steps(stage,ids.length,i=>{
     photo.innerHTML=img(ids[i],label+' '+(i+1),false);
     photo.classList.remove('enlarged');
     photo.scrollTop=photo.scrollLeft=0;
   },index);
   photo.onclick=e=>{if(e.target.tagName==='IMG')photo.classList.toggle('enlarged')};
   let x,y;
   photo.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};
   photo.ontouchend=e=>{
     const d=e.changedTouches[0].clientX-x;
     if(!photo.classList.contains('enlarged')&&Math.abs(d)>Math.max(40,Math.abs(e.changedTouches[0].clientY-y)))move(d<0?1:-1);
   };
   modal.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')move(e.key==='ArrowLeft'?-1:1)};
   modal.showModal();
 }
 modal.onclick=e=>{if(e.target===modal||e.target.closest('.dc-close'))modal.close()};
 modal.onclose=()=>{stage.replaceChildren();modal.onkeydown=null};
 function phone(el,c){
   const full=t('Full screen|全屏体验|全屏體驗');
   el.innerHTML=`<div class="dc-guide"><small>Interactive Preview</small>
   <p>${t('Scroll or drag inside the phone. Tap a marked area or the image button to switch images.|在手机内滚动或拖动，点击标记区域查看内容，点「下一张」切换图片。|在手機內捲動或拖動，點擊標記區域查看內容，點「下一張」切換圖片。')}</p>
   <p class="dc-note">${t('Rebuilt from original artwork. Interaction sequences may differ from the published articles.|用原始切片和动图重组，互动顺序可能与原文不同。|以原始切片及動圖重組，互動次序可能與原文不同。')}</p>
   <div class="dc-links">${c.links.map((l,i)=>`<a href="${l}" target="_blank" rel="noopener noreferrer">${t('View Original Article|查看原文|查看原文')} ${c.links.length>1?'0'+(i+1):''}</a>`).join('')}</div>
   ${c.links.length>1?`<p class="dc-note">${t('Links follow the portfolio order, independently of the previews.|原文按作品集顺序排列，与预览不逐一对应。|原文按作品集次序排列，與預覽不逐一對應。')}</p>`:''}</div>
   <div class="dc-device"><div class="dc-frame">
   <button class="dc-full" aria-label="${full}" title="${full}" aria-haspopup="dialog">
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/></svg>
   </button><div class="dc-screen" tabindex="0" aria-label="${c.name}"></div></div>
   <div class="dc-tools">${c.stories.map((story,i)=>c.stories.length>1?`<button data-story="${i}">${t(story.title)}</button>`:`<strong>${t(story.title)}</strong>`).join('')}</div>
   </div>`;
   const screen=el.querySelector('.dc-screen'),frame=screen.parentElement;
   const light=document.createElement('dialog');
   light.className='dc-wide';light.innerHTML=`<button class="dc-close" aria-label="${close}">×</button>`;
   el.append(light);
   function transfer(dest){
     const ratio=screen.scrollTop/screen.clientWidth;
     dest.append(screen);screen.scrollTop=ratio*screen.clientWidth;
   }
   el.querySelector('.dc-full').onclick=()=>{light.showModal();transfer(light);screen.focus({preventScroll:true})};
   light.onclick=e=>{if(e.target===light||e.target.closest('.dc-close'))light.close()};
   light.onclose=()=>transfer(frame);
   let drag,moved=false;
   screen.onpointerdown=e=>{
     moved=false;
     if(e.pointerType==='mouse'&&e.button===0)drag=[e.clientY,screen.scrollTop];
   };
   screen.onpointermove=e=>{
     if(!drag||!(e.buttons&1))return;
     const diff=drag[0]-e.clientY;
     if(Math.abs(diff)>4){moved=true;screen.setPointerCapture(e.pointerId);screen.scrollTop=drag[1]+diff}
   };
   screen.onpointerup=screen.onpointercancel=()=>drag=null;
   screen.ondragstart=()=>false;
   screen.addEventListener('click',e=>{if(moved&&e.detail){e.stopPropagation();moved=false}},true);
   const choices=el.querySelectorAll('[data-story]');
   choices.forEach((btn,i)=>btn.onclick=()=>selectStory(i));
   selectStory(0);
   function selectStory(i){
     const story=c.stories[i],title=t(story.title);
     choices.forEach((btn,n)=>btn.setAttribute('aria-pressed',n===i));
     screen.scrollTop=0;
     function render(){
       screen.innerHTML=story.parts.map((part,j)=>{
         if(part.map)return `<div class="dc-map">${img(part.map,title)}${part.leaves.map((id,k)=>`<button data-leaf="${id}" aria-label="${t('Route|路线|路線')} ${k+1}"></button>`).join('')}</div>`;
         if(part.swap)return `<button class="dc-swap" data-label="${t('Next image|下一张|下一張')}" data-swap="${j}" aria-label="${next}">${img(part.swap[0],title)}</button>`;
         return img(part,title+' '+(j+1));
       }).join('');
       screen.querySelectorAll('[data-swap]').forEach(b=>{
         const list=story.parts[b.dataset.swap].swap;let n=0;
         b.onclick=()=>b.innerHTML=img(list[++n%list.length],title,false);
       });
       screen.querySelectorAll('[data-leaf]').forEach(b=>b.onclick=()=>{
         const panel=b.parentElement;
         panel.innerHTML=`<button class="dc-return">${img(b.dataset.leaf,title,false)}<span>${t('Map|返回路线|返回路線')}</span></button>`;
         panel.firstChild.onclick=()=>{const y=screen.scrollTop;render();screen.scrollTop=y};
       });
       if(story.invite){
         screen.insertAdjacentHTML('beforeend',`<button class="dc-reset">${title}</button>`);
         screen.lastChild.onclick=invite;
       }
     }
     function invite(){
       screen.innerHTML=`<div class="dc-invite">${img(story.invite,title,false)}<button aria-label="${t('Decline|拒绝|拒絕')}"></button><button aria-label="${t('Accept|接受|接受')}"></button></div>`;
       const [no,yes]=screen.querySelectorAll('button');
       yes.onclick=()=>{render();screen.scrollTop=0};
       no.onclick=()=>{
         screen.innerHTML=`<button class="dc-reset">${t('Reopen invitation|重新打开邀请函|重新開啟邀請函')}</button>`;
         screen.firstChild.onclick=invite;
       };
     }
     if(story.invite)invite();else render();
   }
 }
 function mount(c){
   const body=at(c).querySelector('.dc-body');
   if(body.childElementCount)return;
   const groups=c.series||[['',c.feed||c.gallery]];
   const ids=groups.flatMap(([,items])=>items);
   let offset=0;
   const gallery=groups.map(([title,items])=>{
     if(!items)return '';
     const layout=c.id==='plaza'&&items.length===4?'dc-banners':items.length===1?'dc-single':c.feed?'dc-feed':'dc-cards';
     return `<div class="dc-set">${title?`<h4>${t(title)}</h4>`:''}<div class="${layout}">${items.map(id=>{
       const index=offset++;
       return `<button data-index="${index}">${img(id,c.name+' '+t(title)+' '+(index+1))}${path(id).endsWith('.gif')?'<span class="dc-gif">GIF</span>':''}</button>`;
     }).join('')}</div></div>`;
   }).join('');
   body.innerHTML=`${switcher(c)}<small>${platform(c)}</small><p>${t(c.job)}</p>
    ${c.stories?'<div class="dc-reader"></div>':''}
    ${c.feed&&c.stories?`<h4>${xhs}</h4>`:''}
    ${gallery}
    <div class="dc-end">${switcher(c)}</div>`;
   if(c.stories)phone(body.querySelector('.dc-reader'),c);
   body.querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>zoom(ids,+b.dataset.index,c.name));
 }
 const viewport=page.closest('#page-stage');
 let active,seen=false;
 // Collapse only after the entire open section has passed above the viewport.
 const observer=new IntersectionObserver(entries=>{
   for(const entry of entries){
     const row=entry.target;
     if(!root.isConnected){observer.disconnect();return}
     if(row!==active)continue;
     if(entry.isIntersecting){seen=true;continue}
     if(!seen||!entry.rootBounds||entry.boundingClientRect.bottom>entry.rootBounds.top||root.querySelector('dialog[open]'))continue;
     const edge=row.getBoundingClientRect().bottom;
     collapse();
     viewport.scrollBy({top:row.getBoundingClientRect().bottom-edge,behavior:'instant'});
   }
 },{root:viewport});
 function collapse(){
   observer.disconnect();
   if(active)active.open=false;
   active=null;
   seen=false;
 }
 function openClient(c,navigate=true){
   const row=at(c);
   if(row!==active){
     collapse();
     mount(c);
     row.open=true;
     active=row;
   }
   if(navigate){
     row.querySelector('summary').focus({preventScroll:true});
     scroll(row);
   }
   observer.observe(row);
 }
 root.onclick=e=>{
   const button=e.target.closest('[data-client],summary');
   if(!button)return;
   e.preventDefault();
   if(button.dataset.client){
     openClient(work.find(c=>c.id===button.dataset.client));
     return;
   }
   const row=button.closest('details');
   if(row!==active)return openClient(work.find(c=>at(c)===row));
   collapse();
   row.querySelector('summary').focus({preventScroll:true});

 };
 openClient(work[0],false);
}
