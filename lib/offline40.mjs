const encoder=new TextEncoder(),decoder=new TextDecoder();
const aad=item=>encoder.encode(JSON.stringify([item.id,item.email,item.created]));
export function createQueueKey(){return crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);}
export async function sealItem(item,key){const {data,mutation,...meta}=item;const iv=crypto.getRandomValues(new Uint8Array(12));const ciphertext=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad(meta)},key,encoder.encode(JSON.stringify({data,mutation})));return {...meta,iv,ciphertext};}
export async function openItem(item,key){if(!item.ciphertext)return item;const {iv,ciphertext,...meta}=item;const payload=await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:aad(meta)},key,ciphertext);return {...meta,...JSON.parse(decoder.decode(payload))};}
