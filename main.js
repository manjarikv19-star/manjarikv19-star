/* ── TYPING EFFECT ── */
(function () {
  const el = document.getElementById('typed-name');
  if (!el) return;
  const text = 'Manjari K V';
  let i = 0;
  function type() {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(type, i === 1 ? 400 : 80);
    }
  }
  setTimeout(type, 600);
})();

/* ── SCROLL REVEAL ── */
(function () {
  const targets = document.querySelectorAll(
    '.stack-card, .skill-group, .project-card, .edu-item, .cert-card, .contact-item, .about-text p, .hero-stats'
  );
  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), idx * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(el => observer.observe(el));
})();

/* ── NAVBAR SCROLL SHADOW ── */
(function () {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.style.boxShadow = window.scrollY > 20
      ? '0 4px 24px rgba(0,0,0,0.4)'
      : 'none';
  });
})();

/* ── ACTIVE NAV LINK ── */
(function () {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => {
          link.style.color = link.getAttribute('href') === '#' + entry.target.id
            ? 'var(--white)'
            : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
})();

/* ── HAMBURGER MENU ── */
(function () {
  const btn = document.getElementById('hamburger');
  const links = document.querySelector('.nav-links');
  if (!btn || !links) return;
  btn.addEventListener('click', () => {
    links.classList.toggle('open');
  });
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
})();

/* ── TEAL GLOW ON HERO TERMINAL (subtle mouse parallax) ── */
(function () {
  const terminal = document.querySelector('.hero-terminal');
  if (!terminal) return;
  document.addEventListener('mousemove', (e) => {
    const rect = terminal.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / window.innerWidth;
    const dy = (e.clientY - cy) / window.innerHeight;
    terminal.style.transform = `perspective(900px) rotateY(${dx * 4}deg) rotateX(${-dy * 3}deg)`;
  });
  terminal.addEventListener('mouseleave', () => {
    terminal.style.transform = '';
  });
})();
