const {readFileSync}=require('node:fs')
const {runInNewContext}=require('node:vm')
const assert=require('node:assert/strict')
const {sprite,looks,bodies}=runInNewContext(readFileSync(__dirname+'/../sprites.js','utf8')+';({sprite,looks,bodies})')
const frames=new Set()
let pixels=new Set(),current
const ctx={
  setTransform(){},clearRect(){pixels.clear()},
  fillRect(x,y){
    if(!/^#[0-9a-f]{6}$/i.test(this.fillStyle)||x<0||y<0||x>=40||y>=40)throw Error([current,x,y,this.fillStyle])
    pixels.add([x,y,this.fillStyle].join())
  }
}
assert.equal(looks.length,21)
assert.equal(bodies.length,3)
for(let i=0;i<looks.length;i++)for(let j=0;j<3;j++){
  current=[looks[i][0],j]
  for(const s of [0,1,-1])for(let v=0;v<32;v++){
    sprite({getContext:()=>ctx},i,s,v&1,v&2,v&4,v>>3,j)
    if(!s&&!v)frames.add([...pixels].join(';'))
  }
}
assert.equal(frames.size,63)
console.log('63 costumes · 6048 animation states')
