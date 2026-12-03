export function presenceAllowed(self,peer,contacts){return typeof peer==='string'&&peer.length<=254&&peer!==self&&contacts.includes(peer)}
export function presenceLabel(last,now=Date.now()){const t=Date.parse(last);return Number.isFinite(t)&&t<=now&&now-t<=90000?'Online recently':'Offline'}
export function validCursor(value){return typeof value==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)}
