import test from 'node:test';
import assert from 'node:assert/strict';
import {giftHash,readGift} from '../src/storage/TreeShare.js';
test('中文与 emoji 祝福可以往返，排除照片',()=>{
 const data={greeting:'🎄',themeId:'pinkGold',blessing:{to:'你',lines:['平安'],sender:'VV',fireworkText:'✨'},photos:['secret']};
 assert.deepEqual(readGift(giftHash(data)),{...data,photos:[]});
 assert.equal(readGift(giftHash({...data,themeId:'__proto__'})),null);
});
test('忽略损坏的链接',()=>assert.equal(readGift('#vv=???'),null));
