(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var y={k:`#231b2e`,b:`#3a3048`,B:`#574a66`,w:`#fff4dc`,s:`#d9c2b4`,p:`#f4a0a0`,P:`#c96674`,y:`#ffc233`,Y:`#d98420`,h:`#ffe894`,r:`#dc4430`,R:`#9e2a38`,o:`#f47d4c`,g:`#c3cad2`,G:`#7c8699`,l:`#9cc04c`,L:`#559446`,D:`#2f6344`,t:`#8a5534`,T:`#54332e`,e:`#e6bd70`,E:`#bd8a48`,c:`#fbe6b0`,n:`#14704a`,N:`#0d4f3c`,v:`#b4e2ec`,V:`#5c9cc2`,a:`#ffd77a`,u:`#7a4690`,U:`#4a2c66`};function o(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function e(e){let t=e.trim().split(`
`).map(e=>e.trim()),[n,r]=o(Math.max(...t.map(e=>e.length)),t.length);return t.forEach((e,t)=>[...e].forEach((e,n)=>{e!==`.`&&(r.fillStyle=y[e]??`#f0f`,r.fillRect(n,t,1,1))})),n}function b(e,t,n){let[r,i]=o(e,t);for(let[e,t,r,a=1,o=1]of n)i.fillStyle=y[e]??e,i.fillRect(t,r,a,o);return r}function i(e,t,n,...r){e.fillStyle=y[t]??t;let i=Math.floor((n-1)/2);for(let t=1;t<r.length;t++){let[a,o]=r[t-1],[s,c]=r[t],l=Math.max(Math.abs(s-a),Math.abs(c-o),1);for(let t=0;t<=l;t++)e.fillRect(Math.round(a+(s-a)*t/l)-i,Math.round(o+(c-o)*t/l)-i,n,n)}}function a(e,t=y.k){let[n,r]=o(e.width,e.height);for(let[t,n]of[[-1,0],[1,0],[0,-1],[0,1]])r.drawImage(e,t,n);return r.globalCompositeOperation=`source-in`,r.fillStyle=t,r.fillRect(0,0,n.width,n.height),r.globalCompositeOperation=`source-over`,r.drawImage(e,0,0),n}var t=[`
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
.....kkkkkkk.....`],s={w:60,h:51,x:30},c=[[[35,34],[32,41]],[[33,36],[28,45]],[[31,35],[24,41]],[[34,31],[28,37]]],l=new Map,u={head:e(`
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
kkkkkkkkkkkkkkkkk`)};function d({step:e,bob:t,blink:n,flat:r,tail:d}){let f=[e,t,n,r,d].join(),p=l.get(f);if(p)return p;let[m,h]=o(s.w,s.h),g=e=>{let[t,n]=o(s.w,s.h);e(n),h.drawImage(a(t),0,0)},_=(e,n,r)=>g(a=>{let[o,s]=c[e%4];i(a,n,4,[25,28+t],o,[s[0],s[1]-2]),i(a,r,1,[25,30+t],[o[0]-1,o[1]+2],[s[0]-1,s[1]-2]),a.fillStyle=y.b,a.fillRect(s[0]-2,s[1]-1,6,3)});return _(e+2,`s`,`s`),h.drawImage(u.wheel[e%2],6,34),h.drawImage(r?u.flat:u.wheel[e%2],38,r?35:34),g(e=>{i(e,`R`,2,[14,42],[24,33]),i(e,`r`,2,[14,42],[28,42],[40,33],[24,33]),i(e,`r`,2,[28,42],[23,29]),i(e,`r`,2,[46,42],[41,30]),i(e,`o`,1,[25,33],[39,33]),i(e,`g`,1,[41,30],[40,27],[45,26]),e.fillStyle=y.b,e.fillRect(18,28,10,2),e.fillStyle=y.G,e.fillRect(26,40,5,5),e.fillStyle=y.g,e.fillRect(27,41,3,3)}),g(e=>{i(e,`w`,1,[18,23+t],[13,22+t],[10+d,25+t],[9+d,30+t]),e.fillStyle=y.b,e.fillRect(8+d,30+t,3,5)}),h.drawImage(u.body,16,13+t),g(e=>{i(e,`w`,3,[35,22+t],[38,27],[42,26]),i(e,`s`,1,[34,24+t],[37,28]),e.fillStyle=y.b,e.fillRect(42,24,3,4)}),h.drawImage(u.head,32,t),n&&h.drawImage(u.blink,42,10+t),g(e=>{e.fillStyle=y.y,e.fillRect(38,20+t,4,3),e.fillStyle=y.h,e.fillRect(38,20+t,1,2),e.fillStyle=y.Y,e.fillRect(37,23+t,6,1)}),_(e,`w`,`s`),l.set(f,m),m}a(e(`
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
......................`));var f=e(`
..yyyyy..
.yyyyyyy.
.rrrrrrrr
bkwwwwwk.
pbwwkwwkk
.kbwwwppp
..kwwwpPp
...kkkkk.`),p=e(`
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
.........kttkTkTTk..........`),m=e(`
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
....ttTT....`),h=e(`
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
.....tTT.....`),g=[e(`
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
....D...`)],_=e(`
....lLl.LL....
..lLLlLLLlDD..
.lLrrLLDLLLDD.
.LLrRLlLrrLDDD
LLLLLLDLrRDLDD
.DrrLDDLLLDrD.
.DrRDDDDDDDRD.`),ee=e(`
.....ll....lL.......
kkkllLLllllLLlLkkkkk
..lLLLuLLlLLLuLLl...
..LLLuUuLLLLuUuLLD..
...DLuUuDLDDuUuDD...
....DDuDDtTDDuDD....
.........tT.........
.k.......tT.........
.k......ttT.........`),v=e(`
e...e..
.e.ee.e
.eeEe.e
..EEeE.`),te=e(`
l...l..
.l.lL.l
.lLLl.L
..LDLD.`),ne=[e(`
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
....kbk....kbk........`)],re=[e(`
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
..Y.Y..r`)],ie=[e(`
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
..ccc..cccccccccc....`)],ae=e(`
..h..
..h..
hhwhh
..h..
..h..`),n=b(40,66,[[`k`,8,0,24,1],[`k`,4,1,32,1],[`k`,2,2,36,2],[`k`,0,4,40,20],[`k`,2,24,36,2],[`k`,6,26,28,2],[`w`,8,1,24,1],[`w`,4,2,32,2],[`w`,2,4,36,14],[`s`,28,2,8,2],[`s`,30,4,8,14],[`r`,1,18,38,3],[`R`,30,18,9,3],[`g`,2,21,36,3],[`G`,26,21,12,3],[`G`,7,24,26,2],[`k`,17,28,6,38],[`g`,18,28,3,38],[`G`,21,28,1,38],[`k`,7,28,3,38],[`g`,8,28,1,38],[`k`,30,28,3,38],[`G`,31,28,1,38],[`k`,10,41,7,1],[`k`,23,41,7,1],[`k`,10,54,7,1],[`k`,23,54,7,1],[`k`,6,7,2,8],[`k`,8,8,1,3],[`k`,9,9,1,3],[`k`,10,8,1,3],[`k`,11,7,2,8],[`k`,16,7,5,1],[`k`,15,8,2,6],[`k`,20,8,2,6],[`k`,16,14,5,1],[`k`,25,7,5,1],[`k`,24,8,2,6],[`k`,29,8,2,6],[`k`,25,14,5,1]]),r=b(54,40,[[`k`,2,0,50,1],[`k`,0,2,54,34],[`k`,1,1,52,36],[`r`,2,1,50,34],[`r`,1,3,52,32],[`o`,3,2,47,1],[`R`,1,17,52,2],[`R`,1,32,52,3],...[3,12,21,30,39].flatMap(e=>[[`k`,e,5,8,9],[`v`,e+1,6,6,7],[`w`,e+1,6,2,3],[`V`,e+5,9,2,4]]),[`k`,48,5,5,10],[`v`,49,6,4,8],...[3,12,21].flatMap(e=>[[`k`,e,21,8,8],[`v`,e+1,22,6,6],[`w`,e+1,22,2,2],[`V`,e+5,25,2,3]]),[`k`,31,20,8,16],[`v`,32,21,3,13],[`v`,36,21,2,13],[`k`,41,20,12,10],[`v`,42,21,11,8],[`w`,43,21,2,4],[`c`,41,15,10,2],[`y`,51,31,2,2],[`k`,6,32,10,8],[`k`,5,33,12,6],[`g`,9,34,4,4],[`G`,10,35,2,2],[`k`,42,32,10,8],[`k`,41,33,12,6],[`g`,45,34,4,4],[`G`,46,35,2,2]]),x=(e,t,n,r)=>Array.from({length:n},(n,i)=>[[i%2?`w`:r,e+i*3,t,3,4],[i%2?`s`:`R`,e+i*3,t+4,3,1]]).flat(),oe=b(104,46,[[`k`,0,6,34,40],[`k`,2,3,30,4],[`#b5553c`,1,9,32,37],[`#d9774e`,1,9,32,1],[`c`,3,4,28,3],[`s`,1,7,32,2],[`#8d3b35`,28,10,5,36],...[5,14,23].flatMap(e=>[[`k`,e,13,6,10],[`v`,e+1,14,4,8],[`w`,e+1,14,1,4],[`c`,e-1,23,8,1]]),...x(2,28,10,`r`),[`k`,4,34,8,12],[`v`,5,35,6,8],[`k`,14,34,6,12],[`t`,15,35,4,11],[`k`,22,34,8,12],[`v`,23,35,6,8],[`k`,34,14,30,32],[`k`,40,10,18,5],[`y`,35,15,28,31],[`h`,35,15,28,1],[`y`,41,11,16,5],[`Y`,59,16,4,30],[`c`,38,18,21,6],[`T`,41,20,3],[`T`,45,20,5],[`T`,51,20,4],[`T`,42,22,13],...x(35,28,9,`n`),[`k`,38,34,10,12],[`v`,39,35,8,8],[`w`,39,35,2,4],[`k`,51,34,7,12],[`T`,52,35,5,11],[`y`,56,40],[`k`,64,2,40,44],[`#5d86ab`,65,6,38,40],[`c`,65,3,38,3],[`s`,65,5,38,1],[`#426489`,97,6,6,40],...[69,79,89].flatMap(e=>[[`k`,e,11,7,12],[`c`,e+1,12,5,10],[`v`,e+1,13,5,9],[`w`,e+1,13,2,3],[`k`,e+1,17,5,1]]),...x(65,28,12,`y`),[`k`,68,34,13,12],[`v`,69,35,11,8],[`w`,70,35,2,5],[`k`,84,34,7,12],[`r`,85,35,5,11],[`k`,93,34,8,9],[`v`,94,35,6,7]]),se=b(92,44,[[`k`,0,0,92,5],[`g`,0,1,92,3],[`w`,0,1,92,1],[`k`,5,5,82,9],[`k`,9,14,74,9],[`k`,14,23,64,9],[`k`,20,32,52,12],[`g`,6,5,80,9],[`g`,10,14,72,9],[`g`,15,23,62,9],[`g`,21,32,50,12],[`w`,8,6,14,1],[`w`,12,15,16,1],[`w`,17,24,14,1],[`G`,62,5,24,9],[`G`,60,14,22,9],[`G`,57,23,20,9],[`G`,54,32,17,12],[`G`,6,13,56,1],[`G`,10,22,50,1],[`G`,15,31,42,1],[`G`,30,6,1,7],[`G`,46,6,1,7],[`G`,38,15,1,7],[`G`,27,24,1,7],[`G`,45,24,1,7],[`G`,36,33,1,11]]),ce=e(`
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
..........kkkkkkkkkkkkkkkkkkkk..........`),le=b(74,46,[[`k`,8,14,50,32],[`c`,9,15,48,31],[`e`,48,15,9,31],[`w`,9,15,39,1],[`k`,30,0,6,2],[`k`,24,2,18,3],[`k`,18,5,30,3],[`k`,12,8,42,3],[`k`,6,11,54,5],[`o`,31,1,4,1],[`r`,25,3,16,2],[`r`,19,6,28,2],[`r`,13,9,40,2],[`r`,7,12,52,3],[`o`,25,3,8,1],[`o`,19,6,9,1],[`o`,13,9,11,1],[`o`,7,12,14,1],[`R`,38,6,9,2],[`R`,42,9,11,2],[`R`,45,12,14,3],[`k`,24,24,18,22],[`k`,26,22,14,2],[`t`,25,26,16,20],[`t`,27,23,12,3],[`T`,33,23,1,23],[`T`,25,32,16,1],[`T`,25,40,16,1],[`y`,31,36,1,2],[`y`,35,36,1,2],[`k`,12,22,8,9],[`v`,13,23,6,7],[`w`,13,23,2,3],[`k`,46,22,8,9],[`v`,47,23,6,7],[`k`,60,32,13,14],[`k`,59,34,15,10],[`t`,61,33,11,12],[`t`,60,35,13,8],[`E`,61,34,3,9],[`G`,60,36,13,1],[`G`,60,42,13,1],[`T`,70,33,2,12],[`k`,0,35,9,11],[`t`,1,36,7,9],[`E`,2,36,2,9],[`G`,1,38,7,1],[`G`,1,43,7,1]]),ue=b(66,48,[[`k`,50,2,12,2],[`k`,48,4,16,44],[`g`,51,3,10,2],[`g`,49,5,14,43],[`w`,50,5,3,43],[`G`,58,5,5,43],[`G`,49,14,14,1],[`G`,49,25,14,1],[`G`,49,36,14,1],[`k`,18,0,14,3],[`k`,11,3,28,4],[`k`,5,7,40,5],[`k`,2,12,46,6],[`k`,4,17,42,31],[`g`,19,1,12,1],[`r`,19,2,12,2],[`r`,12,4,26,4],[`r`,7,8,36,5],[`r`,5,13,40,35],[`o`,5,18,1,30],[`R`,38,9,5,6],[`R`,39,15,6,33],[`k`,20,7,10,9],[`w`,21,8,8,7],[`b`,22,9,6,5],[`w`,13,24,24,24],[`R`,15,26,20,22],[`w`,24,26,2,22],...[0,1,2,3,4,5,6,7].flatMap(e=>[[`w`,15+e,26+e*3,2,3],[`w`,33-e,26+e*3,2,3]])]),de=b(30,66,[[`k`,13,0,4,2],[`k`,9,2,12,2],[`k`,6,4,18,3],[`R`,10,3,10,1],[`r`,7,5,16,2],[`k`,8,7,14,9],[`a`,9,7,12,8],[`w`,11,8,3,6],[`k`,14,7,1,8],[`k`,5,15,20,4],[`g`,6,16,18,1],[`k`,7,19,16,14],[`k`,6,33,18,16],[`k`,5,49,20,17],[`w`,8,19,14,14],[`w`,7,33,16,16],[`w`,6,49,18,17],[`s`,18,19,4,14],[`s`,18,33,5,16],[`s`,19,49,5,17],[`r`,7,28,16,9],[`R`,18,28,5,9],[`r`,6,47,18,9],[`R`,19,47,5,9],[`k`,13,22,4,5],[`v`,14,23,2,3],[`k`,13,40,4,5],[`v`,14,41,2,3],[`k`,11,57,8,9],[`T`,12,58,6,8]]),et={A:`.##.,#..#,####,#..#,#..#`,B:`###.,#..#,###.,#..#,###.`,C:`.###,#...,#...,#...,.###`,D:`###.,#..#,#..#,#..#,###.`,E:`###,#..,##.,#..,###`,F:`###,#..,##.,#..,#..`,G:`.###,#...,#.##,#..#,.###`,H:`#..#,#..#,####,#..#,#..#`,I:`#,#,#,#,#`,K:`#..#,#.#.,##..,#.#.,#..#`,L:`#..,#..,#..,#..,###`,M:`#...#,##.##,#.#.#,#...#,#...#`,N:`#..#,##.#,#.##,#..#,#..#`,O:`.##.,#..#,#..#,#..#,.##.`,P:`###.,#..#,###.,#...,#...`,R:`###.,#..#,###.,#.#.,#..#`,S:`.###,#...,.##.,...#,###.`,T:`###,.#.,.#.,.#.,.#.`,U:`#..#,#..#,#..#,#..#,.##.`,V:`#.#,#.#,#.#,#.#,.#.`,W:`#...#,#...#,#.#.#,##.##,#...#`,Y:`#.#,#.#,.#.,.#.,.#.`," ":`..,..,..,..,..`};function S(e,t){let n=[...e].map(e=>(et[e]??``).split(`,`)),[r,i]=o(n.reduce((e,t)=>e+t[0].length+1,-1),5);i.fillStyle=y[t]??t;let a=0;for(let e of n)e.forEach((e,t)=>[...e].forEach((e,n)=>e===`#`&&i.fillRect(a+n,t,1,1))),a+=e[0].length+1;return r}function C(e){return e.toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/[’'.]/g,``).replace(/&/g,` and `).replace(/[^a-z0-9]+/g,` `).trim().replace(/^the (?=.)/,``)}function tt(e,t){let n=[],r=Array.from({length:t.length+1},(e,t)=>t);for(let i=1;i<=e.length;i++){let a=[i];for(let o=1;o<=t.length;o++){let s=Math.min(r[o]+1,a[o-1]+1,r[o-1]+(e[i-1]===t[o-1]?0:1));i>1&&o>1&&e[i-1]===t[o-2]&&e[i-2]===t[o-1]&&(s=Math.min(s,n[o-2]+1)),a.push(s)}n=r,r=a}return r[t.length]}var nt=e=>e<=3?0:e<=6?1:e<=11?2:3,rt=class{exact=new Map;loose=new Map;drop;generic;partial;clashes=[];constructor(e){this.drop=new Set([`and`,...e.drop.map(C)]),this.generic=new Set(e.generic.map(C)),this.partial=e.generic.length>0;for(let t of e.answers)for(let e of[t.name,...t.aliases]){let n=C(e),r=this.exact.get(n);r&&r!==t?this.clashes.push(`"${e}": ${r.name} / ${t.name}`):this.exact.set(n,t);let i=this.shorten(n);this.loose.has(i)||this.loose.set(i,t)}}shorten(e){return e.split(` `).filter(e=>!this.drop.has(e)).join(` `)||e}match(e){let t=C(e);if(!t)return{kind:`none`};let n=this.shorten(t),r=this.exact.get(t)??this.loose.get(n);if(r)return{kind:`exact`,answer:r};let i=e=>{let[t]=e;return e.size===1&&t?{kind:`close`,answer:t}:{kind:`none`}},a=n.split(` `),o=this.partial&&a.some(e=>e.length>=4&&!this.generic.has(e)),s=this.containing(a,(e,t)=>e===t);if(s.size)return o?i(s):{kind:`none`};let c=1/0,l=new Set;for(let[e,r]of[[this.exact,t],[this.loose,n]]){let t=nt(r.length);for(let[n,i]of e){if(Math.abs(n.length-r.length)>t||nt(n.length)===0)continue;let e=tt(r,n);e>t||e>c||(e<c&&(c=e,l=new Set),l.add(i))}}return l.size||!o?i(l):i(this.containing(a,(e,t)=>e===t||a.length>1&&e.length>=3&&t.startsWith(e)||Math.min(e.length,t.length)>=5&&tt(e,t)<=1))}containing(e,t){let n=new Set;for(let[r,i]of this.exact){let a=r.split(` `);e.every(e=>a.some(n=>t(e,n)))&&n.add(i)}return n}},w=[{points:10,name:`Bike Circle`,blurb:`Everyone goes around this one.`,emoji:`⬜`,color:`#c3cad2`},{points:15,name:`Egghead`,blurb:`You thought that was clever. So did everybody else.`,emoji:`🥚`,color:`#fbe6b0`},{points:30,name:`Regular`,blurb:`Solid. You leave your dorm.`,emoji:`🟩`,color:`#9cc04c`},{points:60,name:`Townie`,blurb:`You have opinions about parking.`,emoji:`🟦`,color:`#7fc4ea`},{points:85,name:`Deep Cud`,blurb:`Chewed on that one for a while.`,emoji:`🟪`,color:`#f4a0a0`},{points:100,name:`One in a Moollion`,blurb:`The herd bows to you.`,emoji:`🐄`,color:`#ffc233`}],T=e=>w.find(t=>t.points===e),E=e=>e/10,D=[{mile:0,name:`the bike circle`,fact:`Davis painted some of the country’s first bike lanes in 1967.`},{mile:1,name:`the Arboretum`,fact:`It follows the old north channel of Putah Creek.`},{mile:4.4,name:`Plainfield`,fact:`Sunflowers one way, tomatoes the other.`},{mile:12.6,name:`Winters`,fact:`The last flat road before the hills.`},{mile:20,name:`Monticello Dam`,fact:`It’s 304 feet tall. She did not look down.`},{mile:27,name:`Lake Berryessa`,fact:`The old town of Monticello is at the bottom of it.`},{mile:34,name:`Napa`,fact:`In 1976 its wines beat France’s best in a blind tasting in Paris.`},{mile:43,name:`Sonoma`,fact:`The Bear Flag first went up here, in 1846.`},{mile:53,name:`Petaluma`,fact:`It used to call itself the Egg Basket of the World.`},{mile:59,name:`Two Rock`,fact:`Dairy country. She knows people here.`},{mile:66.5,name:`Tomales`,fact:`That smell is the ocean.`},{mile:70,name:`the Pacific Ocean`,fact:`Out of road. Perfect ride.`}],it=1e-9,at=e=>D.findLast(t=>t.mile<=e+it),ot=e=>D.find(t=>t.mile>e+it),st=e=>at(e).name,ct=(e=``)=>e.split(`,`).map(e=>e.trim()).filter(Boolean),lt=new Map(Object.entries(Object.assign({"../../prompts/alumni-artists.txt":`prompt: Name a UC Davis alum in music, film, TV, books or art
category: people
source: https://en.wikipedia.org/wiki/List_of_University_of_California,_Davis_alumni

[10] Hasan Minhaj = Minhaj | DJ Shadow = Josh Davis; Joshua Davis
[15] Martin Yan = Yan; Yan Can Cook
[30] Lyrics Born | Gift of Gab = Blackalicious | Christopher Markus = Markus | Stephen McFeely = McFeely | Karen Joy Fowler = Fowler | Cam | Bruce Nauman = Nauman | Lauren Kate | Deborah Harkness = Harkness
[60] Michael Gaston = Gaston | Debbie Lee Carrington = Carrington | Kendra Smith | Anthony Swofford = Swofford | Sonya Eddy = Eddy | Thin White Rope | Hiep Thi Le | Lindsey Pavao = Pavao | Paris | Charles Burns = Burns | Steve Wynn = Wynn | Knapsack | Ruby Ibarra = Ibarra | Deborah Butterfield = Butterfield | Lateef the Truthspeaker = Lateef | Kristie Macosko Krieger = Krieger
[85] Larry Ferguson = Ferguson | Kelly Masterson = Masterson | Scott Miller = Game Theory | Michele Boyd = Boyd | The Jealous Sound = Jealous Sound | Ethan Russell = Russell | Nancy Rubins = Rubins | Camille Rose Garcia = Garcia | Steven Mackey = Mackey | Craig Baldwin = Baldwin | Carol Flint = Flint | Marilyn Nelson = Nelson | Shawna Yang Ryan | Dave Nachmanoff = Nachmanoff | Russ Tolman = Tolman | Louis Owens = Owens | Kathy Butterly = Butterly | Joyo Velarde = Velarde | Richard Notkin = Notkin | Gus Lee | Steve Lambert = Lambert | James Van Pelt = Van Pelt
[100] Rita Hosking = Hosking
`,"../../prompts/alumni-athletes.txt":`prompt: Name a UC Davis alum who made it in sports
category: people
source: https://en.wikipedia.org/wiki/List_of_University_of_California,_Davis_alumni
note: Players, coaches and Olympians. Last names are fine.

[10] Urijah Faber = Faber | Ken O'Brien = O'Brien | John Morrison = John Hennigan; Johnny Nitro; Johnny Mundo; Morrison
[15] Chris Petersen = Petersen | Dan Hawkins | Max Arfsten = Arfsten
[30] Chima Moneke = Moneke | Corey Hawkins | Nathaniel Hackett | Ejiro Evero = Evero | Mike Bellotti = Bellotti | J. T. O'Sullivan = O'Sullivan | Khari Jones | Rolf Benirschke = Benirschke
[60] Paul Hackett | Peter Snell = Snell | Dave Scott | Nick Aliotti = Aliotti | Mike Moroski = Moroski | Daniel Descalso = Descalso | Bo Eason = Eason | Daniel Fells = Fells | Brynton Lemar = Lemar | Colton Schmidt = Schmidt | Quincy Amarikwa = Amarikwa | Joe Biagini = Biagini | Kim Conley = Conley | Bob Biggs = Biggs | Terry Kubicka = Kubicka
[85] Demario Warren = Warren | Ty Kelly = Kelly | Brita Sigourney = Sigourney | Tim Lajcik = Lajcik | Emily Azevedo = Azevedo | Cory Lekkerkerker = Lekkerkerker | Nabilai Kibunguchy = Kibunguchy | Casey Merrill = Merrill | Rich Martini = Martini | Carrie Johnson = Johnson | Alycia Moulton = Moulton | Mark Payne = Payne | Colby Slater = Slater | Bakari Grant = Grant | Linda Somers = Somers | Demi Runas = Runas | Scott Weltz = Weltz | Cyndy Poor = Poor | Seth Weil = Weil | Cathy Carr = Carr
[100] Cara-Beth Burnside = Burnside
`,"../../prompts/alumni-public.txt":`prompt: Name a UC Davis alum in science, business or government
category: people
source: https://en.wikipedia.org/wiki/List_of_University_of_California,_Davis_alumni

[10] London Breed = Breed | Stephen Robinson = Steve Robinson; Robinson
[15] Andrew Huberman = Huberman | Jackie Speier = Speier | Tracy Caldwell Dyson = Tracy Dyson; Tracy Caldwell; Dyson
[30] Darrell Steinberg = Steinberg | Kimberly Guilfoyle = Guilfoyle | Jimmy Panetta = Panetta | Tani Cantil-Sakauye = Cantil-Sakauye | Charles Rice = Charles M. Rice; Charlie Rice; Rice | George Miller = Miller | Adam Steltzner = Steltzner | Ryan Roslansky = Roslansky
[60] Kim Schrier = Schrier | Ann Veneman = Veneman | Alex Lee | Marie Alvarado-Gil = Alvarado-Gil | Dave Cortese = Cortese | Heather Fargo = Fargo | Elihu Harris = Harris | Nadine Burke Harris = Burke Harris | Delaine Eastin = Eastin | John Watson = Watson | Bonnie Bassler = Bassler | Michael Kotlikoff = Kotlikoff | Carol Folt = Folt | Chris Crawford = Crawford | David Mas Masumoto = Mas Masumoto; Masumoto | Riley Bechtel = Bechtel
[85] Dave Loebsack = Loebsack | Cal Dooley = Dooley | Mari Pangestu = Pangestu | Anna Escobedo Cabral = Anna Cabral; Cabral | Kaveh Madani = Madani | Nelson Pass = Pass | Miranda Du = Du | Gurdev Khush = Khush | David Kappos = Kappos | Diane Bryant = Bryant | Edward DeLong = DeLong | Laurie Grindle = Grindle | Patricia Cowings = Cowings | Kimberly Budil = Kim Budil; Budil | Maurice Gallagher = Gallagher
[100] Katherine Esau = Esau
`,"../../prompts/apartments.txt":`prompt: Name a Davis apartment complex
category: town
drop: apartments, apartment
generic: west, north, south, first, fifth, town, college, community, villa, village, villas, place, park, parks, garden, tree, green, leaf, circle, lane, house, farm, studios, avenue, townhouses, point, creek, casa, arms, square, academy, ranch, manor, george, twin
source: https://localwiki.org/davis/Apartments

[10] The U = University Village; The U University Village | The Colleges at La Rue = Colleges at La Rue; The Colleges | The Ramble = Ramble | The Drake = Drake
[15] Lexington = The Lexington | The Arbors = Arbors | Sycamore Lane | The Edge = Edge; Alder Ridge
[30] Alvarado Parkside | Alvarado Sunset | Chaparral | The Trees = Trees | The Willows = Willows | Wake Forest | Tanglewood | Orchard Park | Primero Grove = Primero | Russell Park | Solano Park | Parkside | University Court | University Commons | The Lofts = Lofts | The Grove at Davis = The Grove; Grove | Identity | Greystone | Pinon = Piñon | Arlington Farm | Oakshade Commons = Oakshade | Atriums at La Rue Park = The Atriums; Atriums; La Rue Park | Casitas = Las Casitas | The Viridian = Viridian
[60] Adobe at Evergreen = Adobe | Aggie Square | Alhambra | Allégre = Allegre | Almondwood | Anderson Court | Anderson Place | Aspen Village | Avalon | Cambridge House | Cascade | Chautauqua | Chestnut Place | Clubside | Cranbrook | Crystal Grove Lane = Crystal Grove | DaVinci = Da Vinci | Eastlake | Ellington | Fountain Circle | Fox Creek | Glacier Point | Greenbriar | Hanover Place | Heather Glen | J Street | La Casa de Flores = Casa de Flores | La Salle | Lakeshore | Meadow Ridge | Pennsylvania Place | Pepperwood | Portage Bay | Renaissance Park | Rosewood Park | Saratoga West | Seville at Mace Ranch = Seville | Silverstone | Sorrento | Stratford Place = Stratford | Sundance | Suntree | Tamarack | Temescal | Terracina | Twin Pines | Tuscany Villas | University House | University Pines | University Square | Viking | Woodside | College Town Commons | Pacifico | Stonegate Village = Stonegate | Pinecrest | Sterling Pointe
[85] 407 First Street | 8th and Wake = Eighth and Wake | Academy Lane | Aggie Garden | Americana Arms | Brisa Villas | Cal Davis | Camellia | Cesar Chavez Plaza = Cesar Chavez | Chateau | Clearwater | Crescent Villa | Dartmouth | Davis Townhouse | Davisville | Eleanor Roosevelt Circle = Eleanor Roosevelt | El Macero Village | Fifth Avenue Place | Glide Place | Green Leaf College Square = College Square | Hanover North Studios = Hanover North | Ikkyu | Kensington | Kober | Lanai Garden | Le Tournesol | Marco at Cannery = Marco | Orange Tree | Owendale Community = Owendale | Oxford Parkside | Parque Plaza | Parque Santiago | Patio | Redwood Tree | Regency Arms | Rosa Parks Townhouses = Rosa Parks | Sherwood & Forest Arms = Sherwood; Forest Arms | Slatter's Court = Slatters | Sojourner Truth Garden = Sojourner Truth | St. George = Saint George | Triebhaus | VJ Manor | Walnut Manor | Westwood Townhouse = Westwood | Windmere | Wong | Kings & Queens = Kings and Queens
[100] Sharps and Flats
`,"../../prompts/arboretum-animals.txt":`prompt: Name an animal you might spot in the Arboretum
category: outdoors
source: https://localwiki.org/davis/Arboretum

[10] Duck = Ducks; Mallard | Squirrel = Squirrels | Turtle = Turtles
[15] Goose = Geese; Canada Goose
[30] Fish | Frog = Frogs; Bullfrog | Rabbit = Rabbits; Bunny; Jackrabbit | Bee = Bees; Honeybee; Bumblebee | Hawk = Hawks; Raptor | Butterfly = Butterflies; Monarch; Monarch Butterfly | Heron = Herons; Great Blue Heron | Dog = Dogs
[60] Egret = Egrets; Snowy Egret; Great Egret | Dragonfly = Dragonflies | Peacock = Peacocks; Peahen; Peafowl | Wood Duck | Hummingbird | Owl = Owls | Crow = Crows | Lizard = Lizards | Carp | Cat = Cats
[85] Cormorant = Cormorants | Pipevine Swallowtail = Pipevine Caterpillar; Swallowtail | Beaver = Beavers | Muskrat | Night Heron = Black-crowned Night Heron | Merganser = Mergansers
[100] River Otter = Otter; Otters; River Otters
`,"../../prompts/arboretum-gardens.txt":`prompt: Name a garden or collection in the Arboretum
category: outdoors
drop: garden, collection, grove, of, california, native, plants
source: https://en.wikipedia.org/wiki/University_of_California,_Davis,_Arboretum

[10] T. Elliot Weier Redwood Grove = Redwood; Redwoods; Weier Redwood
[15] Australian Collection = Australia; Eucalyptus | Desert Collection
[30] Peter J. Shields Oak Grove = Shields Oak; Oak; Oaks | East Asian Collection = East Asia; Asian | Mediterranean Collection
[60] Carolee Shields White Flower Garden = White Flower; Moon Garden; Gazebo | Ruth Risdon Storer Garden = Storer; Ruth Storer; Valley-Wise | Conifer Collection = Conifers | South American Collection = South America | Native American Contemplative Garden = Native American | North Coast Collection
[85] Eric E. Conn Acacia Grove = Acacia; Acacias | Mary Wattis Brown Garden = Mary Wattis Brown Garden of California Native Plants; Mary Wattis Brown | Southwest U.S.A. and Mexican Collection = Southwest; Mexican; Southwest USA Mexican | California Foothill Collection = Foothill; Foothills | Arboretum Terrace Garden = Terrace; Lois Crowe Patio; Lois Crowe | Valley Oak Grove = Valley Oak
[100] Warren G. Roberts Redbud Collection = Redbud; Roberts Redbud; Redbuds
`,"../../prompts/asucd-units.txt":`prompt: Name something student government (ASUCD) runs or has run
category: campus
drop: asucd
source: https://localwiki.org/davis/ASUCD

[10] Unitrans = The buses; Buses | Coffee House = CoHo; The CoHo; Memorial Union Coffee House | Picnic Day
[15] The Pantry = Pantry; Food pantry | Bike Barn | The California Aggie = California Aggie; The Aggie; Aggie; Newspaper
[30] Whole Earth Festival = Whole Earth; WEF | KDVS = Radio station; KDVS radio | Aggie ReStore = Restore; Aggie Reuse
[60] Entertainment Council | Creative Media | Experimental College | AggieTV = Aggie TV | Tipsy Taxi = Safety Transportation Service | Book Exchange
[85] Cal Aggie Camp | Center for the Environment | Office of Advocacy and Student Representation = OASR
[100] Refrigerator Services = Mini fridge rentals; Mini fridges; Mini fridge; Fridge rental; Refrigerators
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

[10] Ribeye = Rib eye; Entrecote; Rib eye steak | Brisket | Filet mignon = Filet; Fillet; Tenderloin; Beef tenderloin | Sirloin
[15] T-bone = Tbone | Tri-tip = Tritip; Tri tip | Flank | New York strip = Strip steak; NY strip; Strip; New York
[30] Skirt steak = Skirt | Chuck = Chuck steak | Short ribs = Short rib; Ribs | Porterhouse | Prime rib = Rib; Rib roast | Top sirloin | Rump
[60] Round = Round steak; Eye of round | Shank = Shin | Oxtail = Tail | Tongue = Beef tongue; Lengua | Plate | Short loin = Loin | Bottom sirloin | Top round = Topside | Flat iron | Cheek = Beef cheek; Cachete | Neck
[85] Clod = Shoulder clod; Shoulder; Beef clod | Tournedos | Silverside = Bottom round | Thick flank = Top rump | Fore rib
[100] Feather blade = Featherblade
`,"../../prompts/bike-parts.txt":`prompt: Name a part of a bicycle
category: outdoors
source: https://en.wikipedia.org/wiki/List_of_bicycle_parts
note: You live in a town with more bikes than cars. You should own this one.

[10] Wheel = Wheels | Pedal = Pedals | Chain | Handlebar = Handlebars | Seat = Saddle | Brake = Brakes
[15] Tire = Tires; Tyre | Gear = Gears | Frame | Bell | Basket
[30] Spoke = Spokes | Kickstand | Fork | Rim = Rims | Inner Tube = Tube; Tubes | Light = Lights; Headlight; Tail Light | Seatpost = Seat Post | Rack = Rear Rack; Luggage Carrier | Reflector = Reflectors | Crank = Cranks; Crankset; Crank Arm | Brake Pad = Brake Pads | Brake Lever = Brake Levers | Valve = Valve Stem | Shifter = Shifters | Grip = Grips; Handlebar Grip | Fender = Fenders; Mudguard
[60] Derailleur = Derailer; Rear Derailleur; Front Derailleur | Hub = Hubs | Cassette | Stem | Axle | Sprocket = Sprockets | Chainring = Chain Ring; Chainrings | Headset | Bottom Bracket | Top Tube | Down Tube | Seat Tube | Head Tube | Disc Brake = Disc Brakes; Rotor; Disc Rotor | Caliper = Calipers | Training Wheels | Brake Cable = Cable; Cables | Bearing = Bearings; Ball Bearings | Quick Release = Quick Release Skewer; Skewer | Shock = Shocks; Suspension; Shock Absorber | Chain Guard = Chainguard | Water Bottle Cage = Bottle Cage
[85] Chainstay = Chain Stay | Seat Stay = Seatstay | Dropout = Dropouts; Fork End | Freewheel | Freehub | Jockey Wheel = Jockey Wheels | Spoke Nipple = Nipple; Nipples | Lug = Lugs | Cotter Pin = Cotter | Coaster Brake | Dynamo | Pannier = Panniers | Bar End = Bar Ends | Toe Clip = Toe Clips | Cleat = Cleats | Steerer Tube = Steerer | Rim Tape = Rim Strip | Presta Valve | Schrader Valve | Derailleur Hanger | Cable Housing = Housing | Crown = Fork Crown | Shim | Spacer = Spacers; Headset Spacer | Seatpost Clamp = Seat Clamp | Bead
[100] Ferrule = Ferrules
`,"../../prompts/bike-shops.txt":`prompt: Name a place that has sold or fixed bikes in Davis
category: town
drop: bike, bikes, bicycle, shop
source: https://localwiki.org/davis/Bike_Shops
note: Past shops count.

[10] Bike Barn = The Bike Barn; Barn
[15] Ken's Bike-Ski-Board = Ken's; Ken's Bike and Ski; Ken's Bike Ski Board
[30] Freewheeler = Freewheeler Bicycle Center | Davis Bike Collective = Bike Collective; Collective | B&L Bike Shop = B&L; BL; B and L
[60] Green Bicycle Depot = Bike Depot; Green Depot | APEX Cycles = Apex | Davis Cyclery = Cyclery | Wheelworks
[85] T&M Bike Shop = T&M; TM; T and M | Davis Bike Exchange = Bike Exchange | Blisworks Bikes = Blisworks | Sangha Cycling = Sangha | Bicycle Engineering | Innerlight Cycles = Innerlight
[100] Toby's Mobile Workshop = Toby's
`,"../../prompts/cafes-dessert.txt":`prompt: Name a Davis spot for coffee, tea or dessert, past or present
category: town
drop: cafe, coffee
generic: common, list, village, world, root, stand, road, south, corner, sweet, them, tea, house, brew, yogurt, frozen, donuts, bagel, bagels, dessert, desserts, cake, candy, bakery, bread, roasters, creamery, juice, davis, black, street, fruit
source: https://localwiki.org/davis/Cafes

[10] Mishka's = Mishka's Cafe; Mishkas | Starbucks | Philz Coffee = Philz
[15] Peet's Coffee = Peets | Temple Coffee = Temple | The Coffee House = CoHo; Coffee House
[30] Dutch Bros | Baskin Robbins | Teabo | Lazi Cow = Lazy Cow | Yolo Berry Yogurt = Yoloberry; Yolo Berry | Cultivé Frozen Yogurt = Cultive | Davis Creamery | Sweet and Shavery | Mochinut | Tea List = The Tea List | Jamba Juice = Jamba | Noah's Bagels = Noahs | Crepeville | Gong Cha | Sharetea = Share Tea | T4 = T4 Tea For U; Tea For U | Quickly | Cold Stone Creamery = Coldstone | The Old Teahouse = Old Tea House | Tomo Tea House = Tomo | Insomnia Cookies = Insomnia | Ben & Jerry's
[60] Delta of Venus | Common Grounds | Cloud Forest Cafe = Cloud Forest | Black Frog Coffee = Black Frog | Let Them Eat Cake | The Candy House of Davis = Candy House | Fluffy Donuts | The Posh Bagel = Posh Bagel | Icekrimski = Icekrimski Cafe | Konditorei | Pachamama Coffee = Pachamama | Village Bakery | Cafe Bernardo | Cargo Coffee | Volt Coffee | Camellia Coffee Roasters = Camellia | Jasmine Tea House | Bio Brew | World Traveler Coffee Roasters | Upper Crust Baking = Upper Crust; Upper Crust Bakery | Vampire Penguin | Pinkberry | Estelle Bakery = Estelle; Estelle Bakery & Patisserie | MandRo Teahouse = Mandro; Mandro's
[85] Rosetta Cafe = Rosetta | Root of Happiness | Yolo Fruit Stand | Espresso Road | Cafe 110 | Davis Bread and Desserts | Sugar Daddies | Jake's Desserts = Jakes | 3rd & U Cafe = 3rd and U; Third and U | Barista Brew Cafe | CoHo South = South CoHo
[100] A Corner to Myself
`,"../../prompts/campus-food.txt":`prompt: Name a place to get food or coffee on campus
category: campus
source: https://housing.ucdavis.edu/dining/

[10] Coffee House = CoHo; the CoHo; ASUCD Coffee House | The Silo = Silo; Silo Restaurants | Segundo DC = Segundo; Segundo Dining Commons
[15] Tercero DC = Tercero; Tercero Dining Commons | Cuarto DC = Cuarto; Cuarto Dining Commons | Latitude = Latitude Restaurant
[30] The Gunrock = Gunrock; Gunrock Pub | Peet's at the Silo = Peet's; Peets Coffee; Peet's Coffee | Food Trucks = Food Truck | Silo Market | South Silo
[60] Peet's at the ARC = ARC Peet's; Peets at the ARC | Tercero Market | Segundo Market | Cuarto Market | Latitude Market | YoloBerry Yogurt = Yoloberry; Yolo Berry
[85] Spokes = Spokes Grill | Sage Street Market = Sage Street; Sage Street Cafe | Scrubs = Scrubs Cafe; Scrubs Market | International Center Coffee = International Center
[100] King Hall Coffee = King Hall; King Hall Cafe
`,"../../prompts/campus-halls.txt":`prompt: Name a campus building with "Hall" in its name
category: campus
drop: hall
source: https://localwiki.org/davis/Campus_Buildings
note: Residence halls have their own question, so they don't count here.

[10] Wellman | Olson | Mrak | Kemper
[15] Young | Hart | Storer
[30] Hunt | Briggs | Haring | Hutchison | Kerr | King | Sproul | Voorhies | Wickson | Bainer
[60] North | South | Dutton | Cruess | Everson | Kleiber | Meyer | Robbins | Walker | Hoagland | Rock = Peter A. Rock | Ghausi | Freeborn | Wright
[85] Asmundson | Veihmeyer | Bowley | Schalm | Roessler | Gladys Valley = Valley
[100] Hoagland Hall Annex = Hoagland Annex
`,"../../prompts/campus-spots.txt":`prompt: Name a campus building or landmark that isn't a "Hall"
category: campus
generic: hall, life, water, student, community, south, center, building, house, family, institute, academic, laboratory, facility, star, cross, cultural, california, creek, sciences, robert, coffee, pool
source: https://localwiki.org/davis/Campus_Buildings

[10] Memorial Union = MU; the MU | Shields Library = Shields; Peter J. Shields Library; library | The Silo = Silo | The ARC = ARC; Activities and Recreation Center
[15] Mondavi Center = Mondavi | The Death Star = Death Star; Social Sciences and Humanities Building; SSH; Social Sciences | Manetti Shrem = Manetti Shrem Museum; Shrem
[30] Bike Barn | The Quad = Quad | Coffee House = CoHo | The Arboretum = Arboretum; Arb | Student Community Center = SCC | Rec Pool = Recreation Pool | Water Tower | UC Davis Bookstore = Bookstore; Campus Store | Aggie Stadium = UC Davis Health Stadium; Health Stadium | The Pavilion = Pavilion; ARC Pavilion; University Credit Union Center | California Hall
[60] South Silo | The Dairy = Dairy | Physics Building | Chemistry Building | Life Sciences Building = Life Sciences | Mathematical Sciences Building = MSB; Math Sciences | Hickey Gym = Hickey | The Domes = Domes; Baggins End | Craft Center | The Grove = Surge III; Surge 3 | Music Building | Art Building | Cross Cultural Center | Buehler Alumni Center = Alumni Center; Buehler | Equestrian Center | Robert Mondavi Institute = RMI
[85] Hog Barn | Wyatt Pavilion = Wyatt; Wyatt Theatre | Arena Theatre = Arena Theater | Schaal Aquatics Center = Schaal | California Raptor Center = Raptor Center | University Airport = Airport | Academic Surge | Surge II = Surge 2 | Surge IV = Surge 4 | Aggie Surplus = Bargain Barn | Crocker Nuclear Laboratory = Crocker; Crocker Nuclear Lab | Putah Creek Lodge | Cole Facility | Eichhorn Family House | B Barn | Genome and Biomedical Sciences Facility = Genome Center; GBSF | Primate Center = California National Primate Research Center; Primate Research Center
[100] Incinerator Building = Incinerator
`,"../../prompts/capitol-corridor.txt":`prompt: Name a stop on Amtrak's Capitol Corridor besides Davis
category: around
drop: station
source: https://en.wikipedia.org/wiki/Capitol_Corridor

[10] Sacramento | San Jose = San Jose Diridon; Diridon | Berkeley
[15] Emeryville | Richmond
[30] Oakland Jack London Square = Oakland; Jack London; Jack London Square; Oakland Jack London | Martinez | Santa Clara University = Santa Clara
[60] Oakland Coliseum = Coliseum | Fremont = Fremont Centerville | Hayward | Roseville | Suisun-Fairfield = Suisun; Suisun City
[85] Fairfield-Vacaville = Vacaville; Fairfield | Santa Clara Great America = Great America | Auburn
[100] Rocklin
`,"../../prompts/cattle.txt":`prompt: Name a breed of cattle
category: outdoors
drop: cattle, cow
source: https://en.wikipedia.org/wiki/List_of_cattle_breeds

[10] Holstein = Holstein Friesian; Friesian | Angus = Aberdeen Angus; Black Angus | Jersey | Texas Longhorn = Longhorn; Longhorns
[15] Highland = Scottish Highland; Highlander | Wagyu = Kobe; Japanese Black | Hereford
[30] Brahman = Brahma | Guernsey | Brown Swiss | Charolais | Red Angus | Shorthorn = Milking Shorthorn; Beef Shorthorn | Limousin | Simmental | Belgian Blue | Belted Galloway = Oreo; Beltie | Dexter | Ayrshire
[60] Zebu | Galloway | Watusi = Ankole-Watusi; Ankole | Santa Gertrudis | Beefmaster | Brangus | Gelbvieh | Chianina | Piedmontese | White Park | Nelore | Gir = Gyr | Sahiwal | Corriente = Criollo | Red Poll | Devon = North Devon; Red Devon | Beefalo | Fleckvieh | Heck | Nguni | Normande | Kerry | Welsh Black | Chillingham | Dutch Belted = Lakenvelder | Florida Cracker = Cracker | Maine-Anjou
[85] Ongole | Guzerat = Kankrej | Droughtmaster | Speckle Park | Yakutian | Vechur | Boran | Murray Grey = Murray Gray | Bonsmara | Blonde d'Aquitaine | Montbéliarde | Gloucester | Aubrac | Hungarian Grey = Hungarian Gray | British White | Salers | Tarentaise | Norwegian Red | Pinzgauer | Randall = Randall Lineback; Lineback | Lincoln Red | South Devon | Sussex | Romagnola | Hérens = Herens | Marchigiana | Camargue
[100] Pineywoods = Piney Woods
`,"../../prompts/chancellors.txt":`prompt: Name a UC Davis chancellor, past, present or acting
category: people
drop: chancellor
source: https://en.wikipedia.org/wiki/List_of_chancellors_of_the_University_of_California,_Davis

[10] Gary May = Gary S. May; May
[15] Linda Katehi = Katehi
[30] Larry Vanderhoef = Vanderhoef
[60] Emil Mrak = Mrak | Ralph Hexter = Hexter
[85] James Meyer = Meyer | Stanley Freeborn = Freeborn
[100] Theodore Hullar = Hullar; Ted Hullar
`,"../../prompts/colleges.txt":`prompt: Name a college or school within UC Davis
category: academics
drop: college, school, of
source: https://www.ucdavis.edu/majors

[10] College of Engineering | College of Letters and Science = L&S; Letters & Science; Letters and Sciences
[15] School of Veterinary Medicine = Vet School; Vet Med; Veterinary
[30] College of Agricultural and Environmental Sciences = CAES; CA&ES; Agriculture; Ag School; Agricultural Sciences | College of Biological Sciences = CBS; Biological Science; Biology
[60] School of Law = King Hall; Law School | School of Medicine = Med School; Medical School
[85] Graduate School of Management = GSM; Business School; Management; Business | School of Education
[100] Betty Irene Moore School of Nursing = Nursing; Nursing School; Betty Irene Moore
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

[10] Picnic Day | Whole Earth Festival = Whole Earth; WEF
[15] Celebrate Davis
[30] International Festival | Davis Beer Week = Beer Week; Beer Fest; Beer Festival | Davis Shakespeare Festival = Shakespeare
[60] Davis Feminist Film Festival = Feminist Film | Davis International Film Festival = International Film | Davis Jazz Artists Festival = Jazz; Jazz Artists; Jazz Festival
[85] Ground & Field Theatre Festival = Ground and Field; Ground and Field Theatre; Ground and Field Theater Festival
[100] California Duck Days = Duck Days; Duck Day
`,"../../prompts/eggheads.txt":`prompt: Name one of Robert Arneson's Egghead sculptures
category: campus
source: https://localwiki.org/davis/The_Eggheads
note: There are five works, two of which are pairs.

[10] Bookhead = Book Head
[30] Eye on Mrak = Fatal Laff; FatalLaff; Eye on Mrak Fatal Laff
[60] Yin and Yang = Ying and Yang; Yin Yang
[85] See No Evil, Hear No Evil = See No Evil Hear No Evil; See No Evil; Hear No Evil
[100] Stargazer = Star Gazer
`,"../../prompts/engineering-majors.txt":`prompt: Name an engineering major at UC Davis
category: academics
drop: engineering, engineer, science
source: https://catalog.ucdavis.edu/departments-programs-degrees/

[10] Mechanical Engineering = Mech E
[15] Civil Engineering | Computer Science & Engineering = CSE
[30] Electrical Engineering = EE | Chemical Engineering = Chem E | Biomedical Engineering = BME; Biomed
[60] Computer Engineering = CE | Aerospace Science & Engineering = Aerospace; Aero | Environmental Engineering
[85] Materials Science & Engineering = Materials; Material Science | Biochemical Engineering
[100] Biological Systems Engineering = BSE; Biological Systems
`,"../../prompts/fraternities.txt":`prompt: Name a fraternity that has been at UC Davis
category: people
source: https://localwiki.org/davis/Fraternities

[10] Sigma Chi | Sigma Nu | Pi Kappa Alpha = Pike | Alpha Epsilon Pi = AEPi
[15] Theta Chi | Sigma Alpha Epsilon = SAE | Kappa Sigma
[30] Alpha Gamma Rho = AGR | Alpha Kappa Psi = AKPsi | Alpha Phi Omega = APO | Alpha Phi Alpha | Delta Sigma Pi = DSP | Delta Chi | Lambda Chi Alpha | Phi Delta Theta | Pi Kappa Phi | Tau Kappa Epsilon = TKE | Theta Tau | Lambda Phi Epsilon | Beta Theta Pi | Chi Phi | Theta Xi | Zeta Psi | Omega Psi Phi | Kappa Alpha Psi
[60] Alpha Sigma Phi | Delta Kappa Epsilon = DKE | Delta Lambda Phi | Delta Sigma Phi | Zeta Beta Tau = ZBT | Pi Alpha Phi | Sigma Alpha Mu = Sammy | Sigma Phi Epsilon = SigEp | Phi Kappa Psi | Phi Beta Sigma | Phi Alpha Delta | Phi Delta Epsilon | Lambda Theta Phi | Nu Alpha Kappa | Sigma Lambda Beta | Gamma Zeta Alpha | Sigma Mu Delta | Delta Epsilon Mu
[85] Alpha Gamma Omega | Alpha Zeta Psi | Alpha Zeta Tau | Beta Gamma Phi | Delta Delta Rho | Epsilon Sigma Rho | Upsilon Sigma Alpha | Phi Delta Phi | Phi Sigma Pi | Psi Chi Omega
[100] Chi Rho Omicron
`,"../../prompts/governors.txt":`prompt: Name someone who has been governor of California
category: people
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
[15] Davis Food Co-op = Coop; Co-op; Food Co-op; The Co-op | Nugget Markets = Nugget; Nugget Market | Farmers Market = Davis Farmers Market
[30] Save Mart = Savemart | Grocery Outlet = Gross Out; GrossOut | Dollar Tree
[60] Albertsons | International Food Market | Kim's Mart = Kims | Westlake Market = Westlake | Ikeda's = Ikedas Market | UC Davis Meat Lab = Meat Lab | Lucky = Lucky's | Ralphs | Circle K | Mercado Davis = Mercado
[85] Natural Food Works | Olive Drive Market | Pedrick Produce = Pedrick | Yolo Fruit Stand = Fruit Stand | Tarad Thai Asian Market = Tarad Thai; Tarad
[100] Impossible Acres
`,"../../prompts/hotels.txt":`prompt: Name a hotel or motel in Davis, past or present
category: town
drop: hotel, motel, inn, davis
source: https://localwiki.org/davis/Hotels

[10] Best Western | Motel 6 | Holiday Inn Express = Holiday Inn
[15] Hyatt Place = Hyatt | La Quinta | Days Inn
[30] Residence Inn = Residence Inn by Marriott; Marriott | Aggie Inn | Hallmark Inn = Hallmark | Hilton Garden Inn = Hilton | Hyatt House
[60] University Park Inn & Suites = University Park | Econo Lodge = Econolodge | Best Western University Lodge = University Lodge | Howard Johnson = HoJo
[85] Best Western Palm Court = Palm Court; Palm Court Hotel
[100] Hotel Davis = The Hotel Davis
`,"../../prompts/interstate-80.txt":`prompt: Name a state you'd cross on Interstate 80
category: california
source: https://en.wikipedia.org/wiki/Interstate_80
note: It starts in San Francisco, passes Davis, and keeps going. Eleven states.

[10] California = CA; Cali | Nevada = NV
[15] Utah = UT
[30] Wyoming = WY | Nebraska = NE | Illinois = IL | Pennsylvania = PA
[60] Iowa = IA | Ohio = OH | Indiana = IN
[100] New Jersey = NJ; Jersey
`,"../../prompts/k12-schools.txt":`prompt: Name a public school in the Davis school district
category: town
drop: school, elementary, junior, senior, high, middle, jr
source: https://localwiki.org/davis/Schools

[10] Davis Senior High School = Davis High; DHS
[15] Holmes Junior High
[30] Harper Junior High | Emerson Junior High | Da Vinci = Da Vinci Charter Academy; Da Vinci High
[60] North Davis Elementary = North Davis | Korematsu Elementary = Fred Korematsu | Birch Lane Elementary = Birch Lane | Pioneer Elementary | Cesar Chavez Elementary = Chavez | Willett Elementary = Robert Willett
[85] Patwin Elementary | Marguerite Montgomery Elementary = Montgomery | King High School = Martin Luther King High; MLK High | Davis School for Independent Study = DSIS
[100] Fairfield Elementary
`,"../../prompts/languages.txt":`prompt: Name a language with its own course code at UC Davis
category: academics
source: https://catalog.ucdavis.edu/courses-subject-code/
note: English counts. ECS 36C, sadly, does not.

[10] Spanish
[15] French | Japanese | Chinese = Mandarin
[30] German | Italian | English
[60] Latin | Russian | Arabic | Greek = Ancient Greek
[85] Portuguese | Hebrew | Hindi | Persian = Farsi | Urdu
[100] Punjabi = Panjabi
`,"../../prompts/majors.txt":`prompt: Name a UC Davis undergraduate major
category: academics
generic: analysis, planning, global, regional, early, modern, south, middle, systems, studies, science, design, media, community, research, operations, medical, human, development, engineering, biology, applied, native, american, relations, behavior, management
source: https://catalog.ucdavis.edu/departments-programs-degrees/

[10] Computer Science = CS; Comp Sci | Psychology = Psych | Economics = Econ | Biological Sciences = Biology; Bio; Bio Sci | Neurobiology, Physiology, & Behavior = NPB | Animal Science = Ansci
[15] Viticulture & Enology = Viticulture; Enology; V&E; Wine | Managerial Economics = Man Econ; Managerial Econ | Political Science = Poli Sci; Political Science Public Service | Mechanical Engineering = Mech E; Mechanical
[30] Communication = Communications; Comm | Statistics = Stats | Mathematics = Math | English | History | Sociology | Chemistry = Chem | Physics | Design | Biochemistry & Molecular Biology = Biochemistry; Biochem; BMB | Civil Engineering = Civil | Data Science | Cognitive Science = Cog Sci | Business | Food Science | Human Development | Computer Science & Engineering = CSE | Electrical Engineering | Biomedical Engineering = BME; Biomed | Chemical Engineering = Chem E | Genetics & Genomics = Genetics | International Relations = IR | Philosophy | Anthropology | Human Biology
[60] Aerospace Science & Engineering = Aerospace Engineering; Aerospace | Art History | Art Studio = Art; Studio Art | Cell Biology | Cinema & Digital Media = Cinema; Film | Clinical Nutrition | Nutrition Science = Nutrition | Computer Engineering | Entomology | Environmental Engineering | Environmental Science & Management = ESM; Environmental Science | Environmental Policy Analysis & Planning = EPAP; Environmental Policy | Evolution, Ecology & Biodiversity = EEB; Evolution and Ecology | French | Geology | German | Global Disease Biology = GDB | Italian | Japanese | Chinese | Landscape Architecture | Linguistics | Marine & Coastal Science = Marine Science; Marine Biology | Materials Science & Engineering = Materials Science | Music | Plant Biology | Plant Sciences = Plant Science | Spanish | Russian | Religious Studies | Theatre & Dance = Theater and Dance; Theater; Theatre; Dance | Wildlife, Fish & Conservation Biology = WFCB; Wildlife Biology; Conservation Biology | Animal Biology | Asian American Studies | African American & African Studies = African American Studies | Chicana/Chicano Studies = Chicano Studies; Chicana Studies | Native American Studies | American Studies | Gender, Sexuality, & Women's Studies = GSW; Gender Studies; Women's Studies | Community & Regional Development = CRD; Community Development | Applied Mathematics = Applied Math | Biotechnology = Biotech | Molecular & Medical Microbiology = Microbiology | Sustainable Agriculture & Food Systems = Sustainable Agriculture; SAFS
[85] Agricultural & Environmental Education = Agricultural Education; Ag Education; Ag Ed | Animal Science & Management | Applied Chemistry | Applied Physics | Atmospheric Science = Meteorology | Biochemical Engineering | Biological Systems Engineering | Chemical Physics | Classical Civilization = Classics | Comparative Literature = Comp Lit | East Asian Studies | Ecological Management & Restoration | Environmental Horticulture & Urban Forestry = Environmental Horticulture; Urban Forestry | Environmental Toxicology = Toxicology; Etox | Hydrology | International Agricultural Development = IAD | Mathematical & Scientific Computation | Mathematical Analytics & Operations Research = MAOR; Operations Research | Medicinal Chemistry & Drug Design = Medicinal Chemistry; Pharmaceutical Chemistry | Middle East/South Asia Studies = Middle East Studies; South Asia Studies | Science & Technology Studies = STS | Sociology—Organizational Studies = Organizational Studies; Sociology Organizational Studies | Sustainable Environmental Design = SED | Systems & Synthetic Biology = Synthetic Biology; Systems Biology | Agricultural & Environmental Technology = Agricultural Technology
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
`,"../../prompts/museums.txt":`prompt: Name a museum or gallery in Davis or Woodland
category: town
drop: museum, gallery, center
source: https://localwiki.org/davis/Museums
note: Past ones count.

[10] Manetti Shrem Museum of Art = Manetti Shrem; Shrem; The Shrem | Bohart Museum of Entomology = Bohart; Bug museum; Insect museum
[15] US Bicycling Hall of Fame = Bicycling Hall of Fame; Bike Hall of Fame; Bicycle Hall of Fame | Pence Gallery = Pence
[30] Explorit Science Center = Explorit | Design Museum | Craft Center Gallery = Craft | John Natsoulas Gallery = Natsoulas; Natsoulas Center for the Arts
[60] Gorman Museum of Native American Art = Gorman; C.N. Gorman; Carl Gorman Museum | Memorial Union Art Gallery = MU Gallery; Memorial Union; MU Art Gallery | Nelson Gallery = Richard L. Nelson Gallery
[85] Hattie Weber Museum = Hattie Weber | Heidrick Ag History Center = Heidrick; Ag History Center; Tractor museum; California Agriculture Museum | Yolo County Historical Museum = Yolo County Museum; Gibson House | Museum of Wildlife and Fish Biology = Wildlife museum; Wildlife and Fish Biology
[100] Reiff's Gas Station Museum = Reiff's; Gas station museum
`,"../../prompts/national-parks.txt":`prompt: Name a national park in California
category: california
drop: national park, national, park
source: https://en.wikipedia.org/wiki/List_of_national_parks_of_the_United_States
note: There are nine.

[10] Yosemite
[15] Joshua Tree = J Tree | Sequoia = Sequoias
[30] Death Valley | Redwood = Redwoods; Redwood National and State Parks
[60] Kings Canyon | Lassen Volcanic = Lassen; Mount Lassen
[85] Channel Islands
[100] Pinnacles = Pinnacle
`,"../../prompts/ncaa-sports.txt":`prompt: Name a varsity sport at UC Davis
category: people
drop: men's, women's, mens, womens
source: https://ucdavisaggies.com/

[10] Football | Basketball | Soccer
[15] Baseball | Volleyball
[30] Softball | Tennis | Swimming & Diving = Swimming; Diving; Swim | Track & Field = Track; Track and Field | Water Polo
[60] Gymnastics | Lacrosse | Golf | Cross Country = XC
[85] Field Hockey | Beach Volleyball = Sand Volleyball
[100] STUNT = Stunt Cheer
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
[15] Slide Hill Park = Manor Park; Slide Hill; Manor | Arroyo Park
[30] Covell Park | Northstar Park = North Star | Mace Ranch Park | Sycamore Park | Pioneer Park | Walnut Park | Playfields Park | Chestnut Park | Redwood Park | Wildhorse Park | Oxford Circle Park
[60] Toad Hollow Dog Park = Toad Hollow | Oak Grove Park | Willow Creek Park = Willowcreek | Village Park | Westwood Park | West Manor Park | Whaleback Park = Whale Park | Civic Center Park | Cedar Park | Putah Creek Park | East Putah Creek Park | N Street Park | College Park | Aspen Greenbelt = Dinosaur Park | La Playa Park | Stonegate Dog Park
[85] Barbera Playground = Barbera | Bird Entry Park | Frank Lloyd Wright Park | Hacienda Park | Harvest Park | John Barovetto Park = Barovetto | Pirate Park = Mace Ranch Mini Park | Market Park | Northstar Pocket Park = Teacup Park | Flicker Pocket Park = Flicker | Robert Arneson Park = Arneson | Rosecreek Greenbelt = Rosecreek | Sandy Motley Park = Sandy Motley; Motley | Senda Nueva Greenbelt = Senda Nueva | Southfield Greenbelt = Southfield | Tree Memorial Park | Tufts Mini Park = Tufts | Woodbridge Park | Walnut Park South | Yolo County Grasslands Regional Park = Grasslands; Grasslands Regional Park | Putah Creek South Fork Preserve = South Fork Preserve | Putah Creek Riparian Reserve = Riparian Reserve
[100] El Macero Estates Mini Park = El Macero Mini Park; El Macero Estates
`,"../../prompts/phds.txt":`prompt: Name a field you can earn a PhD in at UC Davis
category: academics
generic: applied, human, development, studies, science, sciences, engineering, biology, cultural, food, plant, animal, native, american, systems, health, medical, management
source: https://catalog.ucdavis.edu/departments-programs-degrees/

[10] Computer Science = CS | Chemistry & Chemical Biology = Chemistry | Physics | Psychology | Economics | Mathematics = Math
[15] Neuroscience | History | English | Statistics
[30] Ecology | Entomology | Sociology | Political Science | Philosophy | Anthropology | Education | Biomedical Engineering | Chemical Engineering | Mechanical & Aerospace Engineering = Mechanical Engineering; Aerospace Engineering | Electrical & Computer Engineering = Electrical Engineering; Computer Engineering | Civil & Environmental Engineering = Civil Engineering; Environmental Engineering | Communication | Linguistics | Plant Biology | Microbiology | Music | Epidemiology | Immunology | Materials Science & Engineering = Materials Science
[60] Animal Behavior | Animal Biology | Applied Mathematics | Atmospheric Sciences = Atmospheric Science | Biochemistry, Molecular, Cellular & Developmental Biology = Biochemistry; BMCDB | Biostatistics | Biophysics | Comparative Literature | Cultural Studies | Earth & Planetary Sciences = Geology | Food Science | French & Francophone Studies = French | Geography | German | Human Development | Integrative Genetics & Genomics = Genetics | Native American Studies | Nutritional Biology = Nutrition | Performance Studies | Pharmacology & Toxicology = Pharmacology; Toxicology | Plant Pathology | Population Biology | Public Health Sciences = Public Health | Agricultural & Resource Economics = ARE; Agricultural Economics | Biological Systems Engineering | Spanish
[85] Agricultural & Environmental Chemistry = Agricultural Chemistry | Energy Systems | Horticulture & Agronomy = Horticulture; Agronomy | Hydrologic Sciences = Hydrology | Integrative Pathobiology = Pathobiology | Soils & Biogeochemistry = Soil Science; Soils | Study of Religion = Religious Studies; Religion | Molecular, Cellular, & Integrative Physiology = Physiology | Nursing Science & Health-Care Leadership = Nursing
[100] Transportation Technology & Policy = Transportation
`,"../../prompts/picnic-day.txt":`prompt: Name something you'd see at Picnic Day
category: campus
source: https://localwiki.org/davis/Picnic_Day

[10] Doxie Derby = Wiener dog races; Dachshund racing; Dachshund race; Weiner dogs; Dachshunds | The Parade = Parade | Cows = Cow
[15] Battle of the Bands = Band battle | Cow milking = Milking a cow
[30] Fashion Show | Chemistry Magic Show = Chemistry show; Magic show | Band-uh = Marching band; Cal Aggie Marching Band; The Band | Double-decker buses = Double decker; Double decker bus; Unitrans bus | Animals = Animal exhibits; Petting zoo | Alumni
[60] Tractors = Tractor | Horses = Equestrian show; Horse show; Equestrian demonstrations | Sheepdog trials = Sheep dogs; Sheepdogs; Sheep dog trials | Frisbee dogs = Frisbee dog; Dog frisbee | Floats = Parade floats | Insects = Bugs; Bohart Museum; Cockroach races; Roach races; Maggot art | Police = Cops
[85] Parade Marshal = Parade marshals | Fistulated cow = Cow with a hole; Cow with a window | Marching Lumberjacks = Humboldt marching band | Honor Guard
[100] The Geep = Geep; Goat-sheep chimera
`,"../../prompts/residence-halls.txt":`prompt: Name a UC Davis residence hall
category: campus
drop: hall
source: https://housing.ucdavis.edu/residence-halls/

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

[10] In-N-Out = In and Out; In N Out Burger | Woodstock's Pizza = Woodstocks | Taqueria Guadalajara = Guads; Guad's; Guadalajara | Chipotle | Raising Cane's = Cane's
[15] Burgers and Brew = Burgers & Brew | Crepeville | Dos Coyotes | Sam's Mediterranean = Sams
[30] Ali Baba | Thai Canteen | Sophia's Thai Kitchen = Sophia's Thai; Sophias | Taste of Thai | Open Rice Kitchen = Open Rice | Davis Noodle City = Noodle City | Four Seasons Gourmet = Four Seasons | Ike's = Ike's Place; Ike's Love and Sandwiches | Mikuni = Mikunis | Zen Toro | Nami Sushi = Nami | Blaze Pizza = Blaze | Wingstop | Panda Express | McDonald's = McDs; Mickey D's | Taco Bell | Jack in the Box | Burger King | Carl's Jr | KFC | Subway | Panera Bread = Panera | Black Bear Diner | IHOP | Halal Guys = The Halal Guys | Shah's Halal = Shahs; Shah's Halal Food | Old Teahouse | Domino's | Little Caesars | Round Table Pizza = Round Table | Papa Murphy's | Jack's Urban Eats = Jacks | Ohana Hawaiian BBQ = Ohana | Raja's = Rajas; Raja's Tandoor | Yeti Restaurant = Yeti | Red 88 Noodle Bar = Red 88 | Mountain Mike's = Mountain Mikes Pizza | Applebee's | Del Taco | Nick the Greek | Sit Lo Saigon | Sudwerk = Sudwerk Brewing; The Dock | Bistro 33 | The Melt | Davis Sushi | Pluto's | The Gunrock = Gunrock Pub | Coffee House = CoHo | Wendy's | Denny's | The Graduate = The Grad; Grad | de Vere's Irish Pub = de Vere's; Devere's | Habit Burger = The Habit; Habit Burger Grill | Firehouse Subs = Firehouse | Dining Commons = The DC; DC; Segundo DC; Tercero DC; Cuarto DC; Segundo Dining Commons; Tercero Dining Commons; Cuarto Dining Commons
[60] Beach Hut Deli = Beach Hut | Cafe Bernardo = Bernardo | Davis Sushi Buffet = Sushi Buffet | I Love Sushi | Jusco | Kathmandu Kitchen = Kathmandu | Preethi Indian Cuisine = Preethi | The Dumpling House = Dumpling House | Ding How | Hunan = Hunan Style | My Burma = Burma Eat | Manna Korean BBQ = Manna | Thai Nakorn | Pho King IV = Pho King; Pho King 4 | Paesanos | Osteria Fasulo = Fasulo | Village Pizza & Grill = Village Pizza | Village Bakery | Original Steve's = Steve's Pizza; Steves | Uncle Vito's = Uncle Vitos Slice of NY | Lamppost Pizza = Lamppost | Pizza Guys | Symposium | Chuy's Taqueria = Chuys | Taqueria Davis | Tres Hermanas | El Toro Bravo | El Burrito = Taqueria El Burrito | La Piñata = Davis's Piñata Mexican Grill; Piñata Grill | Mustard Seed | Seasons | Hot Dogger = The Hot Dogger | Mr. Pickle's = Mr Pickles Sandwich Shop | Togo's | Zia's Delicatessen = Zia's | Froggy's | Tommy J's | Yakitori Yuchan = Yuchan | Delta of Venus | G Street WunderBar = Wunderbar | Pizza and Pints | Davis Tasty Kitchen = Tasty Kitchen | Wok of Flame | Dah Bao | Yang Kee Dumpling | Bruxie | Huku Bistro | Fuji Sushi Boat & Buffet = Fuji Sushi; Sushi Boat | Silver Dragon | Shanghai Town | Caffe Italia = Cafe Italia | Redrum Burger = Murder Burger | Crepe Bistro | Bull 'N Mouth = Bull and Mouth | KetMoRee | Make Fish | University of Beer | Latitude | Dickey's BBQ Pit = Dickey's; Dickey's Barbecue | Pita Pit | Jimboy's Tacos = Jimboy's | Rubio's | Baja Fresh = Baja Fresh Mexican Grill | Boston Market | Bakers Square | Hot Italian | Little Prague | Chickpeas | Cindy's | Hometown Taiwanese Kitchen = Hometown Taiwanese; Hometown | Namaste Nepal | Thai Recipes | Krush Burger = Krush
[85] 3rd and U Cafe = 3rd & U; Third and U | Cenario's Pizza = Cenarios | D St Steakhouse = D Street Steakhouse | Farmer's Kitchen Cafe = Farmers Kitchen | Foothill Grill | Good Friends Hawaiian Poke = Good Friends | Kim's Mart | Ramen Hook | Three Ladies Cafe = Three Ladies | Wildhorse Grill | Zuma Poke = Zuma Poke and Lush Ice | Fushion Fresh Cafe = Fusion Fresh | Oshio Cafe | El Patio | Old City Hall = City Hall Tavern | Spokes Grill
[100] Plainfield Station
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

[10] Chi Omega = Chi O | Delta Delta Delta = Tri Delt; Tri Delta; Tridelt | Kappa Kappa Gamma = Kappa; KKG
[15] Alpha Phi | Pi Beta Phi = Pi Phi | Delta Gamma = DG
[30] Alpha Chi Omega = AXO; Alpha Chi | Kappa Alpha Theta = Theta | Alpha Kappa Alpha = AKA | Delta Sigma Theta
[60] alpha Kappa Delta Phi = aKDPhi; Alpha Kappa Delta Phi | Chi Delta Theta | Sigma Alpha Epsilon Pi | Alpha Delta Chi | Sigma Gamma Rho | Lambda Theta Alpha | Lambda Theta Nu | Sigma Alpha | Kappa Gamma Delta | Sigma Omicron Pi | Lambda Sigma Gamma | Kappa Psi Epsilon | Delta Phi Omega
[85] Alpha Zeta Tau | Delta Xi Phi | Delta Omicron Chi | Epsilon Alpha Sigma | Lambda Omicron Xi | Lambda Sigma Epsilon | Lambda Delta Lambda | Sigma Alpha Zeta | Sigma Lambda Gamma | Sigma Pi Alpha
[100] Omega Xi Phi
`,"../../prompts/state-symbols.txt":`prompt: Name an official California state symbol
category: california
drop: california, state
source: https://en.wikipedia.org/wiki/List_of_California_state_symbols
note: Animals, plants, rocks, a dance, a fabric. Just the thing itself.

[10] Golden poppy = Poppy; California poppy; Poppies | Grizzly bear = Bear; California grizzly bear; Grizzly; Brown bear | Redwood = Redwood tree; Coast redwood; Sequoia; Giant sequoia; Redwoods
[15] Gold | California quail = Quail; Valley quail | Bear Flag = Flag; The flag | Avocado
[30] Eureka | Surfing | Blue and gold = Blue & gold | Almond = Almonds | Golden trout = Trout | Garibaldi | Great Seal = Seal; State seal | Golden State = The Golden State | Dungeness crab = Crab | Banana slug = Slug | Artichoke
[60] Gray whale = Grey whale; Whale | Saber-toothed cat = Sabertooth; Smilodon; Saber tooth tiger; Sabertooth tiger | Dogface butterfly = Butterfly | Desert tortoise = Tortoise | Leatherback sea turtle = Sea turtle; Leatherback; Turtle | Walnut = Walnuts | Pistachio = Pistachios | Denim = Jeans | Square dance = Square dancing | West Coast Swing = Swing; Swing dancing | Red-legged frog = Frog | Serpentine | Bodie | I Love You, California | Black abalone = Abalone
[85] Pecan = Pecans | Benitoite | Purple needlegrass = Needlegrass | Calico | Pallid bat = Bat | Golden chanterelle = Chanterelle; Mushroom | Giant garter snake = Garter snake; Snake | Bigberry manzanita = Manzanita | Augustynolophus = Dinosaur; Duck-billed dinosaur | San Joaquin soil = San Joaquin; Soil; Dirt | Pasadena Playhouse | State tartan = Tartan | Californian = The Californian; Tall ship | Ramona Pageant | State Military Museum = Military Museum
[100] Lace lichen = Lichen
`,"../../prompts/street-artists.txt":`prompt: Name an artist with a street in Davis
category: streets
drop: street, place, drive, court, avenue, terrace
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
[15] Yale | Princeton
[30] Cornell | Columbia | Notre Dame | Duke | Georgetown | Dartmouth | Loyola
[60] Purdue | Tulane | Vassar | Wake Forest | Villanova | Rutgers | Syracuse | Pepperdine | Pomona | Scripps | Mills | Claremont | Clemson | Temple | Radcliffe | Wellesley | Amherst | Tufts | Oxford
[85] Colby | Colgate | Drexel | Fordham | Gonzaga | Lehigh | Bucknell | Lafayette | Regis | Rockwell | Chapman | Antioch | Denison | Auburn | Drake | Albany
[100] Grinnell = Grinnel
`,"../../prompts/street-tolkien.txt":`prompt: Name a Davis street straight out of The Lord of the Rings
category: streets
drop: lane, road, street
source: https://www.openstreetmap.org/copyright
note: They're all in Village Homes. Yes, really.

[10] Rivendell Lane | Shire Lane = The Shire
[30] Bree Lane | Oakenshield Road
[60] Evenstar Lane | Elendil Lane | Goldberry Lane
[85] Bucklebury Road | Westernesse Road | Overhill Lane = Overhill
[100] Bombadil Lane = Tom Bombadil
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
`,"../../prompts/wine-grapes.txt":`prompt: Name a grape used to make wine
category: outdoors
source: https://en.wikipedia.org/wiki/List_of_grape_varieties

[10] Cabernet Sauvignon = Cabernet; Cab; Cab Sauv | Chardonnay = Chard | Pinot Noir | Merlot
[15] Sauvignon Blanc = Sauv Blanc | Pinot Grigio = Pinot Gris | Riesling | Zinfandel = Zin; Primitivo
[30] Syrah = Shiraz | Malbec | Muscat = Moscato | Sangiovese | Tempranillo | Concord | Grenache = Garnacha | Chenin Blanc | Cabernet Franc = Cab Franc | Petite Sirah = Petite Syrah; Durif | Viognier | Nebbiolo | Thompson Seedless = Sultana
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
`).entries()){let t=a.trim(),o=t=>{throw Error(`prompts/${e}.txt:${i+1}: ${t}`)};if(!t||t.startsWith(`#`))continue;let s=/^\[(\d+)\]\s*(.*)$/.exec(t);if(s){let e=Number(s[1]),t=w.find(t=>t.points===e)??o(`no tier is worth ${e}`);for(let e of s[2].split(`|`)){let[n=``,i=``]=e.split(` = `).map(e=>e.trim());n||o(`empty answer (stray "|"?)`),r.push({name:n,points:t.points,aliases:i.split(`;`).map(e=>e.trim()).filter(Boolean)})}continue}let c=/^([a-z]+):\s*(.*)$/.exec(t);c?n[c[1]]=c[2]:o(`can't read "${t}"`)}for(let t of[`prompt`,`category`,`source`])if(!n[t])throw Error(`prompts/${e}.txt: missing "${t}:"`);return{id:e,text:n.prompt,category:n.category,source:n.source,note:n.note??``,drop:ct(n.drop),generic:ct(n.generic),answers:r}}(n,t)]})),ut=[[`residence-halls`,`restaurants`,`majors`,`unitrans-lines`,`street-tolkien`,`picnic-day`,`alumni-artists`],[`campus-food`,`streets`,`wine-grapes`,`minors`,`chancellors`,`nearby-towns`,`arboretum-animals`],[`campus-halls`,`cafes-dessert`,`cattle`,`subject-codes`,`uc-campuses`,`street-birds`,`ncaa-sports`],[`bike-parts`,`apartments`,`eggheads`,`languages`,`capitol-corridor`,`alumni-athletes`,`street-artists`],[`campus-spots`,`parks`,`colleges`,`arboretum-gardens`,`sororities`,`phds`,`street-colleges`],[`k12-schools`,`fraternities`,`engineering-majors`,`yolo-neighbors`,`sister-cities`,`alumni-public`,`studies-majors`],[`grocery-stores`,`national-parks`,`beef-cuts`,`asucd-units`,`missions`,`hotels`,`state-symbols`],[`bike-shops`,`bart-stations`,`davis-festivals`,`governors`,`csu-campuses`,`museums`,`interstate-80`]];function O(e){return new Intl.DateTimeFormat(`en-CA`,{timeZone:`America/Los_Angeles`,year:`numeric`,month:`2-digit`,day:`2-digit`}).format(e)}function k(e){let t=(Date.parse(O(e))-Date.parse(`2026-12-24`))/864e5;return Math.max(1,Math.round(t)+1)}function dt(e,t=ut){return t[(e-1)%t.length]}var A=`moollion.ride`,j=`moollion.stats`;function en(e,t){try{return JSON.parse(e.getItem(t)??`null`)}catch{return null}}function tn(e,t,n){try{e.setItem(t,JSON.stringify(n))}catch{}}var M=e=>en(e,j)??{played:0,best:0,streak:0,lastRide:0},N=e=>e.reduce((e,t)=>e+t.points,0),nn=(e,t)=>e.lastRide>=t-1?e.streak:0,P=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),F=(e,t,n)=>e+(t-e)*n,I=(e,t)=>(e%t+t)%t,rn=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function L(e,t){let n=Math.round(t*2)/2,r=0;for(;r<e.length-2&&n>e[r+1][0];)r++;let[i,a]=e[r],[o,s]=e[r+1],c=P((n-i)/(o-i)),l=rn(a),u=rn(s);return`rgb(${l.map((e,t)=>Math.round(F(e,u[t],c))).join(`,`)})`}var an=[0,18,42,58,70],on=[[`#4a86c6`,`#2f7ccb`,`#4d6bb4`,`#33306f`,`#15173f`],[`#68a0d3`,`#4b97d9`,`#7b80bd`,`#573a7c`,`#252a5e`],[`#8fbbdc`,`#73b1e3`,`#b48fb4`,`#8f4380`,`#443272`],[`#b9d3da`,`#9dcbea`,`#e39f92`,`#cb5570`,`#743f78`],[`#e6dfc0`,`#c5e2ec`,`#f8bd78`,`#ee8159`,`#b4546c`],[`#ffe0a0`,`#e4f1e4`,`#ffdb8c`,`#ffb95e`,`#ef8759`]].map(e=>e.map((e,t)=>[an[t],e])),sn=[[0,`#93b0cc`],[12,`#7296b4`],[22,`#7f9a8a`],[42,`#8a739c`],[58,`#603b74`],[70,`#322c5c`]],cn=[[0,`#8bb06c`],[10,`#9fb25c`],[18,`#d3ac52`],[34,`#cc9c4b`],[48,`#94934e`],[58,`#6d5a5c`],[70,`#3a355c`]],ln=[[0,`#a5c37a`],[10,`#bcc46a`],[18,`#e8c469`],[34,`#e6b45c`],[48,`#b9a655`],[58,`#a06f5e`],[70,`#5b4a72`]],un=[[0,`#74ab4c`],[6,`#86ac48`],[14,`#a3a849`],[20,`#d6ac50`],[32,`#b39a47`],[46,`#7ba048`],[64,`#75984c`],[66,`#dcbc80`],[70,`#e6cb92`]],dn=[[0,`#568e42`],[6,`#668f3c`],[14,`#828a3b`],[20,`#b88b3f`],[32,`#8f7c39`],[46,`#5a8340`],[64,`#577a40`],[66,`#bf9a64`],[70,`#c9a873`]],er=[[0,`#fff6e6`],[18,`#ffffff`],[36,`#fff0d8`],[50,`#f2bfa6`],[60,`#b98aa6`],[70,`#8580b8`]],tr=[14,16,17,21,24,23,25,29,33,34,32,29,30,27,23,22,19,20,24,27,31,30,34,38,37,33,31,27,26,22,19,20,17,15,18,22,21,25,28,27,24,20,17,16,13,12],nr=[8,9,12,15,17,18,18,17,14,11,9,8,8,10,13,17,20,22,23,22,20,16,12,10,9,11,14,15,15,13,10,8,7,7,9,12,14,15,14,12,9,7],R=[2,2,2,2,2,3,3,4,6,10,12,8,6,5,7,11,12,7,4,5,9,10,6,4,6,7,4,3,5,7,6,7,5,4,2,0],rr=[[7,9],[23,31],[41,14],[58,44],[66,6],[83,25],[97,52],[112,12],[131,37],[146,20],[163,8],[171,47],[190,28],[208,15],[221,40],[239,7],[252,24],[268,50],[281,17],[299,34],[314,10],[330,43],[347,22],[361,5],[378,36],[395,18]],ir=[0,2,1,0,1,2,2,0,1,1,2,0,2,1,0,0,2,1,2,0,1,0,2],ar=e=>ir[I(e,ir.length)],z=64,B=26,V=15,or=72.9,sr=[[-1.1,p],[2,r],[3.05,n,3],[12.9,oe],[20.4,se,18],[33.9,le],[53.2,ue],[or,de]],cr=[[4.4,`PLAINFIELD`],[11.7,`WINTERS`],[19.1,`MONTICELLO DAM`],[25.6,`LAKE BERRYESSA`],[32.9,`NAPA`],[43,`SONOMA`],[52.2,`PETALUMA`],[59,`TWO ROCK`],[66.5,`TOMALES`],[71,`PACIFIC OCEAN`]].map(([e,t])=>[e,function(e){let t=S(e,`w`),n=t.width+10,[r,i]=o(n,34),a=(e,t,n,r,a)=>{i.fillStyle=y[e],i.fillRect(t,n,r,a)};for(let e of[5,n-8])a(`k`,e,14,3,20),a(`g`,e+1,14,1,20);return a(`k`,1,0,n-2,15),a(`k`,0,1,n,13),a(`w`,1,1,n-2,13),a(`n`,2,2,n-4,11),a(`N`,2,12,n-4,1),i.drawImage(t,5,5),r}(t)]),lr=class{canvas;unit=3;mood=`calm`;onMile=null;screen;world;pen;copy;copyPen;w=0;h=0;ground=0;mile=0;from=0;to=0;t0=0;ms=0;frame=0;beat=-1;moodAt=0;onArrive=null;calm=matchMedia(`(prefers-reduced-motion: reduce)`);constructor(e){this.canvas=e,this.screen=e.getContext(`2d`),new ResizeObserver(()=>this.resize()).observe(e.parentElement),document.addEventListener(`visibilitychange`,()=>{document.hidden||this.wake()}),this.resize()}place(e){this.mile=this.from=this.to=e,this.ms=0,this.beat=-1,this.settle(),this.onMile?.(e),this.wake()}ride(e){if(this.settle(),this.calm.matches||document.hidden||Math.abs(e-this.mile)<.01)return this.place(e),Promise.resolve();this.from=this.mile,this.to=e,this.t0=performance.now(),this.ms=900+Math.abs(e-this.mile)*210;let t=new Promise(e=>{this.onArrive=e});return setTimeout(()=>{this.to===e&&this.ms&&this.place(e)},this.ms+400),this.wake(),t}settle(){this.moodAt=performance.now();let e=this.onArrive;this.onArrive=null,e?.()}wake(){this.frame||=requestAnimationFrame(this.tick)}resize(){let{clientWidth:e,clientHeight:t}=this.canvas.parentElement;e&&t&&(this.unit=P(Math.round(Math.min(e/280,t/215)),2,7),this.w=Math.ceil(e/this.unit),this.h=Math.ceil(t/this.unit),this.canvas.width=this.w,this.canvas.height=this.h,this.canvas.style.width=`${this.w*this.unit}px`,this.canvas.style.height=`${this.h*this.unit}px`,document.documentElement.style.setProperty(`--px`,`${this.unit}px`),[this.world,this.pen]=o(this.w,this.h),[this.copy,this.copyPen]=o(this.w,this.h),this.ground=this.h-B-V,this.draw(performance.now()))}tick=e=>{this.frame=0;let t=this.ms>0;if(t){let t=P((e-this.t0)/this.ms);this.mile=F(this.from,this.to,t<.5?2*t*t:1-(2-2*t)**2/2),this.onMile?.(this.mile),t>=1&&(this.ms=0,this.settle())}let n=Math.floor(e/90);(t||n!==this.beat)&&(this.beat=n,this.draw(e)),document.hidden||!this.ms&&this.calm.matches||this.wake()};box(e,t,n,r,i){this.pen.fillStyle=e,this.pen.fillRect(Math.round(t),Math.round(n),Math.round(r),Math.round(i))}get cowX(){return Math.round(this.w*(this.w<240?.3:.165))}x(e){return this.cowX+Math.round(e*z)-Math.round(this.mile*z)}stand(e,t,n){t>-e.width&&t<this.w+e.width&&this.pen.drawImage(e,Math.round(t-e.width/2),Math.round(n-e.height))}draw(e){let{screen:t,w:n,h:r,ground:i,mile:a}=this,o=i-26,s=this.calm.matches?0:e;this.pen.clearRect(0,0,n,r),this.skyline(tr,o,.09,F(.2,1,P((a-2)/16))*(a>56?F(1,.35,(a-56)/14):1),sn,null),this.skyline(nr,o,.28,F(.15,1,P((a-7)/9))*(a>60?F(1,.3,(a-60)/10):1),cn,ln),this.sea(o,s),this.box(L(un,a),0,o,n,i-o),this.box(L(dn,a),0,i-3,n,3),this.roadside(o,s),this.road(),this.shade(),this.sky(o,s),t.drawImage(this.world,0,0),this.lamps(s),this.rider(e),this.strip()}sky(e,t){let{screen:n,w:r,mile:i}=this,a=Math.ceil(e/on.length);if(on.forEach((e,t)=>{let o=t*a;if(n.fillStyle=L(e,i),n.fillRect(0,o,r,a+1),t){for(let e=0;e<r;e+=2)n.fillRect(e,o-1,1,1);for(let e=1;e<r;e+=4)n.fillRect(e,o-2,1,1);for(let e=3;e<r;e+=8)n.fillRect(e,o-4,1,1)}}),i>54){n.fillStyle=y.w;let e=Math.floor(P((i-54)/12)*rr.length);rr.slice(0,e).forEach(([e,i],a)=>{Math.floor(t/700+a*1.7)%9&&n.fillRect(I(e,r),i,1,1)})}let o=Math.round(r*.79),s=Math.round(e-F(66,2,P((i-10)/60))+(i<10?10-i:0)),c=(e,t)=>{n.fillStyle=t;for(let t=-e;t<=e;t++){let r=Math.round(Math.sqrt((e+.4)**2-t*t));n.fillRect(o-r,s+t,r*2+1,1)}},l=i>40?13:10;c(l,i>50?`#ff9f4f`:`#ffd257`),c(l-2,i>50?`#ffc36a`:`#ffedae`),[[30,.2,0],[150,.33,1],[260,.26,1],[390,.12,0]].forEach(([a,o,s])=>{let c=ie[s],l=r+220,u=Math.round(I(a-i*7-t/1400,l))-60;n.globalAlpha=i>56?.35:1,n.drawImage(c,u,Math.round(e*(.52+o))),n.globalAlpha=1})}skyline(e,t,n,r,i,a){let{w:o,mile:s}=this,c=Math.round(s*z*n),l=L(i,s),u=a&&L(a,s),d=0;for(let n=-1;n<o;n++){let i=I(n+c,e.length*6),a=Math.floor(i/6),o=Math.round(F(e[a],e[(a+1)%e.length],i%6/6)*r);n>=0&&(this.box(l,n,t-o,1,o),u&&this.box(u,n,t-o,1,o>=d?3:1)),d=o}}sea(e,t){let n=Math.max(0,this.x(67.6)),{w:r}=this;if(n>=r)return;this.pen.clearRect(n+14,0,r,e),this.pen.clearRect(n+6,0,r,e-14),this.pen.clearRect(n,0,r,e-22),this.box(`#39548f`,n,e-9,r-n,9),this.box(`#5d7fb5`,n,e-9,r-n,1);let i=Math.floor(t/500)%3;for(let[t,a,o]of[[8,2,12],[34,5,18],[66,3,9],[90,6,15],[118,2,14],[150,5,20],[186,3,11],[214,6,16]])n+t+o<r&&this.box(`#ffd79a`,n+t+i,e-9+a,o,1)}roadside(e,t){let{w:n,mile:r,ground:i}=this,a=Math.floor((r*z-this.cowX)/11)-4,o=a+Math.ceil(n/11)+8,s=e+8,c=i-1;if(Math.abs(r-27.4)<9){let t=this.x(26.2);for(let[n,r,i]of[[26,1,1],[14,2,1],[7,3,2],[2,5,3],[0,8,5],[4,13,2],[10,15,1],[22,16,1]])this.box(`#3f78b8`,t+n,e+r,170-n*2+(r>7?5:0),i);this.box(`#6aa3d6`,t+30,e+2,60,1),this.box(`#6aa3d6`,t+104,e+2,28,1);for(let[n,r,i]of[[14,6,16],[30,12,10],[122,5,18],[140,11,14]])this.box(`#8dc0e6`,t+n,e+r,i,1);this.pen.drawImage(ce,t+66,e+4)}let l=[],u=(e,t,n)=>l.push([n,()=>this.stand(e,t,n)]);for(let e=a;e<=o;e++){let n=e*11/z,r=this.x(0)+e*11,i=ar(e);n<3.5?I(e,5)===0?u(i===1?m:p,r,s+i):i===2&&u(te,r,c-6):n<6.8?u(g[+(i===1)],r,c-(I(e,2)?6:0)):n<11?(u(_,r,c),u(_,r+5,c-9)):n<18?I(e,2)===0&&(u(h,r,s+1),u(h,r+9,c-1)):n>26&&n<29.1?i===1&&u(v,r,c):n<31.6?I(e,9)===2?u(p,r,s+i):i&&u(v,r,c-i*5):n<47?I(e,2)===0&&(u(ee,r,c),u(ee,r+7,c-10)):n<66?n>51.4&&n<55&&I(e,2)?u(re[(i+Math.floor(t/900))%2],r,c-i*2):I(e,7)===3?u(ne[+!i],r,s+4+i):i===1&&u(te,r,c-3):i&&u(v,r,c-i*4)}l.sort((e,t)=>e[0]-t[0]).forEach(([,e])=>e());for(let[e,t,n=0]of[...sr,...cr])this.stand(t,this.x(e),i+1-n)}road(){let{w:e,ground:t,mile:n}=this,r=Math.round(n*z);this.box(`#4a4760`,0,t,e,V),this.box(`#6b6880`,0,t,e,1),this.box(`#393650`,0,t+V-3,e,3);for(let n=-I(r,26);n<e;n+=26)this.box(`#f1e6cf`,n,t+3,14,1)}shade(){let{pen:e,copyPen:t,w:n,h:r}=this;t.globalCompositeOperation=`copy`,t.drawImage(this.world,0,0),e.globalCompositeOperation=`multiply`,e.fillStyle=L(er,this.mile),e.fillRect(0,0,n,r),e.globalCompositeOperation=`destination-in`,e.drawImage(this.copy,0,0),e.globalCompositeOperation=`source-over`}lamps(e){if(this.mile<48)return;let{screen:t,ground:n}=this,r=this.x(or)-15,i=n+1-de.height;t.fillStyle=y.a,t.fillRect(r+9,i+7,5,8),t.fillRect(r+15,i+7,6,8),Math.floor(e/1600)%2&&(t.globalAlpha=.35,t.fillRect(r-60,i+8,69,2),t.fillRect(r-60,i+10,50,3),t.fillRect(r-60,i+13,26,1),t.globalAlpha=1),t.fillStyle=y.a,t.fillRect(this.x(53.2)-33+22,n+1-ue.height+9,6,5)}rider(e){let{screen:t,ground:n}=this,r=this.ms>0,i=this.calm.matches,a=e-this.moodAt,o=r?Math.floor(e/85)%4:0,c=i?0:r?o%2:Math.floor(e/560)%2,l=this.mood===`jackpot`&&!i&&!r&&a<4e3?[0,4,7,8,7,4,0,0][Math.floor(e/90)%8]:0,u=this.mood===`flat`&&!r,f=this.cowX-s.x,p=n+10-s.h;t.globalAlpha=.28,t.fillStyle=y.k,t.fillRect(f+8,n+9,46,2),t.fillRect(f+12,n+11,38,1),t.globalAlpha=1,t.drawImage(d({step:o,bob:c,flat:u,blink:u||!i&&e%4100<140,tail:i?0:Math.floor(e/420)%2}),f,p-l),l&&[[2,6],[57,2],[62,24],[-6,30]].forEach(([n,r],i)=>{(Math.floor(e/90)+i*2)%8<5&&t.drawImage(ae,f+n,p+r-l)})}strip(){let{screen:e,w:t,h:n,mile:r}=this,i=n-B,a=t<240?10:16,o=t-a*2,s=n-11;e.fillStyle=y.k,e.fillRect(0,i,t,B),e.fillStyle=`#4a3f58`,e.fillRect(0,i,t,1);let c=a+Math.round(r/70*o);for(let t=0;t<=o;t++){let n=t/o*(R.length-1),r=Math.min(R.length-2,Math.floor(n)),i=Math.round(F(R[r],R[r+1],n-r)*.72)+1;e.fillStyle=a+t<=c?y.y:`#5b5070`,e.fillRect(a+t,s-i,1,i)}for(let{mile:t}of D){let n=a+Math.round(t/70*o);e.fillStyle=n<=c?y.h:`#8a7f9c`,e.fillRect(n,s+1,1,2)}let l=S(`DAVIS`,`#c8bccf`),u=S(`PACIFIC`,`#c8bccf`);e.drawImage(l,a,n-6),e.drawImage(u,t-a-u.width,n-6);let d=r/70*(R.length-1),p=Math.min(R.length-2,Math.floor(d));e.drawImage(f,P(c-4,1,t-10),s-9-Math.round(F(R[p],R[p+1],d-p)*.72))}};function H(e,t={},...n){let r=Object.assign(document.createElement(e),t);return r.append(...n.filter(e=>!!e)),r}var U=e=>document.getElementById(e),ur=U(`app`),W=U(`hud`),dr=U(`live`),G=new lr(U(`scene`)),ei=(e,t)=>`${e} ${t}${e===1?``:`s`}`,K=e=>E(e).toFixed(1),q,J=!1,Y,ti=e=>dt(e.number).map(e=>lt.get(e)),ni=()=>{J||((e,t)=>tn(e,A,t))(localStorage,q)},ri=e=>{dr.textContent=e};function X(e,...t){clearInterval(Y),document.body.dataset.screen=e,G.mood=`calm`,ur.replaceChildren(H(`section`,{className:`screen ${e}`},...t)),scrollTo(0,0)}var Z=H(`b`),ii=H(`b`);function ai(){return H(`div`,{className:`pips`,role:`img`,ariaLabel:`${q.results.length} of 7 answered`},...Array.from({length:7},(e,t)=>{let n=q.results[t],r=H(`i`);return n?.points&&(r.style.background=T(n.points).color),r.className=n?n.points?`done`:`missed`:t===q.results.length?`now`:``,r}))}function oi(){W.hidden=!1,W.replaceChildren(H(`div`,{className:`gauge`},H(`span`,{},`Miles`),Z),ai(),H(`div`,{className:`gauge`},H(`span`,{},`Points`),ii))}function si(){if(J=!1,(q=function(e,t){let n=en(e,A);return n?.number===t&&Array.isArray(n.results)?n:{number:t,results:[],deadline:null}}(localStorage,k(new Date))).results.length>=7)return $();W.hidden=!0;let e=nn(M(localStorage),q.number),t=q.results.length>0||q.deadline!==null,n=function(){let e=H(`dialog`,{className:`how`,ariaLabel:`How to play`});return e.append(H(`h2`,{tabIndex:-1,autofocus:!0},`How to play`),H(`p`,{},`Name one thing that fits, within 25 seconds. Wrong guesses are free, but your first right answer locks in.`),H(`p`,{},`Rarer answers score more, and points become miles. A perfect 700 gets her all 70 miles to the Pacific, as the cow flies.`),H(`ul`,{className:`tiers`},...w.map(e=>{let t=H(`b`,{},String(e.points));return t.style.background=e.color,H(`li`,{},t,H(`span`,{},e.name),H(`small`,{},e.blurb))})),H(`p`,{},`Everyone gets the same seven. New ride at midnight, Davis time.`),H(`button`,{className:`go`,onclick:()=>e.close()},`Got it`),ci()),e.onclick=t=>{let n=e.getBoundingClientRect();(t.clientY<n.top||t.clientY>n.bottom||t.clientX<n.left||t.clientX>n.right)&&e.close()},e}(),r=new Date().toLocaleDateString(`en-US`,{timeZone:`America/Los_Angeles`,weekday:`long`,month:`long`,day:`numeric`});X(`home`,H(`h1`,{ariaLabel:`Moollion`},function(){let e=(e,t)=>[[`w`,e+4,t,9,21],[`w`,e+2,t+1,13,19],[`w`,e+1,t+3,15,15],[`w`,e,t+5,17,11]],t=(e,t)=>[[`w`,e,t,7,21],[`w`,e,t+15,13,6]],n=b(147,32,[[`w`,2,3,7,21],[`w`,17,3,7,21],[`w`,7,5,3,9],[`w`,9,8,3,9],[`w`,11,10,4,9],[`w`,14,8,3,9],[`w`,16,5,3,9],...e(27,3),...e(46,4),...t(67,2),...t(81,3),[`w`,95,10,8,14],[`w`,94,10,3,3],...e(105,3),[`w`,124,4,7,21],[`w`,140,4,7,21],[`w`,131,5,2,9],[`w`,133,8,2,9],[`w`,135,11,2,9],[`w`,137,14,3,9]]),r=n.getContext(`2d`),i=(e,t,n,i)=>r.clearRect(e,t,n,i);for(let[e,t]of[[27,3],[46,4],[105,3]])i(e+6,t+5,5,11),i(e+5,t+7,7,7);r.globalCompositeOperation=`source-atop`,(e=>{r.fillStyle=y.b;for(let t of e)r.fillRect(...t)})([[2,4,4,5],[2,5,6,3],[19,14,5,6],[18,16,6,3],[11,12,3,3],[35,3,7,3],[37,5,7,4],[39,8,5,2],[27,14,5,4],[28,17,6,3],[46,7,5,6],[47,6,5,3],[55,19,6,5],[58,17,5,4],[70,6,4,5],[69,8,5,5],[73,19,6,4],[81,13,4,6],[81,15,6,3],[85,3,3,4],[99,14,4,6],[97,16,6,3],[107,5,6,3],[105,8,5,4],[116,15,6,4],[114,18,6,3],[124,17,5,5],[124,19,7,3],[142,4,5,6],[140,6,6,3],[133,11,3,4]]),r.fillStyle=y.s;for(let[e,t]of[[2,7],[17,7],[67,12],[81,12],[95,8],[124,7],[140,7]])r.fillRect(e,e===67?22:e>=124?24:23,t,1);r.globalCompositeOperation=`source-over`;for(let[e,t,n,i,a]of[[`Y`,97,1,4,1],[`y`,96,2,6,3],[`y`,95,4,8,3],[`h`,96,2,2,4],[`Y`,94,7,10,1]])r.fillStyle=y[e],r.fillRect(t,n,i,a);let[s,c]=o(153,34),[l,u]=o(153,34);u.drawImage(n,2,2);let d=(e,t,n)=>{let[r,i]=o(153,34);return i.drawImage(l,t,n),i.globalCompositeOperation=`source-in`,i.fillStyle=y[e],i.fillRect(0,0,153,34),r},[f,p]=o(153,34);return p.drawImage(d(`R`,0,4),0,0),p.drawImage(d(`r`,0,3),0,0),p.drawImage(d(`r`,0,2),0,0),p.drawImage(d(`k`,0,1),0,0),p.drawImage(a(l),0,0),c.drawImage(a(f),0,0),s}()),H(`p`,{className:`tag`},`The daily Davis ride`),H(`p`,{className:`pitch`},`Seven questions about Davis. The rarer your answer, the farther she rides.`),H(`button`,{className:`go big`,onclick:Q},t?`Keep riding`:`Start riding`),H(`div`,{className:`today`},H(`p`,{},`Ride #${q.number}, ${r}`),e>0&&H(`p`,{className:`streak`},`${ei(e,`day`)} in a row`),H(`button`,{className:`plain`,onclick:()=>n.showModal()},`How to play`)),n),G.place(E(N(q.results)))}function ci(){let e=(e,t)=>H(`a`,{href:e,target:`_blank`,rel:`noopener`},t);return H(`footer`,{},`An unofficial fan project, inspired by Krillion and not affiliated with it or with UC Davis. `,!1,`Places from `,e(`https://localwiki.org/davis/`,`the Davis LocalWiki`),`, streets © `,e(`https://www.openstreetmap.org/copyright`,`OpenStreetMap contributors`),`.`)}function Q(){let e=q.results.length,t=ti(q)[e],n=new rt(t);q.deadline??=Date.now()+25e3,ni(),oi();let r=null,i=``,a=H(`input`,{type:`text`,id:`guess`,autocomplete:`off`,spellcheck:!1,enterKeyHint:`go`,maxLength:80,placeholder:`Type an answer`});a.setAttribute(`autocapitalize`,`off`),a.setAttribute(`autocorrect`,`off`);let o=H(`div`,{className:`reply`,role:`status`}),s=[],c=H(`b`,{className:`clock`}),l=H(`div`,{className:`fuse`},H(`i`)),u=e=>{clearInterval(Y);let n=a.value.trim();!e&&n&&!s.includes(n)&&s.push(n),q.results.push({promptId:t.id,points:e?.points??0,answer:e?.name??null,...s.length&&{tried:s.slice(-6)}}),q.deadline=null,ni(),function(e,t){let n=t?T(t.points):null,r=q.results.length>=7,i=E(N(q.results)),a=i-E(t?.points??0),o=H(`button`,{className:`go big`,onclick:()=>r?$():Q()},r?`See how far you got`:`Next question`),s=H(`h2`,{className:t?.points===100?`jackpot`:``},n?.name??`Flat tire`);s.style.setProperty(`--tier`,n?.color??`#c3cad2`);let c=H(`p`,{className:`place`});oi(),X(`reveal`,H(`p`,{className:`asked`},e.text),s,H(`p`,{className:`answer`},t?.name??`You ran out of time.`),H(`p`,{className:`gain`},t?`+${t.points} points, ${K(t.points)} miles`:`No miles this time.`),n&&H(`p`,{className:`blurb`},n.blurb),o,c,li(e,q.results.at(-1).tried)),ri(t?`${t.name}. ${n.name}, ${t.points} points.`:`Time’s up. No points.`),G.mood=t?t.points===100?`jackpot`:`calm`:`flat`,G.ride(i).then(()=>{let e=at(i),t=ot(i);c.replaceChildren(...e.mile>a?[H(`b`,{},`Rolled past ${e.name}. `),e.fact]:t?[`${(t.mile-i).toFixed(1)} miles to ${t.name}.`]:[]),c.classList.add(`in`)}),setTimeout(()=>o.isConnected&&o.focus({preventScroll:!0}),450)}(t,e)},d=H(`form`,{className:`guess`,onsubmit:e=>{e.preventDefault();let t=a.value.trim();if(!t)return;if(r&&t===i)return u(r);let c=n.match(t);if(c.kind===`exact`)return u(c.answer);if(r=c.kind===`close`?c.answer:null,i=t,r){let e=r;o.replaceChildren(`Did you mean `,H(`button`,{type:`button`,className:`offer`,onclick:()=>u(e)},e.name),`? Tap it or press Enter again.`)}else s.includes(t)||s.push(t),o.replaceChildren(`Not on the list: `,...s.slice(-4).map(e=>H(`s`,{},e))),a.select(),d.classList.remove(`shake`),d.offsetWidth,d.classList.add(`shake`)}},H(`label`,{htmlFor:`guess`,className:`sr`},t.text),a,H(`button`,{className:`go`},`Go`));X(`ask`,H(`div`,{className:`sign`},H(`p`,{className:`exit`},`Question ${e+1} of 7`),H(`h2`,{},t.text),t.note&&H(`p`,{className:`note`},t.note)),H(`div`,{className:`timer`},c,l),d,o),G.place(E(N(q.results))),a.focus();let f=()=>{let e=Math.max(0,q.deadline-Date.now()),t=Math.ceil(e/1e3);if(c.textContent=String(t),l.style.setProperty(`--left`,String(t)),l.style.setProperty(`--seg`,`${(l.clientWidth-2*G.unit)/25}px`),l.parentElement.classList.toggle(`hurry`,t<=7),e>0)return;let r=n.match(a.value);u(r.kind===`none`?null:r.answer)};Y=setInterval(f,100),f()}function li(e,t=[]){return null}function $(){let e=N(q.results),t=st(E(e)),n=J?M(localStorage):function(e,t){let n=M(e);if(n.lastRide>=t.number)return n;let r={played:n.played+1,best:Math.max(n.best,N(t.results)),streak:n.lastRide===t.number-1?n.streak+1:1,lastRide:t.number};return tn(e,j,r),r}(localStorage,q);W.hidden=!0;let r=H(`button`,{className:`go big`},`Share your ride`);r.onclick=async()=>{let e=function(e,t,n){let r=N(t),i=E(r);return`Moollion #${e} 🚲
${t.map(e=>T(e.points)?.emoji??`⬛`).join(``)}
${r}/700 · ${i.toFixed(1)} mi · made it to ${st(i)}
${n}`}(q.number,q.results,location.origin+location.pathname);try{navigator.share&&matchMedia(`(pointer: coarse)`).matches?await navigator.share({text:e}):(await navigator.clipboard.writeText(e),r.textContent=`Copied. Go brag.`)}catch(t){if(t.name===`AbortError`)return;r.replaceWith(H(`textarea`,{className:`copy`,readOnly:!0,rows:4,value:e,onfocus:e=>e.target.select()}))}};let i=H(`b`),a=(e,t)=>H(`li`,{},typeof e==`string`?H(`b`,{},e):e,H(`span`,{},t)),o=H(`ul`,{className:`stats`},a(String(nn(n,q.number)),`day streak`),a(K(n.best),`best miles`),a(i,`to next ride`)),s=H(`p`,{className:`note`},`${e} of 700 points`);H(`section`,{className:`field`,ariaLabel:`Everyone’s rides`}),X(`results`,H(`div`,{className:`fold`},H(`div`,{className:`sign`},H(`p`,{className:`exit`},J?`Practice ride`:`Ride #${q.number}`),H(`h2`,{},K(e),H(`small`,{},` miles`)),H(`p`,{},e===700?`All the way to the Pacific!`:e===0?`Never left the bike circle.`:`Made it to ${t}.`),ai(),s),r,H(`div`,{className:`links`},H(`button`,{className:`plain`,onclick:()=>o.scrollIntoView({behavior:matchMedia(`(prefers-reduced-motion: reduce)`).matches?`auto`:`smooth`})},`Full results`),H(`button`,{className:`plain`,onclick:ui},`Practice`))),!1,o,H(`ol`,{className:`recap`},...ti(q).map((e,t)=>function(e,t){let n=T(t.points),r=H(`b`,{className:`chip`},String(t.points));r.style.background=n?.color??`#c3cad2`;let i=H(`details`,{},H(`summary`,{},`All ${e.answers.length} answers`));return i.addEventListener(`toggle`,()=>{i.append(...[...w].reverse().map(t=>{let n=e.answers.filter(e=>e.points===t.points).map(e=>e.name);return n.length?H(`p`,{},H(`b`,{},`${t.points} · ${t.name}`),H(`br`),n.join(`, `)):null}).filter(e=>e!==null),H(`p`,{},H(`a`,{href:e.source,target:`_blank`,rel:`noopener`},`Where this list came from`)))},{once:!0}),H(`li`,{},r,H(`div`,{},H(`span`,{className:`q`},e.text),H(`strong`,{},t.answer??`No answer`),li(e,t.tried),i))}(e,q.results[t]))),ci()),G.place(E(e));let c=()=>{if(!J&&k(new Date)!==q.number)return si();let e=Math.ceil(function(e){let t=O(e),n=e.getTime(),r=0,i=936e5;for(;i-r>500;){let e=(r+i)/2;O(new Date(n+e))===t?r=e:i=e}return i}(new Date)/6e4);i.textContent=e>=60?`${Math.floor(e/60)}h ${e%60}m`:`${e}m`};c(),Y=setInterval(c,15e3)}function ui(){J=!0,q={number:k(new Date),results:[],deadline:null},G.place(0),Q()}G.onMile=e=>{Z.textContent=e.toFixed(1),ii.textContent=String(Math.round(e*10))},si();