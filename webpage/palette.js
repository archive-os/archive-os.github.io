const sitePalettes=['ice','sky','mint','violet','rose','amber'];
const paletteIcons=new Set(['aos-menu.png','about.svg','archive-store.svg','feature-app-packages.svg','feature-hardware.svg','feature-plasma-desktop.svg','feature-resource.svg','feature-smooth-desktop.svg','feature-zram.svg','gaming-center.svg','terminal.svg','timeshift.png','touch-keyboard.svg','welcome.png','windows-support.png']);
function currentPalette(){const palette=document.documentElement.dataset.palette;return sitePalettes.includes(palette)?palette:'ice'}
function paletteIconSrc(name,palette){if(palette==='ice')return name==='timeshift.png'?'assets/palet/ice/timeshift.png':'assets/'+name;return 'assets/palet/'+palette+'/'+name}
function applyPaletteIcons(root=document){
  const palette=currentPalette();
  root.querySelectorAll('img').forEach(img=>{
    const src=img.getAttribute('src')||'';if(!src.startsWith('assets/'))return;
    const name=img.dataset.icon||src.replace(/^assets\/(palet\/[a-z]+\/)?/,'');
    if(!paletteIcons.has(name))return;
    img.dataset.icon=name;const next=paletteIconSrc(name,palette);if(src!==next)img.setAttribute('src',next);
  });
  const icon=document.querySelector('link[rel="icon"]');if(icon)icon.setAttribute('href',paletteIconSrc('aos-menu.png',palette));
}
function setSitePalette(palette){
  const valid=sitePalettes.includes(palette)?palette:'ice';
  document.documentElement.dataset.palette=valid;
  try{localStorage.setItem('archiveos_palette',valid)}catch{}
  document.querySelectorAll('.miyabi-palette-btn').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.paletteChoice===valid)));
  applyPaletteIcons();
}
setSitePalette(currentPalette());
document.querySelectorAll('.miyabi-palette-btn').forEach(button=>button.addEventListener('click',()=>setSitePalette(button.dataset.paletteChoice)));
