// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const menuList = document.querySelector('.nav ul');
if(menuBtn){
  menuBtn.addEventListener('click', ()=> menuList.classList.toggle('open'));
}

// Sticky active state based on URL
const setActive = () => {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a=>{
    if(a.getAttribute('href').endsWith(path)) a.classList.add('active');
  });
};
setActive();

// Lightweight slider for portfolio strip (auto scroll)
const strip = document.querySelector('.strip');
if(strip){
  let dir = 1;
  setInterval(()=>{
    strip.scrollBy({left: 320*dir, behavior: 'smooth'});
    if(strip.scrollLeft + strip.clientWidth >= strip.scrollWidth) dir = -1;
    if(strip.scrollLeft <= 0) dir = 1;
  }, 3500);
}

// Simple form handler (no backend) -> open WhatsApp with prefilled text
// function sendWA(formId){
//   const f = document.getElementById(formId);
//   if(!f) return;
//   const data = new FormData(f);
//   const q = encodeURIComponent(
//     Halo PUTRA PULO PERKASA,%0A +
//     Nama: ${data.get('nama')}%0A +
//     Telepon: ${data.get('telepon')}%0A +
//     Lokasi: ${data.get('lokasi')}%0A +
//     Tanggal: ${data.get('tanggal')}%0A +
//     Kebutuhan: ${data.get('kebutuhan')}
//   );
//   // Ganti dengan nomor WA bisnis Anda dalam format internasional, contoh 628123456789
//   window.open(https://wa.me/628123456789?text=${q},'_blank');
// }