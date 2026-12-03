import {offlineModules,validOperation} from './workspace32.mjs';
export function validMutation(x){return !!x&&validOperation(x.operationId)&&validOperation(x.id)&&['PUT','DELETE'].includes(x.method)&&offlineModules.includes(x.module)&&x.base&&typeof x.base==='object'&&!Array.isArray(x.base)&&(x.method==='DELETE'||(x.data&&typeof x.data.title==='string'&&x.data.title.trim().length>0));}
export function canonical(x){if(Array.isArray(x))return '['+x.map(canonical).join(',')+']';if(x&&typeof x==='object')return '{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+canonical(x[k])).join(',')+'}';return JSON.stringify(x);}
export function sameRecord(a,b){return canonical(a)===canonical(b);}
