/* ═══════════════════════════════════════════
   Poonam's Yarn World — script.js
   ═══════════════════════════════════════════ */

/* ── 1. Floating Yarn Balls Background ── */
(function createYarnBalls() {
  const yarnBg = document.getElementById('yarnBg');
  if (!yarnBg) return;
  const colors = ['#FF6B8B', '#FFD166', '#06D6A0', '#48CAE4', '#C77DFF', '#FF8C69'];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('span');
    const size = 60 + Math.random() * 120;
    el.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      left: ${Math.random() * 100}%;
      animation-duration: ${12 + Math.random() * 20}s;
      animation-delay: ${-Math.random() * 20}s;
    `;
    yarnBg.appendChild(el);
  }
})();

/* ── 2. Marquee Banner ── */
(function buildMarquee() {
  const track = document.getElementById('marqueeTrack');
  if (!track) return;
  const items = [
    '🧶 Handmade Keychains',
    '🌸 Floral Bouquets',
    '🐰 Amigurumi Friends',
    '🎀 Custom Orders',
    '✨ Made with Love',
    '🌈 Colourful Designs',
    '💝 Perfect Gifts'
  ];
  // Duplicate for seamless infinite scroll
  const html = [...items, ...items]
    .map(i => `<span>${i}</span><span class="sep">·</span>`)
    .join('');
  track.innerHTML = html + html;
})();

/* ── 3. Mobile Hamburger Menu ── */
(function mobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Close menu when a link is clicked
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
})();

/* ── 4. Smooth Scroll to Contact ── */
function scrollToContact() {
  const el = document.getElementById('contact');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* ── 5. Contact Form Submit ── */
(function contactForm() {
  const form = document.getElementById('orderForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;

    btn.textContent = '✅ Sent! Poonam will reach out soon 🌸';
    btn.style.background = '#06D6A0';
    btn.style.color = '#fff';
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      btn.style.color = '';
      btn.disabled = false;
      form.reset();
    }, 4000);
  });
})();

/* ── 6. Scroll-in Animations (IntersectionObserver) ── */
(function scrollAnimations() {
  const targets = document.querySelectorAll(
    '.product-card, .perk, .step, .testimonial, .gallery-tile'
  );

  targets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target); // animate once
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(el => observer.observe(el));
})();

/* ── 7. Back-to-Top Button ── */
(function backToTop() {
  const btn = document.getElementById('bttBtn');
  if (!btn) return;

  // Show/hide based on scroll position
  window.addEventListener('scroll', () => {
    btn.style.opacity = window.scrollY > 300 ? '1' : '0';
    btn.style.pointerEvents = window.scrollY > 300 ? 'auto' : 'none';
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
