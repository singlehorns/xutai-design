/* Bind the original theme layout to the editable static catalog. */
const catalog = window.siteContent;
const mobileLogo = document.querySelector('header.phone .logo img');
if (mobileLogo && !mobileLogo.getAttribute('src')) {
  mobileLogo.src = catalog.logo;
  mobileLogo.alt = catalog.site;
  mobileLogo.hidden = false;
  mobileLogo.style.objectFit = 'contain';
}
document.querySelectorAll('.mega-card').forEach((card,index) => {
  const item = catalog.home[index];
  if (!item) return;
  card.querySelector('.overlay h2').textContent = item.label;
  card.querySelector('.overlay p').textContent = item.title;
  card.querySelector('.card-content p').textContent = item.description;
  card.querySelector('.card-image').style.backgroundImage = 'url("' + item.image + '")';
});
const overview = document.querySelector('.overview-block .content');
if (overview && overview.textContent.replace(/\s+/g,'') !== catalog.about.replace(/\s+/g,'')) overview.textContent = catalog.about;
document.querySelectorAll('.service-text').forEach((block,index) => {
  const item = catalog.services[index];
  if (!item) return;
  block.querySelector('.service-title').textContent = item.title;
  block.querySelector('.service-desc').textContent = item.intro;
  block.querySelector('.service-body').textContent = item.body;
});
document.querySelectorAll('.about-gallery-item img').forEach((img,index) => {
  if (catalog.studioImages[index]) img.src = catalog.studioImages[index];
});
const branding = document.querySelector('.about-block');
if (branding) {
  branding.querySelector('.tw').textContent = catalog.branding.title;
  const [line,...rest] = catalog.branding.text.split('\n');
  branding.querySelector('.about-bold-title').textContent = line;
  const body = branding.querySelector('.about-text');
  if(body.textContent.replace(/\s+/g,'') !== rest.join('').replace(/\s+/g,'')){
    body.replaceChildren();
    rest.forEach((s,i)=>{ if(i) body.append(document.createElement('br')); body.append(s); });
  }
}
