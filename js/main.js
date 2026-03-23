// ── Navbar scroll ───────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── Mobile menu ─────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const [a, b, c] = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    a.style.transform = 'rotate(45deg) translate(5px,5px)';
    b.style.opacity   = '0';
    c.style.transform = 'rotate(-45deg) translate(5px,-5px)';
  } else {
    a.style.transform = b.style.opacity = c.style.transform = '';
  }
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => s.style.transform = s.style.opacity = '');
  });
});

// ── Lightbox ─────────────────────────────────────
const lightbox        = document.getElementById('lightbox');
const lightboxImg     = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');

function abrirLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxImg.alt = caption;
  lightboxCaption.textContent = caption;
  lightbox.classList.add('ativo');
  document.body.style.overflow = 'hidden';
}

function fecharLightbox(e) {
  if (e && e.target === lightboxImg) return; // clique na imagem não fecha
  lightbox.classList.remove('ativo');
  document.body.style.overflow = '';
  setTimeout(() => { lightboxImg.src = ''; }, 300);
}

// Fechar com ESC
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') fecharLightbox();
});
