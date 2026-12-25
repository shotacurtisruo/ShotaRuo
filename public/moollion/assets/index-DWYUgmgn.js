(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var h=`G-F0BRYSNS95`,y=/^G-[A-Z0-9]+$/.test(h),st=`AT.BE.BG.HR.CY.CZ.DK.EE.FI.FR.DE.GR.HU.IE.IT.LV.LT.LU.MT.NL.PL.PT.RO.SK.SI.ES.SE.IS.LI.NO.GB.CH`.split(`.`),ct=[`unitrans-lines`,`subject-codes`,`streets`],i=4e3,a=`https://moollion.banana-flip-sales-notify.workers.dev`,o=e=>(e=>!ct.includes(e))(e),s=`moollion.rider`;async function c(e,t,n=8e3){let r=await fetch(`${a}/api/${e}`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({...t,rider:function(){try{let e=localStorage.getItem(s);if(e)return e;let t=crypto.randomUUID();return localStorage.setItem(s,t),t}catch{return crypto.randomUUID()}}()}),signal:AbortSignal.timeout(n)});if(!r.ok)throw Error(`${e}: ${r.status}`);return await r.json()}var l=e=>c(`finish`,{ride:e.number,answers:e.results.map(e=>e.answer)}),u=(e,t)=>c(`report`,{prompt:e,guess:t}),d=(e,t,n)=>c(`feedback`,{kind:e,words:t,place:n}),f=(e,t)=>c(`check`,{prompt:e,guess:t},i),p={k:`#231b2e`,b:`#3a3048`,B:`#574a66`,w:`#fff4dc`,s:`#d9c2b4`,p:`#f4a0a0`,P:`#c96674`,y:`#ffc233`,Y:`#d98420`,h:`#ffe894`,r:`#dc4430`,R:`#9e2a38`,o:`#f47d4c`,g:`#c3cad2`,G:`#7c8699`,l:`#9cc04c`,L:`#559446`,D:`#2f6344`,t:`#8a5534`,T:`#54332e`,e:`#e6bd70`,E:`#bd8a48`,c:`#fbe6b0`,n:`#14704a`,N:`#0d4f3c`,v:`#b4e2ec`,V:`#5c9cc2`,a:`#ffd77a`,u:`#7a4690`,U:`#4a2c66`};function m(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function e(e){let t=e.trim().split(`
`).map(e=>e.trim()),[n,r]=m(Math.max(...t.map(e=>e.length)),t.length);return t.forEach((e,t)=>[...e].forEach((e,n)=>{e!==`.`&&(r.fillStyle=p[e]??`#f0f`,r.fillRect(n,t,1,1))})),n}function g(e,t,n){let[r,i]=m(e,t);for(let[e,t,r,a=1,o=1]of n)i.fillStyle=p[e]??e,i.fillRect(t,r,a,o);return r}function _(e,t,n,...r){e.fillStyle=p[t]??t;let i=Math.floor((n-1)/2);for(let t=1;t<r.length;t++){let[a,o]=r[t-1],[s,c]=r[t],l=Math.max(Math.abs(s-a),Math.abs(c-o),1);for(let t=0;t<=l;t++)e.fillRect(Math.round(a+(s-a)*t/l)-i,Math.round(o+(c-o)*t/l)-i,n,n)}}function v(e,t=p.k){let[n,r]=m(e.width,e.height);for(let[t,n]of[[-1,0],[1,0],[0,-1],[0,1]])r.drawImage(e,t,n);return r.globalCompositeOperation=`source-in`,r.fillStyle=t,r.fillRect(0,0,n.width,n.height),r.globalCompositeOperation=`source-over`,r.drawImage(e,0,0),n}var t=[`
.....kkkkkkk.....
...kkkkkkkkkkk...
..kkkgggggggkkk..
.kkkg...g...gkkk.
.kkg....g....gkk.
kkg.....g.....gkk
kkg.....G.....gkk
kkg....yyy....gkk
kkgggGGyyyGGgggkk
kkg....yYy....gkk
kkg.....G.....gkk
kkg.....g.....gkk
.kkg....g....gkk.
.kkkg...g...gkkk.
..kkkgggggggkkk..
...kkkkkkkkkkk...
.....kkkkkkk.....`,`
.....kkkkkkk.....
...kkkkkkkkkkk...
..kkkgggggggkkk..
.kkkg.......gkkk.
.kkgg.......ggkk.
kkg..g.....g..gkk
kkg...G...G...gkk
kkg....yyy....gkk
kkg....yyy....gkk
kkg....yYy....gkk
kkg...G...G...gkk
kkg..g.....g..gkk
.kkgg.......ggkk.
.kkkg.......gkkk.
..kkkgggggggkkk..
...kkkkkkkkkkk...
.....kkkkkkk.....`],b={w:60,h:51,x:30},ee=[[[35,34],[32,41]],[[33,36],[28,45]],[[31,35],[24,41]],[[34,31],[28,37]]],te=new Map,x={head:e(`
......kkkkkkk.........
....kkhhhyyyykk.......
...khhhyyyyyyyyk......
..khhyykyyyykyyyk.....
..khyyykyyyykyyyYk....
..kyyyykyyyykyyyYk....
..kyyyyyyyyyyyyYYk....
.krrrrrrrrrrrrrrrrk...
kbbkkkkkkkkkkkkkkk....
kpbbkbbbbwwwwwwwk.....
.kppkbbbbbwwkkwwk.....
..kkkbbbbbwwkkwwwkkk..
...kwbbbbwwwkkwwpppppk
...kwwbbwwwwwwwppppppk
...kwwwwwwwwwwppPppPPk
...ksswwwwwwwwpppppPPk
....ksswwwwwwwpkPPPPk.
.....kssswwwwwwpkkkPk.
......kkssssssspppPk..
........kkkkkkkkkkk...`),blink:e(`
wwww
wwww
kkkw`),body:e(`
..............kkkkkkk.......
...........kkkwwwwwwwkk.....
.........kkwwwwwwwwwwwwk....
.......kkwwwbbbbwwwwwwwwk...
.....kkwwwwBbbbbbwwwwwwwwk..
....kwwwwwBbbbbbbwwwwBbwwk..
...kwwwwwwwbbbbbwwwwBbbbwk..
..kwBbwwwwwwbbwwwwwwbbbbsk..
.kwBbbbwwwwwwwwwwwwwwbbsk...
.kBbbbbbwwwwwwwwwwwwwssk....
kwbbbbbbwwwwwwwwwwwwssk.....
kwwbbbbwwwwwwBbwwwssskk.....
kwwwbbwwwwwBbbbbwsssk.......
.kwwwwwwwwwbbbbssskk........
.kswwwwwwwwsbbsskk..........
..kssswwwwsssskk............
...kkppPssskkk..............
.....kkkkkk.................`),wheel:t.map(e),flat:e(`
.....kkkkkkk.....
...kkkkkkkkkkk...
..kkkgggggggkkk..
.kkkg...g...gkkk.
.kkg....g....gkk.
kkg.....g.....gkk
kkg.....G.....gkk
kkg....yyy....gkk
kkgggGGyyyGGgggkk
kkg....yYy....gkk
kkg.....G.....gkk
.kkg....g....gkk.
.kkkg...g...gkkk.
..kkkgggggggkkk..
kkkkkkkkkkkkkkkkk
kkkkkkkkkkkkkkkkk`)};function ne({step:e,bob:t,blink:n,flat:r,tail:i}){let a=[e,t,n,r,i].join(),o=te.get(a);if(o)return o;let[s,c]=m(b.w,b.h),l=e=>{let[t,n]=m(b.w,b.h);e(n),c.drawImage(v(t),0,0)},u=(e,n,r)=>l(i=>{let[a,o]=ee[e%4];_(i,n,4,[25,28+t],a,[o[0],o[1]-2]),_(i,r,1,[25,30+t],[a[0]-1,a[1]+2],[o[0]-1,o[1]-2]),i.fillStyle=p.b,i.fillRect(o[0]-2,o[1]-1,6,3)});return u(e+2,`s`,`s`),c.drawImage(x.wheel[e%2],6,34),c.drawImage(r?x.flat:x.wheel[e%2],38,r?35:34),l(e=>{_(e,`R`,2,[14,42],[24,33]),_(e,`r`,2,[14,42],[28,42],[40,33],[24,33]),_(e,`r`,2,[28,42],[23,29]),_(e,`r`,2,[46,42],[41,30]),_(e,`o`,1,[25,33],[39,33]),_(e,`g`,1,[41,30],[40,27],[45,26]),e.fillStyle=p.b,e.fillRect(18,28,10,2),e.fillStyle=p.G,e.fillRect(26,40,5,5),e.fillStyle=p.g,e.fillRect(27,41,3,3)}),l(e=>{_(e,`w`,1,[18,23+t],[13,22+t],[10+i,25+t],[9+i,30+t]),e.fillStyle=p.b,e.fillRect(8+i,30+t,3,5)}),c.drawImage(x.body,16,13+t),l(e=>{_(e,`w`,3,[35,22+t],[38,27],[42,26]),_(e,`s`,1,[34,24+t],[37,28]),e.fillStyle=p.b,e.fillRect(42,24,3,4)}),c.drawImage(x.head,32,t),n&&c.drawImage(x.blink,42,10+t),l(e=>{e.fillStyle=p.y,e.fillRect(38,20+t,4,3),e.fillStyle=p.h,e.fillRect(38,20+t,1,2),e.fillStyle=p.Y,e.fillRect(37,23+t,6,1)}),u(e,`w`,`s`),te.set(a,s),s}var S=v(e(`
......................
.............yyyyy....
............hyyyyyY...
...........rrrrrrrrr..
...........pbbwwkw....
......wwwwwwbwwwkwpp..
....wwbbwwwwwwwwwpPp..
...wwbbbbwwwsswwspPP..
..wwwbbbwwbbwyss......
..w.swwwwwbbwwwwgg....
..b.sswwwwwss..rg.....
..b...swwwwr...rr.....
...kkk.rwwwrrrrrkkk...
..k.g.krrwws.rrk.g.k..
.k..g..krrwws.k..rr.k.
.k.gyg.krrbb..k.gyg.k.
.k..g..k......k..g..k.
..k.g.k........k.g.k..
...kkk..........kkk...
......................`)),re=e(`
..yyyyy..
.yyyyyyy.
.rrrrrrrr
bkwwwwwk.
pbwwkwwkk
.kbwwwppp
..kwwwpPp
...kkkkk.`),ie=e(`
..........kkkkkk............
.......kkkllllllkkk.........
.....kklllllllLllllkk.......
....klllllLLllllLLLLLkk.....
...kllllLLLLLllLLLLLLLLk....
..klllLLLLLLLLLLLLDDLLLLk...
..kllLLLDDLLLLLLDDDDLLLLLk..
.kllLLLLDDDDLLLLLDDDDDLLLk..
.kLLLLLLLDDDDLLLLLLDDDLLDDk.
kLLLDDLLLLLDDDLLLDLLDDDDDDDk
kLLDDDDLLLLLLDDDDDDDDDDDDDk.
kLDDDDDDDLLLDDDDDkDDDDDDDDk.
.kDDDDDDDDDDDDkkDDDDDDDDDk..
..kkDDDDDDDDkktTkDDDDDDkk...
....kkkDDkkkttTTTkkkkkk.....
.......kk..kttTTk...........
...........kttTk............
...........kttTk............
...........kttTk............
..........kttTTTk...........
.........kttkTkTTk..........`),ae=e(`
.....kk.....
....kllk....
...kllLLk...
...klLLLk...
..kllLLDk...
..klLLLLDk..
..klLLDLDk..
.kllLLLDDk..
.klLLDLLDDk.
.klLLLDLDDk.
.klLLLLDDDk.
kllLDLLLDDk.
klLLLDLDDDDk
klLLLLDDLDDk
kLLDLLLDDDDk
.kLLLDLDDDk.
.kkLDDDDDkk.
...kkkTkk...
.....tT.....
.....tT.....
....ttTT....`),oe=e(`
....kkkkk....
..kkllLLLkk..
.kllLLLLLLDk.
.klLLoLLDLDk.
klLLLLLLLoDDk
kLLoLLDLLDDDk
kLLLLLLDDDDDk
.kDDLoDDDDDk.
..kkDDDDDkk..
....kktkk....
.....ttT.....
.....tTT.....`),se=[e(`
..kkk.kk..
.kyykyyyk.
kyhyyyyyYk
kyytttTyyk
kyytTTTyYk
kyyttTTyYk
.kyyyyyYk.
..kYkkYk..
....DD....
.ll.Dl....
.lLlD.....
..LLD..ll.
....DllLL.
....DlLL..
....D.....
....D.....`),e(`
..kkkk..
.kyyyyk.
kyyytTyk
khytTTYk
kyyyTYYk
.kyYYYk.
..kkDk..
....D...
.ll.D...
..LLD.l.
....DlL.
....DL..
....D...`)],ce=e(`
....lLl.LL....
..lLLlLLLlDD..
.lLrrLLDLLLDD.
.LLrRLlLrrLDDD
LLLLLLDLrRDLDD
.DrrLDDLLLDrD.
.DrRDDDDDDDRD.`),le=e(`
.....ll....lL.......
kkkllLLllllLLlLkkkkk
..lLLLuLLlLLLuLLl...
..LLLuUuLLLLuUuLLD..
...DLuUuDLDDuUuDD...
....DDuDDtTDDuDD....
.........tT.........
.k.......tT.........
.k......ttT.........`),ue=e(`
e...e..
.e.ee.e
.eeEe.e
..EEeE.`),de=e(`
l...l..
.l.lL.l
.lLLl.L
..LDLD.`),et=[e(`
......kkkkkkkkkkk.....
...kkkwwwBbbwwwwwk....
..kwwwwwbbbbbwwwwwk...
.kwkwwwwwbbbwwwbbwk...
.k.kwwwwwwwwwwBbbbwk..
...kswwwwwwwwwwbbwwkkk
...kssswppwwwssswwwkbk
....kkwkkkkkkwkkwwwwwk
....kwk....kwk.kkwwkwk
....kwk....kwk..kwwwpk
....kbk....kbk...kkkk.`),e(`
...................kk.
......kkkkkkkkkkkkkbwk
...kkkwwwwwwBbbwwwwkwk
..kwwBbwwwwbbbbwwkwwpp
.kwwbbbbwwwwbbwwwkkwPP
.kkwwbbwwwwwwwwwwk.kk.
.k.kswwwwwwwwwwswk....
.k.kssswppwwwssskk....
....kkwkkkkkkwkk......
....kwk....kwk........
....kwk....kwk........
....kbk....kbk........`)],tt=[e(`
.....rr.
....kwkk
kk..kwkY
wwkkwwk.
kwwwswk.
.kwsswk.
..kkkk..
..Y.Y...`),e(`
kk......
wwkkkkk.
kwwwswwk
.kwsswkwk
..kkkkrwY
..Y.Y..r`)],nt=[e(`
.............wwwwww..............
..........wwwwwwwwwww....www.....
.....wwwwwwwwwwwwwwwwwwwwwwwww...
..wwwwwwwwwwwwwwwwwwwwwwwwwwwwww.
wwwwwwwwcccwwwwwwwwwwwcccwwwwwwww
.ccccccc...ccccccccccc...ccccccc.`),e(`
......wwwww..........
...wwwwwwwwwww.......
.wwwwwwwwwwwwwwwwww..
wwwwwccwwwwwwwwwwwwww
..ccc..cccccccccc....`)],rt=e(`
..h..
..h..
hhwhh
..h..
..h..`),it=e(`
....w...w..
...ww....w.
wwwww..w..w
wwwww...w.w
wwwww...w.w
wwwww...w.w
wwwww..w..w
...ww....w.
....w...w..`),at=e(`
....G......
...GG......
GGGGG......
GGGGG.r...r
GGGGG..r.r.
GGGGG...r..
GGGGG..r.r.
...GG.r...r
....G......`),ot=e(`
.wwwwwwwww.
wwwwwwwwwww
wwkkwkkwkkw
wwkkwkkwkkw
wwwwwwwwwww
.wwwwwwwww.
..www......
..ww.......
..w........`),n=e(`
yyyyyyy
yyyyyyy
yyyyyyy
yyyyyyy
yyyyyyy
yyyyyyy
yyy.yyy
yy...yy
y.....y`),r=e(`
w...w
.w.w.
..w..
.w.w.
w...w`),lt=g(40,66,[[`k`,8,0,24,1],[`k`,4,1,32,1],[`k`,2,2,36,2],[`k`,0,4,40,20],[`k`,2,24,36,2],[`k`,6,26,28,2],[`w`,8,1,24,1],[`w`,4,2,32,2],[`w`,2,4,36,14],[`s`,28,2,8,2],[`s`,30,4,8,14],[`r`,1,18,38,3],[`R`,30,18,9,3],[`g`,2,21,36,3],[`G`,26,21,12,3],[`G`,7,24,26,2],[`k`,17,28,6,38],[`g`,18,28,3,38],[`G`,21,28,1,38],[`k`,7,28,3,38],[`g`,8,28,1,38],[`k`,30,28,3,38],[`G`,31,28,1,38],[`k`,10,41,7,1],[`k`,23,41,7,1],[`k`,10,54,7,1],[`k`,23,54,7,1],[`k`,6,7,2,8],[`k`,8,8,1,3],[`k`,9,9,1,3],[`k`,10,8,1,3],[`k`,11,7,2,8],[`k`,16,7,5,1],[`k`,15,8,2,6],[`k`,20,8,2,6],[`k`,16,14,5,1],[`k`,25,7,5,1],[`k`,24,8,2,6],[`k`,29,8,2,6],[`k`,25,14,5,1]]),ut=g(54,40,[[`k`,2,0,50,1],[`k`,0,2,54,34],[`k`,1,1,52,36],[`r`,2,1,50,34],[`r`,1,3,52,32],[`o`,3,2,47,1],[`R`,1,17,52,2],[`R`,1,32,52,3],...[3,12,21,30,39].flatMap(e=>[[`k`,e,5,8,9],[`v`,e+1,6,6,7],[`w`,e+1,6,2,3],[`V`,e+5,9,2,4]]),[`k`,48,5,5,10],[`v`,49,6,4,8],...[3,12,21].flatMap(e=>[[`k`,e,21,8,8],[`v`,e+1,22,6,6],[`w`,e+1,22,2,2],[`V`,e+5,25,2,3]]),[`k`,31,20,8,16],[`v`,32,21,3,13],[`v`,36,21,2,13],[`k`,41,20,12,10],[`v`,42,21,11,8],[`w`,43,21,2,4],[`c`,41,15,10,2],[`y`,51,31,2,2],[`k`,6,32,10,8],[`k`,5,33,12,6],[`g`,9,34,4,4],[`G`,10,35,2,2],[`k`,42,32,10,8],[`k`,41,33,12,6],[`g`,45,34,4,4],[`G`,46,35,2,2]]),dt=(e,t,n,r)=>Array.from({length:n},(n,i)=>[[i%2?`w`:r,e+i*3,t,3,4],[i%2?`s`:`R`,e+i*3,t+4,3,1]]).flat(),en=g(104,46,[[`k`,0,6,34,40],[`k`,2,3,30,4],[`#b5553c`,1,9,32,37],[`#d9774e`,1,9,32,1],[`c`,3,4,28,3],[`s`,1,7,32,2],[`#8d3b35`,28,10,5,36],...[5,14,23].flatMap(e=>[[`k`,e,13,6,10],[`v`,e+1,14,4,8],[`w`,e+1,14,1,4],[`c`,e-1,23,8,1]]),...dt(2,28,10,`r`),[`k`,4,34,8,12],[`v`,5,35,6,8],[`k`,14,34,6,12],[`t`,15,35,4,11],[`k`,22,34,8,12],[`v`,23,35,6,8],[`k`,34,14,30,32],[`k`,40,10,18,5],[`y`,35,15,28,31],[`h`,35,15,28,1],[`y`,41,11,16,5],[`Y`,59,16,4,30],[`c`,38,18,21,6],[`T`,41,20,3],[`T`,45,20,5],[`T`,51,20,4],[`T`,42,22,13],...dt(35,28,9,`n`),[`k`,38,34,10,12],[`v`,39,35,8,8],[`w`,39,35,2,4],[`k`,51,34,7,12],[`T`,52,35,5,11],[`y`,56,40],[`k`,64,2,40,44],[`#5d86ab`,65,6,38,40],[`c`,65,3,38,3],[`s`,65,5,38,1],[`#426489`,97,6,6,40],...[69,79,89].flatMap(e=>[[`k`,e,11,7,12],[`c`,e+1,12,5,10],[`v`,e+1,13,5,9],[`w`,e+1,13,2,3],[`k`,e+1,17,5,1]]),...dt(65,28,12,`y`),[`k`,68,34,13,12],[`v`,69,35,11,8],[`w`,70,35,2,5],[`k`,84,34,7,12],[`r`,85,35,5,11],[`k`,93,34,8,9],[`v`,94,35,6,7]]),tn=g(92,44,[[`k`,0,0,92,5],[`g`,0,1,92,3],[`w`,0,1,92,1],[`k`,5,5,82,9],[`k`,9,14,74,9],[`k`,14,23,64,9],[`k`,20,32,52,12],[`g`,6,5,80,9],[`g`,10,14,72,9],[`g`,15,23,62,9],[`g`,21,32,50,12],[`w`,8,6,14,1],[`w`,12,15,16,1],[`w`,17,24,14,1],[`G`,62,5,24,9],[`G`,60,14,22,9],[`G`,57,23,20,9],[`G`,54,32,17,12],[`G`,6,13,56,1],[`G`,10,22,50,1],[`G`,15,31,42,1],[`G`,30,6,1,7],[`G`,46,6,1,7],[`G`,38,15,1,7],[`G`,27,24,1,7],[`G`,45,24,1,7],[`G`,36,33,1,11]]),nn=e(`
............kkkkkkkkkkkkkkkk............
.......kkkkkwwwwwwwwwwwwwwwwkkkkk.......
....kkkwwwwwwwggggggggggggwwwwwwwkkk....
..kkwwwwggggGGGGkkkkkkkkGGGGggggwwwwkk..
.kwwwgggGGGkkkkkkkkkkkkkkkkkkGGGgggwwwk.
kwwggGGGkkkkkkkkkkkkkkkkkkkkkkkkGGGggwwk
kggGGGkkkkkkkkkkkkkkkkkkkkkkkkkkkkGGGggk
.kkGGGkkkkkkkkkkkkkkkkkkkkkkkkkkkkGGGkk.
...kkkGGGGkkkkkkkkkkkkkkkkkkkkGGGGkkk...
......kkkkGGGGGGGGGGGGGGGGGGGGkkkk......
..........kkkkkkkkkkkkkkkkkkkk..........`),rn=g(74,46,[[`k`,8,14,50,32],[`c`,9,15,48,31],[`e`,48,15,9,31],[`w`,9,15,39,1],[`k`,30,0,6,2],[`k`,24,2,18,3],[`k`,18,5,30,3],[`k`,12,8,42,3],[`k`,6,11,54,5],[`o`,31,1,4,1],[`r`,25,3,16,2],[`r`,19,6,28,2],[`r`,13,9,40,2],[`r`,7,12,52,3],[`o`,25,3,8,1],[`o`,19,6,9,1],[`o`,13,9,11,1],[`o`,7,12,14,1],[`R`,38,6,9,2],[`R`,42,9,11,2],[`R`,45,12,14,3],[`k`,24,24,18,22],[`k`,26,22,14,2],[`t`,25,26,16,20],[`t`,27,23,12,3],[`T`,33,23,1,23],[`T`,25,32,16,1],[`T`,25,40,16,1],[`y`,31,36,1,2],[`y`,35,36,1,2],[`k`,12,22,8,9],[`v`,13,23,6,7],[`w`,13,23,2,3],[`k`,46,22,8,9],[`v`,47,23,6,7],[`k`,60,32,13,14],[`k`,59,34,15,10],[`t`,61,33,11,12],[`t`,60,35,13,8],[`E`,61,34,3,9],[`G`,60,36,13,1],[`G`,60,42,13,1],[`T`,70,33,2,12],[`k`,0,35,9,11],[`t`,1,36,7,9],[`E`,2,36,2,9],[`G`,1,38,7,1],[`G`,1,43,7,1]]),an=g(66,48,[[`k`,50,2,12,2],[`k`,48,4,16,44],[`g`,51,3,10,2],[`g`,49,5,14,43],[`w`,50,5,3,43],[`G`,58,5,5,43],[`G`,49,14,14,1],[`G`,49,25,14,1],[`G`,49,36,14,1],[`k`,18,0,14,3],[`k`,11,3,28,4],[`k`,5,7,40,5],[`k`,2,12,46,6],[`k`,4,17,42,31],[`g`,19,1,12,1],[`r`,19,2,12,2],[`r`,12,4,26,4],[`r`,7,8,36,5],[`r`,5,13,40,35],[`o`,5,18,1,30],[`R`,38,9,5,6],[`R`,39,15,6,33],[`k`,20,7,10,9],[`w`,21,8,8,7],[`b`,22,9,6,5],[`w`,13,24,24,24],[`R`,15,26,20,22],[`w`,24,26,2,22],...[0,1,2,3,4,5,6,7].flatMap(e=>[[`w`,15+e,26+e*3,2,3],[`w`,33-e,26+e*3,2,3]])]),on=g(30,66,[[`k`,13,0,4,2],[`k`,9,2,12,2],[`k`,6,4,18,3],[`R`,10,3,10,1],[`r`,7,5,16,2],[`k`,8,7,14,9],[`a`,9,7,12,8],[`w`,11,8,3,6],[`k`,14,7,1,8],[`k`,5,15,20,4],[`g`,6,16,18,1],[`k`,7,19,16,14],[`k`,6,33,18,16],[`k`,5,49,20,17],[`w`,8,19,14,14],[`w`,7,33,16,16],[`w`,6,49,18,17],[`s`,18,19,4,14],[`s`,18,33,5,16],[`s`,19,49,5,17],[`r`,7,28,16,9],[`R`,18,28,5,9],[`r`,6,47,18,9],[`R`,19,47,5,9],[`k`,13,22,4,5],[`v`,14,23,2,3],[`k`,13,40,4,5],[`v`,14,41,2,3],[`k`,11,57,8,9],[`T`,12,58,6,8]]),sn={A:`.##.,#..#,####,#..#,#..#`,B:`###.,#..#,###.,#..#,###.`,C:`.###,#...,#...,#...,.###`,D:`###.,#..#,#..#,#..#,###.`,E:`###,#..,##.,#..,###`,F:`###,#..,##.,#..,#..`,G:`.###,#...,#.##,#..#,.###`,H:`#..#,#..#,####,#..#,#..#`,I:`#,#,#,#,#`,K:`#..#,#.#.,##..,#.#.,#..#`,L:`#..,#..,#..,#..,###`,M:`#...#,##.##,#.#.#,#...#,#...#`,N:`#..#,##.#,#.##,#..#,#..#`,O:`.##.,#..#,#..#,#..#,.##.`,P:`###.,#..#,###.,#...,#...`,R:`###.,#..#,###.,#.#.,#..#`,S:`.###,#...,.##.,...#,###.`,T:`###,.#.,.#.,.#.,.#.`,U:`#..#,#..#,#..#,#..#,.##.`,V:`#.#,#.#,#.#,#.#,.#.`,W:`#...#,#...#,#.#.#,##.##,#...#`,Y:`#.#,#.#,.#.,.#.,.#.`," ":`..,..,..,..,..`};function C(e,t){let n=[...e].map(e=>(sn[e]??``).split(`,`)),[r,i]=m(n.reduce((e,t)=>e+t[0].length+1,-1),5);i.fillStyle=p[t]??t;let a=0;for(let e of n)e.forEach((e,t)=>[...e].forEach((e,n)=>e===`#`&&i.fillRect(a+n,t,1,1))),a+=e[0].length+1;return r}function w(e,t={},...n){let r=Object.assign(document.createElement(e),t);return r.append(...n.filter(e=>!!e)),r}var cn=(e,t)=>e===null||e!==`saved`&&t!==null&&e!==t,ln={feedback:{label:`Feedback`,hint:`What do you like? What’s broken or confusing?`},suggestion:{label:`Suggestion`,hint:`A question to ask, or something to add. Name a few answers if you can.`}},un=new Set(`aaron adam alan alex alice amy andrea andrew andy angela ann anna anne anthony ashley barbara ben bill bob brad brandon brian bruce bryan carl carol carolyn
charles chris christian christina christine christopher cindy craig dan daniel dave david deborah debbie dennis diana diane donald donna doug edward elizabeth emily eric
frank fred gary george grace greg hannah heather helen henry jack jacob james jason jean jeff jennifer jeremy jerry jessica jim joe john jon jonathan jose joseph josh joshua juan
julia julie justin karen kate katherine kathy keith kelly ken kevin kim kimberly larry laura lauren lee linda lisa louis marie mark martin mary matt matthew megan melissa
michael michelle mike miranda nancy nathan nicholas nick nicole pam pat patricia patrick paul peter phil rachel ralph ray rebecca richard rick rob robert ron ronald roger rose russ russell ruth ryan
sam samantha sandra sara sarah scott sean sharon stephanie stephen steve steven sue susan taylor ted terry thomas tim tom tony tyler victoria walter wayne will william zach
thin gift game yan`.split(/\s+/)),dn={sac:`sacramento`,sacto:`sacramento`,sf:`san francisco`,sj:`san jose`,slo:`san luis obispo`,berk:`berkeley`,vaca:`vacaville`,mt:`mount`,natl:`national`,intl:`international`,bio:`biology`,biol:`biology`,chem:`chemistry`,econ:`economics`,psych:`psychology`,poli:`political`,sci:`science`,stats:`statistics`,stat:`statistics`,comm:`communication`,communications:`communication`,engr:`engineering`,mech:`mechanical`,enviro:`environmental`,env:`environmental`,ag:`agricultural`,lit:`literature`,anthro:`anthropology`,biochem:`biochemistry`,neuro:`neurobiology`,univ:`university`,ctr:`center`,centre:`center`,bldg:`building`,lib:`library`,apt:`apartments`,apts:`apartments`,rec:`recreation`},T=e=>e.split(` `).map(e=>(dn[e]??e).replace(/(?<=\w{2})ies$/,`y`).replace(/(?<=(?:sh|ch|x|ss))es$/,``).replace(/(?<=[^su])s$/,``)).join(` `);function E(e){return e.toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/[’'.]/g,``).replace(/&/g,` and `).replace(/[^a-z0-9]+/g,` `).trim().replace(/^the (?=.)/,``)}function er(e,t){let n=[],r=Array.from({length:t.length+1},(e,t)=>t);for(let i=1;i<=e.length;i++){let a=[i];for(let o=1;o<=t.length;o++){let s=Math.min(r[o]+1,a[o-1]+1,r[o-1]+(e[i-1]===t[o-1]?0:1));i>1&&o>1&&e[i-1]===t[o-2]&&e[i-2]===t[o-1]&&(s=Math.min(s,n[o-2]+1)),a.push(s)}n=r,r=a}return r[t.length]}var tr=e=>e.split(` `).sort().join(` `),nr=e=>T(e).replace(/ /g,``).replace(/ph/g,`f`).replace(/[cq]/g,`k`).replace(/z/g,`s`).replace(/x/g,`ks`).replace(/(?<=.)[aeiouywh]/g,``).replace(/(.)\1+/g,`$1`),rr=[`a`,`an`,`the`,`some`,`my`,`of`,`in`,`at`,`to`,`for`,`like`,`maybe`,`its`,`mr`,`mrs`,`ms`,`dr`,`professor`],ir=e=>e<=3?0:e<=6?1:e<=11?2:3,ar=class{exact=new Map;loose=new Map;plain=new Map;first=new Map;asked;drop;generic;partial;clashes=[];constructor(e){this.drop=new Set([`and`,...e.drop.map(E)]),this.generic=new Set(e.generic.map(E)),this.partial=e.generic.length>0,this.asked=new Set([...rr,...T(E(e.text)).split(` `)]);let t=(e,t,n)=>{let r=e.get(t);e.set(t,r===void 0||r===n?n:null)};for(let n of e.answers)for(let r of[n.name,...n.aliases]){let i=E(r),a=this.exact.get(i);a&&a!==n?this.clashes.push(`"${r}": ${a.name} / ${n.name}`):this.exact.set(i,n);let o=this.shorten(i);this.loose.has(o)||this.loose.set(o,n);for(let e of[T(i),T(o),tr(T(o))])t(this.plain,e,n);let[s=``,...c]=i.split(` `);e.firstNames&&c.length&&s.length>=3&&!(e.firstNames===`rare`&&un.has(s))&&t(this.first,s,n)}}shorten(e){return e.split(` `).filter(e=>!this.drop.has(e)).join(` `)||e}find(e){if(!e)return;let t=this.shorten(e);return this.exact.get(e)??this.loose.get(t)??this.plain.get(T(e))??this.plain.get(T(t))??this.plain.get(tr(T(t)))}match(e){let t=E(e);if(!t)return{kind:`none`};let n=this.shorten(t),r=this.plain.get(T(t))===null,i=this.find(t)??(r?void 0:this.find(T(t).split(` `).filter(e=>!this.asked.has(e)).join(` `)))??this.first.get(t);if(i)return{kind:`exact`,answer:i};let a=e=>{let[t]=e;return e.size===1&&t?{kind:`close`,answer:t}:{kind:`none`}},o=n.split(` `),s=this.partial&&o.some(e=>e.length>=4&&!this.generic.has(e)),c=this.containing(o,(e,t)=>e===t);if(c.size)return s?a(c):{kind:`none`};let l=1/0,u=new Set;for(let[e,r]of[[this.exact,t],[this.loose,n]]){let t=ir(r.length);for(let[n,i]of e){if(Math.abs(n.length-r.length)>t||ir(n.length)===0)continue;let e=er(r,n);e>t||e>l||(e<l&&(l=e,u=new Set),u.add(i))}}if(u.size)return a(u);let d=nr(n);if(d.length>=4)for(let[e,t]of this.exact)nr(e)===d&&u.add(t);if(u.size)return a(u);if(n.length>=4)for(let[e,t]of this.exact)e.startsWith(n)&&e[n.length]!==` `&&n.length*2>=e.length&&u.add(t);return u.size||!s?a(u):a(this.containing(o,(e,t)=>e===t||o.length>1&&e.length>=3&&t.startsWith(e)||Math.min(e.length,t.length)>=5&&er(e,t)<=1))}containing(e,t){let n=new Set;for(let[r,i]of this.exact){let a=r.split(` `);e.every(e=>a.some(n=>t(e,n)))&&n.add(i)}return n}},or=[{points:10,name:`Bike Circle`,blurb:`Everyone goes around this one.`,emoji:`⬜`,color:`#c3cad2`},{points:15,name:`Egghead`,blurb:`You thought that was clever. So did everybody else.`,emoji:`🥚`,color:`#fbe6b0`},{points:30,name:`Regular`,blurb:`Solid. You leave your dorm.`,emoji:`🟩`,color:`#9cc04c`},{points:60,name:`Townie`,blurb:`You have opinions about parking.`,emoji:`🟦`,color:`#7fc4ea`},{points:85,name:`Deep Cud`,blurb:`Chewed on that one for a while.`,emoji:`🟪`,color:`#f4a0a0`},{points:100,name:`One in a Moollion`,blurb:`The herd bows to you.`,emoji:`🐄`,color:`#ffc233`}],sr=[{from:0,name:`Calf`,blurb:`Still working out the pedals.`},{from:100,name:`Grazer`,blurb:`The grass is fine right here.`},{from:200,name:`Commuter`,blurb:`Knows which bike racks fill up first.`},{from:300,name:`Herd Leader`,blurb:`The others follow you to class.`},{from:400,name:`Trailblazer`,blurb:`Takes roads the bus doesn’t.`},{from:500,name:`Prize Cow`,blurb:`Picnic Day owes you a ribbon.`},{from:600,name:`Moollionaire`,blurb:`They’re naming a barn after you.`}],cr=e=>sr.findLast(t=>t.from<=e),D=e=>or.find(t=>t.points===e),O=e=>e/10,k=[{mile:0,name:`the bike circle`,fact:`Davis painted some of the country’s first bike lanes in 1967.`},{mile:1,name:`the Arboretum`,fact:`It follows the old north channel of Putah Creek.`},{mile:4.4,name:`Plainfield`,fact:`Sunflowers one way, tomatoes the other.`},{mile:12.6,name:`Winters`,fact:`The last flat road before the hills.`},{mile:20,name:`Monticello Dam`,fact:`It’s 304 feet tall. She did not look down.`},{mile:27,name:`Lake Berryessa`,fact:`The old town of Monticello is at the bottom of it.`},{mile:34,name:`Napa`,fact:`In 1976 its wines beat France’s best in a blind tasting in Paris.`},{mile:43,name:`Sonoma`,fact:`The Bear Flag first went up here, in 1846.`},{mile:53,name:`Petaluma`,fact:`It used to call itself the Egg Basket of the World.`},{mile:59,name:`Two Rock`,fact:`Dairy country. She knows people here.`},{mile:66.5,name:`Tomales`,fact:`That smell is the ocean.`},{mile:70,name:`the Pacific Ocean`,fact:`Out of road. Perfect ride.`}],lr=1e-9,ur=e=>k.findLast(t=>t.mile<=e+lr),dr=e=>k.find(t=>t.mile>e+lr),ei=e=>ur(e).name,ti=(e=``)=>e.split(`,`).map(e=>e.trim()).filter(Boolean),ni=new Map(Object.entries(Object.assign({"../../prompts/ag-majors.txt":`prompt: Name a major in the ag college (CA&ES)
category: academics
source: https://www.ucdavis.edu/colleges-and-schools/college-agricultural-and-environmental-sciences
note: College of Agricultural and Environmental Sciences. Yes, the wine one counts.

[10] Animal Science = Ansci; Animal Sciences; Pre Vet; Animals; Farm Animals | Viticulture and Enology = Viticulture; Enology; V&E; Wine; Winemaking
[15] Managerial Economics = Man Econ; Managerial Econ; ARE | Environmental Science and Management = ESM; Environmental Science
[30] Food Science = Food Sci; Food Science and Technology | Human Development = HDE | Plant Sciences = Plant Science; Botany; Plants; Crop Science; Farming | Landscape Architecture | Entomology = Bugs; Insects | Nutrition Science = Nutrition | Clinical Nutrition = Dietetics
[60] Global Disease Biology = GDB; Global Disease | Community and Regional Development = CRD; Community Development | Wildlife, Fish and Conservation Biology = WFCB; WFC; Wildlife Biology; Conservation Biology; Wildlife | Biotechnology = Biotech | Environmental Policy Analysis and Planning = EPAP; Environmental Policy; Environmental Planning | Marine and Coastal Science = Marine Science; Marine Biology | Sustainable Agriculture and Food Systems = SAFS; Sustainable Agriculture; Sustainable Ag | Animal Biology | Atmospheric Science = Meteorology; Weather; Climate Science; Weather Science | Environmental Toxicology = Toxicology; ETOX
[85] Agricultural and Environmental Education = Ag Education; Ag Ed; Agricultural Education | Agricultural and Environmental Technology = Agricultural Technology; Ag Tech | Animal Science and Management | International Agricultural Development = IAD | Sustainable Environmental Design = SED; Environmental Design
[100] Hydrology = Water Science; Water
`,"../../prompts/aggie-venues.txt":`prompt: Name a place where Aggie teams play or practice
category: campus
drop: the, field, uc, davis, ucd, aggie, complex, facility
source: https://ucdavisaggies.com/sports/2018/5/29/facilities-ucda-facilities-html.aspx
note: Several have been renamed. The old names still work here, as they do on everyone's parents.

[10] UC Davis Health Stadium = Aggie Stadium; Health Stadium; Stadium; Football Stadium; Football Field | University Credit Union Center = UCU Center; Credit Union Center; The Pavilion; Pavilion; ARC Pavilion; Rec Hall; Basketball Court; Basketball Arena; Arena; The Pav; Volleyball Court
[15] Toomey Field = Toomey | The ARC = ARC; Activities and Recreation Center; Gym; Rec Center
[30] Dobbins Stadium = Dobbins; Dobbins Baseball Complex; Baseball Field; Baseball Stadium; Baseball Diamond; Diamond | Aggie Soccer Field = Soccer Field; Soccer Stadium | Schaal Aquatics Center = Schaal; Aquatics Center; Aquatic Center; Pool; Swimming Pool
[60] Hickey Gym = Hickey; Lower Hickey Gym; Hickey Gymnasium | La Rue Field = La Rue; Softball Field | Marya Welch Tennis Center = Tennis Center; Tennis Courts; Marya Welch | Woody Wilson Track = Woody Wilson; Track | Equestrian Center = Horse Barn; Equestrian
[85] El Macero Country Club = El Macero; Golf Course; Golf | Curt Rocca Boathouse = Boathouse; Boat House; Port of Sacramento; Port of West Sacramento; River; Rowing; The River | Aggie Field Hockey Facility = Field Hockey Field; Hockey | Lacrosse Field = Lacrosse | Toomey Weight Room = Weight Room
[100] Edwards Family Athletics Center = Edwards; Edwards Center; Edwards Family Athletic Center
`,"../../prompts/alumni-artists.txt":`prompt: Name a UC Davis alum in music, film, TV, books or art
category: people
firstnames: rare
source: https://en.wikipedia.org/wiki/List_of_University_of_California,_Davis_alumni

[10] Hasan Minhaj = Minhaj | DJ Shadow = Josh Davis; Joshua Davis
[15] Martin Yan = Yan; Yan Can Cook
[30] Lyrics Born | Gift of Gab = Blackalicious | Christopher Markus = Markus | Stephen McFeely = McFeely | Karen Joy Fowler = Fowler | Cam | Bruce Nauman = Nauman | Lauren Kate | Deborah Harkness = Harkness
[60] Michael Gaston = Gaston | Debbie Lee Carrington = Carrington | Kendra Smith | Anthony Swofford = Swofford | Sonya Eddy = Eddy | Thin White Rope | Hiep Thi Le | Lindsey Pavao = Pavao | Paris | Charles Burns = Burns | Steve Wynn = Wynn | Knapsack | Ruby Ibarra = Ibarra | Deborah Butterfield = Butterfield | Lateef the Truthspeaker = Lateef | Kristie Macosko Krieger = Krieger
[85] Larry Ferguson = Ferguson | Kelly Masterson = Masterson | Scott Miller = Game Theory | Michele Boyd = Boyd | The Jealous Sound = Jealous Sound | Ethan Russell = Russell | Nancy Rubins = Rubins | Camille Rose Garcia = Garcia | Steven Mackey = Mackey | Craig Baldwin = Baldwin | Carol Flint = Flint | Marilyn Nelson = Nelson | Shawna Yang Ryan | Dave Nachmanoff = Nachmanoff | Russ Tolman = Tolman | Louis Owens = Owens | Kathy Butterly = Butterly | Joyo Velarde = Velarde | Richard Notkin = Notkin | Gus Lee | Steve Lambert = Lambert | James Van Pelt = Van Pelt
[100] Rita Hosking = Hosking
`,"../../prompts/alumni-athletes.txt":`prompt: Name a UC Davis alum who made it in sports
category: people
firstnames: rare
source: https://en.wikipedia.org/wiki/List_of_University_of_California,_Davis_alumni
note: Players, coaches and Olympians. Last names are fine.

[10] Urijah Faber = Faber; The California Kid; California Kid | Ken O'Brien = O'Brien | John Morrison = John Hennigan; Johnny Nitro; Johnny Mundo; Morrison
[15] Chris Petersen = Petersen | Dan Hawkins | Max Arfsten = Arfsten
[30] Chima Moneke = Moneke | Corey Hawkins | Nathaniel Hackett | Ejiro Evero = Evero | Mike Bellotti = Bellotti | J. T. O'Sullivan = O'Sullivan; J.T. O'Sullivan; JT O'Sullivan | Khari Jones | Rolf Benirschke = Benirschke | Kim Conley = Conley
[60] Paul Hackett | Peter Snell = Snell | Dave Scott | Nick Aliotti = Aliotti | Mike Moroski = Moroski | Daniel Descalso = Descalso | Bo Eason = Eason | Daniel Fells = Fells | Brynton Lemar = Lemar | Colton Schmidt = Schmidt | Quincy Amarikwa = Amarikwa | Joe Biagini = Biagini | Bob Biggs = Biggs | Terry Kubicka = Kubicka
[85] Demario Warren = Warren | Ty Kelly = Kelly | Brita Sigourney = Sigourney | Tim Lajcik = Lajcik | Emily Azevedo = Azevedo | Cory Lekkerkerker = Lekkerkerker | Nabilai Kibunguchy = Kibunguchy | Casey Merrill = Merrill | Rich Martini = Martini | Carrie Johnson = Johnson | Alycia Moulton = Moulton | Mark Payne = Payne | Colby Slater = Slater; Babe Slater | Bakari Grant = Grant | Linda Somers = Somers | Demi Runas = Runas | Scott Weltz = Weltz | Cyndy Poor = Poor | Seth Weil = Weil | Cathy Carr = Carr; Cathy Carr West; Cathy West | Mike Wise = Wise | Scott Gordon = Gordon | Matt Marshall = Marshall | Brad Bell = Bell
[100] Cara-Beth Burnside = Burnside
`,"../../prompts/alumni-public.txt":`prompt: Name a UC Davis alum in science, business or government
category: people
firstnames: rare
source: https://en.wikipedia.org/wiki/List_of_University_of_California,_Davis_alumni

[10] London Breed = Breed | Stephen Robinson = Steve Robinson; Robinson
[15] Andrew Huberman = Huberman | Jackie Speier = Speier | Tracy Caldwell Dyson = Tracy Dyson; Tracy Caldwell; Dyson; Astronaut Dyson
[30] Darrell Steinberg = Steinberg | Kimberly Guilfoyle = Guilfoyle | Jimmy Panetta = Panetta | Tani Cantil-Sakauye = Cantil-Sakauye | Charles Rice = Charles M. Rice; Charlie Rice; Rice | George Miller = Miller | Adam Steltzner = Steltzner | Ryan Roslansky = Roslansky | Ann Veneman = Veneman
[60] Kim Schrier = Schrier | Alex Lee | Marie Alvarado-Gil = Alvarado-Gil | Dave Cortese = Cortese | Heather Fargo = Fargo | Elihu Harris = Harris | Nadine Burke Harris = Burke Harris | Delaine Eastin = Eastin | John Watson = Watson | Bonnie Bassler = Bassler | Michael Kotlikoff = Kotlikoff | Carol Folt = Folt | Chris Crawford = Crawford | David Mas Masumoto = Mas Masumoto; Masumoto | Riley Bechtel = Bechtel | Tim Mondavi = Mondavi
[85] Dave Loebsack = Loebsack | Cal Dooley = Dooley | Mari Pangestu = Pangestu | Anna Escobedo Cabral = Anna Cabral; Cabral | Kaveh Madani = Madani | Nelson Pass = Pass | Miranda Du = Du | Gurdev Khush = Khush | David Kappos = Kappos | Diane Bryant = Bryant | Edward DeLong = DeLong | Laurie Grindle = Grindle | Patricia Cowings = Cowings | Kimberly Budil = Kim Budil; Budil | Maurice Gallagher = Gallagher | Anthony Soohoo = Soohoo | Jeffrey Katz = Katz | Eric Mar = Mar | Christopher Newhall = Newhall; Chris Newhall | Henry Wedler = Wedler; Hoby Wedler
[100] Katherine Esau = Esau
`,"../../prompts/apartments.txt":`prompt: Name a Davis apartment complex
category: town
drop: apartments, apartment
generic: west, north, south, first, fifth, town, college, community, villa, village, villas, place, park, parks, garden, tree, green, leaf, circle, lane, house, farm, studios, avenue, townhouses, point, creek, casa, arms, square, academy, ranch, manor, george, twin
source: https://localwiki.org/davis/Apartments

[10] The U = University Village; The U University Village | The Colleges at La Rue = Colleges at La Rue; The Colleges | The Ramble = Ramble | The Drake = Drake
[15] The Green at West Village = The Green; West Village | Sol at West Village = Sol | Lexington = The Lexington | The Arbors = Arbors | Sycamore Lane | The Edge = Edge; Alder Ridge | Tanglewood | Greystone
[30] Alvarado Parkside | Alvarado Sunset | Chaparral | The Trees = Trees | The Willows = Willows | Wake Forest | Orchard Park | Primero Grove = Primero | Russell Park | Solano Park | Parkside | University Court | University Commons | The Lofts = Lofts | The Grove at Davis = The Grove; Grove | Identity | Pinon = Piñon | Arlington Farm | Oakshade Commons = Oakshade | Atriums at La Rue Park = The Atriums; Atriums; La Rue Park | Casitas = Las Casitas | The Viridian = Viridian | Almondwood
[60] Adobe at Evergreen = Adobe | Aggie Square | Alhambra | Allégre = Allegre | Anderson Court | Anderson Place | Aspen Village | Avalon | Cambridge House | Cascade | Chautauqua | Chestnut Place | Clubside | Cranbrook | Crystal Grove Lane = Crystal Grove | DaVinci = Da Vinci | Eastlake | Ellington | Fountain Circle | Fox Creek | Glacier Point | Greenbriar | Hanover Place | Heather Glen | J Street | La Casa de Flores = Casa de Flores | La Salle | Lakeshore | Meadow Ridge | Pennsylvania Place | Pepperwood | Portage Bay | Renaissance Park | Rosewood Park | Saratoga West | Seville at Mace Ranch = Seville | Silverstone | Sorrento | Stratford Place = Stratford | Sundance | Suntree | Tamarack | Temescal | Terracina | Twin Pines | Tuscany Villas | University House | University Pines | University Square | Viking | Woodside | College Town Commons | Pacifico | Stonegate Village = Stonegate | Pinecrest | Sterling Pointe
[85] 407 First Street | 8th and Wake = Eighth and Wake | Academy Lane | Aggie Garden | Americana Arms | Brisa Villas | Cal Davis | Camellia | Cesar Chavez Plaza = Cesar Chavez | Chateau | Clearwater | Crescent Villa | Dartmouth | Davis Townhouse | Davisville | Eleanor Roosevelt Circle = Eleanor Roosevelt | El Macero Village | Fifth Avenue Place | Glide Place | Green Leaf College Square = College Square | Hanover North Studios = Hanover North | Ikkyu | Kensington | Kober | Lanai Garden | Le Tournesol | Marco at Cannery = Marco | Orange Tree | Owendale Community = Owendale | Oxford Parkside | Parque Plaza | Parque Santiago | Patio | Redwood Tree | Regency Arms | Rosa Parks Townhouses = Rosa Parks | Sherwood & Forest Arms = Sherwood; Forest Arms | Slatter's Court = Slatters | Sojourner Truth Garden = Sojourner Truth | St. George = Saint George | Triebhaus | VJ Manor | Walnut Manor | Westwood Townhouse = Westwood | Windmere | Wong | Kings & Queens = Kings and Queens | Glenwood Arms | Christie Court | 811 H Street | Eighth Street Apartments = 8th Street Apartments | Campus Manor | C Street Apartments | I Street Apartments
[100] Sharps and Flats
`,"../../prompts/arboretum-animals.txt":`prompt: Name an animal you might spot in the Arboretum
category: outdoors
source: https://localwiki.org/davis/Arboretum

[10] Duck = Ducks; Mallard; Duckling; Ducklings; Baby Duck; Baby Ducks; Drake | Squirrel = Squirrels; Ground Squirrel; Chipmunk; Fox Squirrel; Gray Squirrel | Turtle = Turtles; Tortoise; Pond Turtle; Red-Eared Slider; Slider; Snapping Turtle | Bird = Birds
[15] Goose = Geese; Canada Goose; Gosling; Goslings
[30] Fish = Minnow; Bass; Catfish; Goldfish; Koi; Sunfish; Mosquitofish | Frog = Frogs; Bullfrog; Toad; Tadpole; Tadpoles; Treefrog; Tree Frog | Rabbit = Rabbits; Bunny; Jackrabbit; Hare; Cottontail; Bunny Rabbit | Bee = Bees; Honeybee; Bumblebee | Hawk = Hawks; Raptor; Red-Tailed Hawk; Cooper's Hawk; Bird of Prey | Butterfly = Butterflies; Monarch; Monarch Butterfly; Moth; Caterpillar | Heron = Herons; Great Blue Heron; Blue Heron; Green Heron | Dog = Dogs; Puppy; Puppies; Doggo; Corgi; Golden Retriever | Raccoon = Racoon; Coon | Turkey = Wild Turkey | Snake = Gopher Snake; Garter Snake; King Snake; Rattlesnake | Insects = Insect; Bug; Bugs
[60] Egret = Egrets; Snowy Egret; Great Egret | Dragonfly = Dragonflies | Peacock = Peacocks; Peahen; Peafowl | Wood Duck | Hummingbird | Owl = Owls; Barn Owl; Great Horned Owl | Crow = Crows; Raven; Ravens | Lizard = Lizards; Fence Lizard; Skink; Alligator Lizard; Blue Belly Lizard | Carp | Cat = Cats; Kitty; Kitten; Feral Cat; Stray Cat | Skunk = Striped Skunk | Opossum = Possum | Coyote | Bat | Mouse = Mice; Deer Mouse | Rat = Roof Rat; Norway Rat | Fox = Red Fox | Pigeon = Rock Pigeon | Dove = Mourning Dove | Blue Jay = Jay; Bluejay; Scrub Jay | Robin | Seagull = Gull | Woodpecker | Magpie = Yellow-billed Magpie | Sparrow | Finch = Goldfinch; House Finch | Vulture = Turkey Vulture; Buzzard | Ant | Spider | Mosquito = Mosquitoes | Ladybug | Falcon = Kestrel | Quail = California Quail
[85] Cormorant = Cormorants | Pipevine Swallowtail = Pipevine Caterpillar; Swallowtail | Beaver = Beavers | Muskrat | Night Heron = Black-crowned Night Heron | Merganser = Mergansers | Kingfisher = Belted Kingfisher | Swallow = Barn Swallow; Cliff Swallow | Blackbird | Mockingbird | Starling | Coot | Grebe | Swan = Tundra Swan | Gopher = Pocket Gopher | Mole | Vole | Shrew | Porcupine | Crayfish = Crawdad; Crawfish | Salamander
[100] River Otter = Otter; Otters; River Otters
`,"../../prompts/arboretum-gardens.txt":`prompt: Name a garden or collection in the Arboretum
category: outdoors
drop: garden, collection, grove, of, california, native, plants
source: https://en.wikipedia.org/wiki/University_of_California,_Davis,_Arboretum

[10] T. Elliot Weier Redwood Grove = Redwood; Redwoods; Weier Redwood; Big Trees; Redwood Forest; Forest
[15] Australian Collection = Australia; Eucalyptus; New Zealand; Eucalyptus Trees; Gum Trees | Desert Collection = Cactus; Cacti; Succulent; Succulents
[30] Peter J. Shields Oak Grove = Shields Oak; Oak; Oaks; Oak Trees; Oak Forest | East Asian Collection = East Asia; Asian; Japanese Garden; Chinese Garden | Mediterranean Collection | Carolee Shields White Flower Garden = White Flower; Moon Garden; Gazebo; White Garden; Wedding Garden
[60] Ruth Risdon Storer Garden = Storer; Ruth Storer; Valley-Wise | Conifer Collection = Conifers; Pine Trees; Pines; Evergreens | South American Collection = South America | Native American Contemplative Garden = Native American | North Coast Collection | Hummingbird GATEway Garden = Hummingbird; Pollinator Garden | Arboretum GATEway Garden = Gateway
[85] Eric E. Conn Acacia Grove = Acacia; Acacias | Mary Wattis Brown Garden = Mary Wattis Brown Garden of California Native Plants; Mary Wattis Brown; Native Plants; California Natives; Native Plant Garden | Southwest U.S.A. and Mexican Collection = Southwest; Mexican; Southwest USA Mexican | California Foothill Collection = Foothill; Foothills | Arboretum Terrace Garden = Terrace; Lois Crowe Patio; Lois Crowe | Valley Oak Grove = Valley Oak | Animal Science GATEway Garden = Animal Science | Good Life Garden = Good Life | California Rock Garden = Rock; Geology Garden | Nature's Gallery Court = Nature's Gallery
[100] Warren G. Roberts Redbud Collection = Redbud; Roberts Redbud; Redbuds
`,"../../prompts/arc-spots.txt":`prompt: Name something you can do or use at the ARC
category: campus
drop: the, a, room, courts, court
source: https://campusrecreation.ucdavis.edu/arc/amenities-and-equipment
note: You are paying for it either way. Might as well know what's in there.

[10] Weights = Weight Room; Weightlifting; Lift; Lifting; Lift Weights; Dumbbells; Bench Press; Squat Rack; Gym; Machines; Weight Machines; Pump Iron; Work Out; Workout; Working Out; Exercise; Strength Training; Free Weights | Climbing Wall = Rock Wall; Rock Climbing; Climbing; Bouldering; Climb | Basketball = Basketball Courts; Play Basketball; Shoot Hoops; Hoops
[15] Treadmill = Treadmills; Cardio; Treadmills and Bikes; Cardio Machines; Running Machine | Indoor Track = Track; Running; Run; Running Track; Walk; Jog; Walking; Jogging | Group Exercise = Group Fitness; Yoga; Zumba; Pilates; Fitness Classes; Fitness Class; Classes; Class; Yoga Class; Exercise Class; Dance Class; Workout Class; Barre; Kickboxing
[30] Racquetball = Racquetball Courts; Racket Ball; Racquet Ball | Exercise Bike = Stationary Bike; Bikes; Spin; Spin Class; Cycling Studio; Cycling | Volleyball | Badminton | Locker Room = Lockers; Showers; Shower; Locker Rooms | Peet's Coffee = Peet's; Coffee; Cafe; Get Coffee; Coffee Shop | Study Lounge = Study; Lounge; Studying | Elliptical = Ellipticals; Elliptical Machine
[60] Squash = Squash Courts | Dance Studio = Dance; Dancing | Table Tennis = Ping Pong | Martial Arts Studio = Martial Arts; Karate; Boxing; Judo | The Market = Market; Snacks | Indoor Soccer = Soccer; Futsal | Stair Climber = Stairmaster; Stairs | Rowing Machine = Rower; Rowing; Erg | Equipment Rental = Equipment Desk; Rent Equipment
[85] Ballroom | Meeting Rooms = Conference Room; Meeting | Fit Yard = Outdoor Gym; Fitness Yard | Floor Hockey = Hockey; Indoor Hockey
[100] Wallyball
`,"../../prompts/asucd-units.txt":`prompt: Name something student government (ASUCD) runs or has run
category: campus
drop: asucd
source: https://localwiki.org/davis/ASUCD

[10] Unitrans = The buses; Buses; Bus; Bus System; The Bus; Double Deckers; Double Decker Bus | Coffee House = CoHo; The CoHo; Memorial Union Coffee House; Coffee Shop; Cafe | Picnic Day
[15] The Pantry = Pantry; Food pantry; Free Food; Free Groceries; Food Bank | Bike Barn = Bike Shop; Bike Repair | The California Aggie = California Aggie; The Aggie; Aggie; Newspaper; School Newspaper; Student Newspaper; The Paper
[30] Whole Earth Festival = Whole Earth; WEF | KDVS = Radio station; KDVS radio; Radio; College Radio | Aggie ReStore = Restore; Aggie Reuse; Thrift Store; Reuse Store
[60] Entertainment Council = Lawntopia; Concerts; Concert; Movie Nights | Creative Media | Experimental College | AggieTV = Aggie TV; Aggie Studios | Tipsy Taxi = Safety Transportation Service; Safe Rides; Safe Ride; Drunk Bus | Book Exchange | Housing Day = ASUCD Housing Day
[85] Cal Aggie Camp | Center for the Environment = Campus Center for the Environment; CCE | Office of Advocacy and Student Representation = OASR | Pride Festival = Pride | Housing Advising for Undergraduate Students = HAUS; Housing advising | Student Health and Wellness = SHAW | Mental Health Initiative | Innovation and Research Lab | Lobby Corps | Campus Cinema | Project Compost = Compost | Campus Safety
[100] Refrigerator Services = Mini fridge rentals; Mini fridges; Mini fridge; Fridge rental; Refrigerators
`,"../../prompts/band-instruments.txt":`prompt: Name an instrument in the UC Davis marching band
category: campus
drop: a, the
source: https://en.wikipedia.org/wiki/UC_Davis_Marching_Band
note: If you can carry it and it is loud, you are on the right track.

[10] Trumpet = Trumpets; Horn | Drums = Drum; Drumline; Percussion; Drum Line; Drum Set; Drummer
[15] Trombone = Trombones | Saxophone = Sax; Saxophones; Saxes | Flute = Flutes | Clarinet = Clarinets
[30] Tuba = Tubas | Snare Drum = Snare; Snares; Snare Drums | Bass Drum = Bass Drums | Cymbals = Cymbal
[60] Alto Saxophone = Alto Sax; Alto | Tenor Saxophone = Tenor Sax; Tenor | Piccolo = Piccolos | Mellophone = Mellophones; French Horn; Mello | Sousaphone = Sousaphones; Sousa
[85] Baritone = Baritone Horn; Marching Baritone; Euphonium | Baritone Saxophone = Bari Sax; Baritone Sax | Tenor Drums = Quads; Quints; Tenors; Toms
[100] Glockenspiel = Bells; Xylophone
`,"../../prompts/bart-stations.txt":`prompt: Name a BART station
category: california
drop: station, street, st, bart
source: https://en.wikipedia.org/wiki/List_of_Bay_Area_Rapid_Transit_stations

[10] San Francisco International Airport = SFO; SFO Airport; San Francisco Airport | Downtown Berkeley = Berkeley | Embarcadero | Richmond | Powell Street = Powell
[15] Montgomery Street = Montgomery | Civic Center/UN Plaza = Civic Center; UN Plaza | Oakland International Airport = OAK; Oakland Airport | Fremont | Millbrae | MacArthur | Daly City | Dublin/Pleasanton = Dublin; Pleasanton; East Dublin | 16th Street Mission = 16th Street; 16th and Mission | 24th Street Mission = 24th Street; 24th and Mission
[30] Coliseum = Oakland Coliseum | West Oakland | Walnut Creek | Concord | Antioch | Lake Merritt | Fruitvale | Milpitas | Berryessa/North San José = Berryessa; North San Jose; San Jose | Balboa Park | Glen Park | Rockridge | Ashby | North Berkeley | 12th Street Oakland City Center = 12th Street; Oakland City Center | 19th Street Oakland = 19th Street | Hayward | Union City
[60] El Cerrito del Norte = Del Norte | El Cerrito Plaza = El Cerrito | Orinda | Lafayette | Pleasant Hill/Contra Costa Centre = Pleasant Hill; Contra Costa Centre | San Leandro | San Bruno | South San Francisco = South City; South SF | Colma | Castro Valley | Pittsburg/Bay Point = Bay Point; Pittsburg | Warm Springs/South Fremont = Warm Springs; South Fremont | Bay Fair = Bayfair
[85] South Hayward | West Dublin/Pleasanton = West Dublin; West Pleasanton | North Concord/Martinez = North Concord; Martinez
[100] Pittsburg Center
`,"../../prompts/beef-cuts.txt":`prompt: Name a cut of beef
category: farm
drop: steak, beef, roast
source: https://en.wikipedia.org/wiki/Cut_of_beef
note: She'd rather you didn't.

[10] Ribeye = Rib eye; Entrecote; Rib eye steak | Brisket = Corned Beef; Pastrami | Filet mignon = Filet; Fillet; Tenderloin; Beef tenderloin | Sirloin
[15] T-bone = Tbone | Tri-tip = Tritip; Tri tip; Santa Maria Steak | Flank = London Broil | New York strip = Strip steak; NY strip; Strip; New York; Kansas City Strip; Kansas City
[30] Skirt steak = Skirt; Fajita; Fajita Meat | Chuck = Chuck steak; Pot Roast; Chuck Roast; Chuck Roll | Short ribs = Short rib; Ribs; Beef Ribs; Beef Rib; Galbi; Kalbi | Porterhouse | Prime rib = Rib; Rib roast; Standing Rib Roast; Rib Steak | Top sirloin | Rump
[60] Round = Round steak; Eye of round | Shank = Shin | Oxtail = Tail | Tongue = Beef tongue; Lengua | Plate | Short loin = Loin | Bottom sirloin | Top round = Topside | Flat iron | Cheek = Beef cheek; Cachete; Barbacoa | Neck | Hanger = Hanger steak; Onglet; Hangar steak | Tomahawk
[85] Clod = Shoulder clod; Shoulder; Beef clod | Tournedos | Silverside = Bottom round | Thick flank = Top rump | Fore rib | Picanha = Rump cap; Coulotte
[100] Feather blade = Featherblade
`,"../../prompts/big-sky.txt":`prompt: Name a school in the Big Sky, where Aggie football plays
category: campus
drop: university, of, the
source: https://en.wikipedia.org/wiki/Big_Sky_Conference
note: Sac State left. We are not talking about it.

[10] UC Davis = Davis; Aggies | Cal Poly = Cal Poly SLO; Cal Poly San Luis Obispo; Mustangs
[15] Montana = Grizzlies; Griz | Montana State = Bobcats
[30] Idaho = Vandals | Portland State = Vikings | Eastern Washington = EWU; Eagles
[60] Idaho State = Bengals | Weber State = Weber; Wildcats | Northern Arizona = NAU; Lumberjacks
[85] Northern Colorado = UNC; Bears | Southern Utah = SUU; Thunderbirds | Utah Tech = Trailblazers | UT Rio Grande Valley = UTRGV; Rio Grande Valley
[100] Francis Marion
`,"../../prompts/bike-parts.txt":`prompt: Name a part of a bicycle
category: outdoors
source: https://en.wikipedia.org/wiki/List_of_bicycle_parts
note: You live in a town with more bikes than cars. You should own this one.

[10] Wheel = Wheels | Pedal = Pedals | Chain | Handlebar = Handlebars; Bars; Steering; Steering Bar | Seat = Saddle; Cushion; Bike Seat; Banana Seat | Brake = Brakes
[15] Tire = Tires; Tyre; Rubber | Gear = Gears; Cog; Cogs; Cogwheel | Frame = Body | Bell = Horn; Ringer | Basket
[30] Spoke = Spokes | Kickstand = Stand | Fork | Rim = Rims | Inner Tube = Tube; Tubes | Light = Lights; Headlight; Tail Light; Lamp; Flashlight; Taillight | Seatpost = Seat Post | Rack = Rear Rack; Luggage Carrier; Back Rack; Cargo Rack | Reflector = Reflectors | Crank = Cranks; Crankset; Crank Arm | Brake Pad = Brake Pads | Brake Lever = Brake Levers; Hand Brake; Hand Brakes | Valve = Valve Stem; Air Valve; Valve Cap | Shifter = Shifters | Grip = Grips; Handlebar Grip | Fender = Fenders; Mudguard
[60] Derailleur = Derailer; Rear Derailleur; Front Derailleur | Hub = Hubs | Cassette | Stem | Axle | Sprocket = Sprockets | Chainring = Chain Ring; Chainrings | Headset | Bottom Bracket | Top Tube | Down Tube | Seat Tube | Head Tube | Disc Brake = Disc Brakes; Rotor; Disc Rotor | Caliper = Calipers | Training Wheels | Brake Cable = Cable; Cables | Bearing = Bearings; Ball Bearings | Quick Release = Quick Release Skewer; Skewer | Shock = Shocks; Suspension; Shock Absorber; Springs; Spring | Chain Guard = Chainguard | Water Bottle Cage = Bottle Cage; Water Bottle Holder; Cup Holder; Bottle Holder; Drink Holder
[85] Chainstay = Chain Stay | Seat Stay = Seatstay | Dropout = Dropouts; Fork End | Freewheel | Freehub | Jockey Wheel = Jockey Wheels | Spoke Nipple = Nipple; Nipples | Lug = Lugs | Cotter Pin = Cotter | Coaster Brake | Dynamo | Pannier = Panniers | Bar End = Bar Ends | Toe Clip = Toe Clips | Cleat = Cleats | Steerer Tube = Steerer | Rim Tape = Rim Strip | Presta Valve | Schrader Valve | Derailleur Hanger | Cable Housing = Housing | Crown = Fork Crown | Shim | Spacer = Spacers; Headset Spacer | Seatpost Clamp = Seat Clamp | Bead
[100] Ferrule = Ferrules
`,"../../prompts/bike-shops.txt":`prompt: Name a place that has sold or fixed bikes in Davis
category: town
drop: bike, bikes, bicycle, shop
source: https://localwiki.org/davis/Bike_Shops
note: Past shops count.

[10] Bike Barn = The Bike Barn; Barn; Campus Bike Shop; UC Davis Bike Shop
[15] Ken's Bike-Ski-Board = Ken's; Ken's Bike and Ski; Ken's Bike Ski Board
[30] Freewheeler = Freewheeler Bicycle Center | Davis Bike Collective = Bike Collective; Collective; Bike Church; Bike Coop; Bike Co-op | B&L Bike Shop = B&L; BL; B and L | APEX Cycles = Apex
[60] Green Bicycle Depot = Bike Depot; Green Depot; Green Bicycle | Davis Cyclery = Cyclery | Wheelworks | Bike Garage = Garage
[85] T&M Bike Shop = T&M; TM; T and M | Davis Bike Exchange = Bike Exchange | Blisworks Bikes = Blisworks | Sangha Cycling = Sangha | Bicycle Engineering | Innerlight Cycles = Innerlight | Davis Bike Repair | Bicycle Medic | Real Bicycles | The Bike People = Bike People | Bike Hub | Mad Cat Bicycles = Mad Cat
[100] Toby's Mobile Workshop = Toby's
`,"../../prompts/bio-majors.txt":`prompt: Name a major in the College of Biological Sciences
category: academics
source: https://www.ucdavis.edu/colleges-and-schools/college-biological-sciences
note: There are eleven. Somebody on your floor is in one of them.

[10] Biological Sciences = Biology; Bio; Bio Sci; Biological Science; General Biology | Neurobiology, Physiology and Behavior = NPB; Neurobiology; Neuro; Neuroscience; Physiology; Brain Science; Brain
[15] Biochemistry and Molecular Biology = Biochemistry; Biochem; BMB; Molecular Biology
[30] Genetics and Genomics = Genetics; GGG; Genomics; DNA; Genes | Molecular and Medical Microbiology = Microbiology; Micro; Medical Microbiology; MMM; Bacteria; Germs | Cell Biology = Cell Bio; CBI; Molecular and Cellular Biology; Molecular and Cell Biology; MCB
[60] Human Biology = Human Bio | Evolution, Ecology and Biodiversity = EEB; EVE; Evolution; Ecology; Evolution and Ecology; Biodiversity | Plant Biology = Plant Bio; Botany; PLB; Plants; Plant Science
[85] Marine and Coastal Science = Marine Biology; Marine Science; Marine Ecology; MCS
[100] Systems and Synthetic Biology = Synthetic Biology; Systems Biology; SSB
`,"../../prompts/cafes-dessert.txt":`prompt: Name a Davis spot for coffee, tea or dessert, past or present
category: town
drop: cafe, coffee
generic: common, list, village, world, root, stand, road, south, corner, sweet, them, tea, house, brew, yogurt, frozen, donuts, bagel, bagels, dessert, desserts, cake, candy, bakery, bread, roasters, creamery, juice, davis, black, street, fruit
source: https://localwiki.org/davis/Cafes

[10] Mishka's = Mishka's Cafe; Mishkas | Starbucks | Philz Coffee = Philz
[15] Peet's Coffee = Peets | Temple Coffee = Temple | The Coffee House = CoHo; Coffee House; Campus Coffee Shop | Baskin Robbins | Crepeville
[30] Dutch Bros | Teabo | Lazi Cow = Lazy Cow | Yolo Berry Yogurt = Yoloberry; Yolo Berry | Cultivé Frozen Yogurt = Cultive | Davis Creamery | Sweet and Shavery | Mochinut | Tea List = The Tea List | Jamba Juice = Jamba | Noah's Bagels = Noahs | Gong Cha | Sharetea = Share Tea | T4 = T4 Tea For U; Tea For U | Quickly | Cold Stone Creamery = Coldstone | The Old Teahouse = Old Tea House | Tomo Tea House = Tomo | Insomnia Cookies = Insomnia | Ben & Jerry's | Teaspoon | Yogurtland | Dairy Queen = DQ
[60] Delta of Venus | Common Grounds | Cloud Forest Cafe = Cloud Forest | Black Frog Coffee = Black Frog | Let Them Eat Cake | The Candy House of Davis = Candy House | Fluffy Donuts | The Posh Bagel = Posh Bagel | Icekrimski = Icekrimski Cafe | Konditorei | Pachamama Coffee = Pachamama | Village Bakery | Cafe Bernardo | Cargo Coffee | Volt Coffee | Camellia Coffee Roasters = Camellia | Jasmine Tea House | Bio Brew | World Traveler Coffee Roasters | Upper Crust Baking = Upper Crust; Upper Crust Bakery | Vampire Penguin | Pinkberry | Estelle Bakery = Estelle; Estelle Bakery & Patisserie | MandRo Teahouse = Mandro; Mandro's | Ciocolat | Tapioca Express
[85] Rosetta Cafe = Rosetta | Root of Happiness | Yolo Fruit Stand | Espresso Road | Cafe 110 | Davis Bread and Desserts | Sugar Daddies | Jake's Desserts = Jakes | 3rd & U Cafe = 3rd and U; Third and U | Barista Brew Cafe | CoHo South = South CoHo | Farmer's Kitchen Cafe = Farmers Kitchen | Seattle's Best Coffee = Seattle's Best | Marvelli's | Leatherby's | The Good Scoop = Good Scoop | Bon Mange
[100] A Corner to Myself
`,"../../prompts/campus-animals.txt":`prompt: Name an animal you can find on the UC Davis campus
category: campus
drop: a, the
source: https://localwiki.org/davis/Arboretum
note: From the barns to the Arboretum. Roommates don't count.

[10] Cow = Cows; Cattle; Dairy Cow; Beef Cattle; Calf; Bull; Steer; Steers
[15] Horse = Horses; Pony; Mare; Foal | Goat = Goats | Sheep = Lamb; Lambs; Ram; Ewe | Duck = Ducks; Mallard; Mallards | Bird = Birds; Birdie
[30] Squirrel = Squirrels; Ground Squirrel; Chipmunk | Dog = Dogs; Puppy; Puppies; Service Dog; Doggo; Corgi | Pig = Pigs; Swine; Hog; Hogs; Piglet | Chicken = Chickens; Hen; Hens; Rooster; Poultry | Monkey = Monkeys; Primate; Primates; Macaque; Rhesus Macaque; Rhesus Monkey; Rhesus Monkeys | Fish = Sturgeon; Trout; Koi; Bass; Goldfish
[60] Turtle = Turtles; Pond Turtle | Goose = Geese; Canada Goose; Canada Geese | Cat = Cats; Kitten; Kitty; Feral Cat; Stray Cat | Rabbit = Rabbits; Bunny; Bunnies | Turkey = Turkeys; Wild Turkey; Wild Turkeys | Egret = Egrets; Heron; Herons; Great Blue Heron | Frog = Frogs; Toad; Toads; Tadpole | Rat = Rats | Bee = Bees; Honey Bee; Honeybee; Honeybees | Owl = Owls; Barn Owl; Great Horned Owl | Hawk = Hawks; Raptor; Raptors; Red-Tailed Hawk | Eagle = Eagles; Golden Eagle; Bald Eagle | Mouse = Mice; Lab Mice | Raccoon = Racoon | Lizard = Fence Lizard; Skink | Snake | Butterfly = Monarch | Crow | Pigeon = Dove | Insects = Insect; Bug; Bugs; Cockroach; Ant; Spider; Beetle; Flies; Fly
[85] Hamster = Hamsters | Cormorant = Cormorants | Otter = Otters; River Otter; River Otters | Peacock = Peacocks; Peafowl | Falcon = Falcons; Kestrel; Peregrine Falcon | Vulture = Vultures; Turkey Vulture | Parrot = Parrots | Skunk | Opossum = Possum | Coyote | Bat | Fox = Red Fox | Hummingbird | Woodpecker | Magpie
[100] Quail = Japanese Quail; Quails
`,"../../prompts/campus-apartments.txt":`prompt: Name an apartment complex or co-op on campus, past or present
category: campus
drop: apartments, apartment, the, at, complex, housing
source: https://housing.ucdavis.edu/apartments/
note: Commute: short. Waiting list: long.

[10] The Green at West Village = The Green; Green; West Village
[15] The Colleges at La Rue = The Colleges; Colleges; La Rue
[30] Orchard Park | Russell Park | Primero Grove = Primero | Viridian | The Ramble = Ramble | Solano Park | The Domes = Domes; Baggins End; Dome
[60] Solstice = The Solstice | Sol at West Village = Sol | The Atriums at La Rue Park = Atriums; Atrium; The Atriums; La Rue Park | Tri-Cooperatives = Tri Co-ops; Tri Coops; Pierce Co-op; Pierce; Co-op; Co-ops; Coop; Coops; Davis Student Cooperative; Davis Student Co-op; DSC
[85] Aggie Village
[100] Agrarian Effort
`,"../../prompts/campus-food.txt":`prompt: Name a place to get food or coffee on campus
category: campus
source: https://housing.ucdavis.edu/dining/

[10] Coffee House = CoHo; the CoHo; ASUCD Coffee House; MU; Memorial Union; Student Union; ASUCD CoHo | The Silo = Silo; Silo Restaurants | Segundo DC = Segundo; Segundo Dining Commons
[15] Tercero DC = Tercero; Tercero Dining Commons | Cuarto DC = Cuarto; Cuarto Dining Commons | Latitude = Latitude Restaurant
[30] The Gunrock = Gunrock; Gunrock Pub; Campus Pub; Pub; Campus Bar | Peet's at the Silo = Peet's; Peets Coffee; Peet's Coffee; Peets Silo; Silo Coffee | Food Trucks = Food Truck; Taco Truck; Lunch Truck; Mobile Food | Silo Market | South Silo
[60] Peet's at the ARC = ARC Peet's; Peets at the ARC; The ARC | Tercero Market | Segundo Market | Cuarto Market | Latitude Market | YoloBerry Yogurt = Yoloberry; Yolo Berry; Frozen Yogurt; Froyo; Yogurt Place
[85] Spokes = Spokes Grill | Sage Street Market = Sage Street; Sage Street Cafe | Scrubs = Scrubs Cafe; Scrubs Market | International Center Coffee = International Center
[100] King Hall Coffee = King Hall; King Hall Cafe
`,"../../prompts/campus-halls.txt":`prompt: Name a campus building with "Hall" in its name
category: campus
drop: hall
source: https://localwiki.org/davis/Campus_Buildings
note: Residence halls have their own question, so they don't count here.

[10] Wellman | Olson | Mrak = Administration Building; Admin Building; Chancellor's Office | Kemper
[15] Young | Hart | Storer | Haring
[30] Hunt | Briggs | Hutchison | Kerr | King | Sproul | Voorhies | Wickson | Bainer | California | Sciences Lecture = Sciences Lecture Hall; 123 Sciences; Sci Lec; Science Lecture Hall
[60] North | South | Dutton | Cruess | Everson | Kleiber | Meyer | Robbins | Walker | Hoagland | Rock = Peter A. Rock | Ghausi | Freeborn | Wright | Gallagher = Maurice J. Gallagher Hall | Tupper
[85] Asmundson | Veihmeyer | Bowley | Schalm | Roessler | Gladys Valley = Valley
[100] Hoagland Hall Annex = Hoagland Annex
`,"../../prompts/campus-spots.txt":`prompt: Name a campus building or landmark that isn't a "Hall"
category: campus
generic: hall, life, water, student, community, south, center, building, house, family, institute, academic, laboratory, facility, star, cross, cultural, california, creek, sciences, robert, coffee, pool
source: https://localwiki.org/davis/Campus_Buildings

[10] Memorial Union = MU; the MU | Shields Library = Shields; Peter J. Shields Library; library; Main Library | The Silo = Silo | The ARC = ARC; Activities and Recreation Center; Gym; The Gym; Campus Gym; Rec Center
[15] Mondavi Center = Mondavi; Performing Arts Center; Concert Hall; Theater | The Death Star = Death Star; Social Sciences and Humanities Building; SSH; Social Sciences; Social Sciences Building; Metal Building; Silver Building; Spaceship Building; Maze Building | Manetti Shrem = Manetti Shrem Museum; Shrem; Art Museum; Museum
[30] Bike Barn | The Quad = Quad; The Lawn; Main Quad; Hammocks; Big Lawn | Coffee House = CoHo | The Arboretum = Arboretum; Arb; Duck Pond; Creek; The Creek; Botanical Garden | Student Community Center = SCC | Rec Pool = Recreation Pool; Swimming Pool; Outdoor Pool; The Pool | Water Tower = Water Towers; The Big Water Tower | UC Davis Bookstore = Bookstore; Campus Store | Aggie Stadium = UC Davis Health Stadium; Health Stadium; Football Stadium; Football Field | The Pavilion = Pavilion; ARC Pavilion; University Credit Union Center | California Hall = California Lecture Hall; Cal Hall | The Eggheads = Eggheads; Egghead; Bookhead; Eye on Mrak
[60] South Silo | The Dairy = Dairy; Cows; Cow Barn; Dairy Barn; Cow Farm | Physics Building | Chemistry Building | Life Sciences Building = Life Sciences | Mathematical Sciences Building = MSB; Math Sciences | Hickey Gym = Hickey | The Domes = Domes; Baggins End | Craft Center = Pottery Studio | The Grove = Surge III; Surge 3 | Music Building | Art Building | Cross Cultural Center | Buehler Alumni Center = Alumni Center; Buehler | Equestrian Center = Horse Barn; Stables | Robert Mondavi Institute = RMI | Teaching and Learning Complex = TLC | The Gunrock = Gunrock Pub; Silo Pub; Gunrock | Quad Parking Structure = Quad Parking; Quad Structure
[85] Hog Barn = Pig Barn; Pig Farm | Wyatt Pavilion = Wyatt; Wyatt Theatre | Arena Theatre = Arena Theater | Schaal Aquatics Center = Schaal | California Raptor Center = Raptor Center | University Airport = Airport; Runway | Academic Surge | Surge II = Surge 2 | Surge IV = Surge 4 | Aggie Surplus = Bargain Barn; Surplus Store | Crocker Nuclear Laboratory = Crocker; Crocker Nuclear Lab | Putah Creek Lodge | Cole Facility | Eichhorn Family House | B Barn | Genome and Biomedical Sciences Facility = Genome Center; GBSF | Primate Center = California National Primate Research Center; Primate Research Center | Campus Carillon = Carillon
[100] Incinerator Building = Incinerator
`,"../../prompts/campus-store.txt":`prompt: Name something you can buy at the UC Davis Campus Store
category: campus
drop: a, the, uc, davis, ucd, aggie, aggies, new
source: https://www.ucdavis.edu/news/2018-holiday-gift-guide
note: Everything here also comes in a version that says "Mom".

[10] Sweatshirt = Hoodie; Hoodies; Sweatshirts; Crewneck; Sweater; Sweaters; Pullover; Zip Up; UC Davis Hoodie | T-Shirt = Shirt; Shirts; T-Shirts; Tee; Clothes; Clothing; Merch; Apparel; Jersey; Tank Top; Polo; Long Sleeve | Textbooks = Textbook; Books; Book
[15] Hat = Hats; Baseball Cap; Cap; Beanie; Bucket Hat; Trucker Hat; Visor | Mug = Mugs; Coffee Mug; Cup; Shot Glass; Glass; Glasses | Notebook = Notebooks; Binder; Paper; Notepad | Pens = Pen; Pencil; Pencils; Highlighter; Highlighters; Markers; Stationery; School Supplies; Office Supplies | Water Bottle = Water Bottles; Hydro Flask; Tumbler; Nalgene; Thermos | Laptop = Computer; Laptops; Computers; MacBook; iPad | Backpack = Backpacks; Bag; Tote Bag; Tote; Duffel; Duffel Bag; Bags
[30] Stickers = Sticker; Decal; Decals | Lanyard = Lanyards; Keychain; Keychains | Blue Book = Blue Books; Bluebook; Scantron; Scantrons; Green Book; Exam Book | Sweatpants = Pants; Joggers; Shorts; Leggings; Pajama Pants | Jacket = Jackets; Coat; Windbreaker | Snacks = Snack; Candy; Chips; Food; Gum; Chocolate; Granola Bar | Socks = Sock | Calculator = Calculators | Drinks = Soda; Water; Coffee; Energy Drink
[60] Batteries = Battery | Jewelry = Necklace; Earrings; Bracelet | License Plate Frame = License Plate; License Plate Holder; License Frame | Stuffed Cow = Plush Cow; Cow Plush; Stuffed Animal; Stuffed Animals; Plushie; Plushies; Teddy Bear; Plush; Cow | Cap and Gown = Graduation Gown; Grad Cap; Gown; Graduation Cap; Stole; Regalia | Charger = Chargers; Phone Charger; Laptop Charger; Cable | Headphones = Earbuds; AirPods; Earphones | Postcard = Postcards; Card; Cards; Greeting Card | Ornament = Ornaments; Christmas Ornament | Umbrella = Umbrellas | Gift Card = Gift Cards | Art Supplies = Paint; Sketchbook; Art Supply | Lab Coat = Lab Coats; Goggles; Lab Goggles | Flag = Pennant; Banner; Flags | Blanket = Blankets | iClicker = Clicker
[85] Honey = Local Honey; Wildflower Honey | Diploma Frame = Diploma Frames; Diploma Holder | Wine = Campus Wine; Wine Glass; Wine Glasses | Baby Clothes = Onesie; Baby Onesie; Kids Clothes | Class Ring = Ring | Pet Gear = Dog Collar; Dog Leash; Dog Bandana; Dog Clothes | Tie = Ties; Scarf; Scarves
[100] UC Davis Olive Oil = Olive Oil
`,"../../prompts/campus-streets.txt":`prompt: Name a street on or along the UC Davis campus
category: streets
drop: street, st, road, rd, drive, dr, avenue, ave, lane, ln, way, circle, court, place, boulevard, blvd, hall, the
source: https://www.openstreetmap.org/copyright
note: Mostly professors and livestock. One is just sheep.

[10] Russell Boulevard = Russell | La Rue Road = La Rue; LaRue | Hutchison Drive = Hutchison; Hutchinson
[15] A Street | First Street = 1st Street; 1st; First | Old Davis Road = Old Davis | California Avenue = California | Shields Avenue = Shields; Peter J. Shields Avenue; One Shields; One Shields Avenue | Howard Way = Howard
[30] Mrak Hall Drive = Mrak | Arboretum Drive = Arboretum | Dairy Road = Dairy | Health Sciences Drive = Health Sciences; Health Science | East Quad Avenue = East Quad | West Quad Avenue = West Quad | North Quad = North Quad Avenue | Sage Street = Sage | Orchard Park Drive = Orchard Park; Orchard Park Circle | Orchard Road = Orchard
[60] Garrod Drive = Garrod | Extension Center Drive = Extension Center | Bioletti Way = Bioletti | Kleiber Hall Drive = Kleiber | Bainer Hall Drive = Bainer | Regan Hall Circle = Regan | Tercero Hall Circle = Tercero | Beckett Hall Circle = Beckett | Hopkins Road = Hopkins | Brooks Road = Brooks | Stadium Way = Stadium | Alumni Lane = Alumni | Tilia Street = Tilia | Jade Street = Jade | Mint Street = Mint | Solano Park Circle = Solano Park; Solano | Research Park Drive = Research Park | Airport Road = Airport | Equine Lane = Equine | Campbell Road = Campbell | Olive Tree Lane = Olive Tree | Aggie Lane = Aggie | Tennis Court Lane = Tennis | Ramble Road = Ramble
[85] Straloch Road = Straloch | Hilgard Lane = Hilgard | Cushing Way = Cushing | Crocker Lane = Crocker | Trotter Way = Trotter | Caprine Drive = Caprine | Equestrian Lane = Equestrian | Apiary Drive = Apiary | Bee Biology Road = Bee Biology; Bee | Blacksmith Road = Blacksmith | Hills Drive = Hills | Environmental Services Lane = Environmental Services | Levee Road = Levee | Citron Street = Citron | Celadon Street = Celadon | Acer Street = Acer | Horizon Street = Horizon | Atrium Way = Atrium | Blue Ridge Road = Blue Ridge | Newton Court = Newton | Feline Road = Feline | Putah Creek Lodge Drive = Putah Creek Lodge; Putah Creek | Parkway Circle = Parkway | Cottage Circle = Cottage | Windy Lane = Windy | West Chiles Road = West Chiles; Chiles
[100] Sheep Pen Alley = Sheep Pen
`,"../../prompts/capitol-corridor.txt":`prompt: Name a stop on Amtrak's Capitol Corridor besides Davis
category: around
drop: station
source: https://en.wikipedia.org/wiki/Capitol_Corridor

[10] Sacramento = The Capitol; State Capitol | San Jose = San Jose Diridon; Diridon | Berkeley
[15] Emeryville | Richmond
[30] Oakland Jack London Square = Oakland; Jack London; Jack London Square; Oakland Jack London | Martinez | Santa Clara University = Santa Clara
[60] Oakland Coliseum = Coliseum | Fremont = Fremont Centerville | Hayward | Roseville | Suisun-Fairfield = Suisun; Suisun City
[85] Fairfield-Vacaville = Vacaville; Fairfield | Santa Clara Great America = Great America | Auburn
[100] Rocklin
`,"../../prompts/cattle.txt":`prompt: Name a breed of cattle
category: outdoors
drop: cattle, cow
source: https://en.wikipedia.org/wiki/List_of_cattle_breeds

[10] Holstein = Holstein Friesian; Friesian; Black and White Cow; Dairy Cow; Spotted Cow; Milk Cow | Angus = Aberdeen Angus; Black Angus; Black Cow | Jersey | Texas Longhorn = Longhorn; Longhorns
[15] Highland = Scottish Highland; Highlander; Fluffy Cow; Hairy Cow; Fuzzy Cow; Scottish Cow | Wagyu = Kobe; Japanese Black | Hereford
[30] Brahman = Brahma | Guernsey | Brown Swiss | Charolais | Red Angus | Shorthorn = Milking Shorthorn; Beef Shorthorn | Limousin | Simmental | Belgian Blue | Belted Galloway = Oreo; Beltie | Dexter | Ayrshire
[60] Zebu | Galloway | Watusi = Ankole-Watusi; Ankole | Santa Gertrudis | Beefmaster | Brangus | Gelbvieh | Chianina | Piedmontese | White Park | Nelore | Gir = Gyr | Sahiwal | Corriente = Criollo | Red Poll | Devon = North Devon; Red Devon | Beefalo | Fleckvieh | Heck | Nguni | Normande | Kerry | Welsh Black | Chillingham | Dutch Belted = Lakenvelder | Florida Cracker = Cracker | Maine-Anjou
[85] Ongole | Guzerat = Kankrej | Droughtmaster | Speckle Park | Yakutian | Vechur | Boran | Murray Grey = Murray Gray | Bonsmara | Blonde d'Aquitaine | Montbéliarde | Gloucester | Aubrac | Hungarian Grey = Hungarian Gray | British White | Salers | Tarentaise | Norwegian Red | Pinzgauer | Randall = Randall Lineback; Lineback | Lincoln Red | South Devon | Sussex | Romagnola | Hérens = Herens | Marchigiana | Camargue | Villard-de-Lans
[100] Pineywoods = Piney Woods
`,"../../prompts/chancellors.txt":`prompt: Name a UC Davis chancellor, past, present or acting
category: people
drop: chancellor
firstnames: any
source: https://en.wikipedia.org/wiki/List_of_chancellors_of_the_University_of_California,_Davis

[10] Gary May = Gary S. May; May
[15] Linda Katehi = Katehi
[30] Larry Vanderhoef = Vanderhoef
[60] Emil Mrak = Mrak; Mrak Hall Guy | Ralph Hexter = Hexter
[85] James Meyer = Meyer | Stanley Freeborn = Freeborn
[100] Theodore Hullar = Hullar; Ted Hullar
`,"../../prompts/coho-foods.txt":`prompt: Name something you can eat or drink at the CoHo
category: campus
drop: a, the, some, coho, fresh
source: https://localwiki.org/davis/Coffee_House/Menu
note: Run by students since 1968. So is the line at noon.

[10] Sandwich = Sandwiches; Sub; Deli Sandwich; Turkey Sandwich; Ham Sandwich; Cold Sandwich; Hot Sandwich; Chicken Sandwich; Tuna Sandwich; Tuna | Burrito = Burritos; Bean Burrito; Chicken Burrito; Carnitas Burrito | Coffee = Iced Coffee; Cold Brew; Drip Coffee; Cup of Coffee; Caffeine; Cup of Joe; Black Coffee | Pizza = Pizzas; Pizza Slice; Slice of Pizza; Pepperoni Pizza; Cheese Pizza; Slice; Slice of Pie; Veggie Pizza
[15] Boba = Milk Tea; Boba Milk Tea; Bubble Tea; Boba Tea | Bagel = Bagels; Bagel and Cream Cheese; Bagel with Cream Cheese; Cream Cheese; Bagel Sandwich | Salad = Salads; Salad Bar; Caesar Salad; Greek Salad; Caesar; Greens | Pho = Noodle Soup; Noodles; Ramen; Vietnamese Noodles | Cookie = Cookies; Chocolate Chip Cookie; Sugar Cookie; Snickerdoodle
[30] Chicken = Grilled Chicken | Breakfast Burrito = Breakfast Burritos | Breakfast Bagel = Egg and Cheese Bagel; Breakfast Sandwich | Taco = Tacos | Quesadilla = Quesadillas | Nachos = Nacho; Chips and Salsa; Chips | Soup = Soups | Muffin = Muffins; Blueberry Muffin; Bran Muffin | Latte = Lattes; Iced Latte; Pumpkin Spice Latte | Tea = Iced Tea; Hot Tea; Green Tea; Matcha; Black Tea; Herbal Tea | Chai = Chai Latte; Chai Tea | Sushi = Sushi Roll; California Roll | Smoothie = Smoothies | Burger = Burgers; Veggie Burger; Turkey Burger; Hamburger; Cheeseburger; Cheeseburgers | Ice Cream = Ice Cream Cone | Soda = Coke; Pop; Fountain Drink; Sprite; Pepsi; Dr Pepper; Soft Drink; Diet Coke | Water = Water Bottle; Bottled Water | Juice = Orange Juice; Apple Juice | Fries = French Fries; Curly Fries; Potato Fries | Rice Bowl = Bowl; Burrito Bowl; Rice; Rice and Beans; Chicken Bowl
[60] Tofu = Tofu Sandwich; Tofu Salad | Chicken Tenders = Chicken Tender; Chicken Strips; Tenders; Chicken Nuggets | Mac and Cheese = Macaroni and Cheese; Mac n Cheese; Pasta; Spaghetti; Macaroni | Croissant = Croissants | Scone = Scones | Brownie = Brownies | Cinnamon Roll = Cinnamon Rolls; Cinnamon Bun | Cake = Cakes; Cupcake; Cupcakes | Hot Chocolate = Cocoa; Hot Cocoa | Mocha = Mochas; Cafe Mocha; White Mocha | Espresso = Espresso Shot | Cappuccino = Cappuccinos | Baked Potato = Potato; Baked Potatoes; Potatoes; Potato Bar | Curry = Curry Soup | Wrap = Wraps | Acai Bowl = Acai; Acai Bowls | Chili = Cornbread and Chili; Cornbread; Chili Stack | Fruit = Banana; Apple; Orange; Fruit Cup; Bananas; Apples; Oranges; Grapes | Casserole = Casseroles | Frozen Yogurt = Froyo; Yogurt | Pastry = Pastries; Danish; Donut; Doughnut; Donuts; Baked Goods; Pastry Case
[85] Enchurrito = Enchurritos; Bean Enchurrito | Clam Chowder = Chowder | Banana Bread = Zucchini Bread; Breakfast Bread | PB&J = PBJ; Peanut Butter and Jelly; Peanut Butter and Jelly Sandwich | Meatball Sandwich = Meatball Sub; Meatballs | Pastrami = Hot Pastrami; Pastrami Sandwich | Italian Soda | Americano | Ice Cream Sandwich = Cookie Ice Cream Sandwich | Root Beer Float = Float; Ice Cream Float | Hummus | Hard-Boiled Egg = Egg; Boiled Egg; Eggs; Scrambled Eggs | Carne Asada | Baguette = Bread; Roll
[100] Chicken Tetrazzini = Tetrazzini
`,"../../prompts/colleges.txt":`prompt: Name a college or school within UC Davis
category: academics
drop: college, school, of
source: https://www.ucdavis.edu/majors

[10] College of Engineering = Engineers | College of Letters and Science = L&S; Letters & Science; Letters and Sciences; Liberal Arts; Arts and Sciences; Arts and Science
[15] School of Veterinary Medicine = Vet School; Vet Med; Veterinary; Vet; Animal Doctor School; Veterinarian School; Vets
[30] College of Agricultural and Environmental Sciences = CAES; CA&ES; Agriculture; Ag School; Agricultural Sciences; Ag; Farming School; Aggie School; Environmental Science | College of Biological Sciences = CBS; Biological Science; Biology; Life Sciences; Bio Sci
[60] School of Law = King Hall; Law School; Law; Lawyer School | School of Medicine = Med School; Medical School; Med; Doctor School; Medical | Graduate Studies = Grad School; Graduate School; Grad Studies | Graduate School of Management = GSM; Business School; Management; Business; MBA; MBA Program; Biz School
[85] School of Education = Teaching School; Teacher School; Teaching Credential | Continuing and Professional Education = CPE; Continuing Education; Extension; UC Davis Extension
[100] Betty Irene Moore School of Nursing = Nursing; Nursing School; Betty Irene Moore
`,"../../prompts/cow-guts.txt":`prompt: Name a part of a cow's insides that dinner passes through
category: campus
drop: the, first, second, third, fourth
source: https://en.wikipedia.org/wiki/Ruminant
note: One stomach, four rooms. The cow has asked us to move on.

[10] Stomach = Stomachs; Belly; Tummy | Mouth = Teeth; Tongue
[15] Rumen = Paunch; First Stomach; Tripe
[30] Small Intestine = Intestine; Intestines; Guts; Gut; Duodenum; Jejunum; Ileum | Esophagus = Oesophagus; Throat; Gullet; Food Pipe; Neck | Large Intestine = Colon; Bowel; Rectum; Butt; Anus
[60] Abomasum = True Stomach; Reed
[85] Reticulum = Honeycomb | Cecum = Caecum
[100] Omasum = Bible; Manyplies; Psalterium
`,"../../prompts/craft-center.txt":`prompt: Name a craft you can learn at the UC Davis Craft Center
category: campus
drop: making, make, class, craft, crafts, art
source: https://campusrecreation.ucdavis.edu/recreation/craft-center/craft-center-classes
note: In the South Silo. They will let you weld.

[10] Ceramics = Pottery; Clay; Wheel Throwing; Throwing; Handbuilding; Pots; Mugs; Sculpture; Sculpting; Bowls; Make a Mug
[15] Woodworking = Wood; Woodshop; Wood Working; Carpentry; Woodwork; Furniture; Wood Carving; Whittling | Jewelry = Jewelry Making; Rings; Metalsmithing; Jewellery; Necklaces; Silversmithing; Beading; Earrings | Photography = Photo; Darkroom
[30] Crochet = Crocheting | Screen Printing = Screenprinting; Silkscreen; Printmaking; Silk Screening; T-Shirt Printing; Shirt Printing; Print Shirts | Sewing = Sew; Quilting; Embroidery; Clothes; Clothing | Welding = Weld; Metalworking | Glassblowing = Glass Blowing; Flameworking; Flame Working; Lampworking; Glass; Glass Working; Blow Glass; Glass Making | Knitting = Knit | Drawing = Figure Drawing; Sketching; Draw | Painting = Silk Painting; Paint
[60] Candle Making = Candle; Candles | Leatherworking = Leather; Leather Crafting; Leather Working | Mosaic = Mosaics; Glass Mosaic | Soap Making = Soap; Soaps | Stained Glass | Weaving = Weave; Loom | Dyeing = Tie Dye; Tie Dyeing; Dye | Glass Fusing = Fused Glass; Fusing
[85] Blacksmithing = Blacksmith; Forging | Glass Casting = Casting | Bookbinding = Book Binding
[100] Raku
`,"../../prompts/csu-campuses.txt":`prompt: Name a Cal State (CSU) campus
category: california
drop: csu, cal state, state, university, california state university
source: https://en.wikipedia.org/wiki/California_State_University
note: UCs don't count. Former campuses do.

[10] Sacramento State = Sac State; Sacramento; CSUS | San Diego State = SDSU; San Diego | Cal Poly San Luis Obispo = Cal Poly SLO; Cal Poly; SLO; San Luis Obispo | San José State = SJSU; San Jose
[15] San Francisco State = SFSU; SF State; San Francisco | Chico State = Chico | Long Beach State = Long Beach; CSULB | Fresno State = Fresno | Cal State Fullerton = Fullerton; CSUF
[30] Cal Poly Pomona = Pomona; CPP | Cal State LA = Los Angeles; CSULA; LA | Northridge = CSUN | East Bay = CSUEB; Hayward State; Cal State Hayward; Hayward | Sonoma State = Sonoma; SSU | Cal Poly Humboldt = Humboldt; Humboldt State | Monterey Bay = CSUMB; Monterey
[60] San Bernardino = CSUSB | San Marcos = CSUSM | Bakersfield = CSUB | Dominguez Hills = CSUDH | Stanislaus = Stanislaus State; Stan State; Turlock
[85] Channel Islands = CSUCI
[100] Cal Maritime = Maritime Academy; Cal Poly Maritime Academy; California Maritime Academy; Maritime
`,"../../prompts/davis-festivals.txt":`prompt: Name a festival or yearly event in Davis, past or present
category: town
drop: festival, davis, fest
source: https://localwiki.org/davis/Festivals

[10] Picnic Day | Whole Earth Festival = Whole Earth; WEF; Hippie Festival; Earth Day; Hippie Fest
[15] Celebrate Davis | Fourth of July = 4th of July; July 4th; July Fourth; Fireworks; Independence Day; Firework Show; Fourth of July Fireworks | Davis Music Festival = Music
[30] International Festival = Cultural Festival; Culture Festival; Multicultural Festival | Davis Beer Week = Beer Week; Beer Fest; Beer Festival; Brewfest; Beer and Cider Festival; Oktoberfest; Craft Beer | Davis Shakespeare Festival = Shakespeare; Theater Festival; Play Festival | Turkey Trot = Thanksgiving Run; Thanksgiving Race | Holiday Tree Lighting = Tree Lighting; Christmas Tree Lighting; Candlelight Parade; Holiday Parade; Christmas Parade; Christmas Lights; Holiday Lights | Davis Pride = Pride; Gay Pride; Pride Week; Pride Parade; LGBT Festival; Drag Show | Zombie Bike Parade = Zombie Bike; Halloween Bike Parade; Zombie Parade | Davis International Film Festival = International Film; Film Festival
[60] Davis Feminist Film Festival = Feminist Film | Davis Jazz Artists Festival = Jazz; Jazz Artists; Jazz Festival | Juneteenth | Black Family Day = Black Family Week | Native American Culture Days | Asian Pacific Culture Week | La Raza Cultural Days | Causeway Classic = Sac State Game; Football Game | Bike Auction | Davis Children's Nutcracker = Nutcracker | Davis Neighbors' Night Out = Neighbors Night Out | UC Davis Film Festival | Davis Double Century = Double Century | Housing Day | Asian American Film Festival = Asian American Film | Harvest Festival = Fall Festival
[85] Ground & Field Theatre Festival = Ground and Field; Ground and Field Theatre; Ground and Field Theater Festival | Tour de Cluck | Davis Stampede = Stampede | Davis Cyclebration = Cyclebration | Pig Day | Davis Criterium = Criterium | Village Feast | Third-Eye Theatre Festival = Third Eye; Third Eye Theater | Lavender Graduation = Lavender Grad | Banff Mountain Film Festival = Banff | Burning Bike Festival = Burning Bike
[100] California Duck Days = Duck Days; Duck Day
`,"../../prompts/eggheads.txt":`prompt: Name one of Robert Arneson's Egghead sculptures
category: campus
source: https://localwiki.org/davis/The_Eggheads
note: There are five works, two of which are pairs.

[10] Bookhead = Book Head; Library Egghead; Library One; Reading Egghead; Face in a Book; Reading Egg; Nose in a Book
[30] Eye on Mrak = Fatal Laff; FatalLaff; Eye on Mrak Fatal Laff; Winking Egg; Upside Down Egghead; Winking Egghead
[60] Yin and Yang = Ying and Yang; Yin Yang; Yin; Yang
[85] See No Evil, Hear No Evil = See No Evil Hear No Evil; See No Evil; Hear No Evil; Law School Eggheads; Law School Egghead
[100] Stargazer = Star Gazer; Looking Up; Sky Egghead; Star Gazing
`,"../../prompts/engineering-majors.txt":`prompt: Name an engineering major at UC Davis
category: academics
drop: engineering, engineer, science
source: https://catalog.ucdavis.edu/departments-programs-degrees/

[10] Mechanical Engineering = Mech E; Machines; Cars; Robotics
[15] Civil Engineering = Bridges; Structural | Computer Science & Engineering = CSE; Software; Software Engineering; Coding; Programming
[30] Electrical Engineering = EE; Electronics | Chemical Engineering = Chem E | Biomedical Engineering = BME; Biomed; Bioengineering
[60] Computer Engineering = CE | Aerospace Science & Engineering = Aerospace; Aero; Rocket Science; Planes; Aeronautical; Airplanes; Rockets | Environmental Engineering
[85] Materials Science & Engineering = Materials; Material Science | Biochemical Engineering
[100] Biological Systems Engineering = BSE; Biological Systems
`,"../../prompts/fraternities.txt":`prompt: Name a fraternity that has been at UC Davis
category: people
source: https://localwiki.org/davis/Fraternities

[10] Sigma Chi | Sigma Nu | Pi Kappa Alpha = Pike | Alpha Epsilon Pi = AEPi
[15] Theta Chi | Sigma Alpha Epsilon = SAE | Kappa Sigma | Phi Delta Theta = Phi Delt
[30] Alpha Gamma Rho = AGR | Alpha Kappa Psi = AKPsi | Alpha Phi Omega = APO | Alpha Phi Alpha | Delta Sigma Pi = DSP | Delta Chi | Lambda Chi Alpha = Lambda Chi | Pi Kappa Phi | Tau Kappa Epsilon = TKE | Theta Tau | Lambda Phi Epsilon | Beta Theta Pi = Beta | Chi Phi | Theta Xi | Zeta Psi | Omega Psi Phi | Kappa Alpha Psi | Phi Gamma Delta = Fiji
[60] Alpha Sigma Phi | Delta Kappa Epsilon = DKE | Delta Lambda Phi | Delta Sigma Phi | Zeta Beta Tau = ZBT | Pi Alpha Phi | Sigma Alpha Mu = Sammy | Sigma Phi Epsilon = SigEp | Phi Kappa Psi = Phi Psi | Phi Beta Sigma | Phi Alpha Delta | Phi Delta Epsilon | Lambda Theta Phi | Nu Alpha Kappa | Sigma Lambda Beta | Gamma Zeta Alpha | Sigma Mu Delta | Delta Epsilon Mu
[85] Alpha Gamma Omega | Alpha Zeta Psi | Alpha Zeta Tau | Beta Gamma Phi | Delta Delta Rho | Epsilon Sigma Rho | Upsilon Sigma Alpha | Phi Delta Phi | Phi Sigma Pi | Psi Chi Omega | Beta Chi Theta | Phi Chi Theta | Delta Phi Beta
[100] Chi Rho Omicron
`,"../../prompts/ge-areas.txt":`prompt: Name a kind of class UC Davis makes everyone take (a GE requirement)
category: academics
drop: ge, requirement, literacy, credit
source: https://catalog.ucdavis.edu/undergraduate-education/university-degree-requirements/
note: Everyone has them. Nobody can list them. Check OASIS again.

[10] Arts and Humanities = AH; Humanities; Arts; Art; Music; Art History; Philosophy | Science and Engineering = SE; Science; Engineering; STEM; Biology; Lab; Physics; Chemistry | Social Sciences = SS; Social Science; Psychology; Sociology; Economics
[15] Writing Experience = WE; Writing; Essays; Essay Writing
[30] English Composition = Composition; English; UWP; Upper Division Writing; Upper Div Writing; Upper Division Composition | Quantitative Literacy = QL; Math; Statistics; Stats; Calculus | American Cultures, Governance and History = ACGH; American Cultures; American History; History; Government; American Cultures Governance History
[60] Visual Literacy = VL | Oral Skills = OL; Oral; Public Speaking; Speaking; Communication; Speech; Speech Class | World Cultures = WC; World Culture; Foreign Language; Language; Languages | Domestic Diversity = DD; Diversity; Ethnic Studies
[85] Civic and Cultural Literacy = Civic; Cultural | Topical Breadth
[100] Scientific Literacy = SL
`,"../../prompts/governors.txt":`prompt: Name someone who has been governor of California
category: people
firstnames: any
source: https://en.wikipedia.org/wiki/List_of_governors_of_California

[10] Gavin Newsom = Newsom | Arnold Schwarzenegger = Schwarzenegger; Arnold; The Governator; Ahnold | Ronald Reagan = Reagan | Jerry Brown = Brown; Edmund G. Brown Jr.
[15] Gray Davis = Davis | Pat Brown = Edmund G. Brown | Leland Stanford = Stanford | Pete Wilson = Wilson
[30] Earl Warren = Warren | George Deukmejian = Deukmejian | Hiram Johnson = Johnson
[60] Goodwin Knight = Goodie Knight; Knight | Culbert Olson = Olson | James Rolph = Rolph; Sunny Jim Rolph | Frank Merriam = Merriam | George Pardee = Pardee | Peter Burnett = Burnett | George Stoneman = Stoneman | John Bigler = Bigler | Romualdo Pacheco = Pacheco
[85] C. C. Young = Young; Clement Young | Friend Richardson = Richardson | William Stephens = Stephens | James Gillett = Gillett | Henry Gage = Gage | James Budd = Budd | Henry Markham = Markham | Robert Waterman = Waterman | Washington Bartlett = Bartlett | George Perkins = Perkins | William Irwin = Irwin | Newton Booth = Booth | Henry Haight = Haight | Frederick Low = Low | John Downey = Downey | John Weller = Weller | J. Neely Johnson = Neely Johnson | John McDougal = McDougal
[100] Milton Latham = Latham; Five-day governor
`,"../../prompts/grocery-stores.txt":`prompt: Name a place to buy groceries in Davis, past or present
category: food
drop: market, store, grocery
source: https://localwiki.org/davis/Grocery_Stores

[10] Trader Joe's = Trader Joes; TJ's | Safeway | Target
[15] Davis Food Co-op = Coop; Co-op; Food Co-op; The Co-op; Hippie Store; Organic Store; Food Coop | Nugget Markets = Nugget; Nugget Market | Farmers Market = Davis Farmers Market; Saturday Market
[30] Save Mart = Savemart | Grocery Outlet = Gross Out; GrossOut | Dollar Tree | Whole Foods = Whole Foods Market
[60] Albertsons | International Food Market | Kim's Mart = Kims | Westlake Market = Westlake | Ikeda's = Ikedas Market | UC Davis Meat Lab = Meat Lab | Lucky = Lucky's | Ralphs | Circle K | Mercado Davis = Mercado
[85] Natural Food Works | Olive Drive Market | Pedrick Produce = Pedrick | Yolo Fruit Stand = Fruit Stand | Tarad Thai Asian Market = Tarad Thai; Tarad | Food Fair | State Market = Harvest Market | Ray's Food Place = Ray's | Ho Ho Market = Ho Ho
[100] Impossible Acres
`,"../../prompts/hotels.txt":`prompt: Name a hotel or motel in Davis, past or present
category: town
drop: hotel, motel, inn, davis
source: https://localwiki.org/davis/Hotels

[10] Best Western | Motel 6 | Holiday Inn Express = Holiday Inn
[15] Hyatt Place = Hyatt; Hyatt on Campus; Campus Hotel | La Quinta | Days Inn
[30] Residence Inn = Residence Inn by Marriott; Marriott | Aggie Inn | Hallmark Inn = Hallmark | Hilton Garden Inn = Hilton | Hyatt House
[60] University Park Inn & Suites = University Park | Econo Lodge = Econolodge | Best Western University Lodge = University Lodge | Howard Johnson = HoJo | Comfort Suites | Best Western Palm Court = Palm Court; Palm Court Hotel
[85] University Hotel | Terminal Hotel = Hotel Aggie | American Hotel | Buena Vista Hotel = Buena Vista | Gafford Hotel = Gafford | Hotel Etna = Etna; Hunt Hotel | University Bed and Breakfast = University Bed & Breakfast; University B&B
[100] Hotel Davis = The Hotel Davis
`,"../../prompts/interstate-80.txt":`prompt: Name a state you'd cross on Interstate 80
category: california
source: https://en.wikipedia.org/wiki/Interstate_80
note: It starts in San Francisco, passes Davis, and keeps going. Eleven states.

[10] California = CA; Cali | Nevada = NV
[15] Utah = UT
[30] Wyoming = WY | Nebraska = NE | Illinois = IL | Pennsylvania = PA; Penn; Pennsylvannia
[60] Iowa = IA | Ohio = OH | Indiana = IN
[100] New Jersey = NJ; Jersey
`,"../../prompts/k12-schools.txt":`prompt: Name a public school in the Davis school district
category: town
drop: school, elementary, junior, senior, high, middle, jr
source: https://localwiki.org/davis/Schools

[10] Davis Senior High School = Davis High; DHS
[15] Holmes Junior High
[30] Harper Junior High = Frances Harper Junior High School | Emerson Junior High | Da Vinci = Da Vinci Charter Academy; Da Vinci High | North Davis Elementary = North Davis
[60] Korematsu Elementary = Fred Korematsu | Birch Lane Elementary = Birch Lane | Pioneer Elementary | Cesar Chavez Elementary = Chavez | Willett Elementary = Robert Willett | Davis Adult School = Davis Adult and Community Education; Adult School
[85] Patwin Elementary | Marguerite Montgomery Elementary = Montgomery | King High School = Martin Luther King High; MLK High | Davis School for Independent Study = DSIS; Independent Study | Valley Oak Elementary = Valley Oak; East Davis Elementary
[100] Fairfield Elementary
`,"../../prompts/languages.txt":`prompt: Name a language with its own course code at UC Davis
category: academics
source: https://catalog.ucdavis.edu/courses-subject-code/
note: English counts. ECS 36C, sadly, does not.

[10] Spanish
[15] French | Japanese | Chinese = Mandarin
[30] German | Italian | English
[60] Latin | Russian | Arabic | Greek = Ancient Greek; Classical Greek
[85] Portuguese = Brazilian; Brazilian Portuguese | Hebrew | Hindi | Persian = Farsi; Iranian | Urdu
[100] Punjabi = Panjabi
`,"../../prompts/majors.txt":`prompt: Name a UC Davis undergraduate major
category: academics
generic: analysis, planning, global, regional, early, modern, south, middle, systems, studies, science, design, media, community, research, operations, medical, human, development, engineering, biology, applied, native, american, relations, behavior, management, law, architecture, nursing
source: https://catalog.ucdavis.edu/departments-programs-degrees/

[10] Computer Science = CS; Comp Sci; Coding; Programming; Software | Psychology = Psych | Economics = Econ | Biological Sciences = Biology; Bio; Bio Sci; Life Sciences; Pre Med | Neurobiology, Physiology, & Behavior = NPB; Neuroscience; Brain Science; Neurobiology; Physiology | Animal Science = Ansci; Pre Vet; Animals; Vet; Farm Animals
[15] Viticulture & Enology = Viticulture; Enology; V&E; Wine; Winemaking; Wine Making; Grape Growing; Making Wine; Wine Science | Managerial Economics = Man Econ; Managerial Econ | Political Science = Poli Sci; Political Science Public Service; Politics; Government; Pre Law | Mechanical Engineering = Mech E; Mechanical
[30] Communication = Communications; Comm | Statistics = Stats | Mathematics = Math; Maths | English | History | Sociology | Chemistry = Chem | Physics | Design | Biochemistry & Molecular Biology = Biochemistry; Biochem; BMB | Civil Engineering = Civil | Data Science | Cognitive Science = Cog Sci | Business = Business Administration | Food Science | Human Development | Computer Science & Engineering = CSE | Electrical Engineering | Biomedical Engineering = BME; Biomed | Chemical Engineering = Chem E | Genetics & Genomics = Genetics | International Relations = IR | Philosophy | Anthropology | Human Biology
[60] Aerospace Science & Engineering = Aerospace Engineering; Aerospace | Art History | Art Studio = Art; Studio Art; Drawing; Painting | Cell Biology | Cinema & Digital Media = Cinema; Film; Film Studies; Movies; Media Studies | Clinical Nutrition = Dietetics | Nutrition Science = Nutrition | Computer Engineering | Entomology = Bugs; Insects; Study of Bugs | Environmental Engineering | Environmental Science & Management = ESM; Environmental Science; Environment | Environmental Policy Analysis & Planning = EPAP; Environmental Policy | Evolution, Ecology & Biodiversity = EEB; Evolution and Ecology | French | Geology = Rocks; Earth Science | German | Global Disease Biology = GDB | Italian | Japanese | Chinese | Landscape Architecture | Linguistics = Language Science | Marine & Coastal Science = Marine Science; Marine Biology | Materials Science & Engineering = Materials Science | Music | Plant Biology | Plant Sciences = Plant Science; Botany; Plants; Agronomy | Spanish | Russian | Religious Studies | Theatre & Dance = Theater and Dance; Theater; Theatre; Dance | Wildlife, Fish & Conservation Biology = WFCB; Wildlife Biology; Conservation Biology | Animal Biology | Asian American Studies | African American & African Studies = African American Studies | Chicana/Chicano Studies = Chicano Studies; Chicana Studies | Native American Studies | American Studies | Gender, Sexuality, & Women's Studies = GSW; Gender Studies; Women's Studies | Community & Regional Development = CRD; Community Development | Applied Mathematics = Applied Math | Biotechnology = Biotech | Molecular & Medical Microbiology = Microbiology | Sustainable Agriculture & Food Systems = Sustainable Agriculture; SAFS
[85] Agricultural & Environmental Education = Agricultural Education; Ag Education; Ag Ed | Animal Science & Management | Applied Chemistry | Applied Physics | Atmospheric Science = Meteorology; Weather; Climate Science; Weather Science | Biochemical Engineering | Biological Systems Engineering | Chemical Physics | Classical Civilization = Classics | Comparative Literature = Comp Lit | East Asian Studies | Ecological Management & Restoration | Environmental Horticulture & Urban Forestry = Environmental Horticulture; Urban Forestry | Environmental Toxicology = Toxicology; Etox | Hydrology = Water Science; Water | International Agricultural Development = IAD | Mathematical & Scientific Computation | Mathematical Analytics & Operations Research = MAOR; Operations Research | Medicinal Chemistry & Drug Design = Medicinal Chemistry; Pharmaceutical Chemistry | Middle East/South Asia Studies = Middle East Studies; South Asia Studies | Science & Technology Studies = STS | Sociology—Organizational Studies = Organizational Studies; Sociology Organizational Studies | Sustainable Environmental Design = SED | Systems & Synthetic Biology = Synthetic Biology; Systems Biology | Agricultural & Environmental Technology = Agricultural Technology
[100] Medieval & Early Modern Studies = Medieval Studies
`,"../../prompts/minors.txt":`prompt: Name a UC Davis minor
category: academics
generic: analysis, planning, global, early, modern, south, middle, systems, studies, science, sciences, technology, community, medical, human, development, engineering, biology, applied, native, american, relations, public, health, information, language, contemporary, adult, built, animal, food, plant, management
source: https://catalog.ucdavis.edu/departments-programs-degrees/

[10] Computer Science = CS | Psychology = Psych | Economics = Econ | Business | Mathematics = Math | Statistics = Stats | Communication = Communications; Comm
[15] Spanish | Education | Philosophy | English | Sociology
[30] Accounting | Biological Sciences = Biology; Bio | Chemistry | History | Political Science = Poli Sci | Music | Anthropology | Art History | Art Studio = Art | Japanese | Chinese | French | Italian | German | Managerial Economics = Man Econ | Neuroscience | Public Health Sciences = Public Health | Physics | Human Development | Film Studies = Film | Linguistics | Professional Writing | Nutrition Science = Nutrition
[60] African American & African Studies = African American Studies | American Studies | Asian American Studies | Chicana/Chicano Studies = Chicano Studies; Chicana Studies | Native American Studies | East Asian Studies | Religious Studies | Jewish Studies | Gender, Sexuality, & Women's Studies = Gender Studies; Women's Studies | Global Studies | Global Disease Biology | Geology | Geographic Information Systems = GIS | Geographic Studies = Geography | Biomedical Engineering | Electrical Engineering | Materials Science | Animal Science | Insect Biology = Entomology | Exercise Biology | Environmental Toxicology | Environmental Policy Analysis & Planning = Environmental Policy | Evolution, Ecology & Biodiversity | Human Physiology | Human Rights | Arabic | Latin | Greek | Russian | Classical Civilization = Classics | Comparative Literature | Plant Biology | Theatre & Dance = Theater; Theatre; Dance | Viticulture & Enology = Viticulture; Enology | Wildlife, Fish & Conservation Biology = Wildlife Biology | Community Development | Sexuality Studies | Medical Humanities | Museum Studies | Nutrition & Food | Oceanography | Atmospheric Science
[85] Aging & Adult Development | Agricultural Pest Management = Pest Management | Agricultural Systems & Environment | Arab Studies | Avian Sciences = Avian Science; Birds | Climate Science & Policy | Community Nutrition | Computational Biology | Construction Engineering & Management | Contemporary Leadership | Data in Society | Energy Efficiency | Energy Policy | Energy Science & Technology | Environmental Geology | Environmental Horticulture | Geophysics | History & Philosophy of Science | Hydrology | India & South Asia Studies | Insect Ecology & Evolution | International Agricultural Development | International Science Studies | Iran & Persian Studies = Persian Studies | Landscape Restoration | Latin American & Hemispheric Studies = Latin American Studies | Linguistics for Language Teachers | Luso-Brazilian Studies | Medical-Veterinary Entomology | Medieval & Early Modern Studies = Medieval Studies | Middle East/South Asia Studies | Nematology | Precision Agriculture | Quantitative Biology & Bioinformatics = Bioinformatics; Quantitative Biology | Science & Society | Social Science Data Analysis & Visualization | Social, Ethnic & Gender Relations | Soil Science = Soil | Sustainability in the Built Environment | War-Peace Studies = War and Peace Studies | Watershed Science | Fungal Biology & Ecology = Fungal Biology; Mycology
[100] Forensic Entomology
`,"../../prompts/missions.txt":`prompt: Name one of California's 21 Spanish missions
category: california
drop: mission
source: https://en.wikipedia.org/wiki/Spanish_missions_in_California
note: Every California fourth grader has built one out of sugar cubes.

[10] San Juan Capistrano = Capistrano | San Francisco de Asís = Mission Dolores; Dolores; San Francisco | Santa Barbara
[15] San Diego de Alcalá = San Diego | San José = San Jose | Santa Cruz | Santa Clara de Asís = Santa Clara
[30] San Luis Obispo de Tolosa = San Luis Obispo; SLO | San Carlos Borromeo de Carmelo = Carmel; San Carlos Borromeo; San Carlos; Carmel Mission | San Gabriel Arcángel = San Gabriel | San Fernando Rey de España = San Fernando | San Rafael Arcángel = San Rafael
[60] San Juan Bautista | San Buenaventura = Ventura | San Francisco Solano = Sonoma; Solano | San Luis Rey de Francia = San Luis Rey | San Miguel Arcángel = San Miguel
[85] La Purísima Concepción = La Purisima; Purisima | Santa Inés = Santa Ynez; Solvang | San Antonio de Padua = San Antonio
[100] Nuestra Señora de la Soledad = Soledad; La Soledad
`,"../../prompts/mountain-west.txt":`prompt: Name a school in the Mountain West
category: campus
drop: university, of, the
source: https://en.wikipedia.org/wiki/Mountain_West_Conference
note: The Aggies' new conference. Schools that only play one sport in it count.

[10] UC Davis = Davis; Aggies | San Jose State = SJSU; San Jose; Spartans
[15] Nevada = UNR; Reno; Nevada Reno; Wolf Pack | UNLV = Las Vegas; Nevada Las Vegas; Rebels | Hawaii = Hawaii at Manoa; UH; Rainbow Warriors
[30] Air Force = Air Force Academy; Falcons | New Mexico = UNM; Lobos
[60] Wyoming = Cowboys | UTEP = Texas El Paso; El Paso; Texas at El Paso; Miners | Grand Canyon = GCU; Antelopes; Lopes
[85] North Dakota State = NDSU; Bison | Northern Illinois = NIU; Huskies | Utah Tech = Trailblazers
[100] Colorado College
`,"../../prompts/mu-spots.txt":`prompt: Name something you can find inside the Memorial Union
category: campus
source: https://memorialunion.ucdavis.edu/building-directory
note: Built in 1955. The bowling alley came later, and has never left.

[10] Coffee House = CoHo; The CoHo; Food; Coffee; Coffee Shop; Swirlz; Cafe; Restaurant; Restaurants; Food Court; Snacks | Bowling Alley = Bowling; Bowling Lanes; Bowl; Bowling Alleys
[15] Games Area = Game Room; Games; Arcade; Video Arcade; Arcade Games | Campus Store = Bookstore; UC Davis Store; UC Davis Bookstore; School Store | Study Lounge = Lounge; Lounges; Couches; Study Space; Study Spaces; Tables; East Lounge; Study Rooms; Chairs; Couch; Place to Study; Nap Spot; Sofas
[30] The Pantry = Pantry; Food Pantry | The Market = MU Market; Market; Convenience Store | Pool Tables = Billiards; Pool; Pool Table | Amazon Store = Amazon; Amazon Pickup; Amazon Lockers | ASUCD Offices = ASUCD; Student Government; Senate Office | Bathrooms = Restrooms; Bathroom; Restroom
[60] ATM = ATMs; Cash Machine | Art Gallery = Gallery; Art | Conference Rooms = Conference Room; Meeting Rooms; Meeting Room; East Conference Room | Aggie Compass = Basic Needs Center; Basic Needs | AggieCard Office = Aggie Card; ID Cards; Student ID Office | Center for Student Involvement = CSI; Student Involvement | Veterans Success Center = Veterans Center; Veterans | Information Desk = Info Desk; Lost and Found | Gaming Lounge = Gunrock Gaming; PC Gaming; Video Games; Gaming PCs | Picnic Day Office | Gold Star Aggie Wall = Memorial Wall; Golden Memory Book; War Memorial
[85] DeCarli Room | Fielder Room | Garrison Room | Mee Room | Moss Room | Smith Room | Legal Services | Lactation Room | Center for Chicanx and Latinx Student Success = El Centro; CCLASS | Student Disability Drop-In Center = Disability Center
[100] Sky Room
`,"../../prompts/museums.txt":`prompt: Name a museum or gallery in Davis or Woodland
category: town
drop: museum, gallery, center
source: https://localwiki.org/davis/Museums
note: Past ones count.

[10] Manetti Shrem Museum of Art = Manetti Shrem; Shrem; The Shrem; Art Museum; Campus Art Museum; UC Davis Art Museum | Bohart Museum of Entomology = Bohart; Bug museum; Insect museum; Butterfly Museum; Entomology Museum
[15] US Bicycling Hall of Fame = Bicycling Hall of Fame; Bike Hall of Fame; Bicycle Hall of Fame; Bike Museum; Bicycle Museum; Bicycling Museum | Pence Gallery = Pence | John Natsoulas Gallery = Natsoulas; Natsoulas Center for the Arts; John Natsoulas Art Gallery
[30] Explorit Science Center = Explorit; Science Museum; Kids Science Museum; Childrens Museum; Science Center | Design Museum | Craft Center Gallery = Craft | The Artery = Artery
[60] Gorman Museum of Native American Art = Gorman; C.N. Gorman; Carl Gorman Museum; Native American Museum; Native American Art | Memorial Union Art Gallery = MU Gallery; Memorial Union; MU Art Gallery | Nelson Gallery = Richard L. Nelson Gallery | Anthropology Museum = Anthropology | Hattie Weber Museum = Hattie Weber
[85] Heidrick Ag History Center = Heidrick; Ag History Center; Tractor museum; California Agriculture Museum; Farm Museum; Agriculture Museum; Truck Museum | Yolo County Historical Museum = Yolo County Museum; Gibson House; History Museum; Yolo History Museum | Museum of Wildlife and Fish Biology = Wildlife museum; Wildlife and Fish Biology | Gallery 1855 = 1855 | Third Space | Basement Gallery | Log Cabin Gallery = Log Cabin
[100] Reiff's Gas Station Museum = Reiff's; Gas station museum; Gas Station
`,"../../prompts/national-parks.txt":`prompt: Name a national park in California
category: california
drop: national park, national, park
source: https://en.wikipedia.org/wiki/List_of_national_parks_of_the_United_States
note: There are nine.

[10] Yosemite = Half Dome; El Capitan
[15] Joshua Tree = J Tree | Sequoia = Sequoias; Big Trees; Giant Trees
[30] Death Valley = The Desert | Redwood = Redwoods; Redwood National and State Parks
[60] Kings Canyon | Lassen Volcanic = Lassen; Mount Lassen
[85] Channel Islands
[100] Pinnacles = Pinnacle
`,"../../prompts/ncaa-sports.txt":`prompt: Name a varsity sport at UC Davis
category: people
drop: team, men's, women's, mens, womens
source: https://ucdavisaggies.com/

[10] Football | Basketball = Hoops | Soccer = Futbol
[15] Baseball | Volleyball
[30] Softball | Tennis | Swimming & Diving = Swimming; Diving; Swim; Swim Team; Swim and Dive | Track & Field = Track; Track and Field; Running; Sprinting; Pole Vault; Long Jump; Shot Put; Javelin | Water Polo
[60] Gymnastics | Lacrosse | Golf | Cross Country = XC; Distance Running
[85] Field Hockey | Beach Volleyball = Sand Volleyball
[100] STUNT = Stunt Cheer; Cheer; Cheerleading
`,"../../prompts/nearby-towns.txt":`prompt: Name a town or community within 25 miles of Davis
category: around
source: https://en.wikipedia.org/wiki/Yolo_County,_California
note: Measured in a straight line from downtown Davis.

[10] Sacramento | Woodland | Dixon
[15] Winters | Vacaville | West Sacramento = West Sac
[30] Elk Grove | Rancho Cordova | Carmichael | Rio Linda
[60] Esparto | Clarksburg | Knights Landing | Arden-Arcade = Arden | Florin | North Highlands | El Macero | Walnut Grove | Antelope | Natomas = North Natomas | Citrus Heights
[85] Yolo | Zamora | Madison | Capay | Elverta | Elmira | Courtland | Hood | Freeport | Robbins | Pleasant Grove | Allendale | Monument Hills | Locke | Ryde
[100] Plainfield
`,"../../prompts/parks.txt":`prompt: Name a park in Davis
category: town
drop: park
source: https://localwiki.org/davis/Parks

[10] Central Park | Community Park
[15] Slide Hill Park = Manor Park; Slide Hill; Manor; The One With the Slide | Arroyo Park
[30] Covell Park | Northstar Park = North Star | Mace Ranch Park | Sycamore Park | Pioneer Park | Walnut Park | Playfields Park | Chestnut Park | Redwood Park | Wildhorse Park | Oxford Circle Park | Toad Hollow Dog Park = Toad Hollow; Dog Park; Toad Park; Frog Park
[60] Oak Grove Park | Willow Creek Park = Willowcreek | Village Park | Westwood Park | West Manor Park | Whaleback Park = Whale Park | Civic Center Park | Cedar Park | Putah Creek Park | East Putah Creek Park | N Street Park | College Park | Aspen Greenbelt = Dinosaur Park | La Playa Park | Stonegate Dog Park
[85] Barbera Playground = Barbera | Bird Entry Park | Frank Lloyd Wright Park | Hacienda Park | Harvest Park | John Barovetto Park = Barovetto | Pirate Park = Mace Ranch Mini Park | Market Park | Northstar Pocket Park = Teacup Park | Flicker Pocket Park = Flicker | Robert Arneson Park = Arneson | Rosecreek Greenbelt = Rosecreek | Sandy Motley Park = Sandy Motley; Motley | Senda Nueva Greenbelt = Senda Nueva | Southfield Greenbelt = Southfield | Tree Memorial Park | Tufts Mini Park = Tufts | Woodbridge Park | Walnut Park South | Yolo County Grasslands Regional Park = Grasslands; Grasslands Regional Park | Putah Creek South Fork Preserve = South Fork Preserve | Putah Creek Riparian Reserve = Riparian Reserve | Cannery Dog Park | Edna's Playground
[100] El Macero Estates Mini Park = El Macero Mini Park; El Macero Estates
`,"../../prompts/phds.txt":`prompt: Name a field you can earn a PhD in at UC Davis
category: academics
generic: applied, human, development, studies, science, sciences, engineering, biology, cultural, food, plant, animal, native, american, systems, health, medical, management
source: https://catalog.ucdavis.edu/departments-programs-degrees/

[10] Computer Science = CS | Chemistry & Chemical Biology = Chemistry | Physics | Psychology | Economics | Mathematics = Math; Maths
[15] Neuroscience = Brain Science | History | English | Statistics
[30] Ecology | Entomology = Insects; Bugs | Sociology | Political Science = Politics; Government | Philosophy | Anthropology | Education | Biomedical Engineering | Chemical Engineering | Mechanical & Aerospace Engineering = Mechanical Engineering; Aerospace Engineering | Electrical & Computer Engineering = Electrical Engineering; Computer Engineering | Civil & Environmental Engineering = Civil Engineering; Environmental Engineering | Communication | Linguistics | Plant Biology = Botany | Microbiology | Music | Epidemiology | Immunology | Materials Science & Engineering = Materials Science
[60] Animal Behavior | Animal Biology | Applied Mathematics | Atmospheric Sciences = Atmospheric Science | Biochemistry, Molecular, Cellular & Developmental Biology = Biochemistry; BMCDB | Biostatistics | Biophysics | Comparative Literature | Cultural Studies | Earth & Planetary Sciences = Geology; Earth Science; Planetary Science; Space | Food Science | French & Francophone Studies = French | Geography | German | Human Development | Integrative Genetics & Genomics = Genetics | Native American Studies | Nutritional Biology = Nutrition | Performance Studies | Pharmacology & Toxicology = Pharmacology; Toxicology | Plant Pathology | Population Biology | Public Health Sciences = Public Health | Agricultural & Resource Economics = ARE; Agricultural Economics | Biological Systems Engineering | Spanish
[85] Agricultural & Environmental Chemistry = Agricultural Chemistry | Energy Systems | Horticulture & Agronomy = Horticulture; Agronomy | Hydrologic Sciences = Hydrology | Integrative Pathobiology = Pathobiology | Soils & Biogeochemistry = Soil Science; Soils | Study of Religion = Religious Studies; Religion | Molecular, Cellular, & Integrative Physiology = Physiology | Nursing Science & Health-Care Leadership = Nursing
[100] Transportation Technology & Policy = Transportation
`,"../../prompts/picnic-day.txt":`prompt: Name something you'd see at Picnic Day
category: campus
source: https://localwiki.org/davis/Picnic_Day

[10] Doxie Derby = Wiener dog races; Dachshund racing; Dachshund race; Weiner dogs; Dachshunds; Sausage Dogs; Wiener Dogs; Hot Dog Dogs; Doxies; Weiner Dog Race; Dog Race; Dog Races; Dog Racing | The Parade = Parade | Cows = Cow | Dogs = Dog
[15] Battle of the Bands = Band battle | Cow milking = Milking a cow | Drunk people = Drunk students; Drunks; Drinking; Drunk; Beer; Alcohol; Drunk College Students; Partying; Parties; Party; Day Drinking; Darty; Drunk Kids; Booze | Food = Food trucks; Food booths; Food stands; Snacks; Food Vendors; Vendors; BBQ; Barbecue; Lemonade
[30] Fashion Show = Models; Runway | Chemistry Magic Show = Chemistry show; Magic show; Explosions; Science Show; Chem Show; Experiments; Science Experiments | Band-uh = Marching band; Cal Aggie Marching Band; The Band | Double-decker buses = Double decker; Double decker bus; Unitrans bus | Animals = Animal exhibits; Petting zoo; Goats; Goat; Chicks; Baby chicks; Pigs; Sheep | Alumni = Alums; Old People; Graduates | Live music = Music; Concert; Bands; Live bands; DJ; Musicians; DJs; Singing; Singers | Crowds = Crowd; People; Lots of people; Students; Tourists; Visitors; Long Lines; Traffic | Kids = Children; Families; Family | Dancers = Dancing; Dance; Dance groups; Folk Dancing; Hip Hop Dancers; Cultural Dances | Bikes
[60] Tractors = Tractor | Horses = Equestrian show; Horse show; Equestrian demonstrations; Draft horses | Sheepdog trials = Sheep dogs; Sheepdogs; Sheep dog trials | Frisbee dogs = Frisbee dog; Dog frisbee | Floats = Parade floats | Insects = Bugs; Bohart Museum; Cockroach races; Roach races; Maggot art; Bug Exhibit; Cockroaches; Roaches | Police = Cops; Security; Cop Cars; Police Officers
[85] Parade Marshal = Parade marshals | Fistulated cow = Cow with a hole; Cow with a window; Holey Cow; Cow Stomach; Window Cow | Marching Lumberjacks = Humboldt marching band | Honor Guard | Stand-up comedy = Comedy; Comedians | Slime | Laser maze | Football game = Football; Spring game | The Chancellor = Chancellor; Gary May
[100] The Geep = Geep; Goat-sheep chimera
`,"../../prompts/raptors.txt":`prompt: Name a bird of prey you could meet at the California Raptor Center
category: campus
drop: american, western, the
source: https://crc.vetmed.ucdavis.edu/our-residents
note: A vet school outpost at the south edge of campus. Hold on to small dogs.

[10] Red-Tailed Hawk = Redtail; Red Tail; Hawk | Great Horned Owl = Owl; Horned Owl
[15] Bald Eagle = American Eagle; Baldy | Barn Owl = Barn Owls; White Owl; Monkey Faced Owl | Golden Eagle = Eagle
[30] Peregrine Falcon = Peregrine; Falcon | Turkey Vulture = Vulture; Buzzard; Vultures; Turkey Buzzard
[60] Kestrel = American Kestrel; Sparrow Hawk | Burrowing Owl | Swainson's Hawk = Swainson
[85] Northern Harrier = Harrier; Marsh Hawk | Cooper's Hawk = Cooper; Cooper Hawk | Red-Shouldered Hawk | Western Screech Owl = Screech Owl
[100] White-Tailed Kite = Kite
`,"../../prompts/residence-halls.txt":`prompt: Name a UC Davis residence hall
category: campus
drop: hall
source: https://housing.ucdavis.edu/residence-halls/
note: The building, not the area. Tercero, Segundo and Cuarto don’t count.

[10] Tahoe | Yosemite | Shasta | Regan | Alder
[15] Miller | Pine | Redwood | Primero Grove = Primero
[30] Potter | Campbell | Kearney | Thompson | Bixby | Gilmore | Malcolm | Ryerson | Sequoia
[60] Laben | Wall | Cottonwood | Live Oak | Mahogany | Olive | Magnolia | Leach
[85] Currant | Hawthorn = Hawthorne | Madrone
[100] Scrub Oak
`,"../../prompts/restaurants.txt":`prompt: Name a Davis restaurant, past or present
category: town
drop: restaurant
generic: restaurant, cuisine, coffee, town, open, rice, black, little, good, three, four, make, fish, hall, station, express, beer, university, gourmet, steakhouse, mart, original, table, round, taste, tasty, brew, ramen, pizza, sushi, thai, noodle, burger, burgers, grill, house, kitchen, deli, bar, buffet, chinese, indian, mexican, greek, korean, hawaiian, bakery, taqueria, tacos, food, bistro, bread, chicken, diner, davis, city, urban, eats, street, place, fresh, dumpling
source: https://localwiki.org/davis/Restaurants
note: Restaurants come and go. If it ever served dinner here, it counts.

[10] In-N-Out = In and Out; In and Out Burger; In N Out Burger; InNOut; Animal Style | Woodstock's Pizza = Woodstocks | Taqueria Guadalajara = Guads; Guad's; Guadalajara | Chipotle | Raising Cane's = Cane's; Canes Chicken; Raising Canes Chicken Fingers; Chicken Finger Place
[15] Burgers and Brew = Burgers & Brew | Crepeville | Dos Coyotes | Sam's Mediterranean = Sams
[30] Ali Baba | Thai Canteen | Sophia's Thai Kitchen = Sophia's Thai; Sophias | Taste of Thai | Open Rice Kitchen = Open Rice | Davis Noodle City = Noodle City | Four Seasons Gourmet = Four Seasons | Ike's = Ike's Place; Ike's Love and Sandwiches | Mikuni = Mikunis | Zen Toro | Nami Sushi = Nami | Blaze Pizza = Blaze | Wingstop | Panda Express = Panda | McDonald's = McDs; Mickey D's; Maccas; Golden Arches | Taco Bell = TBell; T Bell | Jack in the Box = Jack in the Crack; JITB | Burger King = BK | Carl's Jr = Carls | KFC = Kentucky Fried Chicken | Subway | Panera Bread = Panera | Black Bear Diner | IHOP | Halal Guys = The Halal Guys | Shah's Halal = Shahs; Shah's Halal Food | Old Teahouse | Domino's | Little Caesars | Round Table Pizza = Round Table | Papa Murphy's | Jack's Urban Eats = Jacks | Ohana Hawaiian BBQ = Ohana | Raja's = Rajas; Raja's Tandoor | Yeti Restaurant = Yeti | Red 88 Noodle Bar = Red 88 | Mountain Mike's = Mountain Mikes Pizza | Applebee's | Del Taco | Nick the Greek | Sit Lo Saigon | Sudwerk = Sudwerk Brewing; The Dock | Bistro 33 | The Melt | Davis Sushi | Pluto's | The Gunrock = Gunrock Pub | Coffee House = CoHo | Wendy's | Denny's | The Graduate = The Grad; Grad | de Vere's Irish Pub = de Vere's; Devere's | Habit Burger = The Habit; Habit Burger Grill | Firehouse Subs = Firehouse | Dining Commons = The DC; DC; Segundo DC; Tercero DC; Cuarto DC; Segundo Dining Commons; Tercero Dining Commons; Cuarto Dining Commons; Cafeteria; Dining Hall; Dining Halls
[60] Beach Hut Deli = Beach Hut | Cafe Bernardo = Bernardo | Davis Sushi Buffet = Sushi Buffet | I Love Sushi | Jusco | Kathmandu Kitchen = Kathmandu | Preethi Indian Cuisine = Preethi | The Dumpling House = Dumpling House | Ding How | Hunan = Hunan Style | My Burma = Burma Eat | Manna Korean BBQ = Manna | Thai Nakorn | Pho King IV = Pho King; Pho King 4 | Paesanos | Osteria Fasulo = Fasulo | Village Pizza & Grill = Village Pizza | Village Bakery | Original Steve's = Steve's Pizza; Steves | Uncle Vito's = Uncle Vitos Slice of NY | Lamppost Pizza = Lamppost | Pizza Guys | Symposium | Chuy's Taqueria = Chuys | Taqueria Davis | Tres Hermanas | El Toro Bravo | El Burrito = Taqueria El Burrito | La Piñata = Davis's Piñata Mexican Grill; Piñata Grill | Mustard Seed | Seasons | Hot Dogger = The Hot Dogger | Mr. Pickle's = Mr Pickles Sandwich Shop | Togo's | Zia's Delicatessen = Zia's | Froggy's | Tommy J's | Yakitori Yuchan = Yuchan | Delta of Venus | G Street WunderBar = Wunderbar | Pizza and Pints | Davis Tasty Kitchen = Tasty Kitchen | Wok of Flame | Dah Bao | Yang Kee Dumpling | Bruxie | Huku Bistro | Fuji Sushi Boat & Buffet = Fuji Sushi; Sushi Boat | Silver Dragon | Shanghai Town | Caffe Italia = Cafe Italia | Redrum Burger = Murder Burger | Crepe Bistro | Bull 'N Mouth = Bull and Mouth | KetMoRee | Make Fish | University of Beer | Latitude | Dickey's BBQ Pit = Dickey's; Dickey's Barbecue | Pita Pit | Jimboy's Tacos = Jimboy's | Rubio's | Baja Fresh = Baja Fresh Mexican Grill | Boston Market | Bakers Square | Hot Italian | Little Prague | Chickpeas | Cindy's | Hometown Taiwanese Kitchen = Hometown Taiwanese; Hometown | Namaste Nepal | Thai Recipes | Krush Burger = Krush
[85] 3rd and U Cafe = 3rd & U; Third and U | Cenario's Pizza = Cenarios | D St Steakhouse = D Street Steakhouse | Farmer's Kitchen Cafe = Farmers Kitchen | Foothill Grill | Good Friends Hawaiian Poke = Good Friends | Kim's Mart | Ramen Hook | Three Ladies Cafe = Three Ladies | Wildhorse Grill | Zuma Poke = Zuma Poke and Lush Ice | Fushion Fresh Cafe = Fusion Fresh | Oshio Cafe | El Patio | Old City Hall = City Hall Tavern | Spokes Grill
[100] Plainfield Station
`,"../../prompts/shields-things.txt":`prompt: Name something you can use or borrow at Shields Library
category: campus
drop: a, the, some, use, borrow
source: https://library.ucdavis.edu/location/peter-j-shields-library/
note: Books work. So does a chess set, which they really do lend.

[10] Books = Book; Novel; Textbook; Textbooks; Course Reserves; Textbook Reserves; Novels; Library Books | Computers = Computer; Computer Lab; Desktop; PC; PCs; Mac; iMac; Laptop; Laptops | Study Rooms = Study Room; Group Study Room; Private Room; Study Space; Study Spaces; Rooms
[15] Printer = Printers; Printing; Print; Copier; Copy Machine; Copiers; Xerox | Wi-Fi = Wifi; Internet; Eduroam; Wireless | Desks = Desk; Table; Tables; Chair; Chairs; Couch; Couches; Cubicle; Cubicles; Seat; Study Carrel; Study Carrels; Place to Study; Seats; Sofa; Quiet Space
[30] Chargers = Charger; Laptop Charger; Phone Charger; Wireless Charger; Power Cord; Power Cords | Whiteboards = Whiteboard; White Board; White Boards; Dry Erase Markers; Markers; Whiteboard Markers | Calculator = Calculators; Graphing Calculator | Headphones = Headphone; Noise Canceling Headphones | Scanner = Scanners; Scan | 24-Hour Study Room = 24 Hour Room; 24 Hour Reading Room; Reading Room | Outlets = Outlet; Power Outlet; Electricity; Plugs | Bathroom = Bathrooms; Restroom; Restrooms; Toilet | Tutoring = Tutor; Tutors | Water Fountain = Drinking Fountain; Drinking Fountains; Water; Water Fountains
[60] Lockers = Locker; Charging Locker; Charging Lockers | Battery Pack = Portable Charger; Power Bank; Battery Packs; Portable Battery | Courtyard = Outdoor Courtyard; Patio | Movies = DVD; DVDs; Movie; Videos | Maps = Map; Map Room | Magazines = Magazine; Newspaper; Newspapers; Journals; Journal; Articles | Librarian = Librarians; Research Help; Help; Ask for Help | Elevator = Elevators; Stairs | HDMI Cable = Cable; Cables; HDMI; Ethernet Cable | Art = Paintings; Sculpture; Exhibits; Exhibit
[85] Microfilm = Microfiche; Microform Reader; Microfilm Reader; Microform | Rare Books = Special Collections; Archives; Manuscripts; Old Photos | DVD Drive = External DVD Drive; Disc Drive | Lactation Room | Kids Activity Kit = Activity Kit; Kids Kit; Toys | Telephone = Phone; Campus Telephone
[100] Chess Set = Chess; Chess Board; Chess Sets; Board Game; Board Games
`,"../../prompts/sister-cities.txt":`prompt: Name one of Davis's sister cities
category: town
source: https://en.wikipedia.org/wiki/Davis,_California#Sister_cities
note: There are eight. Knowing even one is impressive.

[30] Inuyama = Inuyama Japan
[60] Sangju = Sangju Korea; Sangju South Korea | Uman = Uman Ukraine | Qufu = Qufu China
[85] Los Baños = Los Banos Philippines | Wuxi = Huishan | Muñoz = Munoz Philippines; Science City of Muñoz
[100] Rutilio Grande = Rutilio Grande El Salvador
`,"../../prompts/sororities.txt":`prompt: Name a sorority that has been at UC Davis
category: people
source: https://localwiki.org/davis/Sororities

[10] Chi Omega = Chi O | Delta Delta Delta = Tri Delt; Tri Delta; Tridelt; Delta Delta; DDD | Kappa Kappa Gamma = Kappa; KKG
[15] Alpha Phi | Pi Beta Phi = Pi Phi | Delta Gamma = DG
[30] Alpha Chi Omega = AXO; Alpha Chi | Kappa Alpha Theta = Theta | Alpha Kappa Alpha = AKA | Delta Sigma Theta
[60] alpha Kappa Delta Phi = aKDPhi; Alpha Kappa Delta Phi | Chi Delta Theta | Sigma Alpha Epsilon Pi | Alpha Delta Chi | Sigma Gamma Rho | Lambda Theta Alpha | Lambda Theta Nu | Sigma Alpha | Kappa Gamma Delta | Sigma Omicron Pi | Lambda Sigma Gamma | Kappa Psi Epsilon | Delta Phi Omega | Alpha Delta Pi = ADPi | Zeta Phi Beta
[85] Alpha Zeta Tau | Delta Xi Phi | Delta Omicron Chi | Epsilon Alpha Sigma | Lambda Omicron Xi | Lambda Sigma Epsilon | Lambda Delta Lambda | Sigma Alpha Zeta | Sigma Lambda Gamma | Sigma Pi Alpha | Alpha Pi Sigma | Sigma Omega Nu
[100] Omega Xi Phi
`,"../../prompts/sport-clubs.txt":`prompt: Name a UC Davis sport club, past or present
category: campus
drop: club, team, mens, womens, sport
source: https://campusrecreation.ucdavis.edu/sport-clubs/teams
note: Clubs, not varsity. The horses are real, though.

[10] Ultimate Frisbee = Ultimate; Frisbee | Rugby | Soccer | Volleyball
[15] Lacrosse = Lax | Tennis | Basketball | Skiing and Snowboarding = Ski and Snowboard; Skiing; Ski; Snowboarding; Snowboard; Alpine Ski; Snow Sports; Snow Team
[30] Baseball | Water Polo | Badminton | Cycling = Biking; Bike; Bike Racing | Boxing = Fighting | Climbing = Rock Climbing; Bouldering | Swimming = Swim | Softball | Equestrian = Horse Riding; Horseback Riding; Hunter Jumper; Western Riding | Crew = Rowing | Track and Cross Country = Track; Cross Country; Running; Track and Field; XC
[60] Ice Hockey = Hockey | Fencing | Gymnastics | Archery | Field Hockey | Figure Skating = Ice Skating | Taekwondo = Tae Kwon Do; TKD | Triathlon = Multisport | Waterski and Wakeboard = Waterski; Waterskiing; Water Skiing; Wakeboarding; Wakeboard | Table Tennis = Ping Pong; Pingpong | Judo | Sailing = Sail | Racquetball | Esports = E-Sports; Gaming; League of Legends; Valorant; Video Games
[85] Quidditch = Muggle Quidditch; Quadball; Harry Potter; Broomstick | Roller Hockey | Kendo | Kung Fu | Brazilian Jiu-Jitsu = BJJ; Jiu Jitsu
[100] Horse Polo = Polo
`,"../../prompts/state-symbols.txt":`prompt: Name an official California state symbol
category: california
drop: california, state
source: https://en.wikipedia.org/wiki/List_of_California_state_symbols
note: Animals, plants, rocks, a dance, a fabric. Just the thing itself.

[10] Golden poppy = Poppy; Poppy Flower; California poppy; Poppies; Flower; State Flower; Orange Flower; Orange Poppy | Grizzly bear = Bear; California grizzly bear; Grizzly; Brown bear; Bears; State Animal; Bear on the Flag | Redwood = Redwood tree; Coast redwood; Sequoia; Giant sequoia; Redwoods; Tree; State Tree; Redwood Trees; Giant Redwood
[15] Gold = Gold Rush; Gold Nugget; Golden | California quail = Quail; Valley quail; Bird; State Bird | Bear Flag = Flag; The flag; California Flag; Bear Republic | Avocado = Guacamole; State Fruit; Fruit
[30] Eureka = Motto; State Motto; I Have Found It | Surfing = Surf; Surfer; State Sport | Blue and gold = Blue & gold; State Colors; Colors | Almond = Almonds | Golden trout = Trout | Garibaldi = Orange Fish; Damselfish | Great Seal = Seal; State seal | Golden State = The Golden State; Nickname | Dungeness crab = Crab | Banana slug = Slug | Artichoke = Vegetable; State Vegetable
[60] Gray whale = Grey whale; Whale; Marine Mammal | Saber-toothed cat = Sabertooth; Smilodon; Saber tooth tiger; Sabertooth tiger; Saber Tooth; Saber Tooth Cat; Sabertooth Cat; Fossil | Dogface butterfly = Butterfly | Desert tortoise = Tortoise; Reptile | Leatherback sea turtle = Sea turtle; Leatherback; Turtle | Walnut = Walnuts | Pistachio = Pistachios | Denim = Jeans; Levis; Blue Jeans; Fabric | Square dance = Square dancing | West Coast Swing = Swing; Swing dancing; Dance; State Dance | Red-legged frog = Frog | Serpentine = Rock; State Rock | Bodie = Ghost Town | I Love You, California = State Song; Song | Black abalone = Abalone
[85] Pecan = Pecans | Benitoite = Gem; Gemstone; State Gemstone | Purple needlegrass = Needlegrass | Calico | Pallid bat = Bat | Golden chanterelle = Chanterelle; Mushroom | Giant garter snake = Garter snake; Snake | Bigberry manzanita = Manzanita | Augustynolophus = Dinosaur; Duck-billed dinosaur | San Joaquin soil = San Joaquin; Soil; Dirt | Pasadena Playhouse | State tartan = Tartan | Californian = The Californian; Tall ship | Ramona Pageant | State Military Museum = Military Museum
[100] Lace lichen = Lichen
`,"../../prompts/strawberries.txt":`prompt: Name a strawberry bred by the University of California
category: campus
drop: strawberry, strawberries, uc, ucd
source: https://en.wikipedia.org/wiki/List_of_strawberry_cultivars
note: If you bought strawberries this year, you have probably eaten one.

[10] Albion | Chandler
[15] Monterey = Monterrey | Seascape
[30] Camarosa | San Andreas = San Andres | Sequoia
[60] Portola | Royal Royce | Ventana | Golden Gate | Camino Real | Moxie
[85] Aromas | Diamante | Gaviota | Oso Grande | Palomar | Valiant | Victor | Warrior | Finn | Mojo | Eclipse | Keystone | Monarch | Surfline
[100] Hecker
`,"../../prompts/street-artists.txt":`prompt: Name an artist with a street in Davis
category: streets
drop: street, place, drive, court, avenue, terrace
firstnames: rare
source: https://www.openstreetmap.org/copyright
note: South Davis has a whole gallery of them.

[10] Picasso = Pablo Picasso | Van Gogh = Vincent Van Gogh | Da Vinci = Leonardo; Leonardo da Vinci | Michelangelo
[15] Manet = Edouard Manet
[30] Dali = Salvador Dali | Renoir = Pierre-Auguste Renoir | Matisse = Henri Matisse | Donatello | Raphael | Rodin = Auguste Rodin | Botticelli = Sandro Botticelli
[60] Cezanne = Paul Cezanne | Gauguin = Paul Gauguin | Pollock = Jackson Pollock | Caravaggio | O'Keeffe = Okeefe; Georgia O'Keeffe | Titian | Klee = Paul Klee | Hopper = Edward Hopper | Calder = Alexander Calder
[85] Bernini | Duchamp = Marcel Duchamp | Sisley = Alfred Sisley | Bonnard = Pierre Bonnard | Rouault = Roualt; Georges Rouault | Cassatt = Cassett; Mary Cassatt | Wyeth = Andrew Wyeth | Bearden = Romare Bearden | Hepworth = Barbara Hepworth
[100] Nevelson = Louise Nevelson
`,"../../prompts/street-birds.txt":`prompt: Name a bird with a street in Davis
category: streets
drop: street, place, drive, court, avenue
source: https://www.openstreetmap.org/copyright

[10] Eagle | Robin | Falcon
[15] Goshawk
[30] Quail | Sparrow | Condor | Heron | Bluebird | Mockingbird | Oriole
[60] Kestrel | Finch | Wren | Peregrine = Peregrine Falcon | Magpie | Kite | Sandpiper
[85] Tanager | Tern | Harrier | Pintail | Merganser | Avocet | Flicker | Curlew | Waxwing = Cedar Waxwing
[100] Grosbeak
`,"../../prompts/street-colleges.txt":`prompt: Name a college with a street in Davis
category: streets
drop: drive, court, place, street, avenue, lane, university, college
source: https://www.openstreetmap.org/copyright

[10] Stanford | Harvard
[15] Yale | Princeton | Cornell | Columbia
[30] Notre Dame | Duke | Georgetown | Dartmouth | Loyola
[60] Purdue | Tulane | Vassar | Wake Forest | Villanova | Rutgers | Syracuse | Pepperdine | Pomona | Scripps | Mills | Claremont | Clemson | Temple | Radcliffe | Wellesley | Amherst | Tufts | Oxford
[85] Colby | Colgate | Drexel | Fordham | Gonzaga | Lehigh | Bucknell | Lafayette | Regis | Rockwell | Chapman | Antioch | Denison | Auburn | Drake | Albany
[100] Grinnell = Grinnel
`,"../../prompts/street-parks.txt":`prompt: Name a US national park with a street in Davis
category: streets
drop: national, park, street, place, drive, lane, mount, mt
source: https://www.openstreetmap.org/copyright
note: Not Yosemite. We checked.

[10] Redwood = Redwoods | Sequoia | Joshua Tree
[15] Glacier
[30] Denali | Everglades | Olympic
[60] Rainier | Pinnacles = Pinnacle | Bryce = Bryce Canyon | Lassen = Lassen Volcanic
[85] Shenandoah | White Sands | Biscayne
[100] Isle Royale
`,"../../prompts/street-presidents.txt":`prompt: Name a US president whose name is on a street in Davis
category: streets
drop: president, street, place, drive, court, terrace, lane
firstnames: any
source: https://www.openstreetmap.org/copyright
note: No Washington. No Lincoln. There is a Fillmore.

[10] Kennedy = JFK; John F Kennedy
[15] Adams = John Adams; John Quincy Adams
[30] Cleveland = Grover Cleveland | Coolidge = Calvin Coolidge | Eisenhower = Dwight Eisenhower; Ike
[60] Garfield = James Garfield | Harding = Warren Harding | Buchanan = James Buchanan
[85] Fillmore = Millard Fillmore | Pierce = Franklin Pierce
[100] Arthur = Chester Arthur; Chester A Arthur
`,"../../prompts/street-tolkien.txt":`prompt: Name a Davis street straight out of The Lord of the Rings
category: streets
drop: lane, road, street
source: https://www.openstreetmap.org/copyright
note: They're all in Village Homes. Yes, really.

[10] Rivendell Lane | Shire Lane = The Shire
[30] Bree Lane | Oakenshield Road
[60] Evenstar Lane | Elendil Lane | Goldberry Lane
[85] Bucklebury Road | Westernesse Road | Overhill Lane = Overhill
[100] Bombadil Lane = Tom Bombadil; Bombadil
`,"../../prompts/street-tomatoes.txt":`prompt: Name a tomato with a street in Davis
category: streets
drop: tomato, tomatoes, terrace, street
source: https://www.openstreetmap.org/copyright
note: They built the Cannery on an old tomato cannery and named the streets to match.

[10] Early Girl | Heirloom
[30] Green Zebra | Red Currant = Currant
[60] Celebrity | Cherry Punch | Persimmon
[85] Legend | Golden Sunray = Sunray | Ivory Pearl | Marvel Stripe | Caspian Pink
[100] Tangella
`,"../../prompts/street-trees.txt":`prompt: Name a tree with a street in Davis
category: streets
drop: tree, trees, street, lane, place, court, drive, avenue
source: https://www.openstreetmap.org/copyright
note: Fruit and nuts count. So does the one that makes everybody sneeze.

[10] Oak | Pine | Redwood | Maple | Walnut
[15] Sycamore | Willow | Birch | Cherry | Apple | Orange | Lemon | Palm
[30] Cedar | Aspen | Spruce | Almond | Peach | Plum | Magnolia | Cypress | Eucalyptus | Chestnut | Olive
[60] Fig | Juniper | Dogwood | Poplar | Elm = Elmwood | Pecan | Pistachio | Acacia | Laurel | Locust | Beech | Alder | Cottonwood | Mulberry | Holly | Hawthorn = Hawthorne | Sequoia | Joshua Tree = Joshua | Persimmon | Buckeye | Hemlock | Manzanita
[85] Madrone = Madrona | Redbud | Linden | Mesquite | Myrtle = Crape Myrtle | Ponderosa = Ponderosa Pine | Hackberry | Camphor | Carob | Banyan | Balsam | Box Elder = Boxelder | Tamarack | Toyon | Nutmeg | Guava | Citron | Raintree = Golden Raintree | Tulip = Tulip Poplar | Elderberry | Deodar = Deodara; Deodar Cedar | Robinia | Tilia
[100] Tallow = Chinese Tallow
`,"../../prompts/streets.txt":`prompt: Name a street in Davis
category: streets
drop: street, avenue, boulevard, drive, lane, place, court, road, way, terrace, circle, st, ave, blvd, dr, ln, pl, ct, rd, west, east, north, south
source: https://www.openstreetmap.org/copyright
note: Every named street OpenStreetMap knows about, minus the county roads.

[10] 1st Street = First Street | 2nd Street = Second Street | 3rd Street = Third Street | Anderson Road | Covell Boulevard | F Street | G Street | Russell Boulevard
[15] 5th Street = Fifth Street | B Street | La Rue Road | Pole Line Road | Richards Boulevard | Sycamore Lane
[30] 14th Street = Fourteenth Street | 4th Street = Fourth Street | 8th Street = Eighth Street | A Street | Alhambra Drive | Alvarado Avenue | Arlington Boulevard | C Street | Cannery Avenue | College Park | Cowell Boulevard | D Street | Drew Avenue | Drummond Avenue | E Street | H Street | Hanover Drive | Hutchison Drive | J Street | L Street | Lake Boulevard | Lillard Drive | Loyola Drive | Mace Boulevard | Moore Boulevard | Mrak Hall Drive | Oak Avenue | Old Davis Road | Olive Drive | Orchard Park Drive | Oxford Circle | Research Park Drive | Sage Street | Shasta Drive | Tilia Street | University Avenue | Villanova Drive | Wake Forest Drive
[60] 10th Street = Tenth Street | 11th Street = Eleventh Street | 12th Street = Twelfth Street | 6th Street = Sixth Street | 7th Street = Seventh Street | 9th Street = Ninth Street | Acer Street | Adams Street | Alameda Avenue | Albany Avenue | Almond Lane | Angela Street | Angele Terrace | Arboretum Drive | Arena Drive | Arroyo Avenue | Arthur Street | Baywood Lane | Bellows Court | Birch Lane | Blue Ridge Road | Bluebird Place | Bonnard Street | Broken Circle | Caceres Court | Calaveras Avenue | Campbell Road | Campus Way | Cannery Loop | Cantrill Drive | Cape Cod Street | Caravaggio Drive | Caricia Drive | Caspian Pink Terrace | Catalina Drive | Celadon Street | Celebrity Terrace | Cherry Punch Terrace | Chiles Road | Cleveland Court | Clubhouse Drive | Concord Place | Conquistador Way | Coolidge Street | Cottonwood Court | Country Club Drive | Cranbrook Court | Curlew Street | Da Vinci Court | Danbury Street | Del Oro Place | Denali Drive | Denison Drive | Deodara Street | Diameter Drive | Drake Drive | Early Girl Terrace | Eel Avenue | Eisenhower Street | El Capitan Street | El Cemonte Avenue | El Macero Drive | Eldridge Court | Elmwood Drive | Ensenada Drive | Erma Lane | Espana Court | Eureka Avenue | Fairway Drive | Faraday Avenue | Farragut Circle | Fig Lane | Fillmore Court | Fremont Court | Ganges Avenue | Garden Court | Garrod Drive | Glacier Drive | Golden Sunray Terrace | Green Zebra Terrace | Greene Terrace | Grinnel Place | Halsey Circle | Hamel Lane | Hampton Drive | Harvest Street | Harvey Way | Health Sciences Drive | Heirloom Street | Horizon Street | Houser Court | Howard Way | Hudson Court | I Street | Jade Street | K Street | Kennedy Place | Lakeview Drive | Larue Way | Louise Lane | M Street | Madrid Street | Madrone Place | Matisse Street | Mercedes Avenue | Middle Golf Drive | Miller Drive | Mills Drive | Mint Street | Monarch Lane | Montgomery Avenue | N Street | Oakside Place | Oceano Way | Oeste Drive | Parkside Drive | Pena Drive | Pennsylvania Place | Persimmon Terrace | Pierce Lane | Pinnacles Street | Ponteverde Lane | Portage Bay East | Portola Street | Radcliffe Drive | Red Currant Terrace | Redbud Drive | Redwood Lane | Regatta Court | Regis Drive | Renoir Avenue | Rio Grande Street | Risling Court | Rockwell Drive | San Rafael Street | San Sebastian Street | Schmeiser Avenue | Scripps Drive | Seville Court | Shelter Cove Place | Southfield Court | Spring Street | Stanford Place | Sunset Court | Tangella Terrace | Temple Drive | Tulip Lane | Valdora Street | Via Colonna Terrace | Villaverde Lane | Vine Street | Vistosa Street | Whittier Drive | Woods Circle | Wright Boulevard
[85] Acacia Lane | Adeline Place | Adrian Drive | Aggie Lane | Airport Road | Albion Place | Alder Place | Alegre Way | Alicante Street | Alice Street | Almeria Street | Alpine Place | Alta Loma Street | Alto Court | Amador Avenue | Amapola Drive | Amar Court | Amherst Drive | Amoroso Place | Antelope Avenue | Antioch Drive | Anza Avenue | Apiary Drive | Apple Lane | Arnold Street | Artis Lane | Ascada Place | Aspen Place | Astoria Street | Athena Terrace | Atlantis Drive | Auburn Drive | Audubon Circle | Aurora Avenue | Austin Street | Avila Bay | Avocet Avenue | Baja Avenue | Balboa Avenue | Balsam Place | Banyan Place | Barbera Place | Barcelona Avenue | Barkley Street | Barony Place | Barry Road | Barthel Lane | Bates Drive | Beacon Bay Place | Bearden Street | Becerra Way | Beckett Hall Circle | Bee Biology Road | Beech Lane | Belhaven Place | Bella Casa Street | Belmont Drive | Benbow Court | Bendita Court | Benicia Court | Benton Place | Bermuda Avenue | Bernini Street | Berryessa Lane | Bianco Court | Bidwell Street | Bienville Street | Biscayne Bay Place | Bishop Place | Blackburn Drive | Blacksmith Road | Blanchard Lane | Bliss Court | Boathouse Avenue | Bodega Bay Place | Bollate Lane | Bombadil Lane | Botticelli Place | Boulder Place | Boxelder Place | Boyer Circle | Braddock Court | Brandywine Place | Bree Lane | Brentwood Place | Breton Avenue | Bringhurst Lane | Brooks Road | Brown Drive | Bryant Place | Bryce Lane | Buchanan Street | Buckeye Lane | Bucklebury Road | Bucknell Drive | Bueno Drive | Burnett Place | Burr Street | Butte Place | Cabot Street | Cabrillo Avenue | Caddy Court | Cadiz Street | Calder Court | Calmia Place | Camino Court | Campanilla Court | Camphor Lane | Canoe Place | Caribou Place | Carlsbad Place | Carmelo Lane | Carob Place | Cascade Place | Cassel Lane | Cassett Street | Cedar Place | Central Way | Cezanne Court | Chalupa Place | Chapman Place | Chason Lane | Chateau Lane | Cherry Lane | Chesapeake Bay Avenue | Chestnut Lane | Chico Place | Christie Court | Citadel Drive | Citron Street | Clara Lane | Claremont Drive | Clark Court | Clemson Drive | Coho Place | Colby Drive | Colgate Drive | Colina Court | Colorado Lane | Columbia Place | Colusa Avenue | Concha Place | Condor Court | Cordova Place | Cork Place | Cornell Drive | Corona Drive | Cortez Avenue | Costa Verde Street | Cottage Circle | Cousteau Place | Craig Place | Creekhollow Lane | Cresta Court | Crystal Grove Lane | Cumberland Place | Cutter Place | Cypress Lane | Dairy Road | Dali Place | Danube Avenue | Dartmouth Place | De Soto Place | Decatur Court | Del Mar Place | Del Rey Court | Del Rio Place | Del Valle Place | Diablo Avenue | Diego Place | Dogwood Street | Dolcini Lane | Donatello Court | Donato Lane | Donner Avenue | Donovan Court | Douglass Avenue | Dresbach Way | Drexel Drive | Duchamp Street | Duke Drive | Eagle Place | Eagle View Court | El Cajon Avenue | El Campo Avenue | El Dorado Place | El Paso Avenue | El Pescador Court | El Segundo Avenue | El Toro Way | Elderberry Place | Elendil Lane | Eligio Lane | Elk Place | Emerald Bay Drive | Encina Avenue | Entrada Drive | Environmental Services Lane | Equador Place | Escolar Court | Estaban Court | Estero Bay Court | Estrella Place | Eucalyptus Street | Evans Court | Evening Bay Place | Evenstar Lane | Everglades Place | Evergreen Court | Exeter Court | Extension Center Drive | Fairway Estate Place | Falcon Avenue | Farallon Street | Faro Avenue | Feather Place | Fermi Place | Field Court | Fiesta Avenue | Finch Street | Flamenco Place | Flicker Avenue | Florencia Place | Florinda Lane | Forbes Lane | Fordham Drive | Fortuna Court | Foster Lane | Francisco Place | Frontera Drive | Full Circle | Galileo Court | Garfield Terrace | Garrison Street | Gateway Court | Gauguin Place | Gaviota Place | Gay Way | Gazelle Place | Genaro Place | Geneva Place | Georgetown Place | Georgia Place | Glenn Place | Glide Drive | Goldberry Lane | Golfview Circle | Gonzaga Terrace | Goshawk Street | Grande Avenue | Greek Court | Greenview Drive | Gregory Place | Grosbeak Court | Guava Lane | Guaymas Place | Guthrie Place | Hacienda Avenue | Hackberry Place | Halcon Place | Halifax Avenue | Harding Terrace | Harrier Place | Hartley Street | Harvard Drive | Hatteras Place | Haussler Drive | Hawthorne Lane | Hedy Lane | Hemlock Lane | Henri Court | Hepworth Drive | Hermosa Place | Heron Place | Hidalgo Place | Hidden Circle | Hoag Place | Holly Lane | Homer Street | Hoopa Place | Hopkins Road | Hopper Place | Hortaleza Place | Hubble Street | Huerta Place | Humboldt Avenue | Hunt Way | Impala Place | Imperial Avenue | Inca Place | Inner Circle | Ipanema Place | Iris Place | Isla Place | Isle Royale Lane | Ivory Pearl Terrace | Jacobsen Lane | Jalisco Place | Jardin Place | Jasmine Court | Javier Place | Jerome Street | Joshua Tree Street | Juniper Place | Kalamazoo Place | Kaneko Lane | Kent Drive | Kestrel Place | Kite Street | Klee Place | Kline Court | Koso Street | La Canada Way | La Coruno Street | La Habra Court | La Mesa Court | La Paloma Court | La Paz Drive | La Playa Drive | La Vida Way | Ladera Court | Lafayette Drive | Lago Place | Laguna Avenue | Lassen Place | Laurel Place | Layton Drive | Legend Terrace | Lehigh Drive | Lemon Lane | Leon Place | Leonardo Street | Lessley Place | Linden Lane | Lindo Place | Locust Place | Los Cerros Place | Los Robles Street | Lucena Court | Luz Place | Lyle Way | Lyndell Terrace | Madera Court | Madson Place | Magellan Street | Magnolia Place | Magpie Street | Maidu Place | Malaga Avenue | Mallorca Lane | Manet Place | Manzanita Lane | Maple Lane | Marden Drive | Marina Circle | Mariposa Circle | Market Avenue | Marvel Stripe Terrace | Mathews Street | Meadowbrook Drive | Mello Place | Menlo Drive | Merced Drive | Merganser Place | Mesquite Drive | Messina Terrace | Michelangelo Place | Miwok Place | Mockingbird Place | Modoc Place | Mono Place | Monte Vista Avenue | Montefrio Lane | Monterey Avenue | Montevista Place | Morris Way | Morro Bay Avenue | Muir Woods Place | Mulberry Lane | Myrtle Place | Nandina Place | Nantucket Terrace | Navajo Street | Nevelson Court | Newport Terrace | Newton Court | Norte Avenue | Notre Dame Drive | Nutmeg Lane | Oakenshield Road | Ohlone Street | Okeefe Place | Oleander Place | Olympic Drive | Orange Lane | Orchard Road | Oriole Avenue | Ottowa Avenue | Outer Circle | Ovejas Avenue | Overhill Lane | Oyster Bay Avenue | Pacific Drive | Palm Place | Pamplona Avenue | Par Circle | Pastal Way | Patwin Road | Peach Place | Pecan Place | Penny Place | Pepperdine Court | Peregrine Avenue | Petra Court | Picasso Avenue | Pine Lane | Pintail Place | Pismo Court | Pistachio Court | Plum Lane | Point Reyes Place | Pollock Court | Pomo Place | Pomona Drive | Ponderosa Place | Poplar Lane | Poppy Lane | Portsmouth Avenue | Prado Lane | Princeton Place | Puma Street | Purdue Drive | Quail Street | Quarter Circle | Rainier Street | Raintree Place | Ramble Road | Raphael Place | Reed Drive | Rialto Lane | Rice Lane | Rivendell Lane | Rivera Place | Robin Place | Robinia Place | Rodin Place | Rogers Street | Rondo Place | Roos Street | Rosario Street | Roualt Street | Rubicon Avenue | Rushmore Lane | Rutgers Drive | Saint Elias Place | Salamanca Court | Salem Avenue | San Gallo Terrace | San Jeronimo Terrace | San Marino Drive | San Miguel Way | San Ramon Drive | San Tomas Street | Sandpiper Drive | Sandy Circle | Santa Cruz Way | Santa Paula Way | Santa Rosa Street | Santiago Lane | Sapphire Court | Saratoga Place | Sargent Court | Satander Court | Seabright Avenue | Secret Bay Street | Seine Avenue | Sequoia Place | Serrano Terrace | Sharon Avenue | Shenandoah Place | Shepards Lane | Shire Lane | Shore Street | Sierra Madre Way | Simmons Way | Sisley Court | Sloan Street | Snyder Drive | Solito Street | Spafford Street | Sparks Lane | Sparrow Court | Spirit Street | Spruce Lane | Stebbins Lane | Strawberry Terrace | Sunrise Court | Sweetbriar Road | Swingle Drive | Syracuse Court | Tahoe Place | Tallow Place | Tamarack Lane | Tanager Avenue | Tea Place | Tern Place | Thomson Loop | Tiber Avenue | Titian Place | Topsail Place | Torrey Street | Toyon Place | Trawler Place | Trinita Terrace | Tufts Street | Tulane Drive | Union Drive | Valencia Avenue | Valerosa Way | Van Damme Drive | Van Gogh Street | Vassar Drive | Vela Place | Verona Terrace | Via del Sol Terrace | Via Verde Terrace | Via Verdi Terrace | Victoria Place | Vigo Court | Vista Way | Wahl Way | Walnut Lane | Washoe Street | Waxwing Place | Wellesley Place | Westernesse Road | Westfield Terrace | Whaler Avenue | Whistler Court | White Sands Lane | Willow Lane | Willowbank Road | Wintun Place | Wisteria Way | Woodbury Lane | Wren Street | Wyeth Court | Yale Drive | Yana Place | Yukon Street | Zamora Lane | Zaragoza Street
[100] Dinosaur Place
`,"../../prompts/student-centers.txt":`prompt: Name a UC Davis center or office that helps students
category: campus
drop: center, centre, office, student, students, resource, resources, the, for, of, uc, davis
source: https://www.ucdavis.edu/inclusive-excellence
note: You will need at least one of these before finals.

[10] Student Health Center = Student Health and Wellness Center; Health Center; SHCS; Student Health and Counseling Services; Health; Doctor; Clinic; Campus Clinic; Hospital; Nurse; Student Health | Cross Cultural Center = CCC; Cross Cultural
[15] The Pantry = Pantry; Food Pantry; Free Food; Food Bank | LGBTQIA Resource Center = LGBT Center; LGBTQ Center; LGBTQIA; Queer Center; Pride Center | Women's Resources and Research Center = WRRC; Women's Center; Women's Resource Center | Internship and Career Center = ICC; Career Center; Career; Internship Center; Job Center; Resume Help; Jobs; Career Services | Academic Assistance and Tutoring = AATC; Tutoring; Tutoring Center; Tutors; Writing Center; Writing Support; Homework Help; Study Help
[30] Academic Advising = Advising; Advisor; Academic Advisor; Advisors | Registrar = University Registrar | Student Disability Center = SDC; Disability; Disability Services; Accommodations; Accessibility | Aggie Compass = Basic Needs Center; Basic Needs; Compass | Veterans Success Center = Veterans; Vets Center; VSC | Counseling Services = Counseling; Therapy; CAPS; Counseling and Psychological Services; Mental Health; Therapist; Counselor; Counselors | Financial Aid Office = Financial Aid; FinAid; Money; FAFSA; Scholarships; Loans
[60] CARE = Center for Advocacy Resources and Education | Educational Opportunity Program = EOP | Transfer and Reentry Center = Transfer Center; Transfer; Reentry; TRC | Center for African Diaspora Student Success = CADSS; African Diaspora; Black Student Center | Center for Chicanx and Latinx Student Success = CCLASS; El Centro; Chicanx Latinx; Chicano Center; Latinx Center | Native American Academic Student Success Center = Native Nest; NAASSC; Native American; Native Center | Undocumented Student Resource Center = Undocumented; AB540 Center; AB540 | Center for Student Involvement = CSI; Involvement | International Student Services = SISS; Services for International Students and Scholars; International Center; International; Services for International Students; Visa Office; International Students; Study Abroad
[85] Ombuds = Ombudsman; Office of the Ombuds | Student Recruitment and Retention Center = SRRC; Recruitment and Retention | Strategic Asian and Pacific Islander Retention Initiative = SAandPIRI; SAPIRI; Asian and Pacific Islander; API Center | MENASA Student Resources = MENASA; Middle Eastern North African South Asian | Undergraduate Research Center = URC; Undergraduate Research
[100] Underground Scholars = Underground Scholars Program
`,"../../prompts/student-farm.txt":`prompt: Name a fruit, vegetable or herb grown at the UC Davis Student Farm
category: campus
drop: a, the, fresh, organic
source: https://asi.ucdavis.edu/programs/sf/farm-marketplace
note: More than fifty crops, all of them weeded by somebody with a midterm.

[10] Strawberry = Strawberries | Tomato = Tomatoes; Cherry Tomato; Cherry Tomatoes; Heirloom Tomato; Heirloom Tomatoes; Heirlooms | Lettuce = Salad Greens; Greens; Salad; Leafy Greens; Romaine | Carrot = Carrots
[15] Corn = Sweet Corn; Popcorn; Maize; Corn on the Cob | Pepper = Peppers; Bell Pepper; Bell Peppers; Jalapeno; Jalapenos; Chili Pepper; Chile; Hot Pepper; Chiles; Chili | Cucumber = Cucumbers | Onion = Onions; Green Onion; Red Onion | Spinach | Kale = Lacinato Kale | Basil
[30] Broccoli | Squash = Zucchini; Butternut Squash; Summer Squash; Winter Squash; Gourd; Gourds; Courgette | Potato = Potatoes; Spud; Spuds | Garlic | Cabbage = Cabbages | Bean = Beans; Green Beans; Green Bean; String Beans | Pumpkin = Pumpkins | Watermelon = Watermelons | Melon = Melons; Cantaloupe; Honeydew | Orange = Oranges; Citrus; Mandarin; Lemon; Lemons; Lime | Eggplant = Eggplants; Aubergine
[60] Cilantro = Coriander | Cauliflower | Rosemary | Parsley | Sweet Potato = Sweet Potatoes; Yam | Artichoke = Artichokes | Asparagus | Beet = Beets | Chard = Swiss Chard; Rainbow Chard | Grape = Grapes | Peach = Peaches | Plum = Plums | Mint | Leek = Leeks | Radish = Radishes; Daikon | Fig = Figs | Apricot = Apricots | Okra
[85] Dill | Arugula = Rocket | Collard Greens = Collards; Collard | Kohlrabi | Celery Root = Celeriac | Fennel | Nectarine = Nectarines | Persimmon = Persimmons | Turnip = Turnips | Black-Eyed Peas = Cowpeas; Cow Peas; Peas; Pea | Long Beans = Long Bean; Yardlong Beans | Perilla = Shiso
[100] Rutabaga = Rutabagas
`,"../../prompts/studies-majors.txt":`prompt: Name a UC Davis major that ends in "Studies"
category: academics
drop: studies
source: https://catalog.ucdavis.edu/departments-programs-degrees/

[10] American Studies | Asian American Studies
[15] Gender, Sexuality, & Women's Studies = GSW; Gender Studies; Women's Studies; Gender and Sexuality Studies
[30] African American & African Studies = African American Studies; African Studies | Chicana/Chicano Studies = Chicano Studies; Chicana Studies; Chicanx Studies | Native American Studies
[60] Religious Studies = Religion | East Asian Studies
[85] Science & Technology Studies = STS | Middle East/South Asia Studies = Middle East Studies; Middle Eastern Studies; South Asia Studies; South Asian Studies | Sociology—Organizational Studies = Organizational Studies; Sociology Organizational Studies
[100] Medieval & Early Modern Studies = Medieval Studies; Early Modern Studies
`,"../../prompts/subject-codes.txt":`prompt: Name a three-letter UC Davis course code
category: academics
source: https://catalog.ucdavis.edu/courses-subject-code/

[10] ECS | MAT | CHE | BIS | PSC | PHY
[15] STA | ECN | ENL | UWP | ENG
[30] ARE | NPB | MCB | SOC | POL | HIS | CMN | ANT | PHI | EVE | EEC | EME | ECH | ECI | BIM | DES | ART | SPA | NUT | ANS | LIN | MUS | EDU | JPN | CHN | FRE | ESP | HDE | COM | DRA | CDM | FST | VEN | PLS | GEL | AST
[60] EAE | AAS | ASA | CHI | NAS | GSW | AMS | AHI | ARB | GER | ITA | RUS | LAT | GRK | POR | HEB | HIN | CLA | RST | STS | CRD | ENT | ENV | ESM | ETX | EXB | FRS | GDB | GEO | EMS | EBS | LDA | MGT | MIC | MSA | MSC | PLB | PLP | SPH | WFC | ABI | ATM | CGS | IRE | JST | PER | DSC | HUM | HMR | IST | TXC | EAP | LAW | ACC | SAS | URD | EPS | NSC | EPI | HYD | ECL | SSC | ENH
[85] TAE | AED | AGC | APC | ANE | ANB | ABG | ANG | ABT | EAD | AVS | BCB | BCM | BIO | BPT | BPH | BST | BIT | BAX | CAR | CHA | CTS | CLH | LTS | CNS | CRI | CST | DER | DEB | EAS | EMR | ENM | EGG | EVH | EXS | FAP | FPS | FMS | FAH | FSM | FOR | FSE | GAS | GMD | GGG | GLO | GRD | MHI | HON | HND | HNR | HRT | HPH | IMM | IDI | IMD | IAD | ICL | LED | MGV | MGP | MGB | MPM | MCN | MAE | MDD | MDH | MMI | PHA | MDS | VME | MST | MMG | MIB | VMB | MCP | NEP | NEU | NSU | NRS | NUB | OBG | OPT | OSU | OTO | PMD | PMI | PED | PFS | PTX | PMR | PAS | PBI | PSU | PBG | PHR | PSY | PUL | PUN | RON | RDI | RNU | RAL | VET | STH | REL | SUR | VSR | SAF | STE | SSB | TCS | TTP | WAS | URO | DVM | WRE | WMS | WLD
[100] NEM
`,"../../prompts/traditions.txt":`prompt: Name a UC Davis tradition, past or present
category: campus
drop: the, a, an, on
source: https://www.ucdavis.edu/campus-life/things-to-do/traditions
note: The freshmen once had to wear little hats.

[10] Picnic Day | Kissing an Egghead = Kiss the Egghead; Kiss Egghead; Kissing the Eggheads; Eggheads; Egghead; Egghead Kiss; Egghead Kissing; Rub the Egghead; Rubbing the Egghead; Good Luck Egghead; Touch the Egghead
[15] Whole Earth Festival = Whole Earth; WEF; Hippie Festival | Milking a Cow = Milk a Cow; Cow Milking; Milk Cow; Milking Cows | Causeway Classic = Beating Sac State; Causeway Cup; Sac State Game; Football Rivalry; Rivalry Game | Doxie Derby = Wiener Dog Race; Wiener Dog Races; Dachshund Race; Dachshund Races; Weiner Dog Races; Dog Race; Dog Races; Dachshunds; Doxies
[30] Fall Welcome = Convocation; Fall Convocation; New Student Celebration; Welcome Week | Aggie Pack | Aggie Pride Friday = Aggie Pride; Blue and Gold Friday | Biking on Campus = Ride a Bike; Biking; Bike Riding; Riding a Bike | Graduation = Commencement | Homecoming | Fluffy Therapy = Therapy Fluffies; Therapy Dogs; Puppies; Finals Week Puppies | Riding Unitrans = Unitrans; Ride Unitrans; Double Decker Bus; Double Decker; Double Deckers; Unitrans Double Deckers; Buses; The Bus; Bus | Farmers Market = Saturday Market | Meeting Gunrock = Gunrock | Visiting the Cows = Visit the Cows; Cows; Tercero Cows | Pajamarino = Pajama Rally; Pajama Parade | Marching Band = Band-uh; Aggie Band; Aggie Marching Band | Battle of the Bands
[60] First-Year Field Storm = Field Storm; Storming the Field; Storm the Field; Field Rush; Rushing the Field | Aggie Fight Song = Fight Song | Grad Cap Contest = Decorating Grad Caps; Grad Caps | Homecoming Bonfire = Bonfire | Eating at the CoHo = CoHo; Coffee House | Swimming at the Rec Pool = Rec Pool
[85] Ringing the Victory Bell = Victory Bell; Tavernetti Bell; Ring the Bell | Tank Rush | Frosh Dinks = Dinks; Freshman Beanies; Beanies; Little Hats | Labor Day = Campus Work Day | Wild West Days = Wild West | Little International = Little I; Little International Livestock Show; Livestock Show | Spring Sing | Aquacade = Synchronized Swimming | President's Reception | Bossy Cow-Cow = Bossy; Bossy Cow | Sword and Sandals | Hello Aggie Spirit = Hello Spirit
[100] Frosh-Soph Brawl = Freshman Sophomore Brawl; Frosh Soph
`,"../../prompts/uc-campuses.txt":`prompt: Name a UC campus that isn't Davis
category: around
drop: uc, university, of, california
source: https://www.universityofcalifornia.edu/campuses-locations

[10] Berkeley = Cal; UCB | UCLA = Los Angeles; LA
[15] San Diego = UCSD; SD
[30] Santa Barbara = UCSB; SB | Irvine = UCI
[60] Santa Cruz = UCSC; SC
[85] Riverside = UCR | Merced = UCM
[100] San Francisco = UCSF; SF
`,"../../prompts/unitrans-lines.txt":`prompt: Name a Unitrans line by its letter
category: around
drop: line, unitrans
source: https://localwiki.org/davis/Unitrans

[10] G | V
[15] W | J
[30] A | B | D | K | M
[60] C | E | F | L | P | Q
[85] O | T
[100] Z
`,"../../prompts/vet-specialties.txt":`prompt: Name a kind of care a pet or farm animal can get at the UC Davis vet hospital
category: campus
drop: service, services, medicine, veterinary, vet, pet
source: https://www.vetmed.ucdavis.edu/hospital/small-animal
note: Your cat may already have a better cardiologist than you do.

[10] Surgery = Surgeon | Emergency = ER; Emergency Room; Emergency Medicine; Urgent Care; ER Visit
[15] Oncology = Cancer; Chemotherapy; Cancer Treatment; Chemo; Tumor; Tumors | Primary Care = Checkup; Checkups; Check Up; Vaccines; Vaccine; Vaccination; Vaccinations; Shots; Wellness Exam; Community Medicine; Annual Exam; Exam; Rabies Shot; Physical | Cardiology = Heart; Hearts; Heart Surgery; Heart Doctor | Dentistry = Dental; Dentist; Teeth; Oral Surgery; Dentistry and Oral Surgery; Teeth Cleaning; Tooth; Tooth Cleaning | Dermatology = Skin; Allergy; Allergies; Fleas; Skin Care
[30] Spay and Neuter = Spay; Neuter; Spaying; Neutering; Community Surgery | Orthopedics = Orthopedic Surgery; Orthopedic; Bones; Orthopaedics; Broken Leg; Broken Bones; Broken Bone; Joints | Neurology = Neurosurgery; Neuro; Brain | Radiology = Diagnostic Imaging; Imaging; X-Ray; X-Rays; MRI; Ultrasound; CT Scan; Xray; Scans; Scan | Exotics = Exotic Animals; Companion Exotics; Exotic Pets; Birds; Reptiles | Equine = Horses; Horse; Equine Medicine; Equine Surgery | Ophthalmology = Eyes; Eye; Optometry; Eye Doctor; Eye Exam; Vision | Internal Medicine = Internal
[60] Rehabilitation = Physical Therapy; Rehab; Sports Medicine; Physical Rehab; Massage | Acupuncture = Integrative Medicine | Behavior = Animal Behavior; Behaviour; Behavioral Medicine; Training; Dog Training | Nutrition = Diet; Weight Loss | Critical Care = ICU; Intensive Care | Anesthesia = Anesthesiology; Anaesthesia | Livestock = Large Animal; Cows; Cattle; Farm Animals | Reproduction = Theriogenology; Fertility; Breeding; Birth; Giving Birth; Pregnancy; Obstetrics | Radiation Oncology = Radiation; Radiation Therapy
[85] Soft Tissue Surgery = Soft Tissue | Shelter Medicine = Shelter
[100] Genetics = Genetic Counseling
`,"../../prompts/wine-grapes.txt":`prompt: Name a grape used to make wine
category: outdoors
source: https://en.wikipedia.org/wiki/List_of_grape_varieties

[10] Cabernet Sauvignon = Cabernet; Cab; Cab Sauv | Chardonnay = Chard | Pinot Noir | Merlot
[15] Sauvignon Blanc = Sauv Blanc | Pinot Grigio = Pinot Gris | Riesling | Zinfandel = Zin; Primitivo
[30] Syrah = Shiraz | Malbec | Muscat = Moscato; Mascot; Muscatel; Moscatel | Sangiovese | Tempranillo | Concord = Purple Grape; Grape Juice Grape | Grenache = Garnacha | Chenin Blanc | Cabernet Franc = Cab Franc | Petite Sirah = Petite Syrah; Durif | Viognier | Nebbiolo | Thompson Seedless = Sultana; Green Grape; Green Grapes; White Grape; White Grapes; Table Grape; Seedless Grape
[60] Barbera | Petit Verdot | Gewürztraminer = Gewurz | Carménère = Carmenere | Pinotage | Gamay | Mourvèdre = Monastrell; Mataro | Albariño = Alvarinho | Pinot Blanc | Pinot Meunier = Meunier | Sémillon | Grüner Veltliner = Gruner | Montepulciano | Nero d'Avola | Vermentino = Rolle | Cinsault = Cinsaut | Carignan = Carignane | Dolcetto | Trebbiano = Ugni Blanc | Verdejo | Catawba | Tannat | Colombard = French Colombard
[85] Touriga Nacional | Aglianico | Negroamaro | Assyrtiko | Zweigelt | Alicante Bouschet | Fiano | Müller-Thurgau | Dornfelder | Teroldego | Charbono | Torrontés | Lagrein | Garganega | Roussanne | Xinomavro | Furmint | Marsanne | Norton | Valdiguié = Napa Gamay | Grignolino | Mission | Counoise | Tinta Cão = Tinta Cao | Symphony | Emerald Riesling | Saperavi | Picpoul = Piquepoul | Blaufränkisch = Lemberger | Silvaner = Sylvaner
[100] Ruby Cabernet
`,"../../prompts/yolo-neighbors.txt":`prompt: Name a county that borders Yolo County
category: around
drop: county
source: https://en.wikipedia.org/wiki/Yolo_County,_California

[10] Sacramento
[30] Solano | Napa
[60] Sutter
[85] Lake
[100] Colusa
`})).map(([e,t])=>{let n=e.split(`/`).pop().replace(`.txt`,``);return[n,function(e,t){let n={},r=[];for(let[i,a]of t.split(`
`).entries()){let t=a.trim(),o=t=>{throw Error(`prompts/${e}.txt:${i+1}: ${t}`)};if(!t||t.startsWith(`#`))continue;let s=/^\[(\d+)\]\s*(.*)$/.exec(t);if(s){let e=Number(s[1]),t=or.find(t=>t.points===e)??o(`no tier is worth ${e}`);for(let e of s[2].split(`|`)){let[n=``,i=``]=e.split(` = `).map(e=>e.trim());n||o(`empty answer (stray "|"?)`),r.push({name:n,points:t.points,aliases:i.split(`;`).map(e=>e.trim()).filter(Boolean)})}continue}let c=/^([a-z]+):\s*(.*)$/.exec(t);c?n[c[1]]=c[2]:o(`can't read "${t}"`)}for(let t of[`prompt`,`category`,`source`])if(!n[t])throw Error(`prompts/${e}.txt: missing "${t}:"`);let i=n.firstnames;if(i&&i!==`any`&&i!==`rare`)throw Error(`prompts/${e}.txt: "firstnames:" is any or rare`);return{id:e,text:n.prompt,category:n.category,source:n.source,note:n.note??``,drop:ti(n.drop),generic:ti(n.generic),firstNames:i,answers:r}}(n,t)]})),ri={in:{"2027-01-05":`residence-halls.restaurants.majors.unitrans-lines.street-tolkien.picnic-day.alumni-artists.campus-food.streets.minors.chancellors.arboretum-animals.campus-halls.cafes-dessert.subject-codes.street-birds.ncaa-sports.bike-parts.apartments.eggheads.languages.alumni-athletes.street-artists.campus-spots.parks.colleges.arboretum-gardens.sororities.phds.street-colleges.k12-schools.fraternities.engineering-majors.sister-cities.alumni-public.studies-majors.grocery-stores.asucd-units.hotels.bike-shops.davis-festivals.museums.mu-spots.sport-clubs.street-tomatoes.shields-things.campus-animals.ge-areas.strawberries.coho-foods.ag-majors.vet-specialties.raptors.street-trees.campus-store.mountain-west.arc-spots.traditions.cow-guts.student-centers.street-parks.campus-streets.craft-center.aggie-venues.bio-majors.street-presidents.campus-apartments.student-farm.band-instruments.big-sky`.split(`.`)},out:{}},ii=[[`residence-halls`,`restaurants`,`majors`,`unitrans-lines`,`street-tolkien`,`picnic-day`,`alumni-artists`],[`campus-food`,`streets`,`wine-grapes`,`minors`,`chancellors`,`nearby-towns`,`arboretum-animals`],[`campus-halls`,`cafes-dessert`,`cattle`,`subject-codes`,`uc-campuses`,`street-birds`,`ncaa-sports`],[`bike-parts`,`apartments`,`eggheads`,`languages`,`capitol-corridor`,`alumni-athletes`,`street-artists`],[`campus-spots`,`parks`,`colleges`,`arboretum-gardens`,`sororities`,`phds`,`street-colleges`],[`k12-schools`,`fraternities`,`engineering-majors`,`yolo-neighbors`,`sister-cities`,`alumni-public`,`studies-majors`],[`grocery-stores`,`national-parks`,`beef-cuts`,`asucd-units`,`missions`,`hotels`,`state-symbols`],[`bike-shops`,`bart-stations`,`davis-festivals`,`governors`,`csu-campuses`,`museums`,`interstate-80`],[`mu-spots`,`sport-clubs`,`street-tomatoes`,`shields-things`,`campus-animals`,`ge-areas`,`strawberries`],[`coho-foods`,`ag-majors`,`vet-specialties`,`raptors`,`street-trees`,`campus-store`,`mountain-west`],[`arc-spots`,`traditions`,`cow-guts`,`student-centers`,`street-parks`,`campus-streets`,`craft-center`],[`aggie-venues`,`bio-majors`,`street-presidents`,`campus-apartments`,`student-farm`,`band-instruments`,`big-sky`]],ai=`2026-12-24`;function oi(e){return new Intl.DateTimeFormat(`en-CA`,{timeZone:`America/Los_Angeles`,year:`numeric`,month:`2-digit`,day:`2-digit`}).format(e)}function si(e){let t=(Date.parse(oi(e))-Date.parse(ai))/864e5;return Math.max(1,Math.round(t)+1)}var ci=e=>new Date(Date.parse(ai)+(e-1)*864e5).toISOString().slice(0,10),li=(e,{in:t,out:n}=ri)=>Object.entries(t).filter(([t])=>t<=e).flatMap(([,e])=>e).filter(t=>!(n[t]&&n[t]<=e));function ui(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t=Math.imul(t^t>>>16,0x85ebca6b),((t=Math.imul(t^t>>>13,0xc2b2ae35))^t>>>16)>>>0}var di=new Map;function ea(e,t=ii,n=ri,r=1){if(e<=t.length)return[...t[e-1]];let i=t===ii&&n===ri&&r===1,a=i&&di.get(e);if(a)return[...a];let o=t.slice(-r).map(e=>[...e]);for(let i=t.length+1;i<=e;i++){let e=o.slice(-r).flat(),t=li(ci(i),n).map(t=>({id:t,late:+!!e.includes(t),n:ui(`${i}:${t}`)}));o.push(t.sort((e,t)=>e.late-t.late||e.n-t.n||(e.id<t.id?-1:1)).slice(0,7).map(e=>e.id))}return i&&di.set(e,o.at(-1)),[...o.at(-1)]}var ta=`moollion.ride`,na=`moollion.stats`,ra=`moollion.sound`,ia=`moollion.saved`;function aa(e,t){try{return JSON.parse(e.getItem(t)??`null`)}catch{return null}}function oa(e,t,n){try{e.setItem(t,JSON.stringify(n))}catch{}}var sa=e=>aa(e,na)??{played:0,best:0,streak:0,lastRide:0},ca=(e,t)=>oa(e,ia,t),A=e=>e.reduce((e,t)=>e+t.points,0),la=(e,t)=>e.lastRide>=t-1?e.streak:0,ua=[`#7fa6d6`,`#9dc0dc`,`#c6d8da`,`#f3e4bd`];function da(e,t,n){let[r,i]=m(165,66),a=(e,t,n,r,a)=>{i.fillStyle=p[e]??e,i.fillRect(t,n,r,a)};ua.forEach((e,t)=>{let n=t*14;if(a(e,0,n,165,54-n),t)for(let r=t*2;r<165;r+=8)a(e,r,n-1,2,1),a(e,r+3,n-3,1,1)}),a(`a`,137,8,9,13),a(`a`,135,10,13,9),a(`c`,138,10,7,9),a(`c`,137,11,9,7);let o=function(e,t){let n=(e,t)=>e[Math.max(0,Math.min(e.length-1,t))],r=[...e];for(let e=0;e<2;e++)r=r.map((e,t)=>(n(r,t-1)+2*n(r,t)+n(r,t+1))/4);let i=Math.max(...r)||1;return Array.from({length:t},(e,a)=>{let o=(a+.5)/t*r.length-.5,s=Math.floor(o),c=o-s,l=c*c*(3-2*c);return(n(r,s)*(1-l)+n(r,s+1)*l)/i})}(e,146).map(e=>2+Math.round(e*27)),s=e=>o[Math.max(0,Math.min(145,e-10))],c=10+Math.round(t/700*145);for(let e=0;e<165;e++){let t=s(e),n=e<=c;a(`k`,e,54-t-1,1,t+1),a(n?`y`:`L`,e,54-t,1,t),a(n?`h`:`l`,e,54-t,1,Math.min(t,s(e-1)<t?2:1)),a(n?`Y`:`D`,e,53,1,1)}a(`k`,0,54,165,12);for(let{mile:e}of k){let t=10+Math.round(e/70*145);a(t<=c?`h`:`#8a7f9c`,t,56,1,2)}let l=C(`YOU`,`y`),u=Math.max(1,Math.min(165-l.width-1,c-Math.floor(l.width/2)));i.drawImage(l,u,60);let d=C(`DAVIS`,`#c8bccf`),f=C(`PACIFIC`,`#c8bccf`);u>10+d.width+3&&i.drawImage(d,10,60),u+l.width+3<155-f.width&&i.drawImage(f,155-f.width,60);let h=Math.max(0,Math.min(165-S.width,c-11)),g=s(h+4),_=Math.max(-6,Math.min(6,s(h+18)-g));for(let e=0;e<S.width;e++){let t=Math.round(_*(e-4)/14);i.drawImage(S,e,0,1,S.height,h+e,54-g-t-S.height,1,S.height)}return r.role=`img`,r.style.width=`${165*n}px`,r.style.height=`${66*n}px`,r}var j=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),M=(e,t,n)=>e+(t-e)*n,N=(e,t)=>(e%t+t)%t,eo=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function P(e,t){let n=Math.round(t*2)/2,r=0;for(;r<e.length-2&&n>e[r+1][0];)r++;let[i,a]=e[r],[o,s]=e[r+1],c=j((n-i)/(o-i)),l=eo(a),u=eo(s);return`rgb(${l.map((e,t)=>Math.round(M(e,u[t],c))).join(`,`)})`}var to=[0,18,42,58,70],no=[[`#4a86c6`,`#2f7ccb`,`#4d6bb4`,`#33306f`,`#15173f`],[`#68a0d3`,`#4b97d9`,`#7b80bd`,`#573a7c`,`#252a5e`],[`#8fbbdc`,`#73b1e3`,`#b48fb4`,`#8f4380`,`#443272`],[`#b9d3da`,`#9dcbea`,`#e39f92`,`#cb5570`,`#743f78`],[`#e6dfc0`,`#c5e2ec`,`#f8bd78`,`#ee8159`,`#b4546c`],[`#ffe0a0`,`#e4f1e4`,`#ffdb8c`,`#ffb95e`,`#ef8759`]].map(e=>e.map((e,t)=>[to[t],e])),ro=[[0,`#93b0cc`],[12,`#7296b4`],[22,`#7f9a8a`],[42,`#8a739c`],[58,`#603b74`],[70,`#322c5c`]],io=[[0,`#8bb06c`],[10,`#9fb25c`],[18,`#d3ac52`],[34,`#cc9c4b`],[48,`#94934e`],[58,`#6d5a5c`],[70,`#3a355c`]],ao=[[0,`#a5c37a`],[10,`#bcc46a`],[18,`#e8c469`],[34,`#e6b45c`],[48,`#b9a655`],[58,`#a06f5e`],[70,`#5b4a72`]],oo=[[0,`#74ab4c`],[6,`#86ac48`],[14,`#a3a849`],[20,`#d6ac50`],[32,`#b39a47`],[46,`#7ba048`],[64,`#75984c`],[66,`#dcbc80`],[70,`#e6cb92`]],so=[[0,`#568e42`],[6,`#668f3c`],[14,`#828a3b`],[20,`#b88b3f`],[32,`#8f7c39`],[46,`#5a8340`],[64,`#577a40`],[66,`#bf9a64`],[70,`#c9a873`]],co=[[0,`#fff6e6`],[18,`#ffffff`],[36,`#fff0d8`],[50,`#f2bfa6`],[60,`#b98aa6`],[70,`#8580b8`]],lo=[14,16,17,21,24,23,25,29,33,34,32,29,30,27,23,22,19,20,24,27,31,30,34,38,37,33,31,27,26,22,19,20,17,15,18,22,21,25,28,27,24,20,17,16,13,12],uo=[8,9,12,15,17,18,18,17,14,11,9,8,8,10,13,17,20,22,23,22,20,16,12,10,9,11,14,15,15,13,10,8,7,7,9,12,14,15,14,12,9,7],F=[2,2,2,2,2,3,3,4,6,10,12,8,6,5,7,11,12,7,4,5,9,10,6,4,6,7,4,3,5,7,6,7,5,4,2,0],es=[[7,9],[23,31],[41,14],[58,44],[66,6],[83,25],[97,52],[112,12],[131,37],[146,20],[163,8],[171,47],[190,28],[208,15],[221,40],[239,7],[252,24],[268,50],[281,17],[299,34],[314,10],[330,43],[347,22],[361,5],[378,36],[395,18]],ts=[0,2,1,0,1,2,2,0,1,1,2,0,2,1,0,0,2,1,2,0,1,0,2],ns=e=>ts[N(e,ts.length)],I=64,rs=26,is=15,as=72.9,os=[[-1.1,ie],[2,ut],[3.05,lt,3],[12.9,en],[20.4,tn,18],[33.9,rn],[53.2,an],[as,on]],ss=[[4.4,`PLAINFIELD`],[11.7,`WINTERS`],[19.1,`MONTICELLO DAM`],[25.6,`LAKE BERRYESSA`],[32.9,`NAPA`],[43,`SONOMA`],[52.2,`PETALUMA`],[59,`TWO ROCK`],[66.5,`TOMALES`],[71,`PACIFIC OCEAN`]].map(([e,t])=>[e,function(e){let t=C(e,`w`),n=t.width+10,[r,i]=m(n,34),a=(e,t,n,r,a)=>{i.fillStyle=p[e],i.fillRect(t,n,r,a)};for(let e of[5,n-8])a(`k`,e,14,3,20),a(`g`,e+1,14,1,20);return a(`k`,1,0,n-2,15),a(`k`,0,1,n,13),a(`w`,1,1,n-2,13),a(`n`,2,2,n-4,11),a(`N`,2,12,n-4,1),i.drawImage(t,5,5),r}(t)]),cs=class{canvas;unit=3;mood=`calm`;onMile=null;screen;world;pen;copy;copyPen;w=0;h=0;ground=0;mile=0;from=0;to=0;t0=0;ms=0;frame=0;beat=-1;moodAt=0;onArrive=null;calm=matchMedia(`(prefers-reduced-motion: reduce)`);constructor(e){this.canvas=e,this.screen=e.getContext(`2d`),new ResizeObserver(()=>this.resize()).observe(e.parentElement),document.addEventListener(`visibilitychange`,()=>{document.hidden||this.wake()}),this.resize()}place(e){this.mile=this.from=this.to=e,this.ms=0,this.beat=-1,this.settle(),this.onMile?.(e),this.wake()}ride(e){if(this.settle(),this.calm.matches||document.hidden||Math.abs(e-this.mile)<.01)return this.place(e),Promise.resolve();this.from=this.mile,this.to=e,this.t0=performance.now(),this.ms=900+Math.abs(e-this.mile)*210;let t=new Promise(e=>{this.onArrive=e});return setTimeout(()=>{this.to===e&&this.ms&&this.place(e)},this.ms+400),this.wake(),t}settle(){this.moodAt=performance.now();let e=this.onArrive;this.onArrive=null,e?.()}wake(){this.frame||=requestAnimationFrame(this.tick)}resize(){let{clientWidth:e,clientHeight:t}=this.canvas.parentElement;e&&t&&(this.unit=j(Math.round(Math.min(e/280,t/215)),2,7),this.w=Math.ceil(e/this.unit),this.h=Math.ceil(t/this.unit),this.canvas.width=this.w,this.canvas.height=this.h,this.canvas.style.width=`${this.w*this.unit}px`,this.canvas.style.height=`${this.h*this.unit}px`,document.documentElement.style.setProperty(`--px`,`${this.unit}px`),[this.world,this.pen]=m(this.w,this.h),[this.copy,this.copyPen]=m(this.w,this.h),this.ground=this.h-rs-is,this.draw(performance.now()))}tick=e=>{this.frame=0;let t=this.ms>0;if(t){let t=j((e-this.t0)/this.ms);this.mile=M(this.from,this.to,t<.5?2*t*t:1-(2-2*t)**2/2),this.onMile?.(this.mile),t>=1&&(this.ms=0,this.settle())}let n=Math.floor(e/90);(t||n!==this.beat)&&(this.beat=n,this.draw(e)),document.hidden||!this.ms&&this.calm.matches||this.wake()};box(e,t,n,r,i){this.pen.fillStyle=e,this.pen.fillRect(Math.round(t),Math.round(n),Math.round(r),Math.round(i))}get cowX(){return Math.round(this.w*(this.w<240?.3:.165))}x(e){return this.cowX+Math.round(e*I)-Math.round(this.mile*I)}stand(e,t,n){t>-e.width&&t<this.w+e.width&&this.pen.drawImage(e,Math.round(t-e.width/2),Math.round(n-e.height))}draw(e){let{screen:t,w:n,h:r,ground:i,mile:a}=this,o=i-26,s=this.calm.matches?0:e;this.pen.clearRect(0,0,n,r),this.skyline(lo,o,.09,M(.2,1,j((a-2)/16))*(a>56?M(1,.35,(a-56)/14):1),ro,null),this.skyline(uo,o,.28,M(.15,1,j((a-7)/9))*(a>60?M(1,.3,(a-60)/10):1),io,ao),this.sea(o,s),this.box(P(oo,a),0,o,n,i-o),this.box(P(so,a),0,i-3,n,3),this.roadside(o,s),this.road(),this.shade(),this.sky(o,s),t.drawImage(this.world,0,0),this.lamps(s),this.rider(e),this.strip()}sky(e,t){let{screen:n,w:r,mile:i}=this,a=Math.ceil(e/no.length);if(no.forEach((e,t)=>{let o=t*a;if(n.fillStyle=P(e,i),n.fillRect(0,o,r,a+1),t){for(let e=0;e<r;e+=2)n.fillRect(e,o-1,1,1);for(let e=1;e<r;e+=4)n.fillRect(e,o-2,1,1);for(let e=3;e<r;e+=8)n.fillRect(e,o-4,1,1)}}),i>54){n.fillStyle=p.w;let e=Math.floor(j((i-54)/12)*es.length);es.slice(0,e).forEach(([e,i],a)=>{Math.floor(t/700+a*1.7)%9&&n.fillRect(N(e,r),i,1,1)})}let o=Math.round(r*.79),s=Math.round(e-M(66,2,j((i-10)/60))+(i<10?10-i:0)),c=(e,t)=>{n.fillStyle=t;for(let t=-e;t<=e;t++){let r=Math.round(Math.sqrt((e+.4)**2-t*t));n.fillRect(o-r,s+t,r*2+1,1)}},l=i>40?13:10;c(l,i>50?`#ff9f4f`:`#ffd257`),c(l-2,i>50?`#ffc36a`:`#ffedae`),[[30,.2,0],[150,.33,1],[260,.26,1],[390,.12,0]].forEach(([a,o,s])=>{let c=nt[s],l=r+220,u=Math.round(N(a-i*7-t/1400,l))-60;n.globalAlpha=i>56?.35:1,n.drawImage(c,u,Math.round(e*(.52+o))),n.globalAlpha=1})}skyline(e,t,n,r,i,a){let{w:o,mile:s}=this,c=Math.round(s*I*n),l=P(i,s),u=a&&P(a,s),d=0;for(let n=-1;n<o;n++){let i=N(n+c,e.length*6),a=Math.floor(i/6),o=Math.round(M(e[a],e[(a+1)%e.length],i%6/6)*r);n>=0&&(this.box(l,n,t-o,1,o),u&&this.box(u,n,t-o,1,o>=d?3:1)),d=o}}sea(e,t){let n=Math.max(0,this.x(67.6)),{w:r}=this;if(n>=r)return;this.pen.clearRect(n+14,0,r,e),this.pen.clearRect(n+6,0,r,e-14),this.pen.clearRect(n,0,r,e-22),this.box(`#39548f`,n,e-9,r-n,9),this.box(`#5d7fb5`,n,e-9,r-n,1);let i=Math.floor(t/500)%3;for(let[t,a,o]of[[8,2,12],[34,5,18],[66,3,9],[90,6,15],[118,2,14],[150,5,20],[186,3,11],[214,6,16]])n+t+o<r&&this.box(`#ffd79a`,n+t+i,e-9+a,o,1)}roadside(e,t){let{w:n,mile:r,ground:i}=this,a=Math.floor((r*I-this.cowX)/11)-4,o=a+Math.ceil(n/11)+8,s=e+8,c=i-1;if(Math.abs(r-27.4)<9){let t=this.x(26.2);for(let[n,r,i]of[[26,1,1],[14,2,1],[7,3,2],[2,5,3],[0,8,5],[4,13,2],[10,15,1],[22,16,1]])this.box(`#3f78b8`,t+n,e+r,170-n*2+(r>7?5:0),i);this.box(`#6aa3d6`,t+30,e+2,60,1),this.box(`#6aa3d6`,t+104,e+2,28,1);for(let[n,r,i]of[[14,6,16],[30,12,10],[122,5,18],[140,11,14]])this.box(`#8dc0e6`,t+n,e+r,i,1);this.pen.drawImage(nn,t+66,e+4)}let l=[],u=(e,t,n)=>l.push([n,()=>this.stand(e,t,n)]);for(let e=a;e<=o;e++){let n=e*11/I,r=this.x(0)+e*11,i=ns(e);n<3.5?N(e,5)===0?u(i===1?ae:ie,r,s+i):i===2&&u(de,r,c-6):n<6.8?u(se[+(i===1)],r,c-(N(e,2)?6:0)):n<11?(u(ce,r,c),u(ce,r+5,c-9)):n<18?N(e,2)===0&&(u(oe,r,s+1),u(oe,r+9,c-1)):n>26&&n<29.1?i===1&&u(ue,r,c):n<31.6?N(e,9)===2?u(ie,r,s+i):i&&u(ue,r,c-i*5):n<47?N(e,2)===0&&(u(le,r,c),u(le,r+7,c-10)):n<66?n>51.4&&n<55&&N(e,2)?u(tt[(i+Math.floor(t/900))%2],r,c-i*2):N(e,7)===3?u(et[+!i],r,s+4+i):i===1&&u(de,r,c-3):i&&u(ue,r,c-i*4)}l.sort((e,t)=>e[0]-t[0]).forEach(([,e])=>e());for(let[e,t,n=0]of[...os,...ss])this.stand(t,this.x(e),i+1-n)}road(){let{w:e,ground:t,mile:n}=this,r=Math.round(n*I);this.box(`#4a4760`,0,t,e,is),this.box(`#6b6880`,0,t,e,1),this.box(`#393650`,0,t+is-3,e,3);for(let n=-N(r,26);n<e;n+=26)this.box(`#f1e6cf`,n,t+3,14,1)}shade(){let{pen:e,copyPen:t,w:n,h:r}=this;t.globalCompositeOperation=`copy`,t.drawImage(this.world,0,0),e.globalCompositeOperation=`multiply`,e.fillStyle=P(co,this.mile),e.fillRect(0,0,n,r),e.globalCompositeOperation=`destination-in`,e.drawImage(this.copy,0,0),e.globalCompositeOperation=`source-over`}lamps(e){if(this.mile<48)return;let{screen:t,ground:n}=this,r=this.x(as)-15,i=n+1-on.height;t.fillStyle=p.a,t.fillRect(r+9,i+7,5,8),t.fillRect(r+15,i+7,6,8),Math.floor(e/1600)%2&&(t.globalAlpha=.35,t.fillRect(r-60,i+8,69,2),t.fillRect(r-60,i+10,50,3),t.fillRect(r-60,i+13,26,1),t.globalAlpha=1),t.fillStyle=p.a,t.fillRect(this.x(53.2)-33+22,n+1-an.height+9,6,5)}rider(e){let{screen:t,ground:n}=this,r=this.ms>0,i=this.calm.matches,a=e-this.moodAt,o=r?Math.floor(e/85)%4:0,s=i?0:r?o%2:Math.floor(e/560)%2,c=this.mood===`jackpot`&&!i&&!r&&a<4e3?[0,4,7,8,7,4,0,0][Math.floor(e/90)%8]:0,l=this.mood===`flat`&&!r,u=this.cowX-b.x,d=n+10-b.h;t.globalAlpha=.28,t.fillStyle=p.k,t.fillRect(u+8,n+9,46,2),t.fillRect(u+12,n+11,38,1),t.globalAlpha=1,t.drawImage(ne({step:o,bob:s,flat:l,blink:l||!i&&e%4100<140,tail:i?0:Math.floor(e/420)%2}),u,d-c),c&&[[2,6],[57,2],[62,24],[-6,30]].forEach(([n,r],i)=>{(Math.floor(e/90)+i*2)%8<5&&t.drawImage(rt,u+n,d+r-c)})}strip(){let{screen:e,w:t,h:n,mile:r}=this,i=n-rs,a=t<240?10:16,o=t-a*2,s=n-11;e.fillStyle=p.k,e.fillRect(0,i,t,rs),e.fillStyle=`#4a3f58`,e.fillRect(0,i,t,1);let c=a+Math.round(r/70*o);for(let t=0;t<=o;t++){let n=t/o*(F.length-1),r=Math.min(F.length-2,Math.floor(n)),i=Math.round(M(F[r],F[r+1],n-r)*.72)+1;e.fillStyle=a+t<=c?p.y:`#5b5070`,e.fillRect(a+t,s-i,1,i)}for(let{mile:t}of k){let n=a+Math.round(t/70*o);e.fillStyle=n<=c?p.h:`#8a7f9c`,e.fillRect(n,s+1,1,2)}let l=C(`DAVIS`,`#c8bccf`),u=C(`PACIFIC`,`#c8bccf`);e.drawImage(l,a,n-6),e.drawImage(u,t-a-u.width,n-6);let d=r/70*(F.length-1),f=Math.min(F.length-2,Math.floor(d));e.drawImage(re,j(c-4,1,t-10),s-9-Math.round(M(F[f],F[f+1],d-f)*.72))}};function ls({ctx:e,out:t},n,r,i){let a=e.createGain();return a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(i,n+.004),a.gain.exponentialRampToValueAtTime(4e-4,n+r),a.connect(t),a}function L(e,t,{at:n=0,len:r=.12,vol:i=.2,type:a=`sine`,to:o}={}){let s=e.ctx.createOscillator(),c=e.t+n;s.type=a,s.frequency.setValueAtTime(t,c),o&&s.frequency.exponentialRampToValueAtTime(o,c+r),s.connect(ls(e,c,r,i)),s.start(c),s.stop(c+r)}var R=(e,t,{at:n=0,vol:r=.24,len:i=.32}={})=>{L(e,t,{at:n,len:i,vol:r}),L(e,t*3.93,{at:n,len:.05,vol:r*.25})},us=(e,t,{at:n=0,vol:r=.12,len:i=.7}={})=>{L(e,t,{at:n,len:i,vol:r}),L(e,t*2,{at:n,len:i*.6,vol:r*.35}),L(e,t*5.4,{at:n,len:.06,vol:r*.15})},z=(e,t,{at:n=0,vol:r=.16,len:i=.3}={})=>{L(e,t,{at:n,len:i,vol:r,type:`triangle`}),L(e,t*1.51,{at:n,len:i*.7,vol:r*.6,type:`triangle`}),L(e,t*2.67,{at:n,len:.06,vol:r*.3})},B=(e,t,{at:n=0,vol:r=.3,len:i=.07}={})=>L(e,t,{at:n,len:i,vol:r,to:t*.55}),ds=(e,t=0)=>{for(let[n,r]of[[1568,.12],[2349,.05],[3951,.02]])L(e,n,{at:t,len:.4,vol:r})};function ec({ctx:e,out:t,t:n},r,{at:i=0,len:a=.1,vol:o=.2,to:s=r}={}){let c=e.createBufferSource(),l=e.createBiquadFilter(),u=n+i;c.buffer=e.createBuffer(1,Math.ceil(a*e.sampleRate),e.sampleRate);let d=c.buffer.getChannelData(0);for(let t=0;t<d.length;t++)d[t]=(Math.random()*2-1)*(.55+.45*Math.sin(t/e.sampleRate*150));l.type=`bandpass`,l.frequency.setValueAtTime(r,u),l.frequency.exponentialRampToValueAtTime(s,u+a),c.connect(l).connect(ls({ctx:e,out:t,t:n},u,a,o)),c.start(u)}function V({ctx:e,out:t,t:n},r,{at:i=0,len:a=.5,vol:o=.3,open:s=1}={}){let c=n+i,l=e.createOscillator(),u=e.createOscillator(),d=e.createGain(),f=e.createGain(),p=.97+Math.random()*.06;l.type=`sawtooth`,l.frequency.setValueAtTime(r[0]*p,c),r.slice(1).forEach((e,t)=>l.frequency.linearRampToValueAtTime(e*p,c+a*(t+1)/(r.length-1))),u.frequency.value=6,d.gain.value=r[0]*.018,u.connect(d).connect(l.frequency);for(let[t,n,r]of[[260,480,1],[700,1050,.14+.24*s]]){let i=e.createBiquadFilter(),o=e.createGain(),u=t+(n-t)*s;i.type=`bandpass`,i.Q.value=3,o.gain.value=r,i.frequency.setValueAtTime(t,c),i.frequency.linearRampToValueAtTime(u,c+a*.4),i.frequency.linearRampToValueAtTime(t+(u-t)*.4,c+a),l.connect(i).connect(o).connect(f)}f.gain.setValueAtTime(0,c),f.gain.linearRampToValueAtTime(o,c+Math.min(.12,a*.3)),f.gain.setValueAtTime(o,c+a*.6),f.gain.linearRampToValueAtTime(0,c+a),f.connect(t);for(let e of[l,u])e.start(c),e.stop(c+a)}var H=(e,t,n,r,i={})=>n.forEach((n,a)=>{n&&t(e,n,{...i,at:(i.at??0)+a*r})}),tc=349,nc=392,U=440,W=523,rc=587,G=698,ic=784,ac=880,oc=1047,sc=1175,cc=1397,lc={on:e=>V(e,[350,460],{len:.2,vol:.2,open:.5}),start:e=>{ds(e),ds(e,.15),V(e,[350,470,400],{at:.36,len:.42})},next:e=>{B(e,760),B(e,560,{at:.1})},miss:e=>{V(e,[340,325],{len:.13,vol:.2,open:.15}),V(e,[270,240],{at:.17,len:.19,vol:.2,open:.15})},offer:e=>V(e,[310,315,480],{len:.34,vol:.2,open:.35}),tick:e=>B(e,620,{vol:.2,len:.05}),tock:e=>z(e,660,{vol:.13,len:.14}),flat:e=>{ec(e,2200,{len:.6,vol:.5,to:500}),V(e,[390,350,260,225],{at:.5,len:.75,open:.6})},10:e=>z(e,520,{len:.34}),15:e=>{B(e,900,{vol:.2});for(let t of[.14,.28])L(e,1900,{at:t,len:.06,vol:.12,to:2700}),L(e,2700,{at:t+.05,len:.07,vol:.09,to:2e3})},30:e=>H(e,R,[tc,U,W],.1),60:e=>{H(e,R,[tc,U,W,null,G],.09),z(e,700,{at:.36,vol:.09})},85:e=>{H(e,R,[tc,nc,U,W,rc,G],.075),H(e,us,[ac,oc],.1,{at:.45}),V(e,[350,480,420],{at:.72,len:.5})},100:e=>{H(e,R,[tc,U,W,G,null,rc,G],.1),H(e,us,[G,ac,oc,cc],.09,{at:.62}),H(e,z,[520,700,520,700],.2,{at:.95,vol:.07}),V(e,[135,185,175,120],{at:.95,len:1.15,vol:.42}),V(e,[370,520,430],{at:2.05,len:.5})},click:e=>B(e,1500+Math.random()*150,{vol:.07,len:.02}),town:e=>{z(e,700,{vol:.12}),z(e,880,{at:.13,vol:.12,len:.4})},finish:e=>{H(e,R,[W,null,U,W,G,null,rc,G,ic,null,oc],.1),H(e,B,[560,420,560,420,560],.2,{vol:.12}),H(e,us,[G,ac,sc,oc],.08,{at:1.1}),V(e,[340,450,410,330],{at:1.45,len:.65})}},K=(e=>aa(e,ra)!==!1)(localStorage),q,uc,dc=()=>K;function J(e){if(K&&!document.hidden)try{q||(q=new AudioContext,(uc=q.createGain()).connect(q.destination));let t=q,n=performance.now(),r=()=>{K&&lc[e]({ctx:t,out:uc,t:t.currentTime+.01})};if(t.state===`running`)return r();t.resume().then(()=>{performance.now()-n<300&&r()},()=>{})}catch{}}var el=matchMedia(`(pointer: coarse)`).matches,tl=function(e){let t=e.kofi?.trim()??``,n=e.venmo?.trim().replace(/^@/,``)??``;return[.../^\w+$/.test(t)?[{label:`Donate on Ko-fi`,href:`https://ko-fi.com/${t}`}]:[],.../^[\w-]+$/.test(n)?[{label:`Donate with Venmo`,href:`https://venmo.com/u/${n}`}]:[]]}({kofi:`moollion`,venmo:``}),nl=e=>document.getElementById(e),rl=nl(`app`),il=nl(`hud`),al=nl(`live`),Y=new cs(nl(`scene`)),ol=(e,t)=>`${e} ${t}${e===1?``:`s`}`,sl=e=>O(e).toFixed(1),X,cl,ll=e=>ea(e.number).map(e=>ni.get(e)),ul=()=>{((e,t)=>oa(e,ta,t))(localStorage,X)},dl=e=>{al.textContent=e};function eu(e,...t){clearInterval(cl),document.body.dataset.screen=e,Y.mood=`calm`,rl.replaceChildren(w(`section`,{className:`screen ${e}`},...t)),scrollTo(0,0)}var tu=w(`b`),nu=w(`b`),ru=!1,iu=0;Y.onMile=e=>{tu.textContent=e.toFixed(1),nu.textContent=String(Math.round(e*10));let t=Math.floor(e*4);ru&&t!==iu&&J(`click`),iu=t};var Z=w(`button`,{type:`button`,className:`speaker`,ariaLabel:`Sound`,onclick:()=>{(function(e){K=e,((e,t)=>oa(e,ra,t))(localStorage,K),q&&(uc.gain.value=+!!K),J(`on`)})(!dc()),au()}});function au(){Z.ariaPressed=String(dc()),Z.title=dc()?`Sound is on`:`Sound is off`,Z.replaceChildren(dc()?it:at)}Z.onmousedown=e=>e.preventDefault(),au();function ou(){return w(`div`,{className:`pips`,role:`img`,ariaLabel:`${X.results.length} of 7 answered`},...Array.from({length:7},(e,t)=>{let n=X.results[t],r=w(`i`);return n?.points&&(r.style.background=D(n.points).color),r.className=n?n.points?`done`:`missed`:t===X.results.length?`now`:``,r}))}var Q=w(`dialog`,{className:`how`,ariaLabel:`Bookmark Moollion`}),su=w(`div`,{className:`reminder`},w(`button`,{type:`button`,className:`keep`,onclick:()=>Q.showModal()},n,`Bookmark me`),w(`button`,{type:`button`,className:`shut`,ariaLabel:`Hide the bookmark reminder`,onclick:()=>lu(document.body.dataset.screen===`results`?X.number:0)},r)),cu=matchMedia(`(display-mode: standalone)`).matches?`saved`:function(e){let t=aa(e,ia);return t===!0?0:t===`saved`||typeof t==`number`?t:null}(localStorage);function lu(e){cu=e,ca(localStorage,e),su.remove(),Q.close()}Q.append(w(`h2`,{tabIndex:-1,autofocus:!0},`Bookmark Moollion`),w(`p`,{},`There’s a new ride every day at midnight, Davis time. Save the page so you can find it again.`),...function({ua:e,touches:t}){return/iPhone|iPad|iPod/.test(e)||/Macintosh/.test(e)&&t>1?[`Tap Share, then Add to Home Screen. In Safari, Share may be behind the ••• button.`,`If you see Open as Web App, switch it off. That keeps your streak.`]:/Android/.test(e)?[`Open your browser’s menu, then tap the star, or Add to Home screen.`]:[`Press ${/Macintosh/.test(e)?`Cmd`:`Ctrl`} + D, then save.`]}({ua:navigator.userAgent,touches:navigator.maxTouchPoints}).map(e=>w(`p`,{},e)),w(`div`,{className:`ways`},w(`button`,{className:`go`,onclick:()=>lu(`saved`)},`I saved it`),w(`button`,{className:`plain`,onclick:()=>Q.close()},`Not yet`))),document.body.append(td(Q)),addEventListener(`keydown`,e=>{cu!==`saved`&&((e,t)=>e.key.toLowerCase()===`d`&&(t?e.metaKey&&!e.ctrlKey:e.ctrlKey&&!e.metaKey)&&!e.shiftKey&&!e.altKey)(e,/Macintosh/.test(navigator.userAgent))&&lu(`saved`)});function uu(e=null){il.className=``,il.replaceChildren(w(`div`,{className:`left`},Z,...cn(cu,e)?[su]:[]))}function du(){il.className=`riding`,il.replaceChildren(w(`div`,{className:`left`},Z,w(`div`,{className:`gauge`},w(`span`,{},`Miles`),tu)),ou(),w(`div`,{className:`gauge`},w(`span`,{},`Points`),nu))}function ed(){let e=si(new Date);if((X=function(e,t){let n=aa(e,ta);return n?.number===t&&Array.isArray(n.results)?n:{number:t,results:[],deadline:null}}(localStorage,e)).results.length>=7)return tf();uu();let t=la(sa(localStorage),X.number),n=X.results.length>0||X.deadline!==null,r=function(){let e=w(`dialog`,{className:`how`,ariaLabel:`How to play`});return e.append(w(`h2`,{tabIndex:-1,autofocus:!0},`How to play`),w(`p`,{},`Moollion is a free daily trivia game about Davis, California.`),w(`p`,{},`Name one thing that fits, within 25 seconds. Wrong guesses are free, but your first right answer locks in.`),w(`p`,{},`Rarer answers score more, and points become miles. A perfect 700 gets her all 70 miles to the Pacific, as the cow flies.`),w(`ul`,{className:`tiers`},...or.map(e=>{let t=w(`b`,{},String(e.points));return t.style.background=e.color,w(`li`,{},t,w(`span`,{},e.name),w(`small`,{},e.blurb))})),w(`p`,{},`Everyone gets the same seven. New ride at midnight, Davis time.`),w(`button`,{className:`go`,onclick:()=>e.close()},`Got it`),sd()),td(e)}(),i=nd(),a=new Date().toLocaleDateString(`en-US`,{timeZone:`America/Los_Angeles`,weekday:`long`,month:`long`,day:`numeric`});eu(`home`,w(`h1`,{},w(`span`,{className:`sr`},`Moollion`),function(){let e=(e,t)=>[[`w`,e+4,t,9,21],[`w`,e+2,t+1,13,19],[`w`,e+1,t+3,15,15],[`w`,e,t+5,17,11]],t=(e,t)=>[[`w`,e,t,7,21],[`w`,e,t+15,13,6]],n=g(147,32,[[`w`,2,3,7,21],[`w`,17,3,7,21],[`w`,7,5,3,9],[`w`,9,8,3,9],[`w`,11,10,4,9],[`w`,14,8,3,9],[`w`,16,5,3,9],...e(27,3),...e(46,4),...t(67,2),...t(81,3),[`w`,95,10,8,14],[`w`,94,10,3,3],...e(105,3),[`w`,124,4,7,21],[`w`,140,4,7,21],[`w`,131,5,2,9],[`w`,133,8,2,9],[`w`,135,11,2,9],[`w`,137,14,3,9]]),r=n.getContext(`2d`),i=(e,t,n,i)=>r.clearRect(e,t,n,i);for(let[e,t]of[[27,3],[46,4],[105,3]])i(e+6,t+5,5,11),i(e+5,t+7,7,7);r.globalCompositeOperation=`source-atop`,(e=>{r.fillStyle=p.b;for(let t of e)r.fillRect(...t)})([[2,4,4,5],[2,5,6,3],[19,14,5,6],[18,16,6,3],[11,12,3,3],[35,3,7,3],[37,5,7,4],[39,8,5,2],[27,14,5,4],[28,17,6,3],[46,7,5,6],[47,6,5,3],[55,19,6,5],[58,17,5,4],[70,6,4,5],[69,8,5,5],[73,19,6,4],[81,13,4,6],[81,15,6,3],[85,3,3,4],[99,14,4,6],[97,16,6,3],[107,5,6,3],[105,8,5,4],[116,15,6,4],[114,18,6,3],[124,17,5,5],[124,19,7,3],[142,4,5,6],[140,6,6,3],[133,11,3,4]]),r.fillStyle=p.s;for(let[e,t]of[[2,7],[17,7],[67,12],[81,12],[95,8],[124,7],[140,7]])r.fillRect(e,e===67?22:e>=124?24:23,t,1);r.globalCompositeOperation=`source-over`;for(let[e,t,n,i,a]of[[`Y`,97,1,4,1],[`y`,96,2,6,3],[`y`,95,4,8,3],[`h`,96,2,2,4],[`Y`,94,7,10,1]])r.fillStyle=p[e],r.fillRect(t,n,i,a);let[a,o]=m(153,34),[s,c]=m(153,34);c.drawImage(n,2,2);let l=(e,t,n)=>{let[r,i]=m(153,34);return i.drawImage(s,t,n),i.globalCompositeOperation=`source-in`,i.fillStyle=p[e],i.fillRect(0,0,153,34),r},[u,d]=m(153,34);return d.drawImage(l(`R`,0,4),0,0),d.drawImage(l(`r`,0,3),0,0),d.drawImage(l(`r`,0,2),0,0),d.drawImage(l(`k`,0,1),0,0),d.drawImage(v(s),0,0),o.drawImage(v(u),0,0),a}()),w(`p`,{className:`tag`},`The daily Davis ride`),w(`p`,{className:`pitch`},`Seven questions about Davis. The rarer your answer, the farther she rides.`),w(`button`,{className:`go big`,onclick:()=>{J(`start`),cd()}},n?`Keep riding`:`Start riding`),w(`div`,{className:`today`},w(`p`,{},`Ride #${X.number}, ${a}`),t>0&&w(`p`,{className:`streak`},`${ol(t,`day`)} in a row`),w(`button`,{className:`plain`,onclick:()=>r.showModal()},`How to play`),rd(i)),id(),r,i),Y.place(O(A(X.results)))}function td(e){return e.onclick=t=>{let n=e.getBoundingClientRect();(t.clientY<n.top||t.clientY>n.bottom||t.clientX<n.left||t.clientX>n.right)&&e.close()},e}function nd(){if(!tl.length)return null;let e=w(`dialog`,{className:`how`,ariaLabel:`Support Moollion`});return e.append(w(`h2`,{tabIndex:-1,autofocus:!0},`Support Moollion`),w(`p`,{},`Moollion is free to play, and I’d like to keep it that way.`),w(`p`,{},`The score server costs me $5 a month, plus a little when the AI checks a lot of guesses. Donations go toward that.`),w(`p`,{},`No pressure. Everyone gets the same ride, whether they give or not.`),w(`div`,{className:`ways`},...tl.map((e,t)=>w(`a`,{href:e.href,target:`_blank`,rel:`noopener`,className:t?`plain`:`go`},e.label)),w(`button`,{className:`plain`,onclick:()=>e.close()},`Not now`))),td(e)}var rd=e=>e&&w(`button`,{className:`plain`,onclick:()=>e.showModal()},`Donate`),$=w(`dialog`,{className:`how`,ariaLabel:`Feedback and ideas`}),id=()=>w(`button`,{className:`go speak`,onclick:()=>$.showModal()},ot,`Feedback & ideas`);function ad(){let e=w(`textarea`,{rows:5,maxLength:1e3,required:!0,ariaLabel:`Your message`}),t=w(`p`,{role:`status`}),n=w(`button`,{className:`go`},`Send`),r=Object.keys(ln).map(e=>w(`label`,{},w(`input`,{type:`radio`,name:`kind`,value:e,checked:e===`feedback`,onchange:()=>i(e)}),w(`span`,{},ln[e].label))),i=t=>{e.placeholder=ln[t].hint};i(`feedback`);let a=w(`form`,{className:`write`,onsubmit:async r=>{r.preventDefault();let i=e.value.trim(),o=new FormData(a).get(`kind`);if(!i)e.value=``,e.focus();else if(!n.disabled){n.disabled=e.readOnly=!0,t.textContent=`Sending…`;try{let{status:e}=await d(o,i,document.body.dataset.screen===`results`?`results`:`home`);if(e===`sent`)return od();t.textContent=`That’s plenty for today. Thank you! Try again tomorrow.`}catch{t.textContent=`Couldn’t send it. Your message is still here, so try again.`}n.disabled=e.readOnly=!1}}},w(`fieldset`,{},w(`legend`,{className:`sr`},`What is it?`),...r),e,t,w(`div`,{className:`ways`},n,w(`button`,{type:`button`,className:`plain`,onclick:()=>$.close()},`Close`)));$.replaceChildren(w(`h2`,{tabIndex:-1,autofocus:!0},`Feedback & ideas`),w(`p`,{},`I read everything. It’s anonymous, so I can’t write back.`),a)}function od(){let e=w(`h2`,{tabIndex:-1,autofocus:!0},`Sent. Thank you!`);$.replaceChildren(e,w(`p`,{},`Got another one? Send that too.`),w(`div`,{className:`ways`},w(`button`,{className:`go`,onclick:()=>{$.close(),ad()}},`Done`),w(`button`,{className:`plain`,onclick:()=>{ad(),$.querySelector(`textarea`).focus()}},`Send another`))),e.focus()}ad(),document.body.append(td($));function sd(){let e=(e,t)=>w(`a`,{href:e,target:`_blank`,rel:`noopener`},t);return w(`footer`,{},`An unofficial fan project, inspired by Krillion and not affiliated with it or with UC Davis. `,`Scores are counted with a random ID, never a name. `,`Guesses we don’t recognize may be checked by an AI. `,...y?[`Visits are counted with `,e(`https://policies.google.com/technologies/partner-sites`,`Google Analytics`),`. `]:[],`Places from `,e(`https://localwiki.org/davis/`,`the Davis LocalWiki`),`, streets © `,e(`https://www.openstreetmap.org/copyright`,`OpenStreetMap contributors`),`.`)}function cd(){let e=X.results.length,t=ll(X)[e],n=new ar(t);X.deadline??=Date.now()+25e3,ul(),du();let r=null,a=``,s=new Map,c=w(`input`,{type:`text`,id:`guess`,autocomplete:`off`,spellcheck:!1,enterKeyHint:`go`,maxLength:80,placeholder:`Type an answer`});c.setAttribute(`autocapitalize`,`off`),c.setAttribute(`autocorrect`,`off`);let l=w(`div`,{className:`reply`,role:`status`}),u=[],d=new Map,p=o(t.id)?3:0,m=!1,h=w(`b`,{className:`clock`}),g=w(`div`,{className:`fuse`},w(`i`)),_=(e,n=!1)=>{clearInterval(cl);let r=c.value.trim();!e&&r&&!u.includes(r)&&!d.has(r)&&u.push(r),X.results.push({promptId:t.id,points:e?.points??0,answer:e?.name??null,...u.length&&{tried:u.slice(-6)}}),X.deadline=null,ul(),ld(t,e,n)},v=e=>{u.includes(e)||u.push(e),l.replaceChildren(`Not on the list: `,...u.slice(-4).map(e=>w(`s`,{},e))),J(`miss`),c.select(),x.classList.remove(`shake`),x.offsetWidth,x.classList.add(`shake`)},y=(e,t,n=!1)=>{r={answer:t,found:n},a=e,J(`offer`),l.replaceChildren(`Did you mean `,w(`button`,{type:`button`,className:`offer`,onclick:()=>_(t,n)},t.name),el?`? Tap it, or type something else.`:`? Press Enter or Tab, or type something else.`)},b=()=>r&&c.value.trim()===a?r:null;c.onkeydown=e=>{let t=e.key===`Tab`&&!e.shiftKey&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&b();t&&(e.preventDefault(),_(t.answer,t.found))};let ee=async(e,n,a=!1)=>{p--,m=!0;let o=Date.now();x.classList.add(`checking`),c.readOnly=!0,l.replaceChildren(`Checking “${e}”…`);let u=await f(t.id,e).catch(()=>({status:`busy`,sent:!1}));if(u.status===`yes`){let t={name:u.answer,aliases:[],points:u.points},n=!u.onList;if(a||E(u.answer)===E(e))return _(t,n);s.set(e,{answer:t,found:n})}let h=u.status===`unsure`||u.status===`busy`&&u.sent;h&&d.set(e,u.status);let g=u.status===`no`?null:n;if(a)return _(g);X.deadline+=Math.min(Date.now()-o,i),ul(),m=!1,x.classList.remove(`checking`),c.readOnly=!1;let b=s.get(e);if(b?y(e,b.answer,b.found):g&&y(e,g),r)return c.focus();if(!h)return v(e);J(`offer`),l.replaceChildren(`We can’t tell if “${e}” counts, so we’ll look into it. Try another!`),c.select()},te=e=>p>0&&!u.includes(e)&&d.get(e)!==`unsure`,x=w(`form`,{className:`guess`,onsubmit:e=>{e.preventDefault();let t=c.value.trim();if(!t||m)return;let i=b(),a=s.get(t);if(i)return _(i.answer,i.found);if(a)return y(t,a.answer,a.found);let o=n.match(t);if(o.kind===`exact`)return _(o.answer);let l=o.kind===`close`?o.answer:null;r=null,te(t)?ee(t,l):l&&!u.includes(t)?y(t,l):v(t)}},w(`label`,{htmlFor:`guess`,className:`sr`},t.text),c,w(`button`,{className:`go`},`Go`));eu(`ask`,w(`div`,{className:`sign`},w(`p`,{className:`exit`},`Question ${e+1} of 7`),w(`h2`,{},t.text),t.note&&w(`p`,{className:`note`},t.note)),w(`div`,{className:`timer`},h,g),x,l),Y.place(O(A(X.results))),c.focus();let ne=25,S=()=>{if(m)return;let e=Math.max(0,X.deadline-Date.now()),t=Math.ceil(e/1e3);if(h.textContent=String(t),g.style.setProperty(`--left`,String(t)),g.style.setProperty(`--seg`,`${(g.clientWidth-2*Y.unit)/25}px`),g.parentElement.classList.toggle(`hurry`,t<=7),t!==ne&&t>0&&t<=7&&J(t<=3?`tock`:`tick`),ne=t,e>0)return;let r=b()??s.get(c.value.trim());if(r)return _(r.answer,r.found);let i=n.match(c.value),a=c.value.trim(),o=i.kind===`close`&&!u.includes(a)?i.answer:null;if(i.kind!==`exact`&&a&&te(a))return void ee(a,o,!0);_(i.kind===`exact`?i.answer:o)};cl=setInterval(S,100),S()}function ld(e,t,n=!1){let r=t?D(t.points):null,i=X.results.length>=7,a=O(A(X.results)),o=a-O(t?.points??0),s=w(`button`,{className:`go big`,onclick:()=>{J(i?`finish`:`next`),i?tf():cd()}},i?`See how far you got`:`Next question`),c=w(`h2`,{className:t?.points===100?`jackpot`:``},r?.name??`Flat tire`);c.style.setProperty(`--tier`,r?.color??`#c3cad2`);let l=w(`p`,{className:`place`});du(),eu(`reveal`,w(`p`,{className:`asked`},e.text),c,w(`p`,{className:`answer`},t?.name??`You ran out of time.`),w(`p`,{className:`gain`},t?`+${t.points} points, ${sl(t.points)} miles`:`No miles this time.`),r&&w(`p`,{className:`blurb`},n?`That one wasn’t on our list, but it checks out.`:r.blurb),s,l,ef(e,X.results.at(-1).tried)),dl(t?`${t.name}. ${r.name}, ${t.points} points.`:`Time’s up. No points.`),Y.mood=t?t.points===100?`jackpot`:`calm`:`flat`,J(t?t.points:`flat`),ru=!0,Y.ride(a).then(()=>{ru=!1,ur(a).mile>o&&s.isConnected&&J(`town`);let e=ur(a),t=dr(a);l.replaceChildren(...e.mile>o?[w(`b`,{},`Rolled past ${e.name}. `),e.fact]:t?[`${(t.mile-a).toFixed(1)} miles to ${t.name}.`]:[]),l.classList.add(`in`)}),setTimeout(()=>s.isConnected&&s.focus({preventScroll:!0}),450)}var ud={sent:e=>`Sent “${e}”. Thank you!`,full:()=>`That’s plenty for today. Thank you!`};async function dd(e,t,n,r){n.replaceChildren(`Sending…`);try{let r=await u(e.id,t);n.replaceChildren(r.status===`known`?`“${t}” counts already, as ${r.answer}.`:ud[r.status](t))}catch{n.replaceChildren(`Couldn’t send it. `,w(`button`,{type:`button`,className:`plain`,onclick:r},`Try again`))}}function ef(e,t=[]){if(!t.length)return null;let n=w(`p`,{role:`status`}),r=t.map(t=>{let r=()=>{i.disabled=!0,dd(e,t,n,r)},i=w(`button`,{type:`button`,className:`chip`,onclick:r},t);return i});return w(`div`,{className:`appeals`},w(`p`,{},t.length>1?`Should one of these count? Tap it.`:`Should this count? Tap it.`),w(`div`,{},...r),n)}function tf(){let e=A(X.results),t=ei(O(e)),n=function(e,t){let n=sa(e);if(n.lastRide>=t.number)return n;let r={played:n.played+1,best:Math.max(n.best,A(t.results)),streak:n.lastRide===t.number-1?n.streak+1:1,lastRide:t.number};return oa(e,na,r),r}(localStorage,X);uu(X.number);let r=w(`button`,{className:`go big`},`Share your ride`);r.onclick=async()=>{let e=function(e,t,n){let r=A(t),i=O(r);return`Moollion #${e} 🚲
${t.map(e=>D(e.points)?.emoji??`⬛`).join(``)}
${r}/700 · ${i.toFixed(1)} mi · made it to ${ei(i)}
${n}`}(X.number,X.results,location.origin+location.pathname);try{navigator.share&&el?await navigator.share({text:e}):(await navigator.clipboard.writeText(e),r.textContent=`Copied. Go brag.`)}catch(t){if(t.name===`AbortError`)return;r.replaceWith(w(`textarea`,{className:`copy`,readOnly:!0,rows:4,value:e,onfocus:e=>e.target.select()}))}};let i=w(`b`),a=(e,t)=>w(`li`,{},typeof e==`string`?w(`b`,{},e):e,w(`span`,{},t)),o=w(`ul`,{className:`stats`},a(String(la(n,X.number)),`day streak`),a(sl(n.best),`best miles`),a(i,`to next ride`)),s=w(`p`,{className:`note`},`${e} of 700 points`),c=w(`section`,{className:`field`,ariaLabel:`Everyone’s rides`}),l=function(){let e=ll(X),t=w(`p`,{className:`said`,role:`status`}),n=w(`span`,{className:`cowlet`},function(){let[e,t]=m(re.width+2,re.height+2);return t.drawImage(re,1,1),v(e,`#8a7f9c`)}()),r=X.results.map((e,t)=>{let n=w(`i`),r=D(e.points);r?(n.style.height=`${e.points}%`,n.style.background=r.color):n.className=`missed`;let a=w(`span`,{className:`top`},w(`b`,{},String(e.points)));return a.style.bottom=`${e.points}%`,w(`button`,{type:`button`,ariaLabel:`Question ${t+1}, ${ol(e.points,`point`)}`,onclick:()=>i(t)},w(`span`,{className:`plot`},n,a),w(`span`,{},String(t+1)))}),i=i=>{let a=X.results[i],o=D(a.points);r.forEach((e,t)=>{e.ariaPressed=String(t===i)}),r[i].querySelector(`.top`).prepend(n),t.replaceChildren(w(`span`,{},e[i].text),w(`strong`,{},a.answer??`No answer`),o?.name??`Flat tire`)},a=X.results.map(e=>e.points);return i(a.indexOf(Math.max(...a))),w(`section`,{className:`field log`,ariaLabel:`Ride log`},w(`h2`,{},`Ride log`),w(`p`,{},`Taller is rarer. Tap a bar for the answer.`),w(`div`,{className:`bars`},w(`div`,{className:`scale`,ariaHidden:`true`},w(`span`,{},`100`),w(`span`,{},`50`),w(`span`,{},`0`)),...r),t)}(),u=nd();nf(e,c,s),eu(`results`,w(`div`,{className:`fold`},w(`div`,{className:`sign`},w(`p`,{className:`exit`},`Ride #${X.number}`),w(`h2`,{},sl(e),w(`small`,{},` miles`)),w(`p`,{},e===700?`All the way to the Pacific!`:e===0?`Never left the bike circle.`:`Made it to ${t}.`),ou(),s),r,id(),w(`div`,{className:`links`},w(`button`,{className:`plain`,onclick:()=>c.scrollIntoView({behavior:matchMedia(`(prefers-reduced-motion: reduce)`).matches?`auto`:`smooth`})},`Full results`),rd(u))),c,l,function(e){let t=cr(e);return w(`section`,{className:`field ranks`,ariaLabel:`Ranks`},w(`h2`,{},`Rank: ${t.name}`),w(`ol`,{},...sr.map((e,n)=>{let r=w(`li`,{},w(`span`,{},`${e.from}–${(sr[n+1]?.from??701)-1}`),w(`div`,{},w(`strong`,{},e.name),w(`small`,{},e.blurb)));return e===t&&r.setAttribute(`aria-current`,`true`),r})))}(e),o,w(`ol`,{className:`recap`},...ll(X).map((e,t)=>function(e,t){let n=D(t.points),r=w(`b`,{className:`chip`},String(t.points));r.style.background=n?.color??`#c3cad2`;let i=w(`details`,{},w(`summary`,{},`Suggest an answer`),function(e){let t=w(`input`,{type:`text`,maxLength:80,required:!0,autocomplete:`off`,placeholder:`Missed one?`,ariaLabel:`An answer we missed`}),n=w(`p`,{role:`status`}),r=w(`form`,{className:`missing`,onsubmit:i=>{i.preventDefault();let a=t.value.trim();a&&dd(e,a,n,()=>r.requestSubmit()).then(()=>{n.querySelector(`button`)||(t.value=``)})}},t,w(`button`,{className:`go`},`Send`));return w(`div`,{},r,n)}(e));return w(`li`,{},r,w(`div`,{},w(`span`,{className:`q`},e.text),w(`strong`,{},t.answer??`No answer`),ef(e,t.tried),i))}(e,X.results[t]))),sd(),u),Y.place(O(e));let d=()=>{if(si(new Date)!==X.number)return ed();let e=Math.ceil(function(e){let t=oi(e),n=e.getTime(),r=0,i=936e5;for(;i-r>500;){let e=(r+i)/2;oi(new Date(n+e))===t?r=e:i=e}return i}(new Date)/6e4);i.textContent=e>=60?`${Math.floor(e/60)}h ${e%60}m`:`${e}m`};d(),cl=setInterval(d,15e3)}async function nf(e,t,n){let r=(...e)=>t.replaceChildren(...e.filter(e=>!!e));r(w(`p`,{},`Counting today’s riders…`));try{let{riders:i,curve:a}=await l(X);if(!a)return r(w(`h2`,{},`${ol(i,`rider`)} so far today`),w(`p`,{},`The curve shows up at 20. Send this to someone.`));let o=a.ahead===0?`Nobody has gone farther today`:a.beat===0?`Somebody has to ride at the back`:`You outrode ${a.beat}% of riders`;n.textContent=`${e} of 700 points. ${o}.`;let s=devicePixelRatio||1,c=t.clientWidth-12,u=da(a.buckets,e,Math.min(Y.unit,Math.floor(c/165*s)/s));u.ariaLabel=`Curve of today’s rides from 0 to 70 miles, with yours at ${sl(e)}.`,r(w(`h2`,{},o),w(`p`,{},`${i.toLocaleString(`en-US`)} riders so far today`),u)}catch{r(w(`p`,{},`Couldn’t load today’s curve.`),w(`button`,{className:`plain`,onclick:()=>void nf(e,t,n)},`Try again`))}}ed(),function(){if(!y||location.hostname!==`shotacurtisruo.cc`)return;let e=window.dataLayer??=[];function t(...t){e.push(arguments)}let n={ad_storage:`denied`,ad_user_data:`denied`,ad_personalization:`denied`};t(`consent`,`default`,{...n,analytics_storage:`granted`}),t(`consent`,`default`,{...n,analytics_storage:`denied`,region:st}),t(`js`,new Date),t(`config`,h,{allow_google_signals:!1});let r=document.createElement(`script`);r.async=!0,r.src=`https://www.googletagmanager.com/gtag/js?id=${h}`,document.head.append(r)}();