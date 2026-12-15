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

// demo sound: a short melody as a WAV file made in memory
const rate = 8000, notes = [262, 330, 392, 523, 392, 330, 262], each = rate / 2;
const data = new DataView(new ArrayBuffer(44 + notes.length * each));
const text = (at, s) => [...s].forEach((c, i) => data.setUint8(at + i, c.charCodeAt(0)));
text(0, 'RIFF'); data.setUint32(4, data.byteLength - 8, true); text(8, 'WAVEfmt ');
data.setUint32(16, 16, true); data.setUint16(20, 1, true); data.setUint16(22, 1, true);
data.setUint32(24, rate, true); data.setUint32(28, rate, true);
data.setUint16(32, 1, true); data.setUint16(34, 8, true);
text(36, 'data'); data.setUint32(40, notes.length * each, true);
notes.forEach((f, n) => {
  for (let i = 0; i < each; i++) {
    const fade = 1 - i / each;
    data.setUint8(44 + n * each + i, 128 + 50 * fade * Math.sin(2 * Math.PI * f * i / rate));
  }
});
player.src = URL.createObjectURL(new Blob([data], { type: 'audio/wav' }));
