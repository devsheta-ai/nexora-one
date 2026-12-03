export const VERSION='49.0.0';
export function walletTrend(rows){return rows.filter(r=>r.module==='wallet'&&Number.isFinite(Number(r.data.amount))).slice().sort((a,b)=>String(a.data.date||'').localeCompare(String(b.data.date||''))).reduce((out,r)=>{out.push({title:r.data.title,date:r.data.date||'',balance:(out.at(-1)?.balance||0)+(r.data.kind==='income'?1:-1)*Number(r.data.amount)});return out},[]).slice(-30)}
export function flowBranches(form){return [{label:'True',actions:form.targets||[form.target]},{label:'False',actions:form.elseTargets||[]}];}
