import {peerEmail} from './connect25.mjs';
export function canEditMessage(message,self){return Boolean(peerEmail(self)&&peerEmail(message?.sender)===peerEmail(self));}
export function searchMessages(messages,query){const q=query.trim().toLowerCase();return messages.filter(m=>typeof m.body==='string'&&m.body.toLowerCase().includes(q));}
