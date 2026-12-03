export function typingActive(value){if(typeof value!=='boolean')throw Error('Invalid typing status');return value;}
export function groupSnapshot(messages,typing){return {messages,typing:typing.map(x=>x.email)};}
