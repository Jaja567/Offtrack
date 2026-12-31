const menuToggle=document.getElementById('menuToggle');
const nav=document.getElementById('nav');
menuToggle.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded',String(open));
  menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');
}));
document.querySelectorAll('.faq-item button').forEach(button=>{
  button.addEventListener('click',()=>{
    const item=button.closest('.faq-item');
    const open=item.classList.toggle('open');
    button.setAttribute('aria-expanded',String(open));
  });
});
document.querySelectorAll('.update-expand').forEach(button=>{
  button.addEventListener('click',()=>{
    const row=button.closest('.update-row');
    const open=row.classList.toggle('open');
    button.setAttribute('aria-expanded',String(open));
    button.textContent=open?'−':'+';
  });
});
document.querySelectorAll('.mode-card').forEach(card=>{
  const activate=()=>showToast(`${card.querySelector('h3').textContent} selected · mode details coming with the game build.`);
  card.addEventListener('click',activate);
  card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate();}});
});
const downloadButton=document.getElementById('downloadButton');
const downloadHint=document.getElementById('downloadHint');
/* Add your real APK or release-page URL below before publishing. */
const DOWNLOAD_URL='';
if(DOWNLOAD_URL){
  downloadButton.href=DOWNLOAD_URL;
  downloadButton.target='_blank';
  downloadHint.textContent='LATEST RELEASE LINK';
}else{
  downloadButton.addEventListener('click',e=>{
    e.preventDefault();
    showToast('The download link has not been added yet.');
  });
}
const contactButton=document.getElementById('contactButton');
/* Replace the example email address with a public project contact address. */
contactButton.addEventListener('click',e=>{
  if(contactButton.href.includes('hello@offtrack-game.example')){
    e.preventDefault();showToast('Add your public contact email in index.html first.');
  }
});
function showToast(message){
  const toast=document.getElementById('toast');
  toast.textContent=message;toast.classList.add('show');
  clearTimeout(window.offtrackToastTimer);
  window.offtrackToastTimer=setTimeout(()=>toast.classList.remove('show'),2600);
}
document.getElementById('year').textContent=new Date().getFullYear();