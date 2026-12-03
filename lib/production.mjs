export function conditionMatches(rule,data){const c=rule.condition||'always';return c==='always'||(c==='high'&&data.priority==='high')||(c==='expense'&&data.kind==='expense')||(c==='open'&&data.status==='open');}
export function swapWidgets(order,a,b){if(!order.includes(a)||!order.includes(b))return order;return order.map(x=>x===a?b:x===b?a:x);}
export function nextMonth(date){const [y,m,d]=date.split('-').map(Number);const last=new Date(Date.UTC(y,m+1,0)).getUTCDate();return new Date(Date.UTC(y,m,Math.min(d,last))).toISOString().slice(0,10);}
