import {parentPort,workerData} from 'node:worker_threads'; import fs from 'fs'; globalThis.self=globalThis; globalThis.postMessage=m=>parentPort.postMessage(m);
const of=globalThis.fetch; globalThis.fetch=async(u,o)=>{const p=String(u); if(!p.startsWith('file://'))return of(u,o); const b=fs.readFileSync(new URL(p)); return new Response(b)};
parentPort.on('message',d=>self.onmessage({data:d})); 
await import(workerData);
