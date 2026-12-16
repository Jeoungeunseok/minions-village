// Loopback-only, in-memory demo. Never loads a real guild roster.
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {access,hashSecret} from './access.js'
const db={names:['가상모험가','연습생'],guild:await hashSecret('village-demo'),sessions:{},attempts:{}}
const assets={'index.html':'text/html','entry.js':'text/javascript','sprites.js':'text/javascript','village.js':'text/javascript','village.png':'image/png','style.css':'text/css'}
createServer(async(req,res)=>{
  try{
    if(req.url==='/api/access'&&req.method==='POST'){
      let raw=''
      for await(const part of req)raw+=part
      const token=req.headers.cookie?.match(/(?:^|; )demo=([a-f0-9]+)/)?.[1]
      const r=await access(db,JSON.parse(raw),token,'local')
      if(r.cookie!==undefined)res.setHeader('Set-Cookie','demo='+r.cookie+'; Path=/; HttpOnly; SameSite=Lax'+(r.seconds==null?'':'; Max-Age='+r.seconds))
      res.writeHead(r.status,{'Content-Type':'application/json'})
      return res.end(JSON.stringify(r.body))
    }
    const name=req.url==='/'?'index.html':req.url.slice(1)
    if(!Object.hasOwn(assets,name))return res.writeHead(404).end()
    res.setHeader('Content-Type',assets[name])
    res.end(await readFile(new URL('../'+name,import.meta.url)))
  }catch{res.writeHead(400).end()}
}).listen(18732,'127.0.0.1')
