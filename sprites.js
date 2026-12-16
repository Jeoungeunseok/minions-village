const palette = {
  '#':'080708', y:'ffc400', o:'eba600', l:'ffda42', s:'cc8010',
  b:'1b558a', d:'123456', B:'2772ab', n:'0c2035', t:'252329',
  g:'858587', G:'bdbdbd', w:'ffffff', v:'e2e2e2', a:'49474c',
  r:'732126', p:'d54c47', h:'746022', c:'814221'
}
const short = [
'.......########.......',
'.....##ooyyyyoo##.....',
'....#oyyylllllyyy#....',
'...#oyyyyyyyyyyyyy#...',
'..#oyooggggggggooyo#..',
'..#yogGGGGggGGGGgoy#..',
'..#tgGwwwwGGwwwwGgt#..',
'..#tgwwhhwggwccwwgt#..',
'..#agww##wggw##wwga#..',
'..#tgGwwwwggwwwwGgt#..',
'..#oygGvvGggGvvGgyo#..',
'..#yyyggggyyggggyyy#..',
'..#ByyrwwwwwvrryyyB#..',
'..#oByyrrrpppryyyBo#..',
'.#oy#t#oyrrryyo#t#yo#.',
'.#y#ttt#BBBBBB#ttt#y#.',
'.#y#taa#bbbbbb#aat#y#.',
'.#oy###bddddddb###yo#.',
'..##BbbbddnnddbbbB##..',
'...#dbbbbddddbbbbd#...',
'....#dbbbbbbbbbbd#....',
'.....##dddddddd##.....',
'.......#tt##tt#.......',
'......####..####......'
]
const tall = [
'.....#...#..#......',
'......#..#.#.......',
'.......#.#.#.......',
'........###........',
'......#######......',
'.....#oyyylly#.....',
'....#oyyyyyyyy#....',
'...#oyygggggggggg..',
'...#oygGGGGggGGGGg.',
'...#tgGoyyyGGyyyoGg',
'...#tgyyyyyggyyyyyg',
'...#agoooooggooooog',
'...#tgww##wggw##wwg',
'...#ogGvvvGggGvvvGg',
'...#oygggggyyggggg.',
'...#oyyyyyyyyyyy#..',
'...#oyyyyyyyyyyy#..',
'...#oyyyyyyyyyry#..',
'...#oyyyyrrrrryy#..',
'...#oyyyyyyyyyyy#..',
'...#BoyyyyyyyyyB#..',
'..#oyBByyyyyyyByy#.',
'.#oy#oBbBBBBBb#yo#.',
'.#oy#yobbbbbb#t#yy#',
'.#y#oyoBbbbd#tat#o#',
'.#y#oyobddd#tttt##.',
'.#o#BBBbddddb###...',
'####dbbbbbbbbbbd#..',
'#tt##dbbbbbbbbd#...',
'#ta#.#dddddddd#....',
'.##...#tt###tt#....',
'.....####..#####...'
]

