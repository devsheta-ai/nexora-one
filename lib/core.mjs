import {subtasks} from './ultimate16.mjs';
import {branchTargets} from './productivity15.mjs';
import {conditionMatches} from './production.mjs';
export const modules = {notes:'Notes',tasks:'Tasks',calendar:'Calendar',wallet:'Wallet',docs:'Docs',drive:'Drive',flow:'Flow',mail:'Inbox'};
export function validate(module, data) {
 if (!Object.hasOwn(modules,module) || !data || typeof data.title !== 'string' || !data.title.trim() || data.title.length>200) throw Error('Invalid title or module');
 const clean={title:data.title.trim(),body:String(data.body||'').slice(0,50000),date:String(data.date||''),status:['done','progress'].includes(data.status)?data.status:'open'};
 if(clean.date && !/^\d{4}-\d{2}-\d{2}$/.test(clean.date)) throw Error('Invalid date');
 if(module==='wallet'){clean.amount=Number(data.amount); if(!Number.isFinite(clean.amount)||clean.amount<=0||clean.amount>1e9)throw Error('Enter a positive amount');clean.kind=data.kind==='income'?'income':'expense';}
 if(module==='flow'){if(!['tasks','wallet','notes'].includes(data.trigger)||!['calendar','tasks','mail'].includes(data.target))throw Error('Invalid workflow');clean.trigger=data.trigger;clean.target=data.target;clean.targets=Array.isArray(data.targets)&&data.targets.length?data.targets.slice(0,5):[data.target];if(clean.targets.some(t=>!['calendar','tasks','mail'].includes(t)))throw Error('Invalid workflow action');}
 if(module==='drive'){if(typeof data.file!=='string'||data.file.length>2800000||!/^data:[^,]*;base64,/.test(data.file))throw Error('Choose a file under 2 MB');clean.folder=String(data.folder||'General').slice(0,100);clean.file=data.file;clean.filename=String(data.filename||'file').slice(0,200);}
 if(module==='notes'){clean.tags=String(data.tags||'').slice(0,200);clean.pinned=data.pinned===true;}
 if(module==='tasks')clean.subtasks=subtasks(data.subtasks);
 if(module==='tasks')clean.priority=['low','normal','high'].includes(data.priority)?data.priority:'normal';
 if(module==='wallet')clean.category=String(data.category||'General').slice(0,80);
 if(module==='flow'){clean.elseTargets=Array.isArray(data.elseTargets)?data.elseTargets.slice(0,5):[];if(clean.elseTargets.some(t=>!['calendar','tasks','mail'].includes(t)))throw Error('Invalid fallback action');clean.enabled=data.enabled!==false;clean.condition=['always','high','expense','open'].includes(data.condition)?data.condition:'always';}
 return clean;
}
export function effects(rules,module,data){return rules.filter(r=>r.trigger===module&&r.enabled!==false).flatMap(r=>branchTargets(r,conditionMatches(r,data)).map(target=>({module:target,data:{title:(r.title+': '+data.title).slice(0,200),body:'Created automatically by Nexora Flow',date:data.date||'',status:'open'}})));}
export function totals(items){return items.reduce((a,r)=>{if(r.kind==='income')a.income+=Number(r.amount);else a.expense+=Number(r.amount);return a;},{income:0,expense:0});}
