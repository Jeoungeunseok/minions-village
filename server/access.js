import {randomBytes,createHash,scrypt,timingSafeEqual} from 'node:crypto'
import {promisify} from 'node:util'

const derive=promisify(scrypt)
const random=()=>randomBytes(32).toString('hex')
const digest=value=>createHash('sha256').update(value).digest('hex')
const minute=60000
export async function hashSecret(value,salt=random()){
  const key=await derive(value,salt,32,{N:32768,r:8,p:3,maxmem:64*1024*1024})
  return {salt,hash:key.toString('hex')}
}
async function matches(value,record){
  if(typeof value!=='string'||value.length>128||!record)return false
  const candidate=await hashSecret(value,record.salt)
  return timingSafeEqual(Buffer.from(candidate.hash,'hex'),Buffer.from(record.hash,'hex'))
}

// A nickname is a display choice, never proof of identity or an admin role.
export async function access(db,input,token,ip,now=Date.now()){
  const {action,name,secret,remember}=input
  const key=digest(token||'')
  const active=db.sessions[key]
  const session=active?.until>now?active:null
  const error=(message,status=400,dirty=false)=>({status,dirty,body:{error:message}})
  const ok=(body,dirty=false)=>({body,status:200,dirty})
  const list=()=>({page:'names',names:db.names})
  if(action==='session'){
    if(!session)return ok({page:'gate'})
    if(!session.name)return ok(list())
    return ok(db.names.includes(session.name)?{page:'village',name:session.name}:{page:'gate'})
  }
  if(action==='logout'){
    delete db.sessions[key]
    return {...ok({page:'gate'},!!active),cookie:'',seconds:0}
  }
  for(const map of [db.sessions,db.attempts]){
    for(const [k,v] of Object.entries(map))if(v.until<=now)delete map[k]
  }
  function issue(body,minutes){
    delete db.sessions[key]
    const cookie=random()
    db.sessions[digest(cookie)]={until:now+minutes*minute,name:body.name}
    return {...ok(body,true),cookie,seconds:body.name&&remember===true?minutes*60:null}
  }
  if(action==='gate'){
    const id=digest(ip)
    const attempts=db.attempts[id]??={count:0,until:now+15*minute}
    if(attempts.count>=10)return error('시도 횟수가 많아요. 15분 뒤 다시 시도해 주세요.',429)
    if(!await matches(secret,db.guild)){
      attempts.count++
      return error('길드 공용 암호를 확인해 주세요.',400,true)
    }
    delete db.attempts[id]
    return issue(list(),10)
  }
  if(!session)return error('입장 시간이 만료됐어요. 공용 암호를 다시 입력하세요.',401)
  if(action==='switch')return issue(list(),10)
  if(action==='enter'&&!session.name){
    if(!db.names.includes(name))return error('명단에서 본캐를 골라 주세요.')
    return issue({page:'village',name},remember===true?30*24*60:12*60)
  }
  return error('허용되지 않은 요청이에요.',403)
}
