/* ==========================================================================
   Atlas Marketing — Script principal
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* Preloader                                                          */
  /* ------------------------------------------------------------------ */
  window.addEventListener('load', function () {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      setTimeout(() => preloader.classList.add('loaded'), 400);
    }
  });

  /* ------------------------------------------------------------------ */
  /* Theme toggle (clair / sombre)                                      */
  /* ------------------------------------------------------------------ */
  const themeToggle = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = storedTheme || (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Header scroll state + progress bar                                 */
  /* ------------------------------------------------------------------ */
  const header = document.getElementById('header');
  const progress = document.getElementById('scroll-progress');
  const backToTop = document.getElementById('backToTop');

  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 20);
    if (backToTop) backToTop.classList.toggle('visible', y > 500);
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = h > 0 ? (y / h) * 100 + '%' : '0%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () =>
      window.scrollTo({ top: 0, behavior: 'smooth' })
    );
  }

  /* ------------------------------------------------------------------ */
  /* Mobile menu                                                        */
  /* ------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      const active = nav.classList.toggle('active');
      menuToggle.classList.toggle('active', active);
      menuToggle.setAttribute('aria-expanded', active);
      menuToggle.setAttribute('aria-label', active ? 'Fermer le menu' : 'Ouvrir le menu');
    });
    nav.querySelectorAll('a').forEach((link) =>
      link.addEventListener('click', () => {
        nav.classList.remove('active');
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  /* ------------------------------------------------------------------ */
  /* Active link on scroll (scrollspy)                                  */
  /* ------------------------------------------------------------------ */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function setActiveLink() {
    const scrollPos = window.scrollY + 120;
    let currentId = '';
    sections.forEach((section) => {
      if (section.offsetTop <= scrollPos) currentId = section.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle(
        'active',
        link.getAttribute('href') === '#' + currentId
      );
    });
  }
  window.addEventListener('scroll', setActiveLink, { passive: true });

  /* ------------------------------------------------------------------ */
  /* Reveal on scroll                                                   */
  /* ------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(
              () => entry.target.classList.add('visible'),
              (i % 4) * 80
            );
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* ------------------------------------------------------------------ */
  /* Compteur animé des stats                                           */
  /* ------------------------------------------------------------------ */
  const counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && counters.length) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10) || 0;
          const duration = 1500;
          const start = performance.now();
          function step(now) {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.floor(eased * target);
            if (p < 1) requestAnimationFrame(step);
            else el.textContent = target;
          }
          requestAnimationFrame(step);
          countObserver.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => countObserver.observe(c));
  }

  /* ------------------------------------------------------------------ */
  /* Portfolio filters                                                  */
  /* ------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach((btn) =>
    btn.addEventListener('click', function () {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      portfolioCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hide', !match);
      });
    })
  );

  /* ------------------------------------------------------------------ */
  /* Testimonials slider                                                */
  /* ------------------------------------------------------------------ */
  const testimonials = document.querySelectorAll('.testimonial');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  const dotsContainer = document.getElementById('testimonialsDots');
  let currentTestimonial = 0;
  let autoPlayId = null;

  function buildDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    testimonials.forEach((_, i) => {
      const b = document.createElement('button');
      b.setAttribute('aria-label', 'Témoignage ' + (i + 1));
      if (i === 0) b.classList.add('active');
      b.addEventListener('click', () => showTestimonial(i));
      dotsContainer.appendChild(b);
    });
  }

  function showTestimonial(index) {
    testimonials.forEach((t, i) => t.classList.toggle('active', i === index));
    if (dotsContainer) {
      dotsContainer
        .querySelectorAll('button')
        .forEach((d, i) => d.classList.toggle('active', i === index));
    }
    currentTestimonial = index;
  }

  function nextTestimonial() {
    showTestimonial((currentTestimonial + 1) % testimonials.length);
  }
  function prevTestimonial() {
    showTestimonial((currentTestimonial - 1 + testimonials.length) % testimonials.length);
  }
  function startAuto() { autoPlayId = setInterval(nextTestimonial, 6000); }
  function stopAuto() { if (autoPlayId) clearInterval(autoPlayId); }

  if (testimonials.length) {
    testimonials[0].classList.add('active');
    buildDots();
    startAuto();
    if (nextBtn) nextBtn.addEventListener('click', () => { stopAuto(); nextTestimonial(); startAuto(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { stopAuto(); prevTestimonial(); startAuto(); });
    const slider = document.querySelector('.testimonials-slider');
    if (slider) {
      slider.addEventListener('mouseenter', stopAuto);
      slider.addEventListener('mouseleave', startAuto);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Formulaire de contact                                              */
  /* ------------------------------------------------------------------ */
  const form = document.getElementById('contactForm');

  function setError(field, msg) {
    field.classList.toggle('error', !!msg);
    const errEl = form.querySelector('[data-for="' + field.id + '"]');
    if (errEl) errEl.textContent = msg || '';
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = form.querySelector('#name');
      const email = form.querySelector('#email');
      const message = form.querySelector('#message');
      const rgpd = form.querySelector('#rgpd');
      let valid = true;

      if (!name.value.trim()) { setError(name, 'Veuillez indiquer votre nom.'); valid = false; }
      else setError(name, '');

      if (!email.value.trim()) { setError(email, 'Veuillez indiquer votre email.'); valid = false; }
      else if (!validateEmail(email.value.trim())) { setError(email, 'Email invalide.'); valid = false; }
      else setError(email, '');

      if (!message.value.trim() || message.value.trim().length < 10) {
        setError(message, 'Votre message doit contenir au moins 10 caractères.');
        valid = false;
      } else setError(message, '');

      if (!rgpd.checked) {
        const errEl = form.querySelector('[data-for="rgpd"]');
        if (errEl) errEl.textContent = 'Vous devez accepter les conditions.';
        valid = false;
      } else {
        const errEl = form.querySelector('[data-for="rgpd"]');
        if (errEl) errEl.textContent = '';
      }

      if (!valid) return;

      const success = document.getElementById('formSuccess');
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalLabel = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Envoi en cours...';

      // Simulation d'envoi — branchez ici votre backend / Formspree / EmailJS
      setTimeout(() => {
        form.reset();
        if (success) {
          success.hidden = false;
          setTimeout(() => (success.hidden = true), 6000);
        }
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalLabel;
      }, 1200);
    });

    // Validation en temps réel
    form.querySelectorAll('input, textarea').forEach((input) => {
      input.addEventListener('blur', () => {
        if (input.required && !input.value.trim()) {
          setError(input, 'Ce champ est requis.');
        } else if (input.type === 'email' && input.value && !validateEmail(input.value)) {
          setError(input, 'Email invalide.');
        } else {
          setError(input, '');
        }
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Newsletter                                                         */
  /* ------------------------------------------------------------------ */
  const newsletter = document.getElementById('newsletterForm');
  const newsletterMsg = document.getElementById('newsletterMsg');

  if (newsletter) {
    newsletter.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = newsletter.querySelector('input[type="email"]');
      const email = input.value.trim();
      if (!validateEmail(email)) {
        newsletterMsg.textContent = 'Merci de saisir un email valide.';
        newsletterMsg.classList.add('error');
        return;
      }
      newsletterMsg.classList.remove('error');
      newsletterMsg.textContent = 'Merci ! Inscription confirmée.';
      input.value = '';
      setTimeout(() => (newsletterMsg.textContent = ''), 5000);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Année footer                                                       */
  /* ------------------------------------------------------------------ */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------ */
  /* Smooth scroll pour tous les liens #                                */
  /* ------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href.length < 2) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const headerHeight = header ? header.offsetHeight : 0;
      const offsetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight + 1;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    });
  });
})();
