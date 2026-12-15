const extra = {
  tr: {skip:'İçeriğe geç',desktop_caption:'Günlük kullanım için tasarlandı.',toolkit_title:'ArchiveOS Araç Takımı',toolkit_desc:'Tanıdık bir tasarım. Her iş için kendi aracı.',welcome_desc:'İlk adımlar, görünüm ayarları ve sistem araçlarına kolay erişim.',updater_tool_desc:'Sürümleri karşılaştır, güncellemeleri denetle.',windows_title:'Windows Uygulama Desteği',windows_desc:'Wine / GE-Proton seçimi, UMU ve ProtonUp-Qt araçlarıyla Windows uygulamalarını çalıştırın.',aosver_desc:'ArchiveOS sürümü ve sistem bilgileri.',email:'E-posta ↗',theme_label:'Açık veya koyu temayı değiştir',menu_label:'Gezinme menüsü',zoom_label:'Ekran görüntüsünü büyüt',desktop_alt:'ArchiveOS masaüstü'},
  en: {skip:'Skip to content',desktop_caption:'Designed for everyday use.',toolkit_title:'ArchiveOS Toolkit',toolkit_desc:'A familiar design. A dedicated tool for every task.',welcome_desc:'First steps, appearance settings and quick access to system tools.',updater_tool_desc:'Compare versions and check for updates.',windows_title:'Windows App Support',windows_desc:'Run Windows applications with Wine / GE-Proton selection, UMU and ProtonUp-Qt tools.',aosver_desc:'ArchiveOS version and system information.',email:'Email ↗',theme_label:'Switch between light and dark themes',menu_label:'Navigation menu',zoom_label:'Enlarge screenshot',desktop_alt:'ArchiveOS desktop'}
};
Object.assign(extra.tr, {touch_title:'Dokunmatik Arayüz Uyumluluğu',touch_desc:'ArchiveOS Dokunmatik Klavye ile fiziksel klavye olmadan yazın. Klavyeyi ihtiyaç duyduğunuzda elle açıp kapatın; Türkçe dahil farklı dil ve düzenler arasından seçim yapın. KDE Plasma Wayland oturumuyla bütünleşen ekran klavyesi, dokunmatik kullanımda metin girişini kolaylaştırır.',iso_label:'ISO bağlantısı',release_pending:'ISO bağlantısı henüz eklenmedi.',sha_pending:'SHA256 değeri henüz eklenmedi.',sha_help:'İndirdiğiniz ISO dosyasının SHA256 değerini buradaki değerle karşılaştırarak dosya bütünlüğünü doğrulayabilirsiniz.'});
Object.assign(extra.en, {touch_title:'Touch Interface Compatibility',touch_desc:'Type without a physical keyboard using the ArchiveOS Touch Keyboard. Open and close it manually whenever needed, and choose from different languages and layouts, including Turkish. The on-screen keyboard integrates with the KDE Plasma Wayland session to make touch-based text entry easier.',iso_label:'ISO download link',release_pending:'The ISO download link has not been added yet.',sha_pending:'The SHA256 checksum has not been added yet.',sha_help:'Compare the SHA256 checksum of your downloaded ISO with the value shown here to verify file integrity.'});
Object.assign(extra.tr, {nav_help:'Yardım',toolkit_desc:'Günlük işler için ArchiveOS uygulamaları. Kurulum ve sorun çözümleri Yardım sayfasında.',update_desc:'v2.0.3’te Update Manager, ArchiveOS Store’a entegre edildi. Sistem ve uygulama güncellemeleri artık burada.',updater_tool_desc:'Uygulama kurma, kaldırma ve güncellemeler tek yerde. Update Manager artık Store içinde.'});
Object.assign(extra.en, {nav_help:'Help',toolkit_desc:'ArchiveOS apps for everyday tasks. Visit Help for installation guides and troubleshooting.',update_desc:'In v2.0.3, Update Manager was integrated into ArchiveOS Store. System and app updates are now managed here.',updater_tool_desc:'Install, remove and update apps in one place. Update Manager is now part of Store.'});
Object.assign(extra.tr,{gaming_desc:'Oyun kütüphanesi, Windows oyun ortamları ve klavye/oyun koluyla konsol görünümü.',terminal_desc:'Komutlar ve sekmelerle günlük işleriniz için.',keyboard_title:'Dokunmatik Klavye',keyboard_desc:'Elle açın; dilinizi ve klavye düzeninizi seçin.'});
Object.assign(extra.en,{gaming_desc:'Your game library, Windows game environments and console view with keyboard/controller navigation.',terminal_desc:'Commands and tabs for everyday tasks.',keyboard_title:'Touch Keyboard',keyboard_desc:'Open manually and choose your language and layout.'});
Object.assign(translations.tr,extra.tr);Object.assign(translations.en,extra.en);
let language=detectLanguage();
const systemTheme=matchMedia('(prefers-color-scheme: dark)');
function applyTheme(value){
  document.documentElement.dataset.theme=value;
  document.querySelector('meta[name="theme-color"]').content=value==='dark'?'#16191e':'#f6f8fc';
  document.getElementById('theme').setAttribute('aria-pressed',String(value==='dark'));
  document.getElementById('heroScreenshot').src=value==='dark'?'assets/desktop.png':'assets/desktop-2.png';
}
applyTheme(systemTheme.matches?'dark':'light');
systemTheme.addEventListener('change',()=>applyTheme(systemTheme.matches?'dark':'light'));
function renderFaq(){const container=document.getElementById('faqContainer');container.replaceChildren();faqData[language].forEach(item=>{const details=document.createElement('details');const summary=document.createElement('summary');summary.textContent=item.q;const p=document.createElement('p');p.textContent=item.a;details.append(summary,p);container.append(details)})}
let languageRendered=false;
function applyLanguage(){const t=translations[language]||translations.en;setDocumentLanguage(language);document.querySelectorAll('[data-i18n]').forEach(el=>{if(t[el.dataset.i18n]!==undefined)el.textContent=t[el.dataset.i18n]});document.querySelectorAll('[data-i18n-aria]').forEach(el=>{if(t[el.dataset.i18nAria]!==undefined)el.setAttribute('aria-label',t[el.dataset.i18nAria])});document.querySelectorAll('[data-alt]').forEach(el=>el.alt=el.dataset.alt==='desktop'?t.desktop_alt:'ArchiveOS '+t[el.dataset.alt]);document.title='ArchiveOS — '+t.hero_subtitle;document.querySelector('meta[name="description"]').content=t.hero_desc;fillLanguageSelect(document.getElementById('language'),language);document.getElementById('theme').setAttribute('aria-label',t.theme_label);document.getElementById('menu').setAttribute('aria-label',t.menu_label);document.getElementById('openScreenshot').setAttribute('aria-label',t.zoom_label);document.getElementById('navigation').setAttribute('aria-label',t.menu_label);document.getElementById('imageModal').setAttribute('aria-label',t.desktop_alt);document.getElementById('licenseText').textContent=language==='tr'?licenseTextTr:licenseTextEn;renderFaq();renderRelease();if(languageRendered)animateContent([...document.querySelectorAll("main,.header nav,.footer-nav")]);languageRendered=true}
async function setLanguage(code){
  const pack=await loadLanguagePack(code);
  if(code!=='tr'&&code!=='en'){
    if(!pack){code='en'}else{translations[code]={...translations.en,...pack.site};faqData[code]=Array.isArray(pack.faq)?pack.faq:faqData.en}
  }
  language=code;applyLanguage();
}
setLanguage(language);
window.addEventListener('languagechange',()=>{if(!savedLanguage())setLanguage(detectLanguage())});
document.getElementById('language').addEventListener('change',event=>{rememberLanguage(event.target.value);setLanguage(event.target.value)});
document.getElementById('theme').addEventListener('click',()=>{applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark')});
try{localStorage.removeItem('archiveos_miyabi_palette')}catch{}
const menu=document.getElementById('menu'),navigation=document.getElementById('navigation');
function closeMenu(){navigation.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=navigation.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});navigation.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu()});document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu()});
function openDialog(id){document.getElementById(id).showModal()}
document.getElementById('openLicense').addEventListener('click',()=>openDialog('licenseModal'));
const demoModal=document.getElementById('demoModal'),demoVideo=document.getElementById('demoVideo');
document.getElementById('openDemo').addEventListener('click',()=>{demoModal.showModal();demoVideo.play().catch(()=>{})});
demoModal.addEventListener('close',()=>demoVideo.pause());
document.getElementById('openScreenshot').addEventListener('click',()=>openDialog('imageModal'));
document.querySelectorAll('dialog').forEach(dialog=>{dialog.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close()}})});

