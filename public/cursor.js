/**
 * cursor.js — cursores customizados do Will Jr
 * Uso: <script src="cursor.js"></script>  (no final do <body>)
 *
 * Depende de: cursor.svg e peace.svg no mesmo diretório
 *
 * Cursores:
 *   - carinha  (padrão, mix-blend-mode: difference)
 *   - peace    (hover em elementos com classe .about)
 *   - olho     (hover em elementos com classe .accordion .item)
 *
 * Para trocar o cursor em qualquer outra área:
 *   elem.addEventListener('mouseenter', () => WillCursor.setState('peace'))
 *   elem.addEventListener('mouseleave', () => WillCursor.setState('default'))
 *   Estados disponíveis: 'default' | 'peace' | 'eye'
 */

(function () {
  /* ------------------------------------------------------------------
     1. CSS
  ------------------------------------------------------------------ */
  var isMobileOrTouch =
    window.matchMedia('(hover: none), (pointer: coarse), (max-width: 1024px)').matches ||
    !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (isMobileOrTouch) return;

  var style = document.createElement('style');
  style.textContent = [
    '@media (hover: hover) and (pointer: fine) and (min-width: 1025px) {',
    '  * { cursor: none !important; }',
    '  #wjr-cursor-face, #wjr-cursor-peace, #wjr-cursor-eye {',
    '    position: fixed; top: 0; left: 0;',
    '    pointer-events: none;',
    '    mix-blend-mode: difference;',
    '    transform: translate(-9999px, -9999px);',
    '    transition: opacity .15s ease;',
    '  }',
    '  #wjr-cursor-face { z-index: 9999; opacity: 1; }',
    '  #wjr-cursor-peace { z-index: 9999; opacity: 0; }',
    '  #wjr-cursor-eye { z-index: 9998; opacity: 0; }',
    '}',
    '@media (hover: none), (pointer: coarse), (max-width: 1024px) {',
    '  #wjr-cursor-face, #wjr-cursor-peace, #wjr-cursor-eye { display: none !important; }',
    '}'
  ].join('\n');
  document.head.appendChild(style);

  /* ------------------------------------------------------------------
     2. Canvas elements
  ------------------------------------------------------------------ */
  function mkCanvas(id) {
    var cv = document.createElement('canvas');
    cv.id = id;
    document.body.appendChild(cv);
    return cv;
  }

  var faceCv  = mkCanvas('wjr-cursor-face');
  var peaceCv = mkCanvas('wjr-cursor-peace');
  var eyeCv   = mkCanvas('wjr-cursor-eye');

  /* ------------------------------------------------------------------
     3. Draw canvases
  ------------------------------------------------------------------ */

  // ── Face (carinha) ──────────────────────────────────────────────────
  var FW = 42, FH = 42;
  faceCv.width = FW; faceCv.height = FH;
  var faceCtx = faceCv.getContext('2d');
  var faceImg = new Image();
  faceImg.onload = function () {
    faceCtx.fillStyle = '#000';
    faceCtx.fillRect(0, 0, FW, FH);
    faceCtx.drawImage(faceImg, 0, 0, FW, FH);
  };
  faceImg.src = '/cursor.svg';

  // ── Peace ────────────────────────────────────────────────────────────
  var PW = 32, PH = 52;
  peaceCv.width = PW; peaceCv.height = PH;
  var peaceCtx = peaceCv.getContext('2d');
  var peaceImg = new Image();
  peaceImg.onload = function () {
    peaceCtx.fillStyle = '#000';
    peaceCtx.fillRect(0, 0, PW, PH);
    peaceCtx.drawImage(peaceImg, 0, 0, PW, PH);
  };
  peaceImg.src = '/peace.svg';

  // ── Olho (pixel art) ─────────────────────────────────────────────────
  var EW = 60, EH = 38;
  eyeCv.width = EW; eyeCv.height = EH;
  var eyeCtx = eyeCv.getContext('2d');
  var eyePaths = [
    'M39.9877 5.47776L19.9668 5.44124L20.0149 0.0260846L39.8865 0L39.9877 5.47776Z',
    'M19.9685 5.44116L19.8577 10.8928L9.89062 10.7624L9.97248 5.44638L19.9685 5.44116Z',
    'M50.0902 10.7623L40.0653 10.8666L39.9883 5.47754L49.9987 5.48276L50.0902 10.7623Z',
    'M9.88943 10.7623L9.92795 16.1879L4.94922 16.2923V10.9867C6.56707 10.8823 8.0212 10.7363 9.88943 10.7623Z',
    'M55.0252 16.2974L50.0995 16.2713L50.0898 10.7622L54.9723 10.8926L55.0252 16.2974Z',
    'M4.94984 16.2976L4.98355 21.6815L0 21.6345V16.3498L4.94984 16.2976Z',
    'M55.0254 21.6345V16.2976L59.9993 16.3237L59.9656 21.6189L55.0254 21.6345Z',
    'M9.89374 27.18L5.01613 27.1226L4.98242 21.6814L9.86485 21.7231L9.89374 27.18Z',
    'M55.025 21.6345L54.9865 27.1384L50.0799 27.1801L50.0703 21.8119L55.025 21.6345Z',
    'M19.9676 32.5691L9.96194 32.5534L9.89453 27.18L19.9242 27.1487L19.9676 32.5691Z',
    'M50.0808 27.1801L50.0086 32.5275L40.0078 32.5744L40.0608 27.1541L50.0808 27.1801Z',
    'M40.0069 32.5743L39.8865 37.9999L20.0053 37.9582L19.9668 32.5691L40.0069 32.5743Z',
    'M34.9706 24.4255H25.0709L24.9746 13.5899L34.9802 13.5847L34.9706 24.4255Z'
  ];
  eyeCtx.fillStyle = '#000';
  eyeCtx.fillRect(0, 0, EW, EH);
  eyeCtx.fillStyle = '#fff';
  eyePaths.forEach(function (d) { eyeCtx.fill(new Path2D(d)); });
  eyeCv.style.mixBlendMode = 'difference';

  /* ------------------------------------------------------------------
     4. Estado e troca de cursores
  ------------------------------------------------------------------ */
  var state = 'default';

  function applyState() {
    faceCv.style.opacity  = state === 'default' ? '1' : '0';
    peaceCv.style.opacity = state === 'peace'   ? '1' : '0';
    eyeCv.style.opacity   = state === 'eye'     ? '1' : '0';
  }

  // API pública — use WillCursor.setState('peace') em qualquer página
  window.WillCursor = {
    setState: function (s) { state = s; applyState(); }
  };

  // Bindings automáticos para classes padrão (se existirem na página)
  function bindHover(selector, enterState) {
    document.querySelectorAll(selector).forEach(function (el) {
      el.addEventListener('mouseenter', function () { state = enterState; applyState(); });
      el.addEventListener('mouseleave', function () { state = 'default';  applyState(); });
    });
  }

  // Aguarda o DOM estar pronto antes de fazer os bindings
  function bindDefaults() {
    bindHover('.about',           'peace');
    bindHover('.accordion .item', 'eye');
    bindHover('img',              'eye');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindDefaults);
  } else {
    bindDefaults();
  }

  /* ------------------------------------------------------------------
     5. Mouse tracking + RAF loop
  ------------------------------------------------------------------ */
  var mx = -9999, my = -9999;
  var flx = -9999, fly = -9999;
  var plx = -9999, ply = -9999;
  var elx = -9999, ely = -9999;
  var LERP = 0.10;
  var raf = null;

  document.addEventListener('touchstart', function () {
    faceCv.style.display = 'none';
    peaceCv.style.display = 'none';
    eyeCv.style.display = 'none';
  }, { passive: true, once: true });

  document.addEventListener('mousemove', function (e) {
    mx = e.clientX; my = e.clientY;
    if (!raf) raf = requestAnimationFrame(loop);
  });
  document.addEventListener('mouseleave', function () {
    mx = -9999; my = -9999;
  });

  function loop() {
    raf = null;
    if (mx > -9000) {
      flx += (mx - flx) * LERP;
      fly += (my - fly) * LERP;
      plx += (mx - plx) * LERP;
      ply += (my - ply) * LERP;
      elx += (mx - elx) * LERP;
      ely += (my - ely) * LERP;
    }

    faceCv.style.transform  = 'translate(' + (flx - FW / 2) + 'px,' + (fly - FH / 2) + 'px)';
    peaceCv.style.transform = 'translate(' + (plx - PW / 2) + 'px,' + (ply - PH / 2) + 'px)';
    eyeCv.style.transform   = 'translate(' + (elx - EW / 2) + 'px,' + (ely - EH / 2) + 'px)';

    var moving = Math.abs(mx - flx) > 0.1 || Math.abs(my - fly) > 0.1;
    if (moving) raf = requestAnimationFrame(loop);
  }

})();