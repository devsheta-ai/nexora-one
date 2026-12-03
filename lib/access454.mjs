import {apps} from './access452.mjs';
export const operations=['view','create','edit','delete','share'];
export function validPolicy(p){return !!p&&typeof p==='object'&&!Array.isArray(p)&&Object.entries(p).every(([m,a])=>apps.includes(m)&&Array.isArray(a)&&new Set(a).size===a.length&&a.every(x=>operations.includes(x)));}
export function permitted(role,blocked,policy,module,op='view'){if(!apps.includes(module)||!operations.includes(op))return false;if(role==='owner')return true;if(!['member','auditor','viewer'].includes(role)||!Array.isArray(blocked)||blocked.includes(module))return false;if(role==='viewer'&&op!=='view')return false;const denied=policy?.[module]||[];return !denied.includes('view')&&!denied.includes(op);}
export function operation(method){return ({GET:'view',POST:'create',PUT:'edit',DELETE:'delete'})[method]||'invalid';}
