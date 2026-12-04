/* Variações sonoras e animações iniciadas pelo visitante. */
(() => {
  'use strict';
  document.querySelectorAll('[data-soundtrack-player]').forEach(select => {
    const video = document.getElementById(select.dataset.soundtrackPlayer);
    const status = document.querySelector('[data-soundtrack-status]');
    select.addEventListener('change', () => {
      const option = select.selectedOptions[0];
      const muted = video.muted;
      video.pause();
      video.querySelector('source[type="video/webm"]').src = option.dataset.webm;
      video.querySelector('source[type="video/mp4"]').src = option.dataset.mp4;
      video.poster = option.dataset.poster;
      video.load();
      video.muted = muted;
      video.setAttribute('aria-label', option.textContent);
      video.closest('figure').querySelector('h3').textContent = option.textContent;
      video.closest('figure').querySelector('figcaption span').textContent = 'Áudio original disponível';
      status.textContent = 'Versão selecionada: ' + option.textContent + ' Use o player para reproduzir.';
    });
  });
  document.querySelectorAll('[data-animation]').forEach(button => {
    const image = document.getElementById(button.getAttribute('aria-controls'));
    button.addEventListener('click', () => {
      const playing = button.getAttribute('aria-pressed') === 'true';
      image.src = playing ? button.dataset.static : button.dataset.animation;
      button.setAttribute('aria-pressed', String(!playing));
      button.textContent = playing ? 'Reproduzir animação' : 'Pausar animação';
    });
  });
})();
