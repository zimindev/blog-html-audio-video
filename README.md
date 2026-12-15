# HTML Audio and Video: Formats, Subtitles and Autoplay 🎬

![HTML Audio and Video: Formats, Subtitles and Autoplay](cover.png)

> The video and audio tags in practice: sources, poster, preload, subtitles with track, autoplay rules and own buttons.

📖 Read on the blog: [blog.zimin.dev/html-audio-and-video-players-subtitles-autoplay](https://blog.zimin.dev/html-audio-and-video-players-subtitles-autoplay/)

▶️ Live demo: [zimindev.github.io/blog-html-audio-video](https://zimindev.github.io/blog-html-audio-video/)

Hi, friends! You do not need a player library to put a video on a site. The `<video>` tag can do almost everything, you only need to know its settings.

## Video

```html
<video controls width="1280" height="720" poster="cover.webp" preload="metadata">
  <source src="movie.webm" type="video/webm">
  <source src="movie.mp4" type="video/mp4">
  <track src="movie.en.vtt" kind="captions" srclang="en" label="English" default>
  <p>Your browser cannot play the video. <a href="movie.mp4">Download it</a>.</p>
</video>
```

- `controls`: the panel with buttons. Without it the visitor cannot start the video.
- `poster`: a picture before the start.
- `preload="metadata"`: loads only the length and size. `none` loads nothing.
- `<source>`: the browser takes the first format it understands. MP4 with H.264 plays practically everywhere.

## Subtitles

The WebVTT format is a simple text file. Captions help people with hearing loss and everyone who watches without sound.

`movie.en.vtt`:

```text
WEBVTT

00:00:00.000 --> 00:00:03.000
Hi, friends!

00:00:03.500 --> 00:00:07.000
Today we are brewing coffee.
```

## Autoplay

Browsers usually allow a video to start by itself only without sound:

```html
<video autoplay muted loop playsinline src="background.mp4" aria-hidden="true"></video>
```

`playsinline` prevents an iPhone from opening it in full screen. Such a background video should be short and light, because it loads for everyone. If it moves for longer than five seconds, give people a way to stop it.

## Audio and your own buttons

In the demo the sound is created in the browser, so there is no file. The methods are the same for video:

```html
<audio id="player" controls></audio>

<div class="buttons">
  <button type="button" data-action="play">Play / pause</button>
  <button type="button" data-action="back">To the start</button>
  <label>Speed
    <select id="speed">
      <option>0.5</option>
      <option selected>1</option>
      <option>2</option>
    </select>
  </label>
</div>
```

```javascript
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
```

```css
audio { width: 100%; }

.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  margin-top: 16px;
}
```

`play()` returns a promise, because the browser may refuse. That is why we have `catch()`.

## Where to keep the video

A short clip can live on your hosting. For long videos YouTube or Vimeo is better: they select the quality for the speed of the Internet. How to embed them is in [the article about iframes](https://blog.zimin.dev/html-iframe-how-to-embed-maps-and-video-safely/).

Read more: [the video tag on MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video).

## Code examples

The demo is in `index.html` and `style.css`. All snippets from the article as separate files:

- [01-video.html](examples/01-video.html)
- [02-subtitles.txt](examples/02-subtitles.txt)
- [03-autoplay.html](examples/03-autoplay.html)
- [04-audio-and-your-own-buttons.html](examples/04-audio-and-your-own-buttons.html)
- [05-audio-and-your-own-buttons.js](examples/05-audio-and-your-own-buttons.js)
- [06-audio-and-your-own-buttons.css](examples/06-audio-and-your-own-buttons.css)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)
