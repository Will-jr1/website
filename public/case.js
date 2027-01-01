/* case.js — comportamento compartilhado das páginas de case */

(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scroll suave (mesma config da home)
  if (!reduce && typeof Lenis !== 'undefined') {
    var lenis = new Lenis({ lerp: .03, smoothWheel: true });
    (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
  }

  // Nav: fundo ao rolar
  var nav = document.getElementById('main-nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 10); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Entrada do hero
  var hero = document.getElementById('hero');
  if (hero) setTimeout(function () { hero.classList.add('is-in'); }, 120);

  // Fade de blocos (imagens, vídeos, cards) e rodapé
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-visible');
      io.unobserve(e.target);
    });
  }, { threshold: .08, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal, .cta, .case-quote, .outcome-item, .arch-hierarchy').forEach(function (el) { io.observe(el); });
})();

// Rodapé "Até a próxima"
(function () {
  var container = document.getElementById('tfv-text'),
      wrap = document.getElementById('tfv-wrap');
  if (!container || !wrap) return;
  var letters = [];
  var phrase = container.getAttribute('data-tfv-text') || (document.documentElement.lang && document.documentElement.lang.toLowerCase().startsWith('en') ? 'Thanks for visiting' : 'Até a próxima');
  phrase.split('').forEach(function (ch) {
    if (ch === ' ') {
      var sp = document.createElement('span');
      sp.className = 'tfv-space';
      container.appendChild(sp);
    } else {
      var span = document.createElement('span');
      span.className = 'tfv-letter';
      span.textContent = ch;
      container.appendChild(span);
      letters.push(span);
    }
  });

  var total = letters.length, smoothProgress = 0, tfvRaf = null, tfvRunning = false;

  function getProgress() {
    var rect = wrap.getBoundingClientRect(),
        scrollable = wrap.offsetHeight - window.innerHeight;
    return scrollable <= 0 ? 0 : Math.max(0, Math.min(1, -rect.top / scrollable));
  }
  function isVisible() {
    var rect = wrap.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
  }
  function render() {
    smoothProgress += (getProgress() - smoothProgress) * .08;
    container.style.visibility = isVisible() ? 'visible' : 'hidden';
    letters.forEach(function (span, i) {
      var step = 1 / total,
          start = i * step * .85,
          end = start + step * 1.4,
          t = Math.max(0, Math.min(1, (smoothProgress - start) / (end - start))),
          e, x;
      if (t < .72) {
        x = t / .72;
        e = x < .5 ? 2 * x * x : -1 + (4 - 2 * x) * x;
      } else {
        x = (t - .72) / .28;
        e = 1 + Math.sin(x * Math.PI) * .12;
      }
      span.style.transform = 'translateY(' + (1 - e) * 110 + '%)';
      span.style.opacity = String(Math.min(1, e));
    });
    if (tfvRunning) tfvRaf = requestAnimationFrame(render);
  }
  new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) {
      if (!tfvRunning) { tfvRunning = true; tfvRaf = requestAnimationFrame(render); }
    } else {
      tfvRunning = false;
      if (tfvRaf) { cancelAnimationFrame(tfvRaf); tfvRaf = null; }
    }
  }, { threshold: 0 }).observe(wrap);
})();

// Barra SUS: 0 → valor (só existe em páginas com #imp-sus)
(function () {
  var box = document.getElementById('imp-sus'),
      num = document.getElementById('imp-num');
  if (!box || !num) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var target = parseInt(num.textContent, 10) || 90;
  box.classList.add('imp--armed');
  num.textContent = '0';
  var io = new IntersectionObserver(function (es) {
    if (!es[0].isIntersecting) return;
    io.disconnect();
    box.classList.remove('imp--armed');
    var t0 = null, d = 1500;
    (function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - p, 4);
      num.textContent = Math.round(target * e);
      if (p < 1) requestAnimationFrame(step);
    })(performance.now());
  }, { threshold: .5 });
  io.observe(box);
})();

// Lightbox (mouse e teclado)
(function () {
  var overlay = document.getElementById('lightbox'),
      imgEl = document.getElementById('lightbox-img'),
      closeBtn = document.getElementById('lightbox-close'),
      lastFocus = null;
  if (!overlay || !imgEl || !closeBtn) return;

  function open(src, alt) {
    lastFocus = document.activeElement;
    imgEl.src = src;
    imgEl.alt = alt || '';
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }
  function close() {
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(function () { imgEl.src = ''; }, 320);
    if (lastFocus) lastFocus.focus();
  }

  var seen = [];
  document.querySelectorAll('.case-img-wrap img, .case-img-frame img, .ops-stage__shot img').forEach(function (img) {
    if (seen.indexOf(img) > -1) return;
    seen.push(img);
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    var zoomPrefix = (document.documentElement.lang && document.documentElement.lang.toLowerCase().startsWith('en')) ? 'Expand image' : 'Ampliar imagem';
    img.setAttribute('aria-label', zoomPrefix + (img.alt ? ': ' + img.alt : ''));
    img.addEventListener('click', function (e) { e.stopPropagation(); open(this.currentSrc || this.src, this.alt); });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(this.currentSrc || this.src, this.alt); }
    });
  });

  overlay.addEventListener('click', close);
  closeBtn.addEventListener('click', function (e) { e.stopPropagation(); close(); });
  imgEl.addEventListener('click', function (e) { e.stopPropagation(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) close();
  });
})();
