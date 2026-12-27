document.documentElement.classList.add('js');(()=>{const body=document.body;const progress=document.createElement('div');progress.className='page-progress';progress.innerHTML='<span></span>';body.prepend(progress);const bar=progress.firstElementChild;const update=()=>{const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;body.classList.toggle('nav-scrolled',y>42);bar.style.transform='scaleX('+(max>0?Math.min(1,y/max):0)+')';document.documentElement.style.setProperty('--hero-shift',Math.min(28,y*.035)+'px')};addEventListener('scroll',update,{passive:true});update();const targets=document.querySelectorAll('.section-head,.factory-card,.cert-card,.why,.solution-main,.solution-small,.assurance-card,.customer-visit-image,.customer-visit-copy,.spec-copy,.spec-shot,.product-card,.category-card,.config-card,.insight-card,.article-body section');targets.forEach((el,i)=>{el.classList.add('reveal-target');if(el.classList.contains('customer-visit-image'))el.classList.add('reveal-left');if(el.classList.contains('customer-visit-copy'))el.classList.add('reveal-right')});if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.1,rootMargin:'0px 0px -40px'});targets.forEach(x=>io.observe(x))}else targets.forEach(x=>x.classList.add('is-visible'));document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('details[open]').forEach(o=>{if(o!==d&&!o.contains(d))o.open=false})}));document.addEventListener('click',e=>{if(!e.target.closest('details'))document.querySelectorAll('details[open]').forEach(d=>d.open=false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('details[open]').forEach(d=>d.open=false)});document.querySelectorAll('.category-tile,.solution-main,.solution-small,.factory-card,.cert-card,.assurance-card,.product-card,.category-card,.config-card,.insight-card').forEach(card=>card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();card.style.setProperty('--mx',e.clientX-r.left+'px');card.style.setProperty('--my',e.clientY-r.top+'px')}));document.querySelectorAll('img').forEach((img,i)=>{if(i>2)img.loading='lazy';img.decoding='async'});document.querySelectorAll('video.lazy-video').forEach(v=>{const load=()=>{const src=v.querySelector('source[data-src]');if(src&&!src.src){src.src=src.dataset.src;v.load()}v.play().catch(()=>{})};if('IntersectionObserver'in window){const vo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){load();vo.unobserve(v)}}),{threshold:.15,rootMargin:'120px'});vo.observe(v)}else load()});})();
/* XR identity and catalog */
(() => {
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const lang=document.documentElement.lang.slice(0,2).toLowerCase(),prefix=['zh','es','ar','fr'].includes(lang)?'/'+lang:'';
 const brand=$('header .nav .brand'),logo=brand?.querySelector('img');
 if(logo){
 const img=new Image();img.alt='XIAORAN MACHINERY';img.className=logo.className;
 img.onload=()=>{brand.classList.add('xr-wordmark');logo.replaceWith(img);brand.setAttribute('aria-label','XIAORAN MACHINERY')};img.src='/assets/xr-wordmark.webp';
 }
 /* Footer identity: use the same wordmark as the header on every page */
 all('footer .brand').forEach(foot=>{
  const old=foot.querySelector('img');if(!old)return;
  const img=new Image();img.alt='XIAORAN MACHINERY';img.className='xr-footer-wordmark';
  img.onload=()=>{old.replaceWith(img);foot.classList.add('xr-wordmark-footer')};img.src='/assets/xr-wordmark.webp';
 });
 all('a[href^="https://wa.me/?text="]').forEach(a=>{a.href=a.href.replace('wa.me/?','wa.me/8615668159010?')});
 all('.floating-contact a').forEach(a=>{if(!a.hasAttribute('aria-label')) a.setAttribute('aria-label',a.textContent.trim()||'WhatsApp')});
 const model=$('.model-whatsapp-cta'),quick=$('.floating-contact .whatsapp');if(model&&quick&&model.href.startsWith('https://wa.me/8615668159010'))quick.href=model.href;
 /* Side rail: phone, email, QR panel and back-to-top, keeping the existing WhatsApp/Facebook links */
 let rail=$('.floating-contact');
 /* Newer article templates ship no side rail: create the same baseline one */
 if(!rail&&document.querySelector('footer')){
  rail=document.createElement('aside');rail.className='floating-contact';rail.setAttribute('aria-label','Quick contact');
  const base=(cls,href,label,d)=>{const a=document.createElement('a');a.className='float-btn '+cls;a.href=href;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',label);a.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="'+d+'"/></svg><span>'+label+'</span>';return a};
  rail.append(base('whatsapp','https://wa.me/8615668159010?text=Hello%2C%20I%20am%20interested%20in%20your%20machines.','WhatsApp','M12.04 2a9.84 9.84 0 0 0-8.43 14.9L2.2 22l5.23-1.37A9.98 9.98 0 1 0 12.04 2Zm5.8 14.1c-.25.72-1.46 1.34-2.03 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.32-1.72-.63-3.02-1.3-4.99-4.34-5.14-4.54-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.06-2.52c.28-.3.61-.37.82-.37h.59c.19 0 .44-.07.69.52.25.6.84 2.05.91 2.2.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.39-.45.52-.15.15-.3.31-.13.61.18.3.78 1.29 1.67 2.09 1.15 1.02 2.11 1.34 2.41 1.49.3.15.48.13.66-.08.18-.2.76-.89.96-1.19.2-.3.4-.25.68-.15.28.1 1.77.84 2.08.99.3.15.5.22.58.35.07.12.07.72-.18 1.44Z'),
             base('facebook','https://www.facebook.com/profile.php?id=61591936822342','Facebook','M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.49h-2.8V24C19.62 23.1 24 18.1 24 12.07z'));
  document.body.append(rail);
 }
 if(rail&&!rail.querySelector('.xr-to-top')){
  const I={
   phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/>',
   mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 7 10-7"/>',
   qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v3M14 20h3M20 20h1"/>',
   up:'<path d="M12 19V5M5 12l7-7 7 7"/>'
  };
  const icon=d=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';
  const link=(href,cls,label,d)=>{const a=document.createElement('a');a.className='float-btn '+cls;a.href=href;a.setAttribute('aria-label',label);a.innerHTML=icon(d);if(/^https?:/.test(href)){a.target='_blank';a.rel='noopener noreferrer'}return a};
  const anchor=rail.querySelector('.whatsapp')||rail.firstChild;
  rail.insertBefore(link('tel:+8615668159010','xr-phone','Call us +86 156 6815 9010',I.phone),anchor);
  rail.insertBefore(link('mailto:sales@xiaoranmachinery.cn','xr-mail','Email sales@xiaoranmachinery.cn',I.mail),rail.querySelector('.whatsapp')||anchor);
  all('.floating-contact .whatsapp,.floating-contact .facebook').forEach(a=>a.classList.add('xr-solid'));
  const qr=document.createElement('button');qr.type='button';qr.className='float-btn qr-trigger';qr.setAttribute('aria-label','Scan our QR code to contact us');qr.setAttribute('aria-expanded','false');qr.innerHTML=icon(I.qr);
  const panel=document.createElement('div');panel.className='xr-qr-panel';panel.innerHTML='<img src="/assets/home/wechat-qr.webp" alt="QR code for the XIAORAN contact page" width="150" height="150"><strong>Scan to contact us</strong><small>WhatsApp · Email · Inquiry form</small>';
  rail.append(qr,panel);
  const closeQr=()=>{panel.classList.remove('open');qr.setAttribute('aria-expanded','false')};
  qr.addEventListener('click',e=>{e.stopPropagation();const open=!panel.classList.contains('open');closeQr();if(open){panel.style.top=qr.offsetTop-40+'px';panel.classList.add('open');qr.setAttribute('aria-expanded','true')}});
  document.addEventListener('click',e=>{if(!panel.contains(e.target))closeQr()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeQr()});
  const top=document.createElement('button');top.type='button';top.className='float-btn xr-to-top';top.setAttribute('aria-label','Back to top');top.innerHTML=icon(I.up);
  top.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
  rail.append(top);
 }
 const nav=$('header .nav nav'),mobile=$('header .nav .menu,header .nav .mobile');
 if(nav&&mobile){mobile.setAttribute('aria-expanded','false');new MutationObserver(()=>mobile.setAttribute('aria-expanded',String(nav.classList.contains('open')))).observe(nav,{attributes:true,attributeFilter:['class']});document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');nav.querySelectorAll('details').forEach(d=>d.open=false)}})}
 const hero=$('.hero-overview');if(!hero)return;
 const copy={
 en:['Drilling rigs &','lifting equipment','Find a rig, crane, lift or loader for your site. Compare models or ask our team for a configuration and quote.','Core drilling rigs','200–1,500 m','Water Well Rigs','Water Well Drilling Rigs','Browse equipment','Get a quote','Manufacturing • Jining, China'],
 zh:['钻探与起重设备','按工况选型','从水井钻机、勘探钻机到蜘蛛吊、升降平台和滑移装载机，按作业深度、载重和场地条件选择机型。','全液压勘探钻机','200–1,500 米','水井钻探','水井钻机','浏览产品','获取报价','中国 · 山东济宁'],
 fr:['Forage et levage','de chantier','Comparez nos foreuses, grues araignées, nacelles et chargeuses compactes selon les contraintes de votre chantier.','Foreuses de carottage','200 à 1 500 m','Forage de puits','Foreuses de puits','Voir les machines','Devis','Fabrication à Jining, Chine'],
 es:['Perforación y','elevación','Compare perforadoras, grúas araña, plataformas y minicargadoras según las condiciones de su obra.','Perforación de testigos','200–1.500 m','Pozos de agua','Perforadoras de pozos','Ver equipos','Cotizar','Fabricación en Jining, China'],
 ar:['معدات الحفر','والرفع','قارن بين حفارات الآبار والاستكشاف والرافعات العنكبوتية ومنصات العمل واللوادر المدمجة حسب ظروف موقعك.','حفارات أخذ العينات','٢٠٠–١٥٠٠ متر','حفر المياه','حفارات آبار المياه','عرض المعدات','طلب سعر','صنع في جينينغ، الصين']
 }[lang];if(!copy)return;
 function title(el,a,b){if(el){let sp=document.createElement('span');sp.textContent=b;el.replaceChildren(a+' ',sp)}}
 const put=(el,v)=>{if(el)el.textContent=v};
 title(hero.querySelector('h1'),copy[0],copy[1]);title($('.hero-slide:not(.hero-overview) h2'),copy[3],copy[4]);put(hero.querySelector('.lead'),copy[2]);put(hero.querySelector('.eyebrow'),copy[9]);
 const buttons=hero.querySelectorAll('.actions a');put(buttons[0],copy[7]+(lang==='ar'?' ←':' →'));put(buttons[1],copy[8]);
 const paths=['exploration-drilling-rigs','skid-steer-loaders','aerial-work-platforms','spider-cranes','water-well-drilling-rigs'];
 all('.hero-slide:not(.hero-overview) .actions a:first-child').forEach((link,i)=>{if(paths[i]){const n=link.cloneNode(true);n.href=prefix+'/products/'+paths[i]+'/';n.removeAttribute('data-hero-filter');link.replaceWith(n)}});
 const deck=$('.category-deck-inner');if(deck&&!deck.querySelector('a[href*="water-well-drilling-rigs"]')){
 const tile=document.createElement('a');tile.className='category-tile';tile.href=prefix+'/products/'+paths[4]+'/';const img=new Image();img.src='/assets/xr-water.webp';img.alt=copy[6];img.loading='lazy';
 const small=document.createElement('small'),name=document.createElement('span');small.textContent='05 · '+copy[5];name.append(small,copy[6]+(lang==='ar'?' ←':' →'));tile.append(img,name);deck.append(tile)}
 const skid=deck?.querySelector('a[href*="skid-steer-loaders"] img');
 if(skid){const alt=new Image();alt.onload=()=>{skid.src=alt.src};alt.src='/assets/xr-skid.webp'}
 all('.category-tile span').forEach(s=>{s.classList.add('xr-tile-title');for(const t of s.childNodes)if(t.nodeType===3)t.textContent=t.textContent.replace(/[→←]/g,'').trim()});
 all('.proof-item b').forEach(e=>{if(e.textContent.trim()==='4')e.textContent='5'});
 if(lang==='en'){
 const heads=['','Core drilling rigs','Skid steer loaders','Aerial work platforms','Spider cranes'];
 all('.hero-slide').forEach((e,i)=>{if(i>1&&i<=4)put(e.querySelector('h2'),heads[i]);
 if(i>0&&i<=4){
 put(e.querySelector('.eyebrow'),['','Mineral exploration','Loading & handling','Work at height','Compact lifting'][i]);
 put(e.querySelector('.lead'),['','Compare wireline rigs by core size, target depth and drilling angle for your next exploration project.','Choose a tracked loader by operating capacity, access width and attachment requirements.','Compare electric and tracked lifts by working height, platform load and ground conditions.','Match lifting capacity to your working radius, access width and available outrigger space.'][i]);
 put(e.querySelector('.actions a'),'View models →');put(e.querySelector('.actions .secondary'),'Get a quote')
 }});
 const terms={'Built where quality can be seen.':'Inside our Jining factory','See the machines. Meet the team.':'Customer visits and machine demonstrations','Documented quality for global markets.':'Certificates and export documents','Support built around your project.':'Model selection and export support','Equipment selected for the work ahead.':'Equipment by application','A clearer path from inquiry to delivery.':'From quotation to delivery','Make a better equipment decision.':'Equipment selection guides','Compare the machine before you request a quote.':'Compare models and specifications','Tell us what the machine needs to do.':'Request a machine recommendation','Specifications matched to your market.':'Request a specification sheet'};
 all('main h2').forEach(el=>{const replacement=terms[el.textContent.trim()];if(replacement&&!el.querySelector('a'))put(el,replacement)});
 }
})();