function renderRelease(){
  const t=translations[language];
  const url=archiveosRelease.isoUrl.trim();
  const ready=/^https?:\/\//i.test(url);
  const hash=archiveosRelease.sha256.trim();
  const hashReady=/^[a-f0-9]{64}$/i.test(hash);
  document.querySelectorAll('.download-link').forEach(link=>{
    link.href=ready?url:'#download';
    if(ready){link.target='_blank';link.rel='noopener noreferrer';link.removeAttribute('aria-disabled')}
    else{link.removeAttribute('target');if(link.closest('#download'))link.setAttribute('aria-disabled','true')}
  });
  const iso=document.getElementById('iso-url');
  iso.textContent=ready?url:t.release_pending;
  if(ready){iso.href=url;iso.target='_blank';iso.rel='noopener noreferrer';iso.removeAttribute('aria-disabled')}
  else{iso.removeAttribute('href');iso.setAttribute('aria-disabled','true')}
  document.getElementById('iso-sha256').textContent=hashReady?hash.toLowerCase():t.sha_pending;
}
document.querySelectorAll('.download-link').forEach(link=>link.addEventListener('click',event=>{if(link.getAttribute('aria-disabled')==='true')event.preventDefault()}));

const secondScreenshot=document.getElementById('secondScreenshot');
function showSecondScreenshot(){const available=secondScreenshot.naturalWidth>0;secondScreenshot.hidden=!available;document.getElementById('secondScreenshotMissing').hidden=available}
secondScreenshot.addEventListener('load',showSecondScreenshot);secondScreenshot.addEventListener('error',showSecondScreenshot);if(secondScreenshot.complete)showSecondScreenshot();

const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const entranceAnimations=new Set();
if(typeof IntersectionObserver!=='undefined'){
  const entranceObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      entranceObserver.unobserve(entry.target);
      if(motionPreference.matches || typeof entry.target.animate!=='function')return;
      const animation=entry.target.animate(
        [{opacity:0,translate:'0 20px'},{opacity:1,translate:'0 0'}],
        {duration:550,delay:Number(entry.target.dataset.motionDelay||0),easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'}
      );
      entranceAnimations.add(animation);
      animation.finished.then(()=>entranceAnimations.delete(animation),()=>entranceAnimations.delete(animation));
    });
  },{threshold:.08});
  document.querySelectorAll('.about>div,.section-heading,.grid>.card,.grid>.tool,.toolkit-heading,.touch-panel,.faq-section,.download-panel,.license-section,.footer-top').forEach(element=>{
    if(element.matches('.grid>*')){
      element.dataset.motionDelay=String((Array.from(element.parentElement.children).indexOf(element)%4)*65);
    }
    entranceObserver.observe(element);
  });
  motionPreference.addEventListener('change',()=>{
    if(motionPreference.matches){
      entranceAnimations.forEach(animation=>animation.cancel());
      entranceAnimations.clear();
    }
  });
}
