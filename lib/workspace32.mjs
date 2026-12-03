export const offlineModules=['notes','tasks','calendar','docs'];
export function offlineCreate(module,data){return offlineModules.includes(module)&&data&&typeof data.title==='string'&&data.title.trim().length>0&&!data.file;}
export function validOperation(id){return typeof id==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id);}
