export function createPresentation(setMode, showGreeting, clock = globalThis) {
  let timer;
  let lastTap = -Infinity;
  let taps = 0;

  function schedule(mode, delay) {
    timer = clock.setTimeout(() => {
      setMode(mode);
      if (mode === 'SCATTER') schedule('TREE', 5000);
      else schedule('SCATTER', 10000);
    }, delay);
  }

  return {
    start() {
      clock.clearTimeout(timer);
      schedule('SCATTER', 10000);
    },
    stop() {
      clock.clearTimeout(timer);
      taps = 0;
    },
    tap(now) {
      taps = now - lastTap <= 650 ? taps + 1 : 1;
      lastTap = now;
      if (taps === 3) {
        taps = 0;
        showGreeting();
      }
    },
  };
}
