// Each row is one pixel high. Uppercase and lowercase are distinct palette keys.
const looks = [
  ['마법사','#4e50bc','#29275b','#92ceff','#5680cd'],
  ['음유시인','#ed5253','#9e263c','#ffbd73','#c05832'],
  ['궁수','#55b960','#23644c','#ffdf78','#de903d'],
  ['고양이','#76507e','#453250','#a77a6c','#693c46'],
  ['사제','#fffbec','#a7a2d9','#e9b9fc','#9961bc'],
  ['모험가','#24bdb5','#126886','#ff9f9c','#ba4c63'],
  ['마법사','#b95ede','#632897','#fff1da','#de9f95'],
  ['고양이','#ffa53e','#ae532d','#ffdf80','#eb862b'],
  ['음유시인','#3078d5','#213485','#95f5e9','#2ba3ac'],
  ['궁수','#d5698e','#923964','#ffede2','#be8895']
]
const face=[
 '....########....','..##hhhhhhhh##..','.#hhHHHHHHHHhh#.',
 '.#hHHwwHHHwwHHh#','.#hHHHHHHHHHHHh#','.#hHHHHHhHHHHHh#',
 '.#hHHhhsshhHHHh#','.#hHhssffffhhHh#','.#hhffeffefffhh#',
 '.#hhffeffefffhh#','.#hHfppffffppHh#','..#hhfffsfffhh#.','...##hhhhhhh##..'
]
const hats={
 마법사:['...........#####','........###CCCd#','.......#CCCCdd#.','......#CwCCdd#..','.....#CCCCCdd#..','....#CCCCgggdd#.','..##gggggyyygd##','##CCCCCCCCCCCCCd##','#dddddddddddddddd#','..##############'],
 음유시인:['.............##','............#w#','.....######ww#','...##CCCCCyw#','..#CwwCCCCygd#','.#CCCCCCCCddd#','.#ddddddgggd#','..##########'],
 궁수:['..........##','......####w#','....##CCCww#','...#CCCCyw#','..#CCCCygCC#','.#CCCddddddd##','##ddddgggddddd##','################'],
 고양이:['.##..........##.','.#d#........#d#.','.#Cp########pC#.','.#CppCCCCCCppC#.','.#CCCCwCCCCCCd#.','#dCCgggddgggCCd#','#dCgYyYggYyYgCd#','.##ggggddgggg##.'],
 사제:['......####......','....##CggC##....','...#CCggggCC#...','..#CCCCggCCCC#..','.#CCddddddddCC#.','.#ddggggggggdd#.','..############..'],
 모험가:['.....##...##','.....#h###h#','....##HHHHhh#','...#hHHwwHHHh#','..#HHHHHHHHHHh#','..#ddddgggdddd#','..#CCCCgygCCCd#','...###########']
}
const coat=['..########..','.#CCgwygCC#.','#dCCdggdCCd#','#dCdCwwCdCd#','#ddCgyygCdd#','#dCCdwwdCCd#','#gggggggggg#','############']
function sprite(canvas,index,step=0,held=false,flip=false,blink=false){
  const ctx=canvas.getContext('2d')
  const [kind,C,d,H,h]=looks[index]
  const colors={'#':'#251933',C,d,H,h,w:'#fffdf5',g:'#efa52b',y:'#fff58d',Y:'#82511f',s:'#eb955f',f:'#ffe0ba',p:'#ff9a89',e:blink?'#ffe0ba':'#271933'}
  ctx.setTransform(flip?-1:1,0,0,1,flip?32:0,0)
  ctx.clearRect(0,0,32,32)
  function stamp(rows,x,y){
    rows.forEach((row,j)=>[...row].forEach((key,i)=>{
      if(colors[key]){ctx.fillStyle=colors[key];ctx.fillRect(x+i,y+j,1,1)}
    }))
  }
  const bob=step===0?0:1
  for(const side of [-1,1]){
    stamp(['####','#hh#','#dd##','#####'],14+side*(held?5:3)+step,28-(side*step>0?2:0))
    stamp(['.###.','#CCC#','#dCd#','#ddd#','#fff#','.###.'],14+side*(held?8:6),held?18+step*side:21-bob+step*side)
  }
  stamp(coat,10,21-bob)
  stamp(face,8,9-bob)
  const hat=hats[kind]
  stamp(hat,kind==='마법사'?7:8,(kind==='마법사'?12:13)-hat.length-bob)
  if(blink)stamp(['##..##'],13,18-bob)
}
