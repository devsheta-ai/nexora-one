import {createServer} from 'node:http';
import next from 'next';
import ws from 'next/dist/compiled/ws/index.js';
import {realtimePath} from './lib/access45.mjs';
const dev=process.argv.includes('--dev'),port=Number(process.env.PORT||3000),host=process.env.HOSTNAME_BIND||'127.0.0.1';
const app=next({dev,hostname:host,port});await app.prepare();const handler=app.getRequestHandler();
const server=createServer((req,res)=>handler(req,res));const wss=new ws.WebSocketServer({noServer:true,maxPayload:1024});
const upgradeNext=app.getUpgradeHandler();
server.on('upgrade',async(req,socket,head)=>{
 if(!req.url?.startsWith('/live45?')){upgradeNext(req,socket,head);return;}
 try{const url=new URL(req.url,'http://localhost');const path=realtimePath(url.searchParams.get('path'));const origin=process.env.APP_ORIGIN||`http://${req.headers.host}`;
 if(!path||req.headers.origin!==origin||!req.headers.cookie||wss.clients.size>=100){socket.destroy();return;}
 const snapshot=async()=>{const response=await fetch(`http://127.0.0.1:${port}${path}`,{headers:{cookie:req.headers.cookie},signal:AbortSignal.timeout(5000)});if(!response.ok)throw Error('Access denied');return JSON.stringify(await response.json());};
 socket.setTimeout(10000,()=>socket.destroy());const first=await snapshot();socket.setTimeout(0);if(socket.destroyed)return;wss.handleUpgrade(req,socket,head,client=>{let previous=first,timer,closed=false;let alive=true;client.on('pong',()=>{alive=true});const heartbeat=setInterval(()=>{if(!alive){client.terminate();return;}alive=false;client.ping();},15000);client.on('error',()=>client.terminate());client.on('close',()=>{closed=true;clearTimeout(timer);clearInterval(heartbeat)});client.on('message',()=>client.close(1008,'Read only'));client.send(first);async function tick(){try{const value=await snapshot();if(closed)return;if(client.bufferedAmount>1048576){client.close(1013);return;}if(value!==previous){client.send(value);previous=value;}timer=setTimeout(tick,2000);}catch{client.close(1008,'Session unavailable')}}timer=setTimeout(tick,2000);});
 }catch{socket.destroy();}
});server.listen(port,host,()=>console.log(`Nexora V46 listening on http://${host}:${port}`));
