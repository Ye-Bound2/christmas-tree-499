import {giftHash,treeShareUrl,readGift} from '../storage/TreeShare.js';
export class TreeShareDialog {
  constructor(getData) {
    const el=id=>document.getElementById(id);
    const dialog=el('tree-share-dialog'), status=el('tree-share-status');
    el('tree-share-close').onclick=()=>dialog.close();
    el('btn-tree-share').onclick=async()=>{
      const hash=giftHash(getData());
      const url=treeShareUrl()+hash;
      const field=document.createElement('input'), copy=document.createElement('button'), qr=document.createElement('canvas');
      field.readOnly=true; field.value=url; field.onclick=()=>field.select();
      copy.className='tool-btn'; copy.textContent='复制祝福链接';
      copy.onclick=async()=>{try{await navigator.clipboard.writeText(url);copy.textContent='已复制'}catch{field.select();status.textContent='请长按链接复制'}};
      const content=el('tree-share-content');
      content.replaceChildren();
      dialog.showModal();
      if(!readGift(hash)){status.textContent='请缩短祝福语后重试';return}
      content.append(field,copy);
      status.textContent='链接包含标题、配色和祝福。照片仅留在本机。';
      try{
        const {default:QR}=await import('qrcode');
        await QR.toCanvas(qr,url,{width:300,margin:4});
        content.prepend(qr);
      }catch{status.textContent+=' 二维码暂不可用，请复制链接。'}
    };
  }
}
