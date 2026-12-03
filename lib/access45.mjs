export const roles=['member','auditor','viewer'];
export function workspaceAccess(role,action,method){
 if(!['owner',...roles].includes(role))return false;
 if(action==='roles'||action==='admin')return role==='owner';
 if(action==='audit')return ['owner','auditor'].includes(role)&&method==='GET';
 if(role==='viewer')return method==='GET'||['logout','presence'].includes(action);
 return true;
}
export function realtimePath(path){return path==='/api/chat'?path:/^\/api\/groups\/[0-9a-f-]{36}\/snapshot$/i.test(path)?path:null;}
