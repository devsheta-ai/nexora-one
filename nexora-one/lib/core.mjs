export const modules = {notes:'Notes',tasks:'Tasks',calendar:'Calendar',wallet:'Wallet',docs:'Docs',drive:'Drive',flow:'Flow',mail:'Inbox'};
export function validate(module, data) {
 if (!Object.hasOwn(modules,module) || !data || typeof data.title !== 'string' || !data.title.trim() || data.title.length>200) throw Error('Invalid title or module');
 const clean={title:data.title.trim(),body:String(data.body||'').slice(0,50000),date:String(data.date||''),status:data.status==='done'?'done':'open'};
 if(clean.date && !/^\d{4}-\d{2}-\d{2}$/.test(clean.date)) throw Error('Invalid date');
 if(module==='wallet'){clean.amount=Number(data.amount); if(!Number.isFinite(clean.amount)||clean.amount<=0||clean.amount>1e9)throw Error('Enter a positive amount');clean.kind=data.kind==='income'?'income':'expense';}
 if(module==='flow'){if(!['tasks','wallet','notes'].includes(data.trigger)||!['calendar','tasks','mail'].includes(data.target))throw Error('Invalid workflow');clean.trigger=data.trigger;clean.target=data.target;}
 if(module==='drive'){if(typeof data.file!=='string'||data.file.length>2800000||!/^data:[^,]*;base64,/.test(data.file))throw Error('Choose a file under 2 MB');clean.file=data.file;clean.filename=String(data.filename||'file').slice(0,200);}
 return clean;
}
export function effects(rules,module,data){return rules.filter(r=>r.trigger===module).map(r=>({module:r.target,data:{title:r.title+': '+data.title,body:'Created automatically by Nexora Flow',date:data.date||'',status:'open'}}));}
export function totals(items){return items.reduce((a,r)=>{if(r.kind==='income')a.income+=Number(r.amount);else a.expense+=Number(r.amount);return a;},{income:0,expense:0});}
