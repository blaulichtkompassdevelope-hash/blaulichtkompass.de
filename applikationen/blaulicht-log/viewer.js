const viewer = document.querySelector('dialog');
const video = viewer.querySelector('video');
const photo = viewer.querySelector('img');
if (viewer.showModal) {
  document.querySelectorAll('.gallery a, #film').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      const film = link.id === 'film';
      video.hidden = !film;
      photo.hidden = film;
      if (!film) {
        photo.src = link.href;
        photo.alt = link.querySelector('img').alt;
      }
      viewer.querySelector('strong').textContent = film ? 'Blaulicht-Log · Kurzfilm' : link.getAttribute('aria-label').replace(' vergrößern', '');
      viewer.showModal();
      if (film) video.play().catch(() => { /* Die Videosteuerung bleibt verfügbar. */ });
    });
  });
  viewer.querySelector('button').onclick = () => viewer.close();
  viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
  viewer.onclose = () => {
    video.pause();
    if (video.readyState) video.currentTime = 0;
  };
}
