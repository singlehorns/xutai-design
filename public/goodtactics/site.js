'use strict';
const data = window.siteContent;
const page = document.querySelector('#page');
function el(tag, value, parent) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (parent) parent.append(node);
  return node;
}
function link(label, href, parent) {
  const a = el('a', label, parent);
  a.href = href;
  return a;
}
function photo(path, alt, parent) {
  const img = el('img', '', parent);
  img.alt = alt;
  img.src = path;
  return img;
}
function contact(parent) {
  el('p', data.address, parent);
  el('p', data.hours, parent);
  const links = el('div', '', parent);
  links.className = 'links';
  for (const [title,url] of [[data.email,'mailto:'+data.email],[data.phone,'tel:'+data.phone],['LINE',data.line],['Facebook',data.facebook]]) link(title,url,links);
}
photo(data.logo,data.site,document.querySelector('#brand'));
contact(document.querySelector('#footer'));
let cleanup = () => {};
function gallery(category) {
  el('h1','精彩案例',page);
  const filters = el('div','',page);
  filters.className = 'filters';
  for (const name of ['',...data.categories]) {
    const a=link(name || 'ALL',name ? '#cases/'+encodeURIComponent(name) : '#cases',filters);
    if(name===category) a.setAttribute('aria-current','true');
  }
  const items = data.cases.filter(w=>!category || w.categories.includes(category));
  const wall = el('div','',page);
  wall.className='wall';
  const more=el('button','載入更多',page);
  more.className='more';
  let count=0;
  function layout() {
    const columns=Number(getComputedStyle(wall).getPropertyValue('--cols'))||1;
    const gap=columns===1 ? 12 : 24;
    const width=(wall.clientWidth-gap*(columns-1))/columns;
    const heights=Array(columns).fill(0);
    for(const card of wall.children) {
      const col=heights.indexOf(Math.min(...heights));
      card.style.width=width+'px';
      card.style.left=col*(width+gap)+'px';
      card.style.top=heights[col]+'px';
      heights[col]+=card.offsetHeight+gap;
    }
    wall.style.height=Math.max(0,...heights)+'px';
  }
  function batch(){
    for(const w of items.slice(count,count+12)){
      const a=link('','#case/'+encodeURIComponent(w.id),wall);
      const img=photo(w.images[0],w.title,a);
      img.addEventListener('load',layout);
    }
    count=wall.children.length;
    more.hidden=count>=items.length;
    layout();
  }
  const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)&&!more.hidden)batch()});
  more.onclick=batch;
  batch();
  observer.observe(more);
  window.addEventListener('resize',layout);
  cleanup=()=>{observer.disconnect();window.removeEventListener('resize',layout)};
}
function render(){
  const requested=location.hash.slice(1);
  if(['home','about','service'].includes(requested)){ location.replace((requested==='home'?'index':requested)+'.html'); return; }
  cleanup(); cleanup=()=>{}; page.replaceChildren();
  const [route,id]=location.hash.slice(1).split('/').map(decodeURIComponent);
  if(route==='cases') gallery(id||'');
  else if(route==='case'){
    const w=data.cases.find(item=>item.id===id);
    if(w){
      link('← 精彩案例','#cases',page);
      el('h1',w.title,page);
      for(const [label,value] of [['品牌',w.brand],['日期',w.date],['類別',w.detailCategory],['案例說明',w.description]]) if(value)el('p',label+'　'+value,page);
      const detail=el('div','',page);detail.className='detail';
      w.images.forEach(src=>photo(src,w.title,detail));
    } else link('返回精彩案例','#cases',page);
  } else if(route==='service'||route==='about'){
    el('h1',route==='about'?'公司簡介':'服務項目',page);
    if(route==='about') el('p',data.about,page).className='prose';
    else for(const s of data.services){el('h2',s.title,page);el('p',s.intro,page);el('p',s.body,page).className='prose'}
    const studio=el('div','',page);studio.className='studio';
    data.studioImages.forEach(src=>photo(src,'',studio));
  } else if(route==='contact'){
    el('h1','聯絡我們',page);contact(page);
  } else{
    el('h1',data.site,page);
    const cards=el('div','',page);cards.className='cards';
    for(const item of data.home){
      const card=link('','#'+item.page,cards);
      photo(item.image,'',card);el('small',item.label,card);el('h2',item.title,card);el('p',item.description,card);
    }
    const band=el('section','',page);band.className='band';
    el('h2',data.branding.title,band);el('p',data.branding.text,band);link('合作聯絡','#contact',band);
  }
  document.title=(page.querySelector('h1')?.textContent||'首頁')+'｜'+data.site;
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
render();
