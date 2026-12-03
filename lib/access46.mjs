import {routeModules} from './access452.mjs';
import {operation} from './access454.mjs';
// Map semantic operations rather than relying exclusively on HTTP verbs.
export function routeChecks(action,id,sub,method,body={}) {
 let op=operation(method);
 if(action==='shares'&&method!=='GET')op='share';
 if(action==='chat'&&id==='read'&&method==='POST')op='edit';
 if(action==='groups'&&sub==='members'&&method==='POST')op='edit';
 if(action==='groups'&&sub==='typing'&&method==='POST')op='view';
 if(action==='presence'&&method==='POST')op='view';
 if(action==='drafts'&&method==='PUT')return routeModules(action,id).flatMap(m=>[[m,'create'],[m,'edit']]);
 return routeModules(action,id).map(m=>[m,op]);
}