// One-eyed base traced on the same grid as the two companion sprites.
const single = [
'......######......',
'....##oooooo##....',
'...#oyyyyyyyyo#...',
'..#yyyyyyyyyyyy#..',
'..#ygggggggyyyy#..',
'..#gGvvvvvGgyyy#..',
'..#gGwwwwwGgttt#..',
'..tgGww##wGgttt#..',
'..#gGww##wGgyyy#..',
'..#gGwwwwwGgyyy#..',
'..#ygggggggryyy#..',
'..#yyyrrrppoyyy#..',
'..#ByyyrrryyyyB#..',
'.#oyBBByyyyBBByo#.',
'#tt#ybbbbbbbby#tt#',
'#ta#ybddddddby#at#',
'.###BbdddddbbB###.',
'...#dbbbbbbbbd#...',
'....#dddddddd#....',
'.....##t##t##.....',
'.....#tt#.#t#.....',
'....#####.####....'
]
const looks = [
  ['화염술사',single], ['빙결술사',tall], ['전격술사',single],
  ['전사',short], ['궁수',tall], ['힐러',short], ['음유시인',single],
  ['격투가',short], ['도적',tall], ['성기사',short]
]
Object.assign(palette,{
  R:'ff3924', F:'ff7529', D:'990e27', K:'390f27', Y:'ffbd28', L:'fff389',
  V:'9241ea', P:'ce8bff', U:'542393', T:'301355',
  I:'a5faff', J:'52c6ff', A:'2680c9', N:'143665',
  M:'35b956', H:'146344', E:'89e45f', S:'3e2651', X:'16162b',
  W:'fffdf4', C:'ccdffa', f:'7e99c7', z:'ab5825', m:'71361f'
})
const wizard=[
 '............######.....',
 '..........##FFRRRR##...',
 '.........#FFRRRDDDDR#..',
 '........#FRRRDD###DD#..',
 '.......#FRRRDD#...#D#..',
 '......#FRRRRDD#....Y...',
 '......#RRRRRDD#...YLY..',
 '.....#RRRRRRRDD#...Y...',
 '.....#KKLYKKKKK#.......',
 '....#KKYLLYKKKKK#......',
 '..##YRRRYYRRRRRRY##....',
 '.#FFRRRRRRRRRRRRRRF#...',
 '#DDDDDDDDDDDDDDDDDDD#..',
 '.###################...'
]
const cape=[
 '.......############.......',
 '.....##RRRRRRRRRRRR##.....',
 '....#RRDDDDDDDDDDDDRR#....',
 '....#RDDDDDDDDDDDDDDR#....',
 '...#RRDDDDDDDDDDDDDDRR#...',
 '...#RDDDDDDDDDDDDDDDDR#...',
 '..#RRDDDDDDDDDDDDDDDDRR#..',
 '.#RRDDDDDDDDDDDDDDDDDDRR#.',
 '#RRDDDDDDDDDDDDDDDDDDDDRR#',
 '#YYYYDDDDDDDDDDDDDDDDYYYY#',
 '.####YYYYYYYYYYYYYYYY####.',
 '.....################.....'
]
const hood=[
 '......#######......',
 '....##MMMMMMM##....',
 '...#MEEMMMMMMMH#...',
 '..#MEMMMMMMMMMHH#..',
 '.#MEMMHHHHHHHMMHH#.',
 '.#MMHH#######HHMH#.',
 '#MMH#.........#HHH#',
 '#MH#...........#HH#',
 '#MH#............#H#',
 '#MH#............#H#',
 '#MH#............#H#',
 '#MH#............#H#',
 '#MH#............#H#',
 '#MMH#..........#HH#',
 '.#MH#..........#H#.',
 '.#MMH#........#HH#.',
 '..#MMHH#....#HHH#..',
 '...#MMMH####HHH#...',
 '....#HHHMMMMHH#....',
 '.....#########.....'
]
const wing=[
 'W#.......','WW#......','WWW##....','WCWWW##..',
 '.WWWCWW#.', '.CWCCWWW#','..WWWWCC#','..CWWWWW#','...fCCCW#','....fWWW#','.....fff#'
]
const helm=[
 '......########......',
 '....##GGGwwGGG##....',
 '...#GwwGGvvGGGGg#...',
 '..#GwGGggwwggGGgg#..',
 '.#GwGGggGwwGggGGgg#.',
 '.#GGGGggGvvGggGGgg#.',
 '#vvvvvvvGwwGvvvvvvv#',
 '#gGggggggGGggggggGg#',
 '#gg##############gg#',
 '#Gg#............#Gg#',
 '#Gg#............#Gg#',
 '#gg#............#gg#',
 '.#g#............#g#.',
 '.##..............##.'
]
const armor=[
 '..####..........####..',
 '.#vwGG##......##GGwv#.',
 '#vwGGggg######gggGGwv#',
 '#GGgggvvvvvvvvvvgggGG#',
 '.####GwwwGGGGwwwG####.',
 '....#gGGGgvvgGGGg#....',
 '....#ggggGwwGgggg#....',
 '....#GGGGgvvgGGGG#....',
 '.....#gggggggggg#.....',
 '......##########......'
]
const purple={R:'V',D:'U',F:'P',K:'T',Y:'I',L:'w'}
const gold={G:'Y',g:'s',v:'L',w:'W'}
const night={M:'t',H:'X',E:'a'}

