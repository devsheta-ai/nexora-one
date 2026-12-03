export function liveSource(path,onData,onFallback){
 let socket,source,closed=false,timeout,fallbackStarted=false;
 function sse(){if(closed||fallbackStarted)return;fallbackStarted=true;clearTimeout(timeout);socket?.close();if(typeof EventSource!=='function'){onFallback();return;}source=new EventSource(path.replace(/\/snapshot$/,'')+'/stream');source.onmessage=onData;source.onerror=()=>{if(closed)return;source.close();onFallback()};}
 if(typeof WebSocket==='function'){try{socket=new WebSocket((location.protocol==='https:'?'wss:':'ws:')+'//'+location.host+'/live45?path='+encodeURIComponent(path));socket.onmessage=e=>{clearTimeout(timeout);onData(e)};socket.onerror=sse;socket.onclose=sse;timeout=setTimeout(sse,5000);}catch{sse()}}else sse();
 return {close(){closed=true;clearTimeout(timeout);socket?.close();source?.close()}};
}
