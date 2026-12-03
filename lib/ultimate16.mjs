export function subtasks(value){return Array.isArray(value)?value.slice(0,30).filter(x=>x&&typeof x.title==='string'&&x.title.trim()).map(x=>({title:x.title.trim().slice(0,200),done:x.done===true})):[];}
export function previewType(file){if(typeof file!=='string')return null;const m=/^data:(text\/plain|image\/(?:png|jpeg|gif|webp));base64,([A-Za-z0-9+/=]+)$/.exec(file);return m?m[1]:null;}
export function taskProgress(items){return {done:items.filter(x=>x.done).length,total:items.length};}
