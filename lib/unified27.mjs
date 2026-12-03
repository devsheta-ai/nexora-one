import {peerEmail} from './connect25.mjs';
export function replyId(v){return typeof v==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v)?v:null}
export function unreadCount(rows,self,peer){return rows.filter(m=>peerEmail(m.recipient)===peerEmail(self)&&peerEmail(m.sender)===peerEmail(peer)&&peerEmail(peer)!==peerEmail(self)&&!m.read_at).length}
export function replyPreview(rows,id){const m=rows.find(x=>x.id===id);return typeof m?.body==='string'?m.body.slice(0,120):'Message unavailable'}
