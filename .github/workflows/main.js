// Navigation: unter der Demo-Leiste, ab dem Scrollen weiß
const nav = document.getElementById('nav');
const demo = document.querySelector('.demo');
const navPruefen = () => {
  const h = demo ? demo.offsetHeight : 0;
  document.documentElement.style.setProperty('--demo-h', h + 'px');
  nav.style.top = Math.max(0, h - scrollY) + 'px';
  nav.classList.toggle('scrolled', scrollY > h + 40);
};
addEventListener('scroll', navPruefen, { passive: true });
addEventListener('resize', navPruefen);
navPruefen();

// Mobilmenü
const burger = document.getElementById('burger'), menu = document.getElementById('menu');
const menuSetzen = offen => {
  menu.classList.toggle('open', offen);
  nav.classList.toggle('menu-open', offen);
  burger.setAttribute('aria-expanded', offen);
  burger.setAttribute('aria-label', offen ? 'Close menu' : 'Open menu');
  const [a, b] = burger.children;
  a.style.transform = offen ? 'translateY(3.75px) rotate(45deg)' : '';
  b.style.transform = offen ? 'translateY(-3.75px) rotate(-45deg)' : '';
  document.body.style.overflow = offen ? 'hidden' : '';
};
burger.addEventListener('click', () => menuSetzen(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menuSetzen(false)));

// Leistungskarte → passende Auswahl im Formular
const auswahl = document.getElementById('svcSel');
document.querySelectorAll('.card').forEach(k => k.addEventListener('click', () => { auswahl.selectedIndex = +k.dataset.s; }));

// Foto-Upload: Anzahl anzeigen
const fotos = document.getElementById('photos'), fotoText = document.getElementById('fileName');
fotos.addEventListener('change', () => {
  const n = fotos.files.length;
  fotoText.textContent = n ? `${n} photo${n > 1 ? 's' : ''} added` : 'JPG or PNG, up to 10 photos';
});
