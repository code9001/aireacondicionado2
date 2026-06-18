/* ============================================
   ARCTICPRO — script.js
   ============================================ */

// ── NAV scroll effect ──────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// ── Hamburger menu ─────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ── Particle snow (hero bg) ────────────────
(function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = window.innerWidth < 768 ? 25 : 55;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    const size = Math.random() * 3 + 1;
    const x    = Math.random() * 100;
    const dur  = Math.random() * 14 + 8;
    const del  = Math.random() * -20;
    const drift = (Math.random() - 0.5) * 60;
    p.style.cssText = `
      position: absolute;
      left: ${x}%;
      top: -10px;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: rgba(0, 194, 255, ${Math.random() * 0.4 + 0.1});
      animation: snow-fall ${dur}s ${del}s linear infinite;
      --drift: ${drift}px;
    `;
    container.appendChild(p);
  }

  // inject keyframe once
  if (!document.getElementById('snow-style')) {
    const style = document.createElement('style');
    style.id = 'snow-style';
    style.textContent = `
      @keyframes snow-fall {
        0%   { transform: translateY(-10px) translateX(0); opacity: 0; }
        10%  { opacity: 1; }
        90%  { opacity: 0.6; }
        100% { transform: translateY(110vh) translateX(var(--drift)); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
})();

// ── AC temperature cycling ─────────────────
(function acDisplay() {
  const tempEl   = document.getElementById('heroTemp');
  const roomEl   = document.getElementById('roomTemp');
  if (!tempEl || !roomEl) return;

  let roomTemp = 28;
  let setTemp  = 18;

  // Gradually cool the room
  setInterval(() => {
    if (roomTemp > 22) {
      roomTemp -= 0.5;
      roomEl.textContent = roomTemp.toFixed(1) + '°C';
    } else {
      roomTemp = 28; // reset cycle
    }
  }, 1200);

  // Pulse the set temp
  setInterval(() => {
    tempEl.textContent = setTemp + '°';
    setTemp = setTemp === 18 ? 16 : 18;
  }, 3000);
})();

// ── Counter animation ──────────────────────
function animateCounter(el, target, suffix) {
  let current = 0;
  const step = Math.ceil(target / 60);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current;
    if (current >= target) clearInterval(timer);
  }, 24);
}

// ── Intersection Observer (fade-up + counters) ──
const observerOpts = { threshold: 0.15 };

// Fade-up observer
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, observerOpts);

// Counter observer
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      animateCounter(el, target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
  // Observe fade-up elements
  document.querySelectorAll(
    '.servicio-card, .producto-card, .testimonio, .paso, .section-header'
  ).forEach((el, i) => {
    el.classList.add('fade-up');
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    fadeObserver.observe(el);
  });

  // Observe counters
  document.querySelectorAll('.stat-num').forEach(el => {
    counterObserver.observe(el);
  });

  // Energy chart bar animation on scroll
  const chartBars = document.querySelectorAll('.bar-fill');
  const chartObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // bars already have heights via inline style; 
        // animate opacity
        entry.target.style.opacity = '1';
        chartObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  chartBars.forEach(b => {
    b.style.opacity = '0';
    b.style.transition = 'opacity 0.8s ease';
    chartObserver.observe(b);
  });
});

// ── Contact form ───────────────────────────
const form       = document.getElementById('contactForm');
const submitBtn  = document.getElementById('submitBtn');
const successMsg = document.getElementById('formSuccess');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Simple validation
    const nombre   = document.getElementById('nombre').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    if (!nombre || !telefono) {
      shakeField(!nombre ? 'nombre' : 'telefono');
      return;
    }

    // Simulate sending
    submitBtn.textContent = 'Enviando…';
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.style.display = 'none';
      successMsg.classList.add('show');
      form.reset();

      // Build WhatsApp URL with form data
      const servicio = document.getElementById('servicio').value;
      const mensaje  = document.getElementById('mensaje').value;
      const waText   = encodeURIComponent(
        `Hola! Soy ${nombre}. ${servicio ? 'Necesito: ' + servicio + '.' : ''} ${mensaje ? mensaje : ''}`
      );
      // Optionally open WA after a brief delay
      setTimeout(() => {
        window.open(`https://wa.me/5491100000000?text=${waText}`, '_blank');
      }, 1200);
    }, 1200);
  });
}

function shakeField(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.borderColor = '#FF6B6B';
  el.style.boxShadow   = '0 0 0 3px rgba(255,107,107,0.2)';
  el.animate([
    { transform: 'translateX(0)' },
    { transform: 'translateX(-6px)' },
    { transform: 'translateX(6px)' },
    { transform: 'translateX(-4px)' },
    { transform: 'translateX(0)' }
  ], { duration: 300, easing: 'ease-out' });
  el.focus();
  setTimeout(() => {
    el.style.borderColor = '';
    el.style.boxShadow   = '';
  }, 2000);
}

// ── Smooth anchor scroll ───────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
