(function () {
  var navbar     = document.getElementById('navbar');
  var hamburger  = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobile-menu');
  var topbar     = document.querySelector('.topbar');

  if (!navbar) return;

  /* ── Ajuste de top según la topbar ── */
  function syncNavbarTop() {
    if (!topbar) return;
    var topbarH = window.scrollY > topbar.offsetHeight
      ? 0
      : topbar.offsetHeight - window.scrollY;
    navbar.style.top = Math.max(0, topbarH) + 'px';
  }

  /* ── Scroll: sombra + fondo + top sync ── */
  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    syncNavbarTop();
  }, { passive: true });

  syncNavbarTop();

  /* ── Menú hamburguesa ── */
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      var open = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── Smooth scroll a secciones ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var id = this.getAttribute('href');
      if (id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var offset = navbar.offsetHeight + 16;
      var top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
})();
