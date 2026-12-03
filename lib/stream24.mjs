export function groupStream(signal, snapshot, {interval=2000, lifetime=25000}={}) {
  let timer, stopped=false, controller, previous, deadline=Date.now()+lifetime;
  const stop=()=>{if(stopped)return;stopped=true;clearTimeout(timer);signal?.removeEventListener('abort',stop);try{controller?.close()}catch{}};
  const stream=new ReadableStream({start(c){controller=c;signal?.addEventListener('abort',stop,{once:true});if(signal?.aborted){stop();return;}const encoder=new TextEncoder();async function tick(){if(stopped)return;try{const value=await snapshot();if(stopped)return;if(value===null){stop();return;}const json=JSON.stringify(value);if(json!==previous){c.enqueue(encoder.encode('data: '+json+'\n\n'));previous=json;}else c.enqueue(encoder.encode(': heartbeat\n\n'));if(Date.now()>=deadline){stop();return;}timer=setTimeout(tick,interval);}catch{stop();}}tick();},cancel(){stop();}});
  return new Response(stream,{headers:{'Content-Type':'text/event-stream; charset=utf-8','Cache-Control':'no-store, no-transform','X-Accel-Buffering':'no'}});
}
