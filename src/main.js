/* ═══════════════════════════════════════════
   GestureTouchAI – Main Script
═══════════════════════════════════════════ */

// ── Navbar scroll effect ──────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ── Hamburger menu ────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

function resetHamburger() {
  hamburger.querySelectorAll('span').forEach(s => {
    s.style.transform = '';
    s.style.opacity = '';
  });
}

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    resetHamburger();
  }
});

// Close on nav link click
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    resetHamburger();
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
        card.classList.add('aos-animate');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ── Scroll reveal (IntersectionObserver) ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('aos-animate');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

function addAOS(selector, delay = 0) {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.setAttribute('data-aos', 'fade-up');
    if (delay) el.setAttribute('data-aos-delay', String(Math.min(i * delay, 300)));
    observer.observe(el);
  });
}
addAOS('.feature-card', 60);
addAOS('.gesture-card', 40);
addAOS('.step', 60);
addAOS('.req-item', 50);

// ── Smooth active nav highlight ───────────
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.classList.toggle('active-link', a.getAttribute('href') === `#${current}`);
  });
}, { passive: true });
