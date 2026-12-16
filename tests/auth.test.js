import test from 'node:test'
import assert from 'node:assert/strict'
import {access,hashSecret} from '../server/access.js'
import {randomUUID} from 'node:crypto'
const secret=randomUUID()
const guild=await hashSecret(secret)
function create(){
  const db={guild,names:['가상길드원','연습생'],sessions:{},attempts:{}}
  return (action,token,data={},now=1000)=>access(db,{action,...data},token,'local',now)
}
test('no roster before shared password, no identity escalation',async()=>{
  const call=create()
  assert.deepEqual((await call('session','fake')).body,{page:'gate'})
  assert.equal((await call('enter',null,{name:'연습생'})).status,401)
  assert.equal((await call('gate',null,{secret:'invalid'})).status,400)
  const gate=await call('gate',null,{secret})
  assert.equal(gate.body.names.length,2)
  assert.equal((await call('enter',gate.cookie,{name:'없는이름'})).status,400)
  assert.equal((await call('enter',gate.cookie,{name:'연습생'},602000)).status,401)
})
test('select without PIN, rotate, remember, switch and revoke',async()=>{
  const call=create()
  const gate=await call('gate',null,{secret})
  const user=await call('enter',gate.cookie,{name:'연습생',remember:true})
  assert.equal(user.seconds,2592000)
  assert.equal((await call('session',gate.cookie)).body.page,'gate')
  assert.equal((await call('session',user.cookie,{},86400000)).body.name,'연습생')
  const list=await call('switch',user.cookie)
  const next=await call('enter',list.cookie,{name:'가상길드원'})
  assert.equal(next.seconds,null)
  assert.equal(next.body.name,'가상길드원')
  await call('logout',next.cookie)
  assert.equal((await call('session',next.cookie)).body.page,'gate')
})
test('rate limit and expiry',async()=>{
  const call=create()
  for(let i=0;i<10;i++)await call('gate',null,{secret:null})
  assert.equal((await call('gate',null,{secret})).status,429)
  assert.equal((await call('gate',null,{secret},902000)).status,200)
})
