// ═══════════════════════════════════════
// Initialize Lucide Icons
// ═══════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();

  initNavbar();
  initHamburger();
  initScrollAnimations();
  initCategoryScroll();
});

// ═══════════════════════════════════════
// Navbar: scroll shadow
// ═══════════════════════════════════════
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

// ═══════════════════════════════════════
// Hamburger (mobile menu)
// ═══════════════════════════════════════
function initHamburger() {
  const btn = document.getElementById('hamburger-btn');
  const links = document.getElementById('nav-links');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', isOpen);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !links.contains(e.target)) {
      links.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
}

// ═══════════════════════════════════════
// Scroll-triggered fade-in animations
// ═══════════════════════════════════════
function initScrollAnimations() {
  const style = document.createElement('style');
  style.textContent = `
    .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.65s ease, transform 0.65s ease; }
    .reveal.visible { opacity: 1; transform: none; }
  `;
  document.head.appendChild(style);

  const targets = document.querySelectorAll(
    '.feature-item, .category-card, .product-card, .editorial-text, .editorial-image-wrapper, .newsletter-text, .newsletter-form'
  );
  targets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });

  targets.forEach(el => io.observe(el));
}

// ═══════════════════════════════════════
// Category grid: drag to scroll
// ═══════════════════════════════════════
function initCategoryScroll() {
  const grid = document.querySelector('.category-grid');
  if (!grid) return;
  let isDown = false, startX, scrollLeft;

  grid.addEventListener('mousedown', e => {
    isDown = true; grid.style.cursor = 'grabbing';
    startX = e.pageX - grid.offsetLeft;
    scrollLeft = grid.scrollLeft;
  });
  grid.addEventListener('mouseleave', () => { isDown = false; grid.style.cursor = ''; });
  grid.addEventListener('mouseup', () => { isDown = false; grid.style.cursor = ''; });
  grid.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - grid.offsetLeft;
    grid.scrollLeft = scrollLeft - (x - startX) * 1.5;
  });
}

// ═══════════════════════════════════════
// Newsletter form
// ═══════════════════════════════════════
function handleNewsletter(e) {
  e.preventDefault();
  const input = document.getElementById('newsletter-email');
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = '✓ Subscribed!';
  btn.style.background = '#4CAF50';
  btn.disabled = true;
  input.value = '';
  setTimeout(() => {
    btn.textContent = 'Subscribe';
    btn.style.background = '';
    btn.disabled = false;
  }, 3000);
}
