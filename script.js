/* ============================================
   CAS Landing Page — Dark Sovereign Interactions
   ============================================ */

(function () {
  'use strict';

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Scroll-triggered animations via IntersectionObserver ----
  var animEls = document.querySelectorAll(
    '.anim-fade, .anim-fade-up, .anim-fade-left, .anim-reveal, ' +
    '.anim-scale-x, .anim-scale-x-right, .anim-line-draw'
  );

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    animEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    animEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  // ---- Image curtain reveal via IntersectionObserver ----
  var curtains = document.querySelectorAll('.image-curtain');

  if (curtains.length && 'IntersectionObserver' in window) {
    var curtainObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          curtainObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -60px 0px' });

    curtains.forEach(function (curtain) {
      curtainObserver.observe(curtain);
    });
  } else {
    curtains.forEach(function (c) { c.classList.add('revealed'); });
  }

  // ---- Hero cursor-following glow ----
  var hero = document.querySelector('.hero');
  var cursorGlow = document.getElementById('heroCursorGlow');

  if (hero && cursorGlow && !reducedMotion) {
    hero.addEventListener('mousemove', function (e) {
      var rect = hero.getBoundingClientRect();
      cursorGlow.style.left = (e.clientX - rect.left) + 'px';
      cursorGlow.style.top = (e.clientY - rect.top) + 'px';
    });
  }

  // ---- Hero parallax fade on scroll ----
  var heroContent = document.querySelector('.hero-content');
  var heroCornerL = document.querySelector('.hero-corner-left');
  var heroCornerR = document.querySelector('.hero-corner-right');
  var heroLocation = document.querySelector('.hero-location');
  var heroScroll = document.querySelector('.hero-scroll');

  function updateHeroParallax() {
    if (!hero || reducedMotion) return;
    var scrollY = window.pageYOffset || document.documentElement.scrollTop;
    var heroH = hero.offsetHeight;
    var progress = Math.min(scrollY / (heroH * 0.6), 1);

    if (heroContent) {
      heroContent.style.opacity = 1 - progress * 1.5;
      heroContent.style.transform = 'translateY(' + (-scrollY * 0.25) + 'px)';
    }
    var cornerOpacity = Math.max(0, 1 - progress * 2.5);
    if (heroCornerL) heroCornerL.style.opacity = cornerOpacity;
    if (heroCornerR) heroCornerR.style.opacity = cornerOpacity;
    if (heroLocation) heroLocation.style.opacity = cornerOpacity;
    if (heroScroll) {
      heroScroll.style.opacity = Math.max(0, 1 - progress * 3);
    }
  }

  // ---- Image parallax for serve/approach images ----
  var parallaxImages = document.querySelectorAll('.serve-image img, .approach-image img');

  function updateImageParallax() {
    if (reducedMotion) return;
    var scrollY = window.pageYOffset || document.documentElement.scrollTop;
    parallaxImages.forEach(function (img) {
      var rect = img.parentElement.getBoundingClientRect();
      var viewH = window.innerHeight;
      if (rect.top < viewH && rect.bottom > 0) {
        var progress = (viewH - rect.top) / (viewH + rect.height);
        var shift = (progress - 0.5) * -30;
        img.style.transform = 'translateY(' + shift + 'px)';
      }
    });
  }

  // ---- Nav background on scroll ----
  var nav = document.getElementById('siteNav');

  function updateNav() {
    if (!nav) return;
    if ((window.pageYOffset || document.documentElement.scrollTop) > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  // Throttled scroll handler
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        updateHeroParallax();
        updateImageParallax();
        updateNav();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // ---- Mobile hamburger menu ----
  var hamburger = document.getElementById('hamburgerBtn');
  var mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ---- Smooth scroll for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---- Hero entrance animation ----
  window.addEventListener('load', function () {
    setTimeout(function () {
      var heroReveal = document.querySelector('.hero .anim-reveal');
      if (heroReveal) heroReveal.classList.add('in-view');
    }, 300);

    setTimeout(function () {
      document.querySelectorAll('.hero .anim-fade').forEach(function (el) {
        el.classList.add('in-view');
      });
    }, 800);
  });
})();
