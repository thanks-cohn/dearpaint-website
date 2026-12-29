import http from 'node:http';
import { worker } from './load-worker.mjs';
const server = http.createServer(async (req,res) => {
  try {
    const response = await worker.fetch(new Request('https://dearpaint.online' + req.url, {method:req.method}));
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch(error) {res.writeHead(500);res.end(String(error));}
});
server.listen(Number(process.env.PORT || 8765), '127.0.0.1', () => console.log('Local preview listening'));
