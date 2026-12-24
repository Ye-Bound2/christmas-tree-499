import { THEMES } from '../config/themes.js';
export const MAX_SHARE_PHOTOS = 25;
export const treeShareUrl = () => location.href.split(/[?#]/)[0];
export function giftHash({ greeting, blessing, themeId }) {
  const data = [greeting, themeId, blessing.to, blessing.lines, blessing.sender || '', blessing.fireworkText || ''];
  return '#vv=' + btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(data))));
}
export function readGift(hash) {
  if (!hash.startsWith('#vv=') || hash.length > 12000) return null;
  try {
    const bytes = Uint8Array.from(atob(hash.slice(4)), ch => ch.charCodeAt(0));
    const [greeting,themeId,to,lines,sender,fireworkText] = JSON.parse(new TextDecoder().decode(bytes));
    if (!Object.hasOwn(THEMES,themeId) || !Array.isArray(lines) || lines.length>40 ||
        ![greeting,to,sender,fireworkText,...lines].every(s=>typeof s==='string' && s.length<=500)) return null;
    return {greeting,themeId,blessing:{to,lines,sender,fireworkText},photos:[]};
  } catch { return null; }
}
