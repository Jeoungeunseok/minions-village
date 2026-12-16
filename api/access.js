import {get,put,BlobPreconditionFailedError} from '@vercel/blob'
import {access} from '../server/access.js'

const file='guild-v1.json'
const cookie='__Host-village'
export default async function handler(req,res){
  res.setHeader('Cache-Control','private, no-store')
  const fail=(status,error)=>res.status(status).json({error})
  if(req.method!=='POST')return fail(405,'POST 요청만 가능해요.')
  if(req.headers.origin!=='https://'+req.headers.host ||
    req.headers['x-village']!=='1' ||
    req.headers['content-type']?.split(';')[0]!=='application/json')
    return fail(403,'사이트에서 다시 열어 주세요.')
  if(!req.body || typeof req.body!=='object'||JSON.stringify(req.body).length>1024)
    return fail(400,'입력값을 확인해 주세요.')
  const token=req.cookies?.[cookie]
  const ip=req.headers['x-real-ip']||req.socket?.remoteAddress||'unknown'
  if(!token && req.body.action==='session')return res.json({page:'gate'})
  try{
    const result=await get(file,{access:'private',useCache:false})
    if(!result?.stream)return fail(503,'길드 명단이 준비되지 않았어요.')
    const state=await new Response(result.stream).json()
    const reply=await access(state,req.body,token,ip)
    if(reply.dirty){
      await put(file,JSON.stringify(state),{
        access:'private',allowOverwrite:true,ifMatch:result.blob.etag,
        contentType:'application/json',addRandomSuffix:false
      })
    }
    if(reply.cookie!==undefined){
      const age=reply.seconds==null?'':'; Max-Age='+reply.seconds
      res.setHeader('Set-Cookie',cookie+'='+reply.cookie+'; Path=/; HttpOnly; Secure; SameSite=Lax'+age)
    }
    return res.status(reply.status).json(reply.body)
  }catch(error){
    if(error instanceof BlobPreconditionFailedError)
      return fail(409,'동시에 변경된 내용이 있어요. 다시 시도해 주세요.')
    console.error('Storage request failed',error.name)
    return fail(503,'잠시 뒤 다시 시도해 주세요.')
  }
}
