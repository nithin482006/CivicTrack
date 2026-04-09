/* ============================================================
   CivicTrack — main.js
   Shared utilities: navbar, scroll animations, smooth scroll
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar ──────────────────────────────────────────────────
  const navbar   = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu  = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Scroll-based navbar style
  const onScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    // Active link based on section
    updateActiveNavLink();
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile toggle
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      navToggle.classList.toggle('open');
      document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });
  }

  // Close mobile nav on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle && navToggle.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Active nav link on scroll
  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 100) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  // ── Scroll Reveal (Intersection Observer) ───────────────────
  const revealElements = document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right, .reveal-scale'
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  revealElements.forEach(el => revealObserver.observe(el));

  // ── Smooth anchor scroll ─────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = document.getElementById('navbar')?.offsetHeight || 72;
        window.scrollTo({
          top: target.offsetTop - offset,
          behavior: 'smooth'
        });
      }
    });
  });

  // ── Parallax on hero (subtle) ────────────────────────────────
  const heroSection = document.getElementById('hero');
  if (heroSection) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const heroBg = heroSection.querySelector('.hero-bg');
      if (heroBg) {
        heroBg.style.transform = `translateY(${scrollY * 0.3}px)`;
      }
    }, { passive: true });
  }

  // ── Tooltip init (data-tooltip) ──────────────────────────────
  document.querySelectorAll('[data-tooltip]').forEach(el => {
    const tip = document.createElement('div');
    tip.className = 'tooltip';
    tip.textContent = el.getAttribute('data-tooltip');
    el.style.position = 'relative';
    el.appendChild(tip);

    el.addEventListener('mouseenter', () => tip.classList.add('visible'));
    el.addEventListener('mouseleave', () => tip.classList.remove('visible'));
  });

  // ── Animated counter ─────────────────────────────────────────
  window.animateCounter = function(el, from, to, duration, suffix = '') {
    const start = performance.now();
    const update = (timestamp) => {
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      const value = Math.round(from + (to - from) * eased);
      el.textContent = value.toLocaleString('en-IN') + suffix;
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  };

  // ── Cursor glow effect ───────────────────────────────────────
  const cursor = document.createElement('div');
  cursor.id = 'cursor-glow';
  cursor.style.cssText = `
    position: fixed; width: 400px; height: 400px;
    border-radius: 50%; pointer-events: none; z-index: 0;
    background: radial-gradient(circle, rgba(30,58,138,0.08) 0%, transparent 70%);
    transform: translate(-50%, -50%); transition: opacity 0.3s ease;
    top: 0; left: 0;
  `;
  document.body.appendChild(cursor);

  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
  });

  // ── Back to top button ───────────────────────────────────────
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── Newsletter form ──────────────────────────────────────────
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input  = form.querySelector('input[type="email"]');
      const btn    = form.querySelector('button[type="submit"]');
      const msg    = form.querySelector('.form-message');
      if (!input?.value) return;

      btn.disabled    = true;
      btn.textContent = 'Subscribing…';

      setTimeout(() => {
        btn.textContent = '✓ Subscribed!';
        btn.style.background = 'linear-gradient(135deg, #10B981, #059669)';
        if (msg) { msg.textContent = 'Thank you! You\'re now part of the CivicTrack community.'; msg.style.display = 'block'; }
        input.value = '';
        setTimeout(() => {
          btn.disabled    = false;
          btn.textContent = 'Subscribe';
          btn.style.background = '';
          if (msg) msg.style.display = 'none';
        }, 4000);
      }, 1200);
    });
  });

});
