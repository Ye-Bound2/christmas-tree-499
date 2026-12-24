const tracks = import.meta.glob(['../*.wav','../*.mp3','../*.m4a','../public/music.wav'],{ eager:true, query:'?url', import:'default' });

export function setupMusic() {
  const music = document.getElementById('bgm');
  const src = Object.values(tracks)[0];
  if (!src) return null;
  document.getElementById('btn-sound').hidden = false;
  music.src = src;
  let enabled = true;
  let changed = () => {};
  function play() {
    if (!enabled || document.hidden || !music.paused) return;
    if (music.error) music.load();
    music.play().catch(() => changed());
  }
  for (const event of ['playing', 'pause', 'error']) {
    music.addEventListener(event, () => changed());
  }
  for (const event of ['touchend','click','pointerdown']) {
    document.addEventListener(event, e => {
      if (!e.target.closest('#btn-sound')) play();
    }, {capture:true, passive:true});
  }
  document.addEventListener('visibilitychange', () => document.hidden ? music.pause() : play());
  document.addEventListener('WeixinJSBridgeReady', play);
  window.addEventListener('pageshow', play);
  play();
  return {
    get isPlaying() { return !music.paused; },
    get isPendingUnlock() { return enabled && music.paused; },
    setOnChange(fn) { changed = fn; changed(); },
    toggle() {
      enabled = music.paused;
      if (enabled) play();
      else music.pause();
      changed();
    },
  };
}
