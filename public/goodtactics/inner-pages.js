(() => {
  const catalog = window.siteContent;
  const file = location.pathname.split('/').pop();
  const parts = () => location.hash.slice(1).split('/').map(decodeURIComponent);
  if(file === 'gallery.html' && ['case','contact','about','service','home'].includes(parts()[0])){
    const [route,id] = parts();
    location.replace(route === 'case' ? 'case.html?id='+encodeURIComponent(id) : (route==='home'?'index':route)+'.html');
    return;
  }
  if(file==='case.html'){
    const id=new URLSearchParams(location.search).get('id');
    const work=catalog.cases.find(w=>w.id===id);
    if(!work){location.replace('gallery.html#cases');return}
    document.title=work.title+'｜善策整合行銷';
    const fields=document.querySelectorAll('.up_box li span:last-child');
    [work.brand,work.date,work.detailCategory].forEach((v,i)=>fields[i].textContent=v);
    document.querySelector('.up_box div p:last-child').textContent=work.description;
    const groups=document.querySelectorAll('.product_detial_main .html-img');
    groups.forEach(n=>n.replaceChildren());
    work.images.forEach((src,i)=>{const img=new Image();img.src=src;img.alt=work.title;groups[Math.min(i,groups.length-1)].append(img)});
    const back=document.querySelector('.back');
    const ref=document.referrer;
    if(ref && new URL(ref).origin===location.origin && new URL(ref).pathname.endsWith('/gallery.html'))back.onclick=e=>{e.preventDefault();history.back()};
    return;
  }
  const grid=document.querySelector('#masonry-grid');
  if(!grid)return;
  if(!window.Masonry)return;
  const layout=new Masonry(grid,{itemSelector:'.masonry-item',columnWidth:'.grid-sizer',percentPosition:true,transitionDuration:'0.25s'});
  const redraw=()=>layout.layout();
  if(window.albumData){
    const cards=[...grid.querySelectorAll('.masonry-item')];
    cards.forEach(card=>card.querySelector('img').addEventListener('load',redraw));
    document.querySelectorAll('#gallery-filter li').forEach(li=>li.querySelector('a').onclick=e=>{
      e.preventDefault();const term=Number(li.dataset.termId);
      cards.forEach(card=>{const name=decodeURIComponent(new URL(card.querySelector('img').src).pathname.split('/').pop());card.hidden=Boolean(term && !albumData.some(w=>w.image===name&&w.terms.includes(term)));card.style.display=card.hidden?'none':''});
      document.querySelectorAll('#gallery-filter li').forEach(x=>x.classList.toggle('active',x===li));layout.reloadItems();redraw();
    });window.addEventListener('load',redraw);return;
  }
  const filters=[...document.querySelectorAll('#case-filter li')];
  const end=document.querySelector('#cases-end');
  let items=[],count=0;
  function more(){
    const nodes=items.slice(count,count+12).map(work=>{
      const card=document.createElement('div');card.className='masonry-item';
      const a=document.createElement('a');a.className='masonry-inner masonry-link';a.href='case.html?id='+encodeURIComponent(work.id);
      const img=new Image();img.alt=work.title;const size=window.caseImageSizes[work.id]?.[0];
      if(size){img.width=Number(size[0]);img.height=Number(size[1])}
      img.onload=redraw;img.src=work.images[0];a.append(img);card.append(a);return card;
    });
    grid.append(...nodes);layout.appended(nodes);redraw();count+=nodes.length;end.style.display=count>=items.length?'block':'none';
  }
  function filter(){
    const category=parts()[1]||'';
    items=catalog.cases.filter(w=>!category||w.categories.includes(category));count=0;
    layout.remove([...grid.querySelectorAll('.masonry-item')]);grid.querySelectorAll('.masonry-item').forEach(n=>n.remove());layout.reloadItems();
    filters.forEach((li,i)=>li.classList.toggle('active',i===0?!category:li.textContent.trim()===category));more();
  }
  filters.forEach((li,i)=>li.querySelector('a').href=i?'#cases/'+encodeURIComponent(li.textContent.trim()):'#cases');
  window.addEventListener('hashchange',filter);
  filter();
  const sentinel=document.querySelector('.loadmore-wrap');
  new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)&&count<items.length)more()},{rootMargin:'150px'}).observe(sentinel);
  window.addEventListener('scroll',()=>{if(count<items.length&&sentinel.getBoundingClientRect().top<innerHeight+150)more()},{passive:true});
})();
