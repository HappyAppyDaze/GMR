const A=window.GMR_ASSETS||{};
const $=s=>document.querySelector(s);
async function api(path,opts){let r=await fetch('/api/'+path,opts);if(!r.ok)throw Error(await r.text());return r.json()}
async function content(){try{return await api('content')}catch(e){return null}}
const MENU_ITEMS=[
  {key:'home',label:'Home',href:'/'},
  {key:'news',label:'News',href:'/news'},
  {key:'photos',label:'Photos',href:'/photos'},
  {key:'about',label:'About',href:'/about'},
  {key:'season',label:'Season',href:'/season'},
  {key:'sponsors',label:'Sponsors',href:'/sponsors'},
  {key:'contact',label:'Contact',href:'/contact'},
  {key:'merchandise',label:'Merchandise',href:'https://gregmarshall95.myshopify.com',external:true}
];
function nav(){return `<header><div class="wrap nav"><a class="brand" href="/"><img id="siteLogo" src="${A.logo}" alt="Greg Marshall Racing"></a><button id="menu" class="menu" hidden>MENU</button><nav id="navlinks" class="navlinks" hidden>${MENU_ITEMS.map(item=>`<a data-nav-key="${item.key}" ${item.key==='season'?'id="seasonNav"':''} ${item.external?'target="_blank" rel="noopener"':''} href="${item.href}">${item.label}</a>`).join('')}</nav></div></header>`}
function applyMenuVisibility(d){
  let visible=0;
  document.querySelectorAll('#navlinks [data-nav-key]').forEach(link=>{
    link.hidden=d?.menuVisibility?.[link.dataset.navKey]===false;
    if(!link.hidden)visible++;
  });
  if($('#seasonNav'))$('#seasonNav').textContent=d?.seasonMenuLabel||'Season';
  if($('#menu'))$('#menu').hidden=visible===0;
  if($('#navlinks'))$('#navlinks').hidden=visible===0;
}


function sponsorTile(x={}){let bg=['black','white','grey','pink','cyan'].includes(x.background)?x.background:'white',inner=`${x.image?`<img loading="lazy" src="${x.image}" alt="">`:''}${x.text?`<div class="sponsor-text">${String(x.text).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}</div>`:''}`;return x.link?`<a class="sponsor sponsor-bg-${bg}" href="${x.link}" target="_blank" rel="noopener">${inner}</a>`:`<div class="sponsor sponsor-bg-${bg}">${inner}</div>`}
function foot(){return `<footer><div class="wrap footer-inner"><strong>GREG MARSHALL <span>#95</span></strong><div>Copyright © Greg Marshall. All Rights Reserved.</div></div></footer>`}
document.addEventListener('DOMContentLoaded',async()=>{$('#top').innerHTML=nav();$('#bottom').innerHTML=foot();$('#menu')?.addEventListener('click',()=>$('#navlinks').classList.toggle('open'));let d=await content();if(d?.branding?.logo)$('#siteLogo').src=d.branding.logo;applyMenuVisibility(d)});

// v2.3.5: keep the background's intrinsic aspect ratio, including images
// assigned asynchronously by the content API or changed through the admin.
function fitBanner(hero){
  let current=null;
  function update(){
    const background=hero.style.backgroundImage;
    if(background===current)return;
    current=background;
    const match=background.match(/^url\((?:"([^"]*)"|'([^']*)'|([^)]*))\)$/);
    const url=match&&(match[1]||match[2]||match[3]);
    if(!url)return;
    const image=new Image();
    image.onload=()=>{
      if(current===background&&image.naturalWidth&&image.naturalHeight){
        hero.style.setProperty('--gmr-banner-ratio',String(image.naturalWidth/image.naturalHeight));
      }
    };
    image.src=url;
  }
  new MutationObserver(update).observe(hero,{attributes:true,attributeFilter:['style']});
  update();
}
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('.hero,.page-hero').forEach(fitBanner);
});
