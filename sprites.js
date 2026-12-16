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
// Keep the first ten indices stable for profiles saved by the original village.
const bodies=[single,short,tall]
const bodyNames=['스튜어트','밥','케빈']
const families={warrior:'전사',archer:'궁수',mage:'마법사',healer:'힐러',bard:'음유시인',thief:'도적'}
// Name, suggested body, class family, official class page number.
const looks=[
  ['화염술사',single,'mage',4],['빙결술사',tall,'mage',5],['전격술사',single,'mage',2],
  ['전사',short,'warrior',3],['궁수',tall,'archer',2],['힐러',short,'healer',3],
  ['음유시인',single,'bard',2],['격투가',short,'thief',3],['도적',tall,'thief',2],
  ['기사',short,'warrior',2],['대검전사',tall,'warrior',4],['검술사',single,'warrior',5],
  ['석궁사수',short,'archer',3],['장궁병',tall,'archer',4],['마법사',single,'mage',3],
  ['암흑술사',tall,'healer',2],['사제',single,'healer',4],['수도사',short,'healer',5],
  ['댄서',short,'bard',3],['악사',tall,'bard',4],['듀얼블레이드',single,'thief',4]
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
// All sprites share a 40px frame. Accessories move with the torso, feet alternate.
function sprite(canvas,index,step=0,held=false,flip=false,blink=false,phase=0,body){
  const [job,defaultBase]=looks[index]
  const base=bodies[body]||defaultBase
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
  // Anchor hats at the top of the goggles and clothes just above the feet.
  const eye=base===tall?7:4
  const chest=base.length-10
  function hat(rows,x,tint){at(rows,x,Math.max(-top,eye-rows.length),tint)}
  function wear(rows,x,dy=0,tint){at(rows,x,chest+dy,tint)}
  function cloak(main,shade,trim){
    wear(cape,-13,-3,{R:main,D:shade,Y:trim})
  }
  if(job==='기사')cloak('Y','z','L')
  if(job==='화염술사')cloak('D','K','R')
  if(job==='전격술사')cloak('U','T','J')
  if(job==='빙결술사')cloak('W','C','I')
  if(job==='암흑술사')cloak('T','X','s')
  if(job==='댄서')cloak('R','D','Y')
  if(job==='힐러'){
    const reach=base===short?18:16
    wear(wing,-reach,-5-pulse)
    at(wing,reach-9,chest-5-pulse,{},true)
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
  function scarf(light,dark){
    wear(['#RR........RR#','.DRRRRRRRRRRD.','..DDRRRRRRDD..','....DDDDDD....'],-7,0,{R:light,D:dark})
  }
  function robe(main,shadow,trim){
    wear(['#JIIIJJJJIIIJ#','#AJJIJWWJIJJA#','#AJJJIWWIJJJA#','#AJJJJIIJJJJA#','#AJJJJIJJJJJA#','#AIIIIIIIIIIA#','##############'],-7,1,{J:main,A:shadow,I:trim})
  }
  function cowl(main,shade,edge){
    // Leave the wider two-eye goggles exposed and extend the veil to the shoulders.
    const tint={M:main,H:shade,E:edge}
    at(hood.slice(0,6),-9,eye-6,tint)
    const width=base===short?10:9
    at(['#MMH'],-width-1,eye,tint)
    at(['HMM#'],width-3,eye,tint)
    for(let y=eye+1;y<chest+1;y++){
      at(['#MH'],-width-1,y,tint)
      at(['HM#'],base===tall && y<eye+8?10:width-1,y,tint)
    }
    if(base===tall)at(['HM#'],9,eye+8,tint)
    scarf(main,shade)
  }
  function plume(main,edge){
    at(['...#####','..#EEEMM#','.#EMM##MM#','#MM##..#M#','#M#.....#M'],5,eye-9,{M:main,E:edge})
  }
  function note(color){
    at(['.MMMM','.M..M','.M.MM','MM.MM','MM...'],11,eye+1-pulse,{M:color})
  }
  const beret=['.......###.....','....###DDD###..','..##FFRRRRRDD#.','.#FFRRRRRRRRDD#','#FRRRRRRRRRDDD#','#RRRRRRRRDDYYD#','.##DDDDDDDYLY#.','...##########..']
  const cap=['..........######','......####GGGGG#','..####GGGGGGGgg#','.#GGGGGGGGggggg#','#gggggggggggggg#','.##############.','.gGgggggggggGg..','..##############','........#######.']
  const cross=['..Y..','..Y..','YYYYY','..Y..','..Y..']
  switch(job){
    case '화염술사':
      hat(cap,-8,{G:'a',g:'t'})
      robe('X','t','a')
      scarf('D','K')
      wear(['DDDD#','..DDDD#','....#DDD'],5,1)
      at(['...D.....','...RD....','..DRF.D..','D.RRF.RD.','DRFYRFRD.','DRFYYYRD.','.RFYLYF..','..FLLY...','...YY....'],10,eye+2-pulse)
      at(['Y....F','...L..'],11,eye-phase)
      break
    case '빙결술사':
      hat(wizard,-11,{R:'W',D:'C',F:'I',K:'m',Y:'Y',L:'W'})
      robe('C','f','W')
      scarf('J','A')
      at(['J..W..J','.W.I.W.','..WIW..','WIIWIIW','..WIW..','.W.I.W.','J..W..J'],11,eye+3-pulse)
      break
    case '전격술사':
      hat(wizard,-11,{R:'S',D:'T',F:'P',K:'f',Y:'I',L:'w'})
      robe('U','T','C')
      scarf('V','U')
      at(['....TYYT','...TLYT.','..TLYT..','.TLYYYYT','TYYYYYT.','TTTLYT..','..TYT...','.TYT....','.T......'],11,eye+1-pulse)
      at(['.P.','PwP','.P.'],-15,eye+phase)
      break
    case '마법사':
      robe('W','g','T')
      cowl('U','T','V')
      at(['..PP..','.PWWP.','PWVVIP','PIVVWP','.PWWP.','..PP..'],11,eye+4-pulse)
      break
    case '기사':
      at(['......####','....#LYYYY#','..#LYYs##Ys#','.#LYs#...#Y#','#Ys#.....#s#'], -2,eye-12)
      at(helm,-10,eye-8,{g:'t',G:'a',v:'g',w:'G'})
      wear(armor,-11,-1,{g:'t',G:'a',v:'z',w:'Y'})
      wear(['########','#YssssY#','#saYaas#','#sYYYas#','#saYaas#','#saYaas#','#saYaas#','#saYaas#','.saaas.','..#s#..'],6,-2)
      break
    case '전사':
      wear(armor,-11,-1,{w:'W',G:'W',v:'C'})
      scarf('D','m')
      wear(['..#####..','.#GgggG#.','#GmmmmmG#','#gmzzzmg#','#gmzGzmg#','#gmzzzmg#','#GmmmmmG#','.#GgggG#.','..#####..'],5,0)
      break
    case '대검전사':
      hat(['..############..','.#GvwwvGGGGGgg#.','#GvwwvGGGGGGGgg#','#GvGGGGGGGGGGgg#','#gGggGGGGGGggGg#','#gggggggggggggg#'], -8)
      wear(armor,-11,-1)
      scarf('D','r')
      wear(['DDDDDD#','..#RRRRR#','....####RR'],6,pulse)
      break
    case '검술사':
      hat(['.....#######....','...##SSSSSSS#...','..#SXXXXSXXXS#..','.#SSSXXXXSXXXS#.','#SXXSXXXXXSXXX#.','#XXXSXX.XXX.XXX#'],-8)
      at(['.####.','#SSSS#','#SXX#','#XX#','#XX#','.XX#'], -8,eye-8)
      wear(armor,-11,-1,{G:'C',g:'f'})
      scarf('B','N')
      wear(['...N','..NB','.NB','NB'],-3,3)
      break
    case '궁수':
    case '석궁사수':
    case '음유시인':{
      const bard=job==='음유시인',hunter=job==='석궁사수'
      const tint=bard?{G:'L',g:'z',v:'Y'}:hunter?{G:'t',g:'m',v:'G'}:{G:'H',g:'m',v:'C'}
      hat(['......####....','.....#GGGG#...','....#GGGGGG#..','...#GGGGGGGG#.','..#GGGGGGGGGG#','..#gggvvvgggg#','.##gggvYvgggg##','##GGGGGGGGGGGGG#','################'],-8,tint)
      plume(bard?'V':hunter?'D':'C',bard?'J':hunter?'R':'W')
      robe(hunter?'W':'m',hunter?'g':'c',hunter?'D':'z')
      scarf(bard?'B':hunter?'D':'W',bard?'N':hunter?'r':'C')
      if(bard){
        wear(['.............##','............#Ym#','...........#Ym#','...####...#Ym#','..#YLLY###Ym#','.#YYLYYYmYm#','#YYLmmmYmY#','#YYLmmmYY#','#YLYYYYYY#','.#YYYYYY#','..######'],-6,-3)
        note('M')
      }else if(hunter){
        wear(['#WWW#','#Cff#','#ggg#','#DDG#','#GDD#','#ggg#'],5,1)
      }else wear(['...Y','..Ym','.Ym.','Ym..'],-2,3)
      break
    }
    case '장궁병':
      robe('h','m','o')
      cowl('h','m','E')
      scarf('g','t')
      at(['.W..C','WC.CW','Gg.Gg','.z..z','.z..z','.z..z','.z..z'],11,eye-3)
      break
    case '힐러':
      hat(['.....#####....','...##WWWWW##..','..#WWWYWWWWW#.','.#WWWYYYWWWWW#','#WWWWWYWWWWWW#','#EEEEEEEEEEEE#'], -7)
      robe('W','C','E')
      wear(cross,-2,2,{Y:'M'})
      at(['.YYYYYY.','Y......Y','.YYYYYY.'],-4,eye-10-pulse)
      break
    case '사제':
      hat(['......##......','....##WW##....','..##WWWWWW##..','.#WWWWYYWWWW#.','#WWWWYYYYWWWW#','#WWWWWYYWWWWW#','#WWWWWWWWWWWW#','#zzzzzzzzzzzz#','#LLLLLLLLLLLL#','##############'],-7)
      robe('W','z','Y')
      wear(cross,-2,2)
      wear(['#zzzzzz#','#YWWWWY#','#YWWWWY#','#zzzzzz#'],4,3)
      break
    case '암흑술사':
      robe('T','X','g')
      cowl('X','t','s')
      at(['.Y.Y.','..Y..','..s..'],-2,eye-4)
      wear(['#YYYYYYY#','#STTTTTS#','#STTPTTS#','#STPVPTS#','#STTPTTS#','#STTTTTS#','#YYYYYYY#'],4,pulse)
      break
    case '수도사':
      robe('W','g','s')
      cowl('W','g','s')
      for(const x of [-11,6])wear(['.###.','#YWW#','#CCW#','#ssY#','#GGW#','.###.'],x,1)
      break
    case '댄서':
      hat(beret,-8,{F:'p',R:'r',D:'K'})
      at(['.DDD.','DRRRD','DRpRD','DRDDD','.DDD.','..Y..','..J..','..I..'],5,eye-6)
      robe('W','D','Y')
      wear(['..#...#...#..','..CW.WCW.WC..','#.WWCWWWCWW.#','CW.WWWWWWW.WC','.CWWWWWWWWWC.','..CzCWCWCzC..','....zzzzz....','......z......'],0,0)
      break
    case '악사':
      hat(beret,-8,{F:'N',R:'X',D:'t'})
      plume('C','W')
      robe('N','X','Y')
      scarf('W','C')
      wear(['Y......Y','YIIIIIIY','YI.I.I.Y','YI.I.I.Y','YI.I.I.Y','.Y.I.IY.','..YYYY..'],5,1)
      note('Y')
      break
    case '격투가':
      cowl('Y','m','L')
      for(const side of [-1,1]){
        wear(['..####..','.#WWCC#.','#CCaaWC#','#aWCCWC#','#CCaaWC#','.#mmmm#.','.#WWWW#.','..####..'],side<0?-13:5,-2+step*side,{},side>0)
      }
      break
    case '도적':
      hat(['.#..#....#..#...','.#D##R###R##R#..','..DRRRRRRRRRRD#.','.#RRDDRRDDDRRD#.','#RRDDRDDRRDDRRD#','#DDDRD.RDD.DDDD#'],-8)
      robe('m','t','a')
      scarf('t','X')
      wear(['#G#','.#G#','..#G#','...#G#'],-3,2)
      break
    case '듀얼블레이드':
      hat(cap,-8,{G:'c',g:'G'})
      wear(armor,-11,-1,{G:'m',g:'a'})
      wear(['G.....G','.G...G.','..G.G..','...W...','..G.G..','.G...G.','G.....G'],-3,0)
      break
  }
}
