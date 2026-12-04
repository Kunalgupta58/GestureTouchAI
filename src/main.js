/* ═══════════════════════════════════════════
   GestureTouchAI – Main Script
═══════════════════════════════════════════ */

// ── Navbar scroll effect ──────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

// ── Hamburger menu ────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});
// Close on nav link click
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ── Gesture filter ────────────────────────
const filterBtns   = document.querySelectorAll('.filter-btn');
const gestureCards = document.querySelectorAll('.gesture-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    gestureCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'none';
        // Trigger reflow
        void card.offsetWidth;
        card.style.animation = 'fadeInUp .4s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ── Simple AOS (Animate on Scroll) ───────
const aosElements = document.querySelectorAll('[data-aos]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('aos-animate');
    }
  });
}, { threshold: 0.12 });
aosElements.forEach(el => observer.observe(el));

// Mark all section children for AOS
function addAOS(selector, delay = 0) {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.setAttribute('data-aos', 'fade-up');
    if (delay) el.setAttribute('data-aos-delay', String(i * delay));
  });
}
addAOS('.feature-card', 100);
addAOS('.gesture-card', 50);
addAOS('.step', 100);
addAOS('.req-item', 80);

// Re-observe after adding attributes
document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));

// ── Smooth active nav highlight ───────────
const sections  = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.classList.toggle('active-link', a.getAttribute('href') === `#${current}`);
  });
}, { passive: true });

// ── Add fadeInUp keyframe dynamically ─────
const style = document.createElement('style');
style.textContent = `
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}
.nav-links a.active-link {
  color: var(--text) !important;
}
`;
document.head.appendChild(style);

console.log('%c✋ GestureTouchAI', 'font-size:18px; font-weight:bold; color:#6c63ff;');
console.log('%cControl your PC with hand gestures.', 'color:#94a3b8;');
