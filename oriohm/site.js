const header = document.getElementById('header');
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelectorAll('.nav a');
    const heroVideo = document.getElementById('hero-video');
    const videoToggle = document.getElementById('video-toggle');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = lightbox.querySelector('.lightbox-image');
    const lightboxClose = lightbox.querySelector('.lightbox-close');
    let lastFocused = null;

    function updateHeader() {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }

    function closeMenu() {
      header.classList.remove('menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menu');
    }

    menuToggle.addEventListener('click', () => {
      const open = header.classList.toggle('menu-open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });

    navLinks.forEach((link) => link.addEventListener('click', closeMenu));
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();

    function syncVideoToggle() {
      videoToggle.textContent = heroVideo.paused ? 'Reproduzir vídeo' : 'Pausar vídeo';
      videoToggle.setAttribute('aria-pressed', String(heroVideo.paused));
    }
    heroVideo.addEventListener('play', syncVideoToggle);
    heroVideo.addEventListener('pause', syncVideoToggle);
    videoToggle.addEventListener('click', async () => {
      if (heroVideo.paused) {
        try { await heroVideo.play(); } catch { syncVideoToggle(); }
      } else {
        heroVideo.pause();
      }
    });
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      heroVideo.play().catch(syncVideoToggle);
    }
    syncVideoToggle();

    document.querySelectorAll('.gallery-item').forEach((item) => {
      item.addEventListener('click', () => {
        lastFocused = item;
        lightboxImage.alt = item.querySelector('img').alt;
        lightboxImage.src = item.dataset.image;
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        lightboxClose.focus();
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      lightboxImage.removeAttribute('src');
      document.body.classList.remove('modal-open');
      if (lastFocused) lastFocused.focus();
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Tab' && lightbox.classList.contains('open')) {
        event.preventDefault();
        lightboxClose.focus();
      }
      if (event.key === 'Escape') {
        if (header.classList.contains('menu-open')) menuToggle.focus();
        closeMenu();
        if (lightbox.classList.contains('open')) closeLightbox();
      }
    });

    document.getElementById('year').textContent = new Date().getFullYear();
