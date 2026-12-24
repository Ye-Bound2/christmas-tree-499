import test from 'node:test';
import assert from 'node:assert/strict';
import { createPresentation } from '../src/presentation.js';

test('repeat tree for 10 seconds and scatter for 5, independent of triple taps', () => {
  let elapsed = 0, greetings = 0;
  const timers = new Set(), changes = [];
  const clock = {
    setTimeout(fn, delay) {
      const task = {fn, delay};
      timers.add(task);
      return task;
    },
    clearTimeout(task) { timers.delete(task); }
  };
  const p = createPresentation(m => changes.push([elapsed,m]), () => greetings++, clock);
  p.start();
  p.start();
  [10,200,1200,1400].forEach(p.tap);
  assert.equal(greetings,0);
  p.tap(1600);
  assert.equal(greetings,1);
  for (let i=0; i<4; i++) {
    assert.equal(timers.size,1);
    const [task] = timers;
    timers.delete(task);
    elapsed += task.delay;
    task.fn();
  }
  assert.deepEqual(changes,[[10000,'SCATTER'],[15000,'TREE'],[25000,'SCATTER'],[30000,'TREE']]);
  assert.equal(greetings,1);
  p.stop();
  assert.equal(timers.size,0);
});