// All sprites share a 40px frame. Accessories move with the torso, feet alternate.
function sprite(canvas,index,step=0,held=false,flip=false,blink=false,phase=0){
  const [job,base]=looks[index]
  const ctx=canvas.getContext('2d')
  ctx.setTransform(flip?-1:1,0,0,1,flip?40:0,0)
  ctx.clearRect(0,0,40,40)
  const lift=Math.abs(step)
  const top=39-base.length-lift
  const left=20-Math.floor(base[0].length/2)
  function draw(rows,x,y,tint={},mirror=false){
    rows.forEach((row,j)=>{
      for(let i=0;i<row.length;i++){
        const key=row[i]
        if(key==='.')continue
        ctx.fillStyle='#'+palette[tint[key]||key]
        ctx.fillRect(x+(mirror?row.length-1-i:i),y+j,1,1)
      }
    })
  }
  const at=(rows,x,y,tint,mirror)=>draw(rows,20+x,top+y,tint,mirror)
  const pulse=phase%2
  if(job==='화염술사'||job==='전격술사')at(cape,-13,9,index===2?purple:{})
  if(job==='성기사')at(cape,-13,11,{R:'W',D:'C'})
  if(job==='빙결술사')at(cape,-13,18,{R:'J',D:'A',Y:'I'})
  if(job==='힐러'){
    at(wing,-19,9-pulse)
    at(wing,10,9-pulse,{},true)
  }
  const legs=base===single?3:2
  const crop=base===tall?4:0 // Tuck the hair inside the hood.
  draw(base.slice(crop,-legs),left,top+crop)
  const feet=base.slice(-legs)
  const half=Math.floor(base[0].length/2)
  for(const side of [-1,1]){
    const parts=feet.map(row=>side<0?row.slice(0,half):row.slice(half))
    const kick=held?side:0
    draw(parts,(side<0?left:20)+kick,39-legs-lift+(step===side?-1:0))
  }
  if(blink){
    if(base===single)at(['wwwww','#####','wwwww'],-4,6)
    else if(base===short)at(['wwww..wwww','####..####'],-4,7)
    else at(['oooo.oooo','####g####'],-2,11)
  }
  switch(job){
    case '화염술사':
    case '전격술사':
      at(wizard,-11,-10,index===2?purple:{})
      at(['DD.......DD','.RR.YYY.RR.','..DYLLLYD..','....YYY....'],-5,12,index===2?purple:{})
      if(index===0){
        at(['...D.....','...RD....','..DRF.D..','D.RRF.RD.','DRFYRFRD.','DRFYYYRD.','.RFYLYF..','..FLLY...','...YY....'],9,5-pulse)
        at(['Y....F','...L..'],10,2-phase)
      }else{
        at(['....TYYT','...TLYT.','..TLYT..','.TLYYYYT','TYYYYYT.','TTTLYT..','..TYT...','.TYT....','.T......'],10,4-pulse)
        at(['.P.','PwP','.P.'],-15,6+phase)
      }
      break
    case '빙결술사':
      at(hood,-9,2,{M:'J',E:'I',H:'A'})
      at(['#IJJAAAAAAJJI#','#IJJJIIIIJJJI#','#AJJJJWWJJJJA#','#AJJJWIIWJJJA#','#AJJWJWWJWJJA#','#AJJJJIIJJJJA#','#AIIIIWWIIIIA#','##############'],-6,22)
      for(const [x,y] of [[-4,0],[10,11-pulse]]){
        at(['J..W..J','.W.I.W.','..WIW..','WIIWIIW','..WIW..','.W.I.W.','J..W..J'],x,y)
      }
      break
    case '전사':
    case '성기사':
      if(job==='전사')at(['...######','..#FRRRRD#','.#FRDD###','#RDD##...','#DD#.....'], -3,-8)
      else at(['Y...Y...Y','LY.YLY.YL','YLYLYLYLY','YYYYYYYYY'],-4,-8)
      at(helm,-10,-4,index===9?gold:{})
      at(armor,-11,13,index===9?gold:{})
      if(job==='성기사'){
        at(['..W..','..W..','WWWWW','..W..','..W..'],-2,16)
        at(['.Y.','YRY','.Y.'],-1,0)
      }
      break
    case '궁수':
      at(hood,-9,2)
      at(['##.......','#WW#.....','#WLW#....','.#WLWW#..','.#WWLW#..','..##WLW#.','....##Y#.','......YY.','.......Y.'],-14,0)
      at(['HHH......HHH','.MMHHHHHHMM.','..EEYYYYEE..','....YLLY....'],-5,20)
      at(['.mY#','mY#','Y#','Y#','m#'],-1,24)
      break
    case '힐러':
      at(['....##########....','..##WWWWWWWWWW##..','.#WWWWWWMMWWWWWW#.','#WWWWWWMMMMWWWWWW#','#WWWWWWWMMWWWWWWW#','#WCCCCCCCCCCCCCCW#','#CW############WC#', '#CW#..........#WC#','#CW#..........#WC#','#CW#..........#WC#','#CW#..........#WC#','#CW#..........#WC#','#CW#..........#WC#','#CW#..........#WC#','#CWW..........WWC#'],-9,-2)
      at(['#CWWWWWWWWWWC#','#WWCCWWWWCCWW#','#WWWWCMMCWWWW#','#WWWMMMMMMWWW#','#WWWWWMMWWWWW#','#WWWWWMMWWWWW#','#CCCCCCCCCCCC#'],-7,15)
      at(['.YYYYYY.','Y......Y','.YYYYYY.'],-4,-6-pulse)
      break
    case '음유시인':
      at(['.......###.....','....###DDD###..','..##FFRRRRRDD#.','.#FFRRRRRRRRDD#','#FRRRRRRRRRDDD#','#RRRRRRRRDDYYD#','.##DDDDDDDYLY#.','...##########..'],-8,-4)
      at(['.............##','............#Ym#','...........#Ym#','...####...#Ym#','..#YLLY###Ym#','.#YYLYYYmYm#','#YYLmmmYmY#','#YYLmmmYY#','#YLYYYYYY#','.#YYYYYY#','..######'],-6,10)
      at(['.MMMM','.M..M','.M.MM','MM.MM','MM...'],10,4-phase)
      break
    case '격투가':
      at(['.################.','#FRRRRRRRRRRRRRRD#','#RRRRRRWWWWRRRRRD#','#DDDDDDDRRDDDDDDD#'],-9,0)
      at(['..DDDRR#','.DRR###.','DRD#....','DRRRR#..','..#DDR#.'], -15,3)
      for(const side of [-1,1]){
        at(['..####..','.#FFRR#.','#FFRRRD#','#FRRRRD#','#RRRRDD#','.#DDDD#.','.#WWWW#.','..####..'],side<0?-13:5,11+step*side,{},side>0)
      }
      break
    case '도적':
      at(hood,-9,2,night)
      at(['##############','#taattttttaat#','#tttttttttttt#','#XXXttttttXXX#','.##XXXXXXXX##.','...########...'],-6,14)
      at(['#DDRRRRRRRDD#','.##DDDDDDD##.','...#######...'],-6,20)
      at(['....#DDRR#','..##RRDD#','#RRDD##..','RDD#.....'],6,18-pulse)
      break
  }
}
