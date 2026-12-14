(() => {
  const collections = {
    cats: [7814,7809,7777,7770,7758,7746,7730,7702,7687,7671],
    camera: [1482,3888,1139,3969,3895,3883,3880,2897,2781,2776,2771,2755,2740,1867,1371,1115,1099,1080]
  };
  let ids;
  const album = document.querySelector('#album');
  const grid = document.querySelector('#album-grid');
  const viewer = document.querySelector('#photo-view');
  const [prev,next,close] = viewer.querySelectorAll('button');
  const back = album.querySelector('button');
  let current = 0;
  function show(index) {
    current = (index + ids.length) % ids.length;
    const img = viewer.querySelector('img');
    img.src = grid.children[current].firstChild.src;
    img.alt = grid.children[current].firstChild.alt;
    viewer.querySelector('output').value = (current+1)+' / '+ids.length;
    if (!viewer.open) viewer.showModal();
  }
  document.querySelectorAll('.album-open').forEach(button => button.addEventListener('click', () => {
    ids = collections[button.dataset.album];
    document.querySelector('#album-title').textContent = button.closest('details').querySelector('summary span').textContent;
    const labels = {'zh-CN':['上一张','下一张','关闭'],'zh-HK':['上一張','下一張','關閉']}[document.documentElement.lang] || ['Previous','Next','Close'];
    [prev,next,close,back].forEach((button,i)=>button.setAttribute('aria-label',labels[Math.min(i,2)]));
    grid.replaceChildren();
    ids.forEach((id,i)=>{
      const button = document.createElement('button');
      const img = new Image();
      img.loading = 'lazy';
      img.src = 'assets/album/'+id+'.jpg';
      img.alt = 'DSCF'+id;
      button.append(img);
      button.onclick = ()=>show(i);
      grid.append(button);
    });
    album.showModal();
    album.scrollTop = 0;
  }));
  back.onclick = ()=>album.close();
  close.onclick = ()=>viewer.close();
  viewer.addEventListener('click', event => {
    if (!event.target.closest('button,output')) viewer.close();
  });
  prev.onclick = ()=>show(current-1);
  next.onclick = ()=>show(current+1);
  viewer.onkeydown = e=>{
    if(e.key==='ArrowLeft') prev.click();
    if(e.key==='ArrowRight') next.click();
  };
})();
