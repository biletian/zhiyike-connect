const video = document.querySelector('video');
const cover = document.getElementById('cover');
const action = document.getElementById('action');
const statusLine = document.getElementById('status');
const chapters = Array.from(document.querySelectorAll('[data-start]'));
const playlist = 'stream/index.m3u8?v=110';
let stream;
let target = 0;
let loading = false;
let failed = false;

video.addEventListener('contextmenu', event => event.preventDefault());

function retry() {
  if (failed) return;
  failed = true;
  loading = false;
  video.pause();
  video.controls = false;
  stream?.destroy();
  stream = null;
  cover.hidden = false;
  action.textContent = '重新播放';
  statusLine.textContent = '影片暂时无法加载，请检查网络后重试。';
}

function connect(start) {
  if (window.Hls?.isSupported()) {
    stream = new Hls({ startPosition: start, maxBufferLength: 14, backBufferLength: 15 });
    stream.on(Hls.Events.ERROR, (_, error) => { if (error.fatal) retry(); });
    stream.loadSource(playlist);
    stream.attachMedia(video);
  } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
    video.src = playlist;
  } else {
    statusLine.textContent = '请使用新版 Safari、Chrome 或 Edge 播放。';
    return false;
  }
  return true;
}

function playFrom(seconds) {
  target = seconds;
  if (loading) return;
  statusLine.textContent = '';
  if (!video.currentSrc || failed) {
    failed = false;
    if (!connect(seconds)) return;
  }
  loading = true;
  action.textContent = '加载中…';
  if (video.readyState >= 1) video.currentTime = target;
  video.play().catch(error => {
    if (error.name === 'AbortError' || failed) return;
    if (error.name === 'NotAllowedError') {
      loading = false;
      action.textContent = '点击播放';
      cover.hidden = false;
    } else retry();
  });
}

cover.addEventListener('click', () => playFrom(0));
chapters.forEach(button => button.addEventListener('click', () => playFrom(Number(button.dataset.start))));
video.addEventListener('loadedmetadata', () => {
  if (target > 0) video.currentTime = target;
});
video.addEventListener('playing', () => {
  loading = false;
  if (!cover.hidden) {
    const focusPlayer = document.activeElement === cover;
    cover.hidden = true;
    video.controls = true;
    if (focusPlayer) video.focus({ preventScroll: true });
  }
});
video.addEventListener('timeupdate', () => {
  const current = chapters.filter(button => Number(button.dataset.start) <= video.currentTime).pop();
  for (const button of chapters) {
    if (button === current && video.currentTime < 104) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  }
});
video.addEventListener('ended', () => {
  if (document.fullscreenElement === video) document.exitFullscreen().catch(() => {});
  else if (video.webkitDisplayingFullscreen) video.webkitExitFullscreen?.();
  video.controls = false;
  action.textContent = '再看一遍';
  cover.hidden = false;
});
video.addEventListener('error', retry);
