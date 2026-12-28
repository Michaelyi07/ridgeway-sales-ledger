import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
const files=new Map([['/',['reference/index.html','text/html']],['/inputs/sales.json',['inputs/sales.json','application/json']]])
const server=createServer(async(req,res)=>{
  const route=files.get(req.url)
  if(req.method!=='GET'||!route){res.writeHead(404);res.end();return}
  try{
    const body=await readFile(new URL(route[0],import.meta.url))
    res.writeHead(200,{'Content-Type':route[1]+'; charset=utf-8','Cache-Control':'no-store'})
    res.end(body)
  }catch{res.writeHead(500);res.end('Local file unavailable')}
})
server.requestTimeout=10000
server.listen(0,'127.0.0.1',()=>console.log('http://127.0.0.1:'+server.address().port+'/'))