/* ═══════════════════════════════════════════════════
   VIDEO FADE SYSTEM — requestAnimationFrame puro
   Sin transiciones CSS en opacity para control total
   ═══════════════════════════════════════════════════ */
(function () {
  var video = document.getElementById('hero-video');
  if (!video) return;

  var fadeFrameId  = null;
  var fadingOutRef = false;

  function cancelFade() {
    if (fadeFrameId !== null) {
      cancelAnimationFrame(fadeFrameId);
      fadeFrameId = null;
    }
  }

  /* Interpolación lineal de opacity en `duration` ms */
  function fadeTo(target, duration, onDone) {
    cancelFade();
    var start   = parseFloat(video.style.opacity) || 0;
    var t0      = performance.now();

    function step(now) {
      var p = Math.min((now - t0) / duration, 1);
      video.style.opacity = start + (target - start) * p;

      if (p < 1) {
        fadeFrameId = requestAnimationFrame(step);
      } else {
        fadeFrameId = null;
        if (onDone) onDone();
      }
    }

    fadeFrameId = requestAnimationFrame(step);
  }

  function fadeIn()  { fadingOutRef = false; fadeTo(1, 250); }
  function fadeOut(cb) { fadingOutRef = true; fadeTo(0, 250, cb); }

  /* Estado inicial: invisible */
  video.style.opacity = '0';

  /* Fade in al estar listo para reproducir */
  video.addEventListener('canplay', function handler() {
    video.removeEventListener('canplay', handler);
    fadeIn();
  });

  /* Detecta 0.55s antes del final → inicia fade out */
  video.addEventListener('timeupdate', function () {
    if (!fadingOutRef && video.duration && (video.duration - video.currentTime) <= 0.55) {
      fadeOut();
    }
  });

  /* Al terminar: reset, espera 100ms, reproduce y fade in */
  video.addEventListener('ended', function () {
    cancelFade();
    video.style.opacity = '0';
    fadingOutRef = false;
    setTimeout(function () {
      video.currentTime = 0;
      var playPromise = video.play();
      if (playPromise) {
        playPromise.then(fadeIn).catch(function () {});
      } else {
        fadeIn();
      }
    }, 100);
  });

  /* Arranque */
  var playPromise = video.play();
  if (playPromise) {
    playPromise.catch(function () {
      /* Autoplay bloqueado: mostrar video estático sin fade */
      video.style.opacity = '1';
    });
  }
})();


/* ═══════════════════════════════════════════════════
   SCROLL ANIMATIONS — IntersectionObserver
   Clase "visible" activa la transición de entrada
   ═══════════════════════════════════════════════════ */
(function () {
  if (!('IntersectionObserver' in window)) {
    /* Fallback: muestra todo si no hay soporte */
    document.querySelectorAll('[data-animate]').forEach(function (el) {
      el.classList.add('visible');
    });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -36px 0px'
  });

  document.querySelectorAll('[data-animate]').forEach(function (el) {
    observer.observe(el);
  });
})();
