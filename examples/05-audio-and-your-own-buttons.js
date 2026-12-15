const player = document.querySelector('#player');

document.querySelector('[data-action="play"]').addEventListener('click', () => {
  if (player.paused) {
    player.play().catch(() => console.log('The browser did not allow playback'));
  } else {
    player.pause();
  }
});

document.querySelector('[data-action="back"]').addEventListener('click', () => {
  player.currentTime = 0;
});

document.querySelector('#speed').addEventListener('change', (event) => {
  player.playbackRate = Number(event.target.value);
});
