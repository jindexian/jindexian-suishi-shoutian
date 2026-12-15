(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Math.sqrt(3);function t(e){return`${e.q},${e.r}`}function n(e,t){return e.q===t.q&&e.r===t.r}function r(e,t){let n=e.q-t.q,r=e.r-t.r;return(Math.abs(n)+Math.abs(r)+Math.abs(n+r))/2}function i([e,t],n,r){let i=t-Math.floor(r/2);return{q:e-Math.floor(n/2)-Math.floor(i/2),r:i}}function a(t,n){return{x:n*e*(t.q+t.r/2),z:n*1.5*t.r}}function o(t,n,r){return s((e/3*t-n/3)/r,2/3*n/r)}function s(e,t){let n=e,r=t,i=-n-r,a=Math.round(n),o=Math.round(i),s=Math.round(r),c=Math.abs(a-n),l=Math.abs(o-i),u=Math.abs(s-r);return c>l&&c>u?a=-o-s:l>u?o=-a-s:s=-a-o,{q:a,r:s}}var c=+Math.sqrt(3),l=.15;function u(e){let{columns:n,rows:r}=e,a=e=>i(e,n,r),o=[],s={};for(let e=0;e<r;e+=1)for(let r=0;r<n;r+=1){let n=a([r,e]);o.push(n),s[t(n)]=`high`}let c=e.paths.map(e=>e.map(a)),l=new Map;for(let e of c)for(let n of e){let e=t(n);l.set(e,n),s[e]=`path`}let u={};for(let[n,r]of e.decor){let e=t(a(n));s[e]=`decor`,u[e]=r}return{cells:o,paths:c,pathCells:[...l.values()],slots:s,decor:u,entrances:c.map(e=>e[0]),farmhouse:c[0][c[0].length-1]}}function d(e,n){return e.slots[t(n)]??null}function f(e,n){return e.decor[t(n)]??null}var p={start:45,regenPerSecond:1.2,max:99,seasonalSkillCost:15,reinforcementCost:0,earlyBonusPerSecond:3,earlyCooldownCut:3},m={farmhouseHp:10,maxUnits:8,sellRefund:.5,meleeInterval:1,guardsPerSquad:2,guardRespawnSeconds:8,guardMarchSpeed:4.8},h={opening:{through:2,hpFactor:.85,speedFactor:.85},late:{from:4,eliteHpFactor:1.25,bossHpFactor:1.3}},g={waterSlowSeconds:1.5,wetSeconds:3.5,wetWheatBonus:.25,fastEnemySpeed:1.5},_={wheat:.24,water:.36},v=.1,y={triggerDelay:5,correctSlowRate:.2,correctSlowSeconds:5,enrageSpeedBoost:.1,enrageSeconds:5,enrageSummonCount:5},b={moist:{radiusFactor:1.3,wetSeconds:5},awaken:{leadSeconds:1.5,pierceFactor:1.25},rush:{bonusFactor:1.35},drought:{rateFactor:.88},frost:{reduction:.15,heavyLevel:2},snow:{speedFactor:.9,lightBelow:20,reduction:.2}},x={yushui:[`moist`],guyu:[`moist`],jingzhe:[`awaken`],qingming:[`awaken`],mangzhong:[`rush`],liqiu:[`rush`],xiaoshu:[`drought`],dashu:[`drought`],hanlu:[`frost`],shuangjiang:[`frost`],daxue:[`snow`],dahan:[`snow`]},{moist:S,awaken:C,rush:w,drought:T,frost:E,snow:D}=b,O=e=>`${Math.round(e*100)}%`,k={moist:{name:`润泽`,tip:`水田先浇湿，麦穗跟上打`,detail:`细雨润田，水田溅射半径增加 ${O(S.radiusFactor-1)}，湿润持续 ${S.wetSeconds} 秒。湿润时麦穗伤害提高 ${O(g.wetWheatBonus)}。`},awaken:{name:`蛰醒`,tip:`快虫早到，弯道放荆棘和草棚`,detail:`天气回暖，快虫提前 ${C.leadSeconds} 秒出动。荆棘对快虫的额外穿刺提高 ${O(C.pierceFactor-1)}，让守卫拦住它们。`},rush:{name:`抢时`,tip:`提前点虫穴，多赚灵气`,detail:`农忙抢时，提前迎战的灵气奖励增加 ${O(w.bonusFactor-1)}，总额四舍五入。灵气快满时先升级再迎战。`},drought:{name:`暑旱`,tip:`麦穗紧挨水田，防暑保攻速`,detail:`没有水田相邻的麦穗塔攻速降低 ${O(1-T.rateFactor)}。把水田建在共边格，或用守敬引渠暂时解除暑旱。`},frost:{name:`寒霜`,tip:`水田浇湿或升级麦穗破霜`,detail:`霜皮让普通攻击少打 ${O(E.reduction)}。水田湿润或 ${E.heavyLevel} 级以上麦穗重击能破除霜皮。开水车加快集火。`},snow:{name:`瑞雪`,tip:`虫走得慢，升级麦穗打精英`,detail:`积雪让害虫移速降低 ${O(1-D.speedFactor)}。精英受到低于 ${D.lightBelow} 点的普通攻击时减伤 ${O(D.reduction)}，破甲重击可穿透。`}};function A(e,t){return x[e.level.waves[e.wave].term.id]?.includes(t)??!1}function j(e,t){return x[t.term.id]?.includes(`awaken`)?t.spawns.map(t=>(e.enemies[t.type]?.speed??0)>=g.fastEnemySpeed?{...t,at:Math.max(0,t.at-C.leadSeconds)}:t).sort((e,t)=>e.at-t.at):t.spawns}function M(e,t){return e.units.some(e=>e.type===`paddy`&&r(e.cell,t.cell)===1)}function N(e,t){return t.type===`farmland`&&e.time>=e.canalUntil&&A(e,`drought`)&&!M(e,t)}function ee(e,t){return t*(A(e,`awaken`)?C.pierceFactor:1)}var te={hatch:{interval:7,warning:2,type:`grasshopper`,count:2},drought:{interval:8,warning:2,range:3.5,duration:4,rateFactor:.65,adjacentFactor:.5},armor:{interval:10,warning:1.5,duration:5,reduction:.4,threshold:90,exposedSeconds:2.5,exposedBonus:.25},freeze:{interval:8,warning:2,duration:3.5}},{hatch:ne,drought:re,armor:ie,freeze:ae}=te,oe=e=>`${Math.round(e*100)}%`,se={hatch:{traitName:`预警孵化`,warningLabel:`即将孵化`,desc:`每 ${ne.interval} 秒孵出 ${ne.count} 只疾行跳蝗。暗红圈提前 ${ne.warning} 秒标出落点，用援军守住红圈，或在孵化前击败蝗王。`},drought:{traitName:`旱炎压制`,warningLabel:`蓄力暑旱`,desc:`每 ${re.interval} 秒锁定 ${re.range} 格内一座输出塔。${re.warning} 秒后攻速降低 ${oe(1-re.rateFactor)}，持续 ${re.duration} 秒。紧邻水田时持续 ${re.duration*re.adjacentFactor} 秒，守敬引渠可全场驱散。`},armor:{traitName:`寒霜护甲`,warningLabel:`凝聚霜甲`,desc:`每 ${ie.interval} 秒凝甲，预警 ${ie.warning} 秒，减伤 ${oe(ie.reduction)}，持续 ${ie.duration} 秒。用 ${b.frost.heavyLevel} 级以上麦穗，或先浇湿再用麦穗，累计打出 ${ie.threshold} 点实伤可碎盾，随后 ${ie.exposedSeconds} 秒增伤 ${oe(ie.exposedBonus)}。`},freeze:{traitName:`寒晶冰封`,warningLabel:`蓄力冰封`,desc:`每 ${ae.interval} 秒锁定最近的输出塔，预警 ${ae.warning} 秒后停火 ${ae.duration} 秒。分散布塔，或在蓝圈亮起时用落下闳定岁暂停蓄力。`}};function ce(e){let{traitName:t,desc:n}=se[e];return{ability:e,traitName:t,desc:n}}function le(e,t){let n=te[e];return{ability:e,nextWarning:t+n.interval-n.warning,cast:null,heldUntil:0,armorUntil:0,armorDamage:0,exposedUntil:0}}function ue(e,t,n){if(n===`hatch`)return{kind:n,index:Math.max(1,t.seg-1)};if(n===`armor`)return{kind:n};let r,i=n===`drought`?re.range*c:1/0;for(let n of e.units){if(n.type!==`farmland`&&n.type!==`paddy`)continue;let e=Math.hypot(n.x-t.x,n.z-t.z);e>i||(r=n,i=e)}return r?{kind:n,unitId:r.id}:null}function de(e,t,n){let r=e.time+1e-8,i=te[n.ability];if(!n.cast){if(r<n.nextWarning||r<n.heldUntil)return null;let a=ue(e,t,n.ability);return a&&(n.cast={...a,until:e.time+i.warning}),null}let a=n.cast;return r<a.until&&(!(`unitId`in a)||e.units.some(e=>e.id===a.unitId))?null:(n.cast=null,n.nextWarning=a.until+i.interval-i.warning,r>=a.until?a:null)}function fe(e,t){return e.cast?Math.max(0,e.cast.until-Math.max(t,e.heldUntil)):0}function pe(e,t){let{time:n}=e;return t.cast?n<t.heldUntil?`冰封暂停`:se[t.ability].warningLabel:n<t.armorUntil?`寒霜护甲`:n<t.exposedUntil?`弱点暴露`:t.ability===`drought`&&e.units.some(e=>n<e.droughtUntil)?`暑旱压制`:t.ability===`freeze`&&e.units.some(e=>n<e.frozenUntil)?`冰封生效`:null}function me(e,t){let n=pe(e,t);if(t.cast)return`${n} ${fe(t,e.time).toFixed(1)} 秒`;if(n===`寒霜护甲`)return`寒霜护甲 · 破盾 ${Math.floor(t.armorDamage)}/${ie.threshold}`;if(n===`弱点暴露`)return`碎盾 · 弱点暴露`;if(n)return n;let r=Math.ceil(Math.max(t.nextWarning,t.heldUntil)-e.time);return r>0?`下次预警 ${r} 秒`:`寻找目标`}var he={spring:`同在广西，哪边先插秧？桂南通常回暖早，开始插早稻时，桂北有些地方还在育秧。具体哪天插，要看当地气温和秧苗长势。`,summer:`广西不少地方种双季稻，一年收两次。夏天高温高湿，稻田该怎么管？早稻开花时遇上连日高温，可灌水降温。暴雨后要及时排出多余的水。`,autumn:`广西晚稻抽穗扬花时，遇上秋旱要及时补水。这时如果连续几天气温过低，稻花就难以结出饱满的谷粒。这种冷害叫「寒露风」，可提前灌水保温。`,winter:`北方一些麦田盖着雪被时，广西大部分地方少有严寒和积雪，桂北山区仍可能下雪。农民忙着种冬菜、砍收甘蔗。果农也要清园，清走病枝、病果，让害虫少些过冬的藏身处。`},ge=[`lichun`,`yushui`,`jingzhe`,`chunfen`,`qingming`,`guyu`,`lixia`,`xiaoman`,`mangzhong`,`xiazhi`,`xiaoshu`,`dashu`,`liqiu`,`chushu`,`bailu`,`qiufen`,`hanlu`,`shuangjiang`,`lidong`,`xiaoxue`,`daxue`,`dongzhi`,`xiaohan`,`dahan`],_e={sunColor:`#fff4de`,sunIntensity:2.2,skyColor:`#e2ebe6`,groundColor:`#cbbf9f`,hemiIntensity:.9},ve={sunColor:`#fff0c4`,sunIntensity:2.6,skyColor:`#f1e6c0`,groundColor:`#d6c08a`,hemiIntensity:1},ye={sunColor:`#ffe2b0`,sunIntensity:2.3,skyColor:`#efdcb8`,groundColor:`#cfae7c`,hemiIntensity:.92},be={sunColor:`#e8f0f8`,sunIntensity:1.9,skyColor:`#d8e2ea`,groundColor:`#b9c2ca`,hemiIntensity:.98},xe=[{id:`lichun`,name:`立春`,date:`2月3日—5日`,poem:`律回岁晚冰霜少，春到人间草木知。`,poemAuthor:`张栻《立春偶成》`,proverb:`立春一日，百草回芽`,science:`立春是二十四节气的开头。按节气，春天从这一天开始。南方有些地方已见新芽，北方不少地方还很冷。`,banner:`立春 · 东风解冻，害虫初醒`,background:`#eef0e6`,sky:{zenith:`#bcd9d4`},lighting:_e,weather:`clear`},{id:`yushui`,name:`雨水`,date:`2月18日—20日`,poem:`好雨知时节，当春乃发生。`,poemAuthor:`杜甫《春夜喜雨》`,proverb:`雨水有雨庄稼好，大春小春一片宝`,science:`雨水前后，我国不少地方渐渐回暖，降水也开始增多。南方多见春雨，北方有些地方还会下雪。`,banner:`雨水 · 好雨知时，虫随雨来`,background:`#e6ebe8`,sky:{zenith:`#a9c3cc`},lighting:{..._e,sunColor:`#e9eff3`,sunIntensity:1.7,skyColor:`#d0dde0`,groundColor:`#b8b3a4`},weather:`rain`},{id:`jingzhe`,name:`惊蛰`,date:`3月5日—7日`,poem:`微雨众卉新，一雷惊蛰始。`,poemAuthor:`韦应物《观田家》`,proverb:`惊蛰不耕田，不过三五天`,science:`春雷是描写惊蛰的传统物候意象。土里的蛰虫渐渐恢复活动，主要是因为气温回升，土壤的温度（地温）也升高了。`,banner:`惊蛰 · 土暖蛰动，虫群大举`,background:`#ecead9`,sky:{zenith:`#d8d2b4`},lighting:{..._e,sunColor:`#f7edca`,sunIntensity:2,skyColor:`#dedec9`,groundColor:`#bfae8c`},weather:`sparkle`,lightFlicker:.05},{id:`chunfen`,name:`春分`,date:`3月20日—22日`,poem:`仲春初四日，春色正中分。`,poemAuthor:`徐铉《春分日》`,proverb:`春分麦起身，一刻值千金`,science:`春分时，太阳直射赤道，我国各地白天和黑夜差不多长。此后到夏至，白天越来越长。`,banner:`春分 · 春色正中，虫势更盛`,background:`#edf0e2`,sky:{zenith:`#bfd9b8`},lighting:{..._e,sunColor:`#fff6e0`,sunIntensity:2.4,skyColor:`#e5eede`,groundColor:`#c9c2a2`},weather:`clear`},{id:`qingming`,name:`清明`,date:`4月4日—6日`,poem:`梨花风起正清明，游子寻春半出城。`,poemAuthor:`吴惟信《苏堤清明即事》`,proverb:`清明前后，种瓜点豆`,science:`「清明前后，种瓜点豆」提醒人们留心春播的时机。种子发芽需要合适的温度和水分，各地播种有早有晚。`,banner:`清明 · 梨花风起，虫潮再起`,background:`#e9efe4`,sky:{zenith:`#b4d9c4`},lighting:{..._e,sunColor:`#f8f8e8`,sunIntensity:2.2,skyColor:`#ddece3`,groundColor:`#bcc0a4`,hemiIntensity:1},weather:`clear`},{id:`guyu`,name:`谷雨`,date:`4月19日—21日`,poem:`正好清明连谷雨，一杯香茗坐其间。`,poemAuthor:`郑板桥`,proverb:`雨生百谷，谷雨前后，种瓜点豆`,science:`谷雨是春季最后一个节气。「雨生百谷」说的是适量的春雨能滋润土壤，帮种子发芽、幼苗生长。`,banner:`谷雨 · 雨生百谷，终局之战`,background:`#dfe9d8`,sky:{zenith:`#a8cf8c`},lighting:{..._e,sunColor:`#f5f9e2`,sunIntensity:2.1,skyColor:`#d0e7d1`,groundColor:`#b4c39a`,hemiIntensity:1.05},weather:`green`},{id:`lixia`,name:`立夏`,date:`5月5日—7日`,poem:`赤帜插城扉，东君整驾归。`,poemAuthor:`陆游《立夏》`,proverb:`立夏不下，犁耙高挂`,science:`立夏是夏季的第一个节气。我国许多地方逐渐变暖，庄稼长得更快，但有些高山上还留着积雪。`,banner:`立夏 · 绿树阴浓，赤蜂初现`,background:`#f3eed6`,sky:{zenith:`#e6d49c`},lighting:ve,weather:`dust`},{id:`xiaoman`,name:`小满`,date:`5月20日—22日`,poem:`夜莺啼绿柳，皓月醒长空。`,poemAuthor:`欧阳修《五绝·小满》`,proverb:`小满不满，干断田坎`,science:`小满前后，北方一些地方的冬小麦正在灌浆，麦粒渐渐饱满。南方有的农谚用「满」说田里雨水多。`,banner:`小满 · 麦粒初满，暑气渐盛`,background:`#f1ecd0`,sky:{zenith:`#e3d294`},lighting:ve,weather:`clear`},{id:`mangzhong`,name:`芒种`,date:`6月5日—7日`,poem:`时雨及芒种，四野皆插秧。`,poemAuthor:`陆游《时雨》`,proverb:`芒种不种，再种无用`,science:`稻麦穗上有时会长出细细的尖刺，叫作「芒」。芒种前后，一些地方忙着收小麦，另一些地方忙着插秧。`,banner:`芒种 · 抢收抢种，虫随秧起`,background:`#efeacb`,sky:{zenith:`#dfcc8c`},lighting:ve,weather:`dust`},{id:`xiazhi`,name:`夏至`,date:`6月21日—22日`,poem:`昼晷已云极，宵漏自此长。`,poemAuthor:`韦应物《夏至避暑北池》`,proverb:`夏至东南风，平地把船撑`,science:`夏至时，太阳直射北回归线，我国各地迎来一年中最长的白天。地面还在积攒热量，最热的时候通常在后面。`,banner:`夏至 · 白昼最长，虫潮汹涌`,background:`#f4efcf`,sky:{zenith:`#e2cf8a`},lighting:{...ve,sunIntensity:2.8},weather:`clear`},{id:`xiaoshu`,name:`小暑`,date:`7月6日—8日`,poem:`倏忽温风至，因循小暑来。`,poemAuthor:`元稹《咏廿四气诗·小暑六月节》`,proverb:`小暑大暑，上蒸下煮`,science:`小暑的「暑」指炎热。我国许多地方进入盛夏，有的农田需要抗旱，有的地方却要防大雨积水。`,banner:`小暑 · 温风至，旱虫扰`,background:`#f5eccd`,sky:{zenith:`#e4c882`},lighting:{...ve,sunColor:`#ffe9b0`},weather:`dust`},{id:`dashu`,name:`大暑`,date:`7月22日—24日`,poem:`赤日几时过，清风无处寻。`,poemAuthor:`曾几《大暑》`,proverb:`大暑不暑，五谷不鼓`,science:`大暑通常是我国大部分地区一年中最热的时段之一。水稻开花时如果连续遇上高温，结出的饱满谷粒可能变少。`,banner:`大暑 · 赤日炎炎，炎魔降临`,background:`#f7e8c6`,sky:{zenith:`#e6c27a`},lighting:{...ve,sunColor:`#ffe2a0`,sunIntensity:2.9},weather:`dust`,lightFlicker:.04},{id:`liqiu`,name:`立秋`,date:`8月7日—9日`,poem:`乳鸦啼散玉屏空，一枕新凉一扇风。`,poemAuthor:`刘翰《立秋》`,proverb:`立秋三场雨，秕稻变成米`,science:`立秋是秋季的第一个节气。我国许多地方还很热，南方不少稻田里的晚稻正在生长。`,banner:`立秋 · 一枕新凉，飞蝗蔽日`,background:`#f1ead2`,sky:{zenith:`#e3c88e`},lighting:ye,weather:`leaves`},{id:`chushu`,name:`处暑`,date:`8月22日—24日`,poem:`四时俱可喜，最好新秋时。`,poemAuthor:`陆游《处暑》`,proverb:`处暑满田黄，家家修廪仓`,science:`「处」在这里有结束的意思。处暑表示暑气渐渐消退，南方一些地方仍可能出现一连几天的高温。`,banner:`处暑 · 暑气渐消，田间仍忙`,background:`#f0e6ca`,sky:{zenith:`#e0c286`},lighting:ye,weather:`leaves`},{id:`bailu`,name:`白露`,date:`9月7日—9日`,poem:`露从今夜白，月是故乡明。`,poemAuthor:`杜甫《月夜忆舍弟》`,proverb:`白露白迷迷，秋分稻秀齐`,science:`白露前后，一些地方夜里渐凉。草叶变凉，附近空气中的水汽遇冷凝结成小水滴，清晨就能看见露珠。`,banner:`白露 · 露凝为白，霜虫潜行`,background:`#ece6d0`,sky:{zenith:`#dcc088`},lighting:{...ye,sunIntensity:2.1},weather:`leaves`},{id:`qiufen`,name:`秋分`,date:`9月22日—24日`,poem:`自古逢秋悲寂寥，我言秋日胜春朝。`,poemAuthor:`刘禹锡《秋词》`,proverb:`秋分不露头，割了喂老牛`,science:`秋分时，太阳再次直射赤道，我国各地昼夜大致等长。此后到冬至，白天越来越短，夜晚越来越长。`,banner:`秋分 · 昼夜均分，稻浪翻金`,background:`#efe4c6`,sky:{zenith:`#e0bd7c`},lighting:ye,weather:`leaves`},{id:`hanlu`,name:`寒露`,date:`10月8日—9日`,poem:`袅袅凉风动，凄凄寒露零。`,poemAuthor:`白居易《池上》`,proverb:`寒露不摘棉，霜打莫怨天`,science:`寒露前后，我国不少地方早晚更凉。南方种晚稻的地方要留心冷空气，开花的稻穗特别怕连续低温。`,banner:`寒露 · 秋深露冷，虫势未减`,background:`#ecdcc0`,sky:{zenith:`#d9b678`},lighting:{...ye,sunIntensity:2},weather:`leaves`},{id:`shuangjiang`,name:`霜降`,date:`10月23日—24日`,poem:`停车坐爱枫林晚，霜叶红于二月花。`,poemAuthor:`杜牧《山行》`,proverb:`霜降杀百草`,science:`霜降是秋季最后一个节气。水汽碰到足够冷的草叶，可以直接变成小冰晶，这就是霜。各地初霜的日子不同。`,banner:`霜降 · 霜叶红于二月花`,background:`#e8d8be`,sky:{zenith:`#d4ae74`},lighting:{...ye,sunColor:`#ffd9a0`,sunIntensity:1.9},weather:`leaves`},{id:`lidong`,name:`立冬`,date:`11月7日—8日`,poem:`冻笔新诗懒写，寒炉美酒时温。`,poemAuthor:`李白《立冬》`,proverb:`立冬补冬，补嘴空`,science:`立冬是冬季的第一个节气。北方一些地方忙着储粮防寒，南方温暖的地方还能种冬菜。`,banner:`立冬 · 万物收藏，虫入深土`,background:`#e4e8e6`,sky:{zenith:`#b9c8d4`},lighting:be,weather:`snow`},{id:`xiaoxue`,name:`小雪`,date:`11月22日—23日`,poem:`花雪随风不厌看，更多还肯失林峦。`,poemAuthor:`戴叔伦《小雪》`,proverb:`小雪封地，大雪封河（华北）`,science:`小雪这天不一定下雪。在北方麦田里，适量积雪就像一床被子，能为越冬的麦苗保温保湿。`,banner:`小雪 · 花雪随风，冰螟初现`,background:`#e2e7ea`,sky:{zenith:`#b4c4d2`},lighting:be,weather:`snow`},{id:`daxue`,name:`大雪`,date:`12月6日—8日`,poem:`孤舟蓑笠翁，独钓寒江雪。`,poemAuthor:`柳宗元《江雪》`,proverb:`瑞雪兆丰年`,science:`大雪前后，我国北方一些地方更容易积雪。低温会让部分越冬虫卵受冻，有的虫卵却很耐寒，还能在雪下过冬。`,banner:`大雪 · 寒江独钓，雪压虫藏`,background:`#e0e6ea`,sky:{zenith:`#aec0d0`},lighting:{...be,sunIntensity:1.8},weather:`snow`},{id:`dongzhi`,name:`冬至`,date:`12月21日—23日`,poem:`天时人事日相催，冬至阳生春又来。`,poemAuthor:`杜甫《小至》`,proverb:`冬至大如年`,science:`冬至这天，我国各地的白天最短，黑夜最长。此后白天渐渐变长，可天气往往还会继续变冷。`,banner:`冬至 · 冬至阳生，春又来`,background:`#dde4ea`,sky:{zenith:`#a8bccf`},lighting:{...be,sunIntensity:1.75},weather:`snow`},{id:`xiaohan`,name:`小寒`,date:`1月5日—7日`,poem:`来日绮窗前，寒梅著花未？`,poemAuthor:`王维《杂诗》`,proverb:`小寒大寒，冻成一团`,science:`小寒和大寒通常都在一年中最冷的时段。我国北方不少地方，小寒的平均气温比大寒还低。`,banner:`小寒 · 寒梅著花，冰煞逼近`,background:`#dbe3ea`,sky:{zenith:`#a2b8cd`},lighting:{...be,sunIntensity:1.7},weather:`snow`},{id:`dahan`,name:`大寒`,date:`1月20日—21日`,poem:`大寒雪未消，闭户不能出。`,poemAuthor:`陆游《大寒》`,proverb:`大寒迎年`,science:`大寒是二十四节气的最后一个。小寒和大寒都很冷，南北各地最冷的日子有早有晚，每年也会有变化。`,banner:`大寒 · 岁末大寒，玄冬冰煞`,background:`#d8e0e8`,sky:{zenith:`#9cb4cb`},lighting:{...be,sunIntensity:1.65},weather:`snow`}];function Se(e){let t=xe.find(t=>t.id===e);if(!t)throw Error(`未知节气：${e}`);return t}var Ce=[[10,4],[11,4],[12,4]],we=[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[5,1],[5,2],[6,2],[7,2],[8,2],[8,3],[8,4],[9,4],...Ce],P=[[0,6],[0,7],[1,7],[2,7],[3,7],[4,7],[5,7],[5,6],[6,6],[7,6],[8,6],[9,6],[10,6],[10,5],...Ce];function Te(e,t,n,r){return r.map((r,i)=>({type:r,lane:e,at:t+i*n}))}function Ee(...e){return e.flat().sort((e,t)=>e.at-t.at)}var F=`locust`,I=`frostbug`,De={locust:{type:`locust`,name:`啃穗飞蝗`,traitName:`成群掠穗`,tier:`normal`,maxHp:75,speed:1.75,bite:8,leak:1,bounty:4,scale:1.3,look:{shape:`locust`,body:0xe8ac2e,dark:0x9c6a14,accent:1842204,hop:!0},desc:`成群高速，啃咬 8`},frostbug:{type:`frostbug`,name:`秋霜虫`,traitName:`霜甲护体`,tier:`elite`,maxHp:320,speed:.6,bite:18,leak:1,bounty:7,scale:1.4,look:{shape:`frostbug`,body:0xa9c2d2,dark:5928068,accent:0xffffff,hop:!1},desc:`厚甲，啃咬 18`},frostboss:{type:`frostboss`,name:`凛霜巨蝗`,...ce(`armor`),tier:`boss`,maxHp:2850,speed:.55,bite:32,leak:6,bounty:25,scale:2.5,look:{shape:`boss`,body:0xd8e4ee,dark:8033448,accent:0xf5c542,hop:!1}}},L={season:`autumn`,map:{columns:13,rows:8,paths:[we,P],decor:[[[6,3],`pond`],[[2,4],`rock`],[[11,6],`rock`],[[0,3],`pond`]]},terrain:{meadow:0xd8c68e,grass:0xb9b262,grassEdge:0x9a8a4a,path:0xecd4a2,pathEdge:0xc9a876,nearHills:[0xb89a5a,0xc8a868,0xd4b474],farMountains:[0xc4a878,0xd0b888,0xdcc498],fogDensity:.015},prepareSeconds:8,enemies:De,skills:[`wheel`,`wind`,`reinforce`],waves:[{term:Se(`liqiu`),spawns:Te(0,0,2.6,Array(8).fill(F))},{term:Se(`chushu`),spawns:Ee(Te(0,0,3,[F,F,I,F,F,F,I]),Te(1,2.4,2.8,[F,F,F,I,F,F]))},{term:Se(`bailu`),spawns:Ee(Te(0,0,2.8,[I,F,F,I,F,F,I,F]),Te(1,1.8,3,[F,I,F,F,I,F,F]))},{term:Se(`qiufen`),spawns:Ee(Te(0,0,1.7,Array(13).fill(F)),Te(1,.85,1.7,Array(13).fill(F)))},{term:Se(`hanlu`),spawns:Ee(Te(0,0,2.6,[I,F,F,I,F,I,F,F,I]),Te(1,1.4,2.5,[F,I,F,I,F,F,I,F,F]))},{term:Se(`shuangjiang`),spawns:Ee(Te(0,0,2.65,[`frostboss`,F,I,F,I,F,F,I,F,I]),Te(1,2.5,2.6,[F,I,F,F,I,F,I,F,F]))}]},Oe={caterpillar:{type:`caterpillar`,name:`嫩芽青虫`,traitName:`缓行啃食`,tier:`normal`,maxHp:90,speed:.83,bite:10,leak:1,bounty:4,scale:1.3,look:{shape:`caterpillar`,body:3724907,dark:2074184,accent:1842204,hop:!1},desc:`慢速，啃咬 10`},grasshopper:{type:`grasshopper`,name:`疾行跳蝗`,traitName:`疾跳突进`,tier:`normal`,maxHp:85,speed:1.64,bite:8,leak:1,bounty:4,scale:1.3,look:{shape:`hopper`,body:0xf0b832,dark:0xb07a1c,accent:1842204,hop:!0},desc:`高移速，啃咬 8`},borer:{type:`borer`,name:`蛰伏地螟`,traitName:`厚甲强颚`,tier:`elite`,maxHp:270,speed:.68,bite:18,leak:1,bounty:7,scale:1.3,look:{shape:`beetle`,body:9183007,dark:3804429,accent:1842204,hop:!1},desc:`厚甲高啃咬，啃咬 18`},boss:{type:`boss`,name:`百谷蝗王`,...ce(`hatch`),tier:`boss`,maxHp:2500,speed:.59,bite:30,leak:6,bounty:25,scale:2.5,look:{shape:`boss`,body:0xc8202a,dark:3804429,accent:0xf5c542,hop:!1}}},ke=[[10,4],[11,4],[12,4]],Ae=[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[5,1],[5,2],[4,2],[3,2],[3,3],[4,3],[5,3],[6,3],[7,3],[8,3],[9,3],...ke],je=[[0,7],[1,7],[2,7],[3,7],[3,6],[2,5],[3,5],[4,5],[5,5],[6,5],[7,5],[8,6],[8,7],[9,7],[10,7],[10,6],[9,5],...ke];function Me(e,t,n,r){return r.map((r,i)=>({type:r,lane:e,at:t+i*n}))}function Ne(...e){return e.flat().sort((e,t)=>e.at-t.at)}var Pe=`caterpillar`,R=`grasshopper`,Fe=`borer`,Ie={season:`spring`,map:{columns:13,rows:8,paths:[Ae,je],decor:[[[1,2],`pond`],[[8,0],`rock`],[[10,1],`pond`],[[12,2],`rock`],[[0,4],`rock`],[[5,7],`pond`],[[12,7],`rock`]]},terrain:{meadow:0xb8c9a7,grass:9679480,grassEdge:7180385,path:0xe4c697,pathEdge:0xb29369,nearHills:[7642754,8760457,9943189],farMountains:[7970713,9613996,0xa2beb0],fogDensity:.016},prepareSeconds:8,enemies:Oe,skills:[`rain`,`smoke`,`reinforce`],waves:[{term:Se(`lichun`),spawns:Me(0,0,2.8,Array(8).fill(Pe))},{term:Se(`yushui`),spawns:Ne(Me(0,0,3.1,[Pe,Pe,R,Pe,Pe,R,Pe]),Me(1,2.5,2.7,[R,R,Pe,R,R,Pe,R]))},{term:Se(`jingzhe`),spawns:Ne(Me(0,0,2.8,[Fe,Pe,Pe,R,Fe,Pe,R,Pe]),Me(1,2,3,[Pe,R,Pe,Fe,Pe,Pe,Fe]))},{term:Se(`chunfen`),spawns:Ne(Me(0,0,1.8,[R,R,Pe,R,R,R,Pe,R,R,R,R,R]),Me(1,.9,1.8,[R,R,R,R,R,Pe,R,R,Pe,R,R,R]))},{term:Se(`qingming`),spawns:Ne(Me(0,0,2.6,[Fe,R,R,Fe,Pe,R,Fe,R,Pe,Fe]),Me(1,1.4,2.45,[R,Fe,R,R,Pe,Fe,R,Fe,R,R]))},{term:Se(`guyu`),spawns:Ne(Me(0,0,2.65,[`boss`,R,Pe,R,Fe,Pe,R,R,Fe,R]),Me(1,2.5,2.6,[R,Pe,Fe,R,R,Pe,Fe,R,R]))}]},Le=[[6,6],[6,7],[7,7]],Re=[[0,0],[0,1],[0,2],[1,2],[2,2],[3,2],[3,3],[3,4],[2,4],[1,4],[1,5],[1,6],[2,6],[3,6],[4,6],[5,6],...Le],ze=[[12,0],[12,1],[12,2],[11,2],[10,2],[9,2],[9,3],[9,4],[10,4],[11,4],[11,5],[11,6],[10,6],[9,6],[8,6],[7,6],...Le];function Be(e,t,n,r){return r.map((r,i)=>({type:r,lane:e,at:t+i*n}))}function Ve(...e){return e.flat().sort((e,t)=>e.at-t.at)}var z=`wasp`,He=`beetle`,Ue={wasp:{type:`wasp`,name:`暑热赤蜂`,traitName:`耐热疾袭`,tier:`normal`,maxHp:70,speed:1.7,bite:9,leak:1,bounty:4,scale:1.3,look:{shape:`wasp`,body:0xf0562a,dark:9185810,accent:0xffd24a,hop:!0},desc:`耐热快攻，啃咬 9`},beetle:{type:`beetle`,name:`旱土甲虫`,traitName:`旱土厚甲`,tier:`elite`,maxHp:300,speed:.62,bite:18,leak:1,bounty:7,scale:1.4,look:{shape:`beetle`,body:0x9a743a,dark:4863264,accent:1842204,hop:!1},desc:`高血厚甲，啃咬 18`},fireboss:{type:`fireboss`,name:`赤旱炎魔`,...ce(`drought`),tier:`boss`,maxHp:2650,speed:.55,bite:32,leak:6,bounty:25,scale:2.5,look:{shape:`boss`,body:0xd9431e,dark:5903368,accent:0xffb020,hop:!1}}},We={season:`summer`,map:{columns:13,rows:8,paths:[Re,ze],decor:[[[6,2],`pond`],[[6,4],`rock`],[[0,6],`rock`],[[12,6],`pond`]]},terrain:{meadow:0xcbc79a,grass:0xa3ba6c,grassEdge:8165966,path:0xecd6a4,pathEdge:0xc4a878,nearHills:[9416298,0xa2b874,0xb4c280],farMountains:[0xa9c08e,0xbccb9c,0xcbd6aa],fogDensity:.014},prepareSeconds:8,enemies:Ue,skills:[`grow`,`canal`,`reinforce`],waves:[{term:Se(`lixia`),spawns:Be(0,0,2.6,Array(8).fill(z))},{term:Se(`xiaoman`),spawns:Ve(Be(0,0,3,[z,z,He,z,z,z,He]),Be(1,2.4,2.8,[z,z,z,He,z,z]))},{term:Se(`mangzhong`),spawns:Ve(Be(0,0,2.8,[He,z,z,He,z,z,He,z]),Be(1,1.8,3,[z,He,z,z,He,z,z]))},{term:Se(`xiazhi`),spawns:Ve(Be(0,0,1.8,Array(12).fill(z)),Be(1,.9,1.8,Array(12).fill(z)))},{term:Se(`xiaoshu`),spawns:Ve(Be(0,0,2.6,[He,z,z,He,z,He,z,z,He]),Be(1,1.4,2.5,[z,He,z,He,z,z,He,z,z]))},{term:Se(`dashu`),spawns:Ve(Be(0,0,2.65,[`fireboss`,z,He,z,He,z,z,He,z,He]),Be(1,2.5,2.6,[z,He,z,z,He,z,He,z,z]))}]},Ge=[[6,3],[6,2],[6,1]],Ke=[[0,7],[1,7],[2,7],[3,7],[4,7],[5,7],[5,6],[5,5],[4,5],[3,5],[2,5],[2,4],[2,3],[3,3],[4,3],[5,3],...Ge],qe=[[12,0],[11,0],[10,0],[9,0],[8,0],[7,0],[7,1],[8,1],[9,1],[10,1],[10,2],[10,3],[9,3],[8,3],[7,3],...Ge];function Je(e,t,n,r){return r.map((r,i)=>({type:r,lane:e,at:t+i*n}))}function Ye(...e){return e.flat().sort((e,t)=>e.at-t.at)}var Xe=`iceborer`,B=`snowflea`,Ze={iceborer:{type:`iceborer`,name:`寒潮冰螟`,traitName:`冰甲强颚`,tier:`elite`,maxHp:330,speed:.6,bite:18,leak:1,bounty:7,scale:1.4,look:{shape:`iceworm`,body:9422056,dark:4882088,accent:0xffffff,hop:!1},desc:`高防厚甲，啃咬 18`},snowflea:{type:`snowflea`,name:`雪地跳虫`,traitName:`踏雪疾跳`,tier:`normal`,maxHp:70,speed:1.8,bite:8,leak:1,bounty:4,scale:1.3,look:{shape:`flea`,body:0xe4f0fa,dark:9087168,accent:1842204,hop:!0},desc:`快速，啃咬 8`},iceboss:{type:`iceboss`,name:`玄冬冰煞`,...ce(`freeze`),tier:`boss`,maxHp:3050,speed:.52,bite:34,leak:6,bounty:25,scale:2.5,look:{shape:`boss`,body:3100556,dark:1452106,accent:0x9fe0ff,hop:!1}}},Qe={season:`winter`,map:{columns:13,rows:8,paths:[Ke,qe],decor:[[[0,0],`rock`],[[9,5],`pond`],[[12,7],`rock`],[[3,1],`pond`]]},terrain:{meadow:0xd6dfe6,grass:0xc6d4da,grassEdge:0x9caeb8,path:0xe8e4dc,pathEdge:0xbab6ae,nearHills:[9347760,0xa0b2be,0xb2c2cc],farMountains:[0xa8b8c4,0xb8c6d0,0xc6d2da],fogDensity:.018},prepareSeconds:8,enemies:Ze,skills:[`snow`,`star`,`reinforce`],waves:[{term:Se(`lidong`),spawns:Je(0,0,2.6,Array(8).fill(B))},{term:Se(`xiaoxue`),spawns:Ye(Je(0,0,3,[B,B,Xe,B,B,B,Xe]),Je(1,2.4,2.8,[B,B,B,Xe,B,B]))},{term:Se(`daxue`),spawns:Ye(Je(0,0,2.8,[Xe,B,B,Xe,B,B,Xe,B]),Je(1,1.8,3,[B,Xe,B,B,Xe,B,B]))},{term:Se(`dongzhi`),spawns:Ye(Je(0,0,1.7,Array(13).fill(B)),Je(1,.85,1.7,Array(13).fill(B)))},{term:Se(`xiaohan`),spawns:Ye(Je(0,0,2.6,[Xe,B,B,Xe,B,Xe,B,B,Xe]),Je(1,1.4,2.5,[B,Xe,B,Xe,B,B,Xe,B,B]))},{term:Se(`dahan`),spawns:Ye(Je(0,0,2.65,[`iceboss`,B,Xe,B,Xe,B,B,Xe,B,Xe]),Je(1,2.5,2.6,[B,Xe,B,B,Xe,B,Xe,B,B]))}]},$e={rain:{name:`好雨知时`,hotkey:`Q`,cost:p.seasonalSkillCost,source:`杜甫《春夜喜雨》`,quote:`好雨知时节，当春乃发生。`,cooldown:18,target:`ground`,radius:2.3,damage:52,slow:.45,slowSeconds:3.5,stunSeconds:0,heal:.45,duration:3,icon:`skill_rain`,effect:`rain`,desc:`范围内害虫承受 52 伤害并减速 45%（3.5 秒），守卫回复 45% 生命`},smoke:{name:`思勰熏田`,hotkey:`W`,cost:p.seasonalSkillCost,source:`贾思勰《齐民要术》`,quote:`顺天时，量地利，则用力少而成功多。`,cooldown:25,target:`ground`,radius:2.5,damage:72,slow:0,slowSeconds:0,stunSeconds:2.8,heal:0,duration:2.4,icon:`skill_smoke`,effect:`smoke`,desc:`范围内害虫承受 72 伤害并眩晕 2.8 秒`},reinforce:{name:`田间援军`,hotkey:`E`,cost:p.reinforcementCost,cooldown:14,target:`path`,guardHp:58,guardDamage:5,duration:10,icon:`skill_reinforce`,effect:`reinforce`,desc:`在选中的路径格空降两名稻草人守卫，立即拦截害虫，驻守 10 秒`},grow:{name:`孟夏草木长`,hotkey:`Q`,cost:p.seasonalSkillCost,source:`陶渊明《读山海经》`,quote:`孟夏草木长，绕屋树扶疏。`,cooldown:20,target:`ground`,radius:2.6,damage:32,slow:.3,slowSeconds:2.5,stunSeconds:0,heal:1,healFull:!0,shield:{seconds:4,reduction:.5},duration:3,icon:`skill_summer_grow`,effect:`grow`,desc:`范围内守卫回满并获得 4 秒减伤护盾，害虫承受 32 伤害并减速 30%`},canal:{name:`守敬引渠`,hotkey:`W`,cost:p.seasonalSkillCost,source:`元代水利家郭守敬（主持修建通惠河）`,cooldown:24,target:`ground`,radius:2.8,damage:76,slow:0,slowSeconds:0,stunSeconds:0,heal:0,knockback:1.5,duration:2.2,icon:`skill_summer_canal`,effect:`canal`,desc:`范围伤害 76，击退 1.5 格。全场驱散暑旱，水浪持续 2.2 秒期间免疫暑旱`},wheel:{name:`王祯水车`,hotkey:`Q`,cost:p.seasonalSkillCost,source:`元代农学家王祯《农书》农具谱`,cooldown:22,target:`global`,damage:0,stunSeconds:0,attackSpeed:{seconds:5.6,factor:1.45},energyRegen:{seconds:5.6,factor:2},duration:5.6,icon:`skill_autumn_wheel`,effect:`wheel`,desc:`5.6 秒内全场防御塔攻速 +45%，农时灵气回复翻倍`},wind:{name:`金风清秋`,hotkey:`W`,cost:p.seasonalSkillCost,source:`刘禹锡《秋词》`,quote:`自古逢秋悲寂寥，我言秋日胜春朝。`,cooldown:24,target:`ground`,radius:2.6,damage:80,slow:0,slowSeconds:0,stunSeconds:0,heal:0,knockback:2.2,duration:2,icon:`skill_autumn_wind`,effect:`wind`,desc:`金色秋风旋涡对范围内害虫造成 80 伤害并强力击退 2.2 格`},snow:{name:`瑞雪兆丰`,hotkey:`Q`,cost:p.seasonalSkillCost,source:`传统农谚`,quote:`瑞雪兆丰年。`,cooldown:20,target:`ground`,radius:2.6,damage:44,slow:0,slowSeconds:0,stunSeconds:3.2,heal:0,farmhouseHeal:1,duration:3.2,icon:`skill_winter_snow`,effect:`snow`,desc:`落雪冰封范围内害虫 3.2 秒并造成 44 伤害，农舍粮仓回复 1 点生命`},star:{name:`落下闳定岁`,hotkey:`W`,cost:p.seasonalSkillCost,source:`西汉天文学家落下闳（制定《太初历》）`,cooldown:26,target:`global`,damage:48,stunSeconds:2.8,duration:2.8,icon:`skill_winter_star`,effect:`star`,desc:`全图定身 2.8 秒并造成 48 伤害，定身期间冰煞暂停冰封蓄力`}},et=[`farmland`,`paddy`,`scarecrow`,`bush`],tt={farmland:{name:`旱田麦穗塔`,traitName:`麦芒破甲`,traitDesc:`集中攻击单个目标，对精英与 Boss 造成额外伤害，升级提高破甲加成。`,slot:`high`,levels:[{kind:`tower`,shot:`wheat`,cost:20,range:2.3,interval:.95,damage:11,aoe:0,slow:0,eliteBonus:.2},{kind:`tower`,shot:`wheat`,cost:25,range:2.5,interval:.82,damage:17,aoe:0,slow:0,eliteBonus:.4},{kind:`tower`,shot:`wheat`,cost:38,range:2.75,interval:.7,damage:29,aoe:0,slow:0,eliteBonus:.65}]},paddy:{name:`水田稻浪塔`,traitName:`稻浪湿润`,traitDesc:`水波溅射并减速，使害虫湿润 ${g.wetSeconds} 秒，受到麦穗塔伤害提高 ${Math.round(g.wetWheatBonus*100)}%。`,slot:`high`,levels:[{kind:`tower`,shot:`water`,cost:30,range:2.1,interval:1.75,damage:10,aoe:1.2,slow:.23},{kind:`tower`,shot:`water`,cost:30,range:2.3,interval:1.52,damage:15,aoe:1.25,slow:.26},{kind:`tower`,shot:`water`,cost:42,range:2.55,interval:1.3,damage:24,aoe:1.35,slow:.32}]},scarecrow:{name:`护田草棚`,traitName:`列阵护田`,traitDesc:`派出两名可改派的守卫，各拦一虫并近身攻击。升级提高守卫生命、伤害和啃咬减免。`,slot:`high`,levels:[{kind:`barracks`,cost:30,range:2,guardHp:50,guardDamage:4,guardReduction:.1},{kind:`barracks`,cost:22,range:2.35,guardHp:70,guardDamage:7,guardReduction:.18},{kind:`barracks`,cost:32,range:2.7,guardHp:95,guardDamage:12,guardReduction:.28}]},bush:{name:`荆棘灌木丛`,traitName:`尖刺绊足`,traitDesc:`经过的害虫减速并持续受伤。疾行跳蝗等高速虫还会受到额外穿刺伤害。`,slot:`path`,levels:[{kind:`thorns`,cost:15,range:0,damage:4,fastPierce:8,interval:.9,slow:.45},{kind:`thorns`,cost:22,range:0,damage:7,fastPierce:16,interval:.65,slow:.58}]}};function nt(e){return tt[e.type].levels[e.level-1]}function rt(e){return tt[e.type].levels[e.level]?.cost}function it(e){let t=tt[e.type].levels.slice(0,e.level).reduce((e,t)=>e+t.cost,0);return Math.floor(t*m.sellRefund)}var at=1e-8;function ot(e,t=u(e.map)){return{level:e,map:t,pathWorld:t.paths.map(e=>e.map(e=>a(e,1))),time:0,speed:1,energy:p.start,farmhouseHp:m.farmhouseHp,wave:0,phase:`prepare`,prepareLeft:e.prepareSeconds,waveTime:0,spawned:0,schedule:[],canalUntil:0,kills:0,nextId:1,units:[],guards:[],enemies:[],projectiles:[],cooldowns:Object.fromEntries(e.skills.map(e=>[e,0])),bossId:null,bossQuiz:null,attackSpeed:null,energyRegen:null}}function st(e,t){let n=e.level.enemies[t];if(!n)throw Error(`本季关卡未定义害虫：${t}`);return n}function ct(e){return e.phase===`prepare`||e.phase===`fight`}function lt(e,t){return Math.hypot(e.x-t.x,e.z-t.z)}function ut(e,t,n){let r=null,i=n*c+at;for(let n of e.pathCells){let e=lt(t,a(n,1));e>=i||(r=n,i=e)}return r}function dt(e,t){return e.units.find(e=>n(e.cell,t))}function ft(e,t,r){let i=tt[t];return d(e.map,r)!==i.slot||dt(e,r)?!1:t===`bush`?!n(r,e.map.farmhouse)&&!e.map.entrances.some(e=>n(e,r)):t!==`scarecrow`||ut(e.map,a(r,1),i.levels[0].range)!==null}function pt(e,t,n){return ct(e)&&e.units.length<m.maxUnits&&e.energy>=tt[t].levels[0].cost&&ft(e,t,n)}function mt(e,t){return!ct(e)||e.units.length>=m.maxUnits?[]:e.map.cells.filter(n=>ft(e,t,n))}function ht(e,t,n){if(!pt(e,t,n))return[];let r=tt[t].levels[0],i={id:e.nextId++,type:t,cell:n,...a(n,1),level:1,cooldown:.25,rally:null,droughtUntil:0,frozenUntil:0};e.energy-=r.cost,e.units.push(i);let o=[{kind:`deploy`,unitId:i.id,type:t}];return r.kind===`barracks`&&(i.rally=ut(e.map,i,r.range),jt(e,i.rally,r,i,null,o)),o}function gt(e,t){let n=e.units.find(e=>e.id===t);if(!ct(e)||!n)return[];let r=rt(n);if(r===void 0||e.energy<r)return[];e.energy-=r,n.level+=1;let i=nt(n);if(i.kind===`tower`&&(n.cooldown=Math.min(n.cooldown,i.interval)),i.kind===`barracks`)for(let n of e.guards)n.ownerId===t&&(n.hp>0&&(n.hp+=i.guardHp-n.maxHp),n.maxHp=i.guardHp,n.damage=i.guardDamage,n.damageReduction=i.guardReduction);return[{kind:`upgrade`,unitId:t,level:n.level,x:n.x,z:n.z}]}function _t(e,t){let n=e.units.findIndex(e=>e.id===t);if(!ct(e)||n<0)return[];let[r]=e.units.splice(n,1),i=it(r);return e.energy=Math.min(p.max,e.energy+i),e.guards=e.guards.filter(n=>n.ownerId!==t||(Ot(e,n),!1)),[{kind:`sell`,unitId:t,refund:i}]}function vt(e,t,n){let r=nt(t);return ct(e)&&r.kind===`barracks`&&d(e.map,n)===`path`&&lt(t,a(n,1))<=r.range*c+at}function yt(e,t,r){let i=e.units.find(e=>e.id===t);if(!i||!vt(e,i,r)||i.rally&&n(i.rally,r))return[];i.rally=r;for(let n of e.guards)n.ownerId===t&&(Ot(e,n),n.cell=r);return[{kind:`rally`,unitId:t,...a(r,1)}]}function bt(e,t){e.speed=t}function xt(e){return e.phase===`prepare`?[...new Set(e.level.waves[e.wave].spawns.map(e=>e.lane))]:[]}function St(e){let t=A(e,`rush`)?b.rush.bonusFactor:1,n=Math.round(Math.max(0,Math.ceil(e.prepareLeft))*p.earlyBonusPerSecond*t);return Math.min(p.max-Math.floor(e.energy),n)}function Ct(e){if(e.phase!==`prepare`)return[];let t=Math.floor(e.energy);e.energy=Math.min(p.max,e.energy+St(e));for(let t of e.level.skills)e.cooldowns[t]=Math.max(0,(e.cooldowns[t]??0)-p.earlyCooldownCut);let n=[];return Vt(e,Math.floor(e.energy)-t,n),n}function wt(e,t){return ct(e)&&e.cooldowns[t]===0&&e.energy>=$e[t].cost}function Tt(e,t){if(!ct(e)||!Number.isFinite(t)||t<=0)return 0;let n=e.energy;return e.energy=Math.min(p.max,e.energy+t),e.energy-n}function Et(e,t){return e.pathWorld[t.lane].length-1-t.seg-t.t}function Dt(e,t){return e.map.paths[t.lane][t.seg+ +(t.t>=.5)]}function Ot(e,t){if(t.targetId===null)return;let n=e.enemies.find(e=>e.id===t.targetId);n?.blocker===t.id&&(n.blocker=null),t.targetId=null}function kt(e,t){let r;for(let i of e.enemies)i.hp<=0||i.blocker!==null||!n(Dt(e,i),t.cell)||(!r||Et(e,i)<Et(e,r))&&(r=i);r&&(r.blocker=t.id,t.targetId=r.id,t.strikeIn=m.meleeInterval)}function At(e){let t=a(e.cell,1);return{x:t.x+(e.slot===0?-.43:.43),z:t.z+.24}}function jt(e,t,n,r,i,a){let{guardHp:o,guardDamage:s,guardReduction:c=0}=n;for(let n=0;n<m.guardsPerSquad;n+=1){let l=r??At({cell:t,slot:n}),u={id:e.nextId++,ownerId:r?.id??null,slot:n,cell:t,x:l.x,z:l.z,hp:o,maxHp:o,damage:s,damageReduction:c,expiresAt:i===null?null:e.time+i,respawnAt:null,targetId:null,strikeIn:0,flash:0,spawnedAt:e.time,shieldUntil:0,shield:0};e.guards.push(u),a.push({kind:`guardSpawn`,guardId:u.id,x:u.x,z:u.z}),r||kt(e,u)}}function Mt(e,t,n,r,i=`normal`){if(t.hp<=0)return;(t.wetUntil>e.time||i===`piercing`)&&(t.frostSkin=!1);let a=t.boss,o=te.armor,s=a&&e.time<a.armorUntil,c=s?o.reduction:0;if(i===`normal`&&(t.frostSkin&&(c=Math.max(c,b.frost.reduction)),A(e,`snow`)&&n<b.snow.lightBelow&&st(e,t.type).tier===`elite`&&(c=Math.max(c,b.snow.reduction))),n*=1-c,a&&e.time<a.exposedUntil&&(n*=1+o.exposedBonus),s&&i===`piercing`&&(a.armorDamage+=n,a.armorDamage+at>=o.threshold&&(a.armorUntil=0,a.exposedUntil=e.time+o.exposedSeconds,r.push({kind:`armorBreak`,x:t.x,z:t.z}))),t.hp-=n,t.flash=.12,t.hp>0)return;let{bounty:l}=st(e,t.type);e.energy=Math.min(p.max,e.energy+l),e.kills+=1,e.bossId===t.id&&(e.bossId=null);let u=e.guards.find(e=>e.id===t.blocker);u&&Ot(e,u),r.push({kind:`enemyDied`,enemyId:t.id,type:t.type,x:t.x,z:t.z,bounty:l})}function Nt(e,t){let n=e.pathWorld[t.lane],r=n[t.seg],i=n[Math.min(n.length-1,t.seg+1)];t.x=r.x+(i.x-r.x)*t.t,t.z=r.z+(i.z-r.z)*t.t,t.heading=Math.atan2(i.x-r.x,i.z-r.z)}function Pt(e,t,n){let r=Math.max(0,t.seg+t.t-n);if(t.seg=Math.floor(r),t.t=r-t.seg,t.blocker!==null){let n=e.guards.find(e=>e.id===t.blocker);n&&Ot(e,n),t.blocker=null}Nt(e,t)}function Ft(e,t,n,r=0){let i=st(e,t),a=e.wave+1,{opening:o,late:s}=h,c=i.tier===`boss`?s.bossHpFactor:i.tier===`elite`?s.eliteHpFactor:1,l=a<=o.through?o.hpFactor:a>=s.from?c:1,u=Math.round(i.maxHp*l),d=i.speed*(a<=o.through?o.speedFactor:1)*(A(e,`snow`)?b.snow.speedFactor:1),f=Math.floor(r),p={id:e.nextId++,type:t,lane:n,hp:u,maxHp:u,speed:d,seg:f,t:r-f,x:0,z:0,heading:0,blocker:null,slowTimer:0,slow:0,wetUntil:0,stunTimer:0,thornTimer:0,flash:0,hop:0,frostSkin:A(e,`frost`),boss:i.ability?le(i.ability,e.time):null};return Nt(e,p),e.enemies.push(p),p}function It(e,t,n){e.energy-=n.cost,e.cooldowns[t]=n.cooldown}function Lt(e,t,n){if(!wt(e,t))return[];let r=$e[t];if(r.target===`path`){if(!(`q`in n)||d(e.map,n)!==`path`)return[];let i=[{kind:`skill`,skill:t,scope:`path`,...a(n,1),radius:c*.65,duration:r.duration}];return It(e,t,r),jt(e,n,r,null,r.duration,i),i}if(r.target===`global`){It(e,t,r);let n=[{kind:`skill`,skill:t,scope:`global`,x:0,z:0,radius:0,duration:r.duration}];r.attackSpeed&&(e.attackSpeed={until:e.time+r.attackSpeed.seconds,factor:r.attackSpeed.factor}),r.energyRegen&&(e.energyRegen={until:e.time+r.energyRegen.seconds,factor:r.energyRegen.factor});for(let i of e.enemies)if(!(i.hp<=0)){if(i.stunTimer=Math.max(i.stunTimer,r.stunSeconds),t===`star`&&i.boss?.ability===`freeze`){let t=i.boss;t.heldUntil=e.time+r.stunSeconds,t.cast&&(t.cast.until+=r.stunSeconds)}r.damage>0&&Mt(e,i,r.damage,n,`skill`)}return e.enemies=e.enemies.filter(e=>e.hp>0),n}if(`q`in n||!Number.isFinite(n.x)||!Number.isFinite(n.z))return[];let{x:i,z:o}=n;if(It(e,t,r),t===`canal`){e.canalUntil=e.time+r.duration;for(let t of e.units)t.droughtUntil=0}let s=r.radius*c,l=[{kind:`skill`,skill:t,scope:`ground`,x:i,z:o,radius:s,duration:r.duration}];for(let t of e.enemies)lt(t,n)>s||(r.slow>0&&(t.slow=Math.max(t.slow,r.slow),t.slowTimer=Math.max(t.slowTimer,r.slowSeconds)),t.stunTimer=Math.max(t.stunTimer,r.stunSeconds),r.damage>0&&Mt(e,t,r.damage,l,`skill`),r.knockback&&t.hp>0&&Pt(e,t,r.knockback));if(e.enemies=e.enemies.filter(e=>e.hp>0),r.heal>0||r.shield)for(let t of e.guards){if(t.hp<=0||lt(t,n)>s)continue;let i=t.hp;t.hp=r.healFull?t.maxHp:Math.min(t.maxHp,t.hp+t.maxHp*r.heal);let a=Math.round(t.hp-i);a>0&&l.push({kind:`heal`,amount:a,x:t.x,z:t.z}),r.shield&&(t.shieldUntil=e.time+r.shield.seconds,t.shield=r.shield.reduction)}if(r.farmhouseHeal){let t=e.farmhouseHp;e.farmhouseHp=Math.min(m.farmhouseHp,e.farmhouseHp+r.farmhouseHeal);let n=e.farmhouseHp-t;if(n>0){let t=a(e.map.farmhouse,1);l.push({kind:`heal`,amount:n,x:t.x,z:t.z})}}return l}function Rt(e,t){let n=e.schedule;for(;e.spawned<n.length&&n[e.spawned].at<=e.waveTime+at;){let{type:r,lane:i}=n[e.spawned++],a=Ft(e,r,i);st(e,r).tier===`boss`&&(e.bossId=a.id,e.bossQuiz??={status:`waiting`,enemyId:a.id,readyAt:e.time+y.triggerDelay},t.push({kind:`bossSpawn`,enemyId:a.id,type:r}))}}function zt(e,t){let n=e.bossQuiz;return n?.status!==`resolved`||n.enemyId!==t.id||e.time+at>=n.until?null:n.correct?`破阵减速`:`暴怒疾行`}function Bt(e,t){let n=e.bossQuiz;if(e.phase!==`fight`||n?.status!==`ready`||n.enemyId!==e.bossId)return[];let r=e.enemies.find(e=>e.id===n.enemyId&&e.hp>0);if(!r)return[];let i=t?y.correctSlowSeconds:y.enrageSeconds;if(e.bossQuiz={status:`resolved`,enemyId:r.id,correct:t,until:e.time+i},!t){let t=Object.values(e.level.enemies).find(e=>e?.tier===`normal`),n=e.pathWorld[r.lane].length-2,i=y.enrageSummonCount,a=Math.min(.32,n/Math.max(1,i-1)),o=a*(i-1),s=Math.max(0,Math.min(n-o,r.seg+r.t-o/2));for(let n=0;n<i;n++)Ft(e,t.type,r.lane,s+n*a)}return[{kind:`bossQuizResolved`,correct:t,x:r.x,z:r.z}]}function Vt(e,t,n){e.phase=`fight`,e.prepareLeft=0,e.waveTime=0,e.spawned=0,e.schedule=j(e.level,e.level.waves[e.wave]),n.push({kind:`waveStart`,index:e.wave,bonus:t}),Rt(e,n)}function Ht(e,t,n){if(e.phase===`prepare`){e.prepareLeft=Math.max(0,e.prepareLeft-t),e.prepareLeft<=at&&Vt(e,0,n);return}let{waves:r,prepareSeconds:i}=e.level;e.waveTime+=t,Rt(e,n),e.spawned<e.schedule.length||e.enemies.length>0||(n.push({kind:`waveCleared`,index:e.wave}),e.wave===r.length-1?(e.phase=`won`,n.push({kind:`victory`})):(e.wave+=1,e.phase=`prepare`,e.prepareLeft=i))}function Ut(e,t){let n=e.attackSpeed&&e.time<e.attackSpeed.until?e.attackSpeed.factor:1;return t?e.time<t.frozenUntil?0:e.time<t.droughtUntil?n*te.drought.rateFactor:N(e,t)?n*b.drought.rateFactor:n:n}function Wt(e,t,n){for(let r of e.units){let i=nt(r);if(i.kind!==`tower`)continue;let a=Ut(e,r);if(!a||(r.cooldown-=t*a,r.cooldown>at))continue;let o;for(let t of e.enemies)t.hp<=0||lt(r,t)>i.range*c||(!o||Et(e,t)<Et(e,o))&&(o=t);o?(e.projectiles.push({id:e.nextId++,kind:i.shot,fromX:r.x,fromZ:r.z,targetId:o.id,damage:i.damage,eliteBonus:i.eliteBonus??0,slow:i.slow,t:0,heavy:i.shot===`wheat`&&r.level>=b.frost.heavyLevel,aoe:i.aoe*(i.shot===`water`&&A(e,`moist`)?b.moist.radiusFactor:1),x:r.x,z:r.z,toX:o.x,toZ:o.z}),r.cooldown+=i.interval,n.push({kind:`shot`,unitId:r.id,shot:i.shot})):r.cooldown=0}}function Gt(e,t,n){for(let r=e.projectiles.length-1;r>=0;--r){let i=e.projectiles[r],a=e.enemies.find(e=>e.id===i.targetId&&e.hp>0);a&&(i.toX=a.x,i.toZ=a.z),i.t+=t/_[i.kind];let o=Math.min(1,i.t);if(i.x=i.fromX+(i.toX-i.fromX)*o,i.z=i.fromZ+(i.toZ-i.fromZ)*o,i.t<1)continue;e.projectiles.splice(r,1);let s=i.aoe*c;n.push({kind:`impact`,shot:i.kind,x:i.toX,z:i.toZ,radius:s});for(let t of e.enemies){if(t.hp<=0||!(s>0?Math.hypot(t.x-i.toX,t.z-i.toZ)<=s:t===a))continue;i.slow>0&&(t.slow=Math.max(t.slow,i.slow),t.slowTimer=Math.max(t.slowTimer,g.waterSlowSeconds));let r=i.damage;i.kind===`water`?t.wetUntil=e.time+(A(e,`moist`)?b.moist.wetSeconds:g.wetSeconds):(st(e,t.type).tier!==`normal`&&(r*=1+i.eliteBonus),t.wetUntil>e.time&&(r*=1+g.wetWheatBonus));let o=i.kind===`wheat`&&(i.heavy||t.wetUntil>e.time);Mt(e,t,r,n,o?`piercing`:`normal`)}}}function Kt(e,t,n){for(let r of e.guards){if(r.expiresAt!==null&&e.time+at>=r.expiresAt){Ot(e,r);continue}if(r.hp<=0){if(r.respawnAt===null||e.time+at<r.respawnAt)continue;let t=At(r);r.x=t.x,r.z=t.z,r.hp=r.maxHp,r.respawnAt=null,r.spawnedAt=e.time,n.push({kind:`guardSpawn`,guardId:r.id,x:r.x,z:r.z})}if(r.flash=Math.max(0,r.flash-t),r.targetId===null){let n=At(r),i=lt(r,n),a=m.guardMarchSpeed*t;if(i>a){r.x+=(n.x-r.x)*a/i,r.z+=(n.z-r.z)*a/i;continue}r.x=n.x,r.z=n.z,kt(e,r)}let i=e.enemies.find(e=>e.id===r.targetId);if(i&&(r.strikeIn-=t,!(r.strikeIn>at))){if(r.strikeIn+=m.meleeInterval,i.stunTimer<=0){let t=e.time<r.shieldUntil?r.shield:0;r.hp-=st(e,i.type).bite*(1-r.damageReduction)*(1-t),r.flash=.24,n.push({kind:`guardHurt`,guardId:r.id})}Mt(e,i,r.damage,n),r.hp>0||(Ot(e,r),r.respawnAt=r.ownerId===null?null:e.time+m.guardRespawnSeconds,n.push({kind:`guardDown`,guardId:r.id,x:r.x,z:r.z}))}}e.guards=e.guards.filter(t=>t.expiresAt===null||t.hp>0&&e.time+at<t.expiresAt)}function qt(e,t){if(e.bossId===null)return;let n=e.enemies.find(t=>t.id===e.bossId);if(!n?.boss||n.hp<=0)return;let r=de(e,n,n.boss);if(!r)return;if(r.kind===`hatch`){let{type:i,count:a}=te.hatch,o=e.pathWorld[n.lane][r.index];t.push({kind:`summon`,...o});for(let t=0;t<a;t++)Ft(e,i,n.lane,r.index+(t-(a-1)/2)*.28);return}if(r.kind===`armor`){n.boss.armorUntil=e.time+te.armor.duration,n.boss.armorDamage=0,t.push({kind:`bossAction`,ability:r.kind,x:n.x,z:n.z});return}let i=e.units.find(e=>e.id===r.unitId);if(i){if(r.kind===`drought`){if(e.time<e.canalUntil)return;let t=te.drought;i.droughtUntil=e.time+t.duration*(M(e,i)?t.adjacentFactor:1)}else i.frozenUntil=e.time+te.freeze.duration;t.push({kind:`bossAction`,ability:r.kind,x:i.x,z:i.z})}}function Jt(e,t,n){for(let r of e.enemies){if(r.hp<=0)continue;let i=st(e,r.type);r.flash=Math.max(0,r.flash-t),r.slowTimer=Math.max(0,r.slowTimer-t),r.slowTimer===0&&(r.slow=0);let a=dt(e,Dt(e,r)),o=0;if(a?.type===`bush`){let s=nt(a);if(s.kind===`thorns`&&(o=s.slow,r.thornTimer+=t,r.thornTimer+at>=s.interval)){r.thornTimer-=s.interval;let t=i.speed>=g.fastEnemySpeed?ee(e,s.fastPierce):0;Mt(e,r,s.damage+t,n)}}else r.thornTimer=0;let s=r.stunTimer>0;if(r.stunTimer=Math.max(0,r.stunTimer-t),r.hp<=0||s||r.blocker!==null)continue;let c=e.bossQuiz,l=t;if(c?.status===`resolved`&&c.enemyId===r.id){let n=Math.max(0,Math.min(t,c.until-e.time+t));l+=n*(c.correct?-y.correctSlowRate:y.enrageSpeedBoost)}r.t+=r.speed*Math.max(0,1-Math.max(r.slow,o))*Math.max(0,l),r.hop+=t*(i.look.hop?9:4);let u=Math.floor(r.t);r.seg+=u,r.t-=u,r.seg>=e.pathWorld[r.lane].length-1?(e.farmhouseHp=Math.max(0,e.farmhouseHp-i.leak),r.hp=0,e.bossId===r.id&&(e.bossId=null),n.push({kind:`enemyLeaked`,enemyId:r.id,type:r.type,damage:i.leak})):Nt(e,r)}e.enemies=e.enemies.filter(e=>e.hp>0),e.farmhouseHp<=0&&(e.phase=`lost`,n.push({kind:`defeat`}))}function Yt(e,t){let n=[],r=Math.min(Math.max(t,0),v);if(r<=0)return n;for(let t=0;t<e.speed&&ct(e);t+=1){let t=e.bossQuiz,i=t?.status===`waiting`&&e.bossId===t.enemyId,a=i?Math.min(r,t.readyAt-e.time):r;e.time+=a;let o=e.energyRegen&&e.time<e.energyRegen.until?e.energyRegen.factor:1;e.energy=Math.min(p.max,e.energy+p.regenPerSecond*o*a);for(let t of e.level.skills){let n=(e.cooldowns[t]??0)-a;e.cooldowns[t]=n>at?n:0}if(Ht(e,a,n),!ct(e))break;if(qt(e,n),Wt(e,a,n),Gt(e,a,n),Kt(e,a,n),Jt(e,a,n),i&&e.time+at>=t.readyAt&&e.phase===`fight`&&e.bossId===t.enemyId){let r=e.enemies.find(e=>e.id===t.enemyId);e.bossQuiz={status:`ready`,enemyId:r.id},n.push({kind:`bossQuizReady`,enemyId:r.id,type:r.type});break}}return n}var Xt=`suishi-shoutian.codex.v1`;function Zt(){try{let e=localStorage.getItem(Xt);if(!e)return[];let t=JSON.parse(e);return Array.isArray(t)?t.filter(e=>ge.includes(e)):[]}catch{return[]}}function Qt(e){try{localStorage.setItem(Xt,JSON.stringify(e))}catch{}}function $t(){try{localStorage.removeItem(Xt)}catch{}return[]}function en(e,t){return e.includes(t)?null:[...e,t]}function tn(e,t){if(t.kind===`enemy`){let n=e.enemies.find(e=>e.id===t.id&&e.hp>0);if(!n)return null;let r=st(e,n.type),i=[];n.wetUntil>e.time&&i.push(`湿润`),(n.slowTimer>0||dt(e,Dt(e,n))?.type===`bush`)&&i.push(`减速`),n.stunTimer>0&&i.push(`定身`),n.blocker!==null&&i.push(`拦截`),n.frostSkin&&i.push(`霜皮`),A(e,`snow`)&&r.tier===`elite`&&i.push(`耐轻伤`);let a=n.boss&&pe(e,n.boss);a&&i.push(a);let o=zt(e,n);return o&&i.push(o),Object.freeze({kind:`enemy`,id:n.id,type:n.type,name:r.name,isBoss:r.tier===`boss`,hp:n.hp,maxHp:n.maxHp,speed:n.speed,bite:r.bite,leak:r.leak,traitName:r.traitName,traitDesc:r.desc,activeEffects:Object.freeze(i)})}let n=e.units.find(e=>e.id===t.id);if(!n)return null;let r=tt[n.type],i=nt(n),a=[];if(i.kind===`tower`){let t=e.enemies.find(t=>t.id===e.bossId)?.boss?.cast;t&&`unitId`in t&&t.unitId===n.id&&a.push(t.kind===`freeze`?`寒晶锁定`:`旱纹锁定`),e.time<n.frozenUntil&&a.push(`冰封`),e.time<e.canalUntil?a.push(`引渠保护`):e.time<n.droughtUntil?a.push(`炎魔暑旱`):N(e,n)&&a.push(`暑旱`),n.type===`paddy`&&A(e,`moist`)&&a.push(`润泽`)}let o=i.kind===`tower`?i.interval/Ut(e,n):i.kind===`barracks`?m.meleeInterval:i.interval;return Object.freeze({kind:`unit`,id:n.id,type:n.type,name:r.name,level:n.level,maxLevel:r.levels.length,activeEffects:Object.freeze(a),damage:i.kind===`barracks`?0:i.damage,attackInterval:o,attackSpeedLabel:`${(1/o).toFixed(2)} 次/秒`,range:i.range,guardHp:i.kind===`barracks`?i.guardHp:0,guardDamage:i.kind===`barracks`?i.guardDamage:0,slowRate:i.kind===`barracks`?0:i.slow,traitName:r.traitName,traitDesc:r.traitDesc})}function nn(e,t){return!e||!t?e===t:e.id!==t.id||e.type!==t.type||e.kind!==t.kind||e.activeEffects.length!==t.activeEffects.length||e.activeEffects.some((e,n)=>e!==t.activeEffects[n])?!1:e.kind===`enemy`&&t.kind===`enemy`?e.hp===t.hp:e.kind===`unit`&&t.kind===`unit`&&e.level===t.level&&e.attackInterval===t.attackInterval}function rn(){let e=null,t=new Set;return{reader:{getSnapshot:()=>e,subscribe(n){return t.add(n),n(e),()=>{t.delete(n)}}},publish(n){if(!nn(e,n)){e=n;for(let n of t)n(e)}}}}var an=rn(),on=an.reader,sn=an.publish,cn={spring:`春`,summer:`夏`,autumn:`秋`,winter:`冬`},ln=[`spring`,`summer`,`autumn`,`winter`],un=`suishi-shoutian.progress.v1`,dn=ln.length*3;function fn(){return Object.fromEntries(ln.map(e=>[e,0]))}function pn(){let e=fn(),t=!1;try{let n=localStorage.getItem(un);if(!n)return{stars:e,demo:t};let r=JSON.parse(n);for(let t of ln){let n=r.stars?.[t];typeof n==`number`&&Number.isFinite(n)&&(e[t]=Math.max(0,Math.min(3,Math.floor(n))))}t=r.demo===!0}catch{}return{stars:e,demo:t}}function mn(e,t){try{localStorage.setItem(un,JSON.stringify({stars:e,demo:t}))}catch{}}function hn(e,t){let n={};return ln.forEach((r,i)=>{let a=i===0?0:e[ln[i-1]];n[r]={stars:e[r],unlocked:t||i===0||e[r]>0||a>0}}),{seasons:n,totalStars:ln.reduce((t,n)=>t+e[n],0),demo:t}}function gn(e){return e>=10?3:e>=6?2:+(e>=1)}function _n(){let{stars:e,demo:t}=pn();return hn(e,t)}function vn(e,t){let{stars:n,demo:r}=pn(),i=gn(t);return i>n[e]&&(n[e]=i),mn(n,r),hn(n,r)}function yn(e){let{stars:t}=pn();return mn(t,e),hn(t,e)}function bn(){try{localStorage.removeItem(un)}catch{}return hn(fn(),!1)}var xn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Sn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Cn=1e3,wn=1001,Tn=1002,En=1003,Dn=1004,On=1005,kn=1006,An=1007,jn=1008,Mn=1009,Nn=1010,Pn=1011,Fn=1012,In=1013,Ln=1014,Rn=1015,zn=1016,Bn=1017,Vn=1018,Hn=1020,Un=35902,Wn=35899,Gn=1021,Kn=1022,qn=1023,Jn=1026,Yn=1027,Xn=1028,Zn=1029,Qn=1030,$n=1031,er=1033,tr=33776,nr=33777,rr=33778,ir=33779,ar=35840,or=35841,sr=35842,cr=35843,lr=36196,ur=37492,dr=37496,fr=37488,pr=37489,mr=37490,hr=37491,gr=37808,_r=37809,vr=37810,yr=37811,br=37812,xr=37813,Sr=37814,Cr=37815,wr=37816,Tr=37817,Er=37818,Dr=37819,Or=37820,kr=37821,Ar=36492,jr=36494,Mr=36495,Nr=36283,Pr=36284,Fr=36285,Ir=36286,Lr=2300,Rr=2301,zr=2302,Br=2303,Vr=2400,Hr=2401,Ur=2402,Wr=3200,Gr=`srgb`,Kr=`srgb-linear`,qr=`linear`,Jr=`srgb`,Yr=7680,Xr=35044,Zr=35048,Qr=2e3;function $r(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ei(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ti(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ni(){let e=ti(`canvas`);return e.style.display=`block`,e}var ri={};function ii(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ai(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=ai(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=ai(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function oi(...e){let t=e.join(` `);t in ri||(ri[t]=!0,V(...e))}function si(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ci={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ui=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),di=1234567,fi=Math.PI/180,pi=180/Math.PI;function mi(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ui[e&255]+ui[e>>8&255]+ui[e>>16&255]+ui[e>>24&255]+`-`+ui[t&255]+ui[t>>8&255]+`-`+ui[t>>16&15|64]+ui[t>>24&255]+`-`+ui[n&63|128]+ui[n>>8&255]+`-`+ui[n>>16&255]+ui[n>>24&255]+ui[r&255]+ui[r>>8&255]+ui[r>>16&255]+ui[r>>24&255]).toLowerCase()}function hi(e,t,n){return Math.max(t,Math.min(n,e))}function gi(e,t){return(e%t+t)%t}function _i(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function vi(e,t,n){return e===t?0:(n-e)/(t-e)}function yi(e,t,n){return(1-n)*e+n*t}function bi(e,t,n,r){return yi(e,t,1-Math.exp(-n*r))}function xi(e,t=1){return t-Math.abs(gi(e,t*2)-t)}function Si(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Ci(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function wi(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Ti(e,t){return e+Math.random()*(t-e)}function Ei(e){return e*(.5-Math.random())}function Di(e){e!==void 0&&(di=e);let t=di+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Oi(e){return e*fi}function ki(e){return e*pi}function Ai(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function ji(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Mi(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ni(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Pi(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fi(e,t){if(t.constructor===Float32Array)return e;let n=Pi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ii(e,t){if(t.constructor===Float32Array)return e;let n=Pi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Li={DEG2RAD:fi,RAD2DEG:pi,generateUUID:mi,clamp:hi,euclideanModulo:gi,mapLinear:_i,inverseLerp:vi,lerp:yi,damp:bi,pingpong:xi,smoothstep:Si,smootherstep:Ci,randInt:wi,randFloat:Ti,randFloatSpread:Ei,seededRandom:Di,degToRad:Oi,radToDeg:ki,isPowerOfTwo:Ai,ceilPowerOfTwo:ji,floorPowerOfTwo:Mi,setQuaternionFromProperEuler:Ni,normalize:Ii,denormalize:Fi},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(hi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ri=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hi(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this.z=hi(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this.z=hi(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zi.copy(this).projectOnVector(e),this.sub(zi)}reflect(e){return this.sub(zi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(hi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zi=new W,Bi=new Ri,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return oi(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Vi.makeScale(e,t)),this}rotate(e){return oi(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Vi.makeRotation(-e)),this}translate(e,t){return oi(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Vi.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vi=new G,Hi=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ui=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wi(){let e={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ki(e.r),e.g=Ki(e.g),e.b=Ki(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=qi(e.r),e.g=qi(e.g),e.b=qi(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?qr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Kr]:{primaries:t,whitePoint:r,transfer:qr,toXYZ:Hi,fromXYZ:Ui,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Gr},outputColorSpaceConfig:{drawingBufferColorSpace:Gr}},[Gr]:{primaries:t,whitePoint:r,transfer:Jr,toXYZ:Hi,fromXYZ:Ui,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Gr}}}),e}var Gi=Wi();function Ki(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function qi(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ji,Yi=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ji===void 0&&(Ji=ti(`canvas`)),Ji.width=e.width,Ji.height=e.height;let t=Ji.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ti(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ki(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ki(t[e]/255)*255):t[e]=Ki(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Xi=0,Zi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xi++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Qi(r[t].image)):e.push(Qi(r[t]))}else e=Qi(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Qi(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Yi.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var $i=0,ea=new W,ta=class e extends li{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=wn,i=wn,a=kn,o=jn,s=qn,c=Mn,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$i++}),this.uuid=mi(),this.name=``,this.source=new Zi(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ea).x}get height(){return this.source.getSize(ea).y}get depth(){return this.source.getSize(ea).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cn:e.x-=Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case Tn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Cn:e.y-=Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case Tn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ta.DEFAULT_IMAGE=null,ta.DEFAULT_MAPPING=300,ta.DEFAULT_ANISOTROPY=1;var na=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this.z=hi(this.z,e.z,t.z),this.w=hi(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this.z=hi(this.z,e,t),this.w=hi(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ra=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new na(0,0,e,t),this.scissorTest=!1,this.viewport=new na(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ta({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Zi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ia=class extends ra{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends ta{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=En,this.minFilter=En,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},oa=class extends ta{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=En,this.minFilter=En,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},sa=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ca.setFromMatrixColumn(e,0).length(),i=1/ca.setFromMatrixColumn(e,1).length(),a=1/ca.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ua,e,da)}lookAt(e,t,n){let r=this.elements;return ma.subVectors(e,t),ma.lengthSq()===0&&(ma.z=1),ma.normalize(),fa.crossVectors(n,ma),fa.lengthSq()===0&&(Math.abs(n.z)===1?ma.x+=1e-4:ma.z+=1e-4,ma.normalize(),fa.crossVectors(n,ma)),fa.normalize(),pa.crossVectors(ma,fa),r[0]=fa.x,r[4]=pa.x,r[8]=ma.x,r[1]=fa.y,r[5]=pa.y,r[9]=ma.y,r[2]=fa.z,r[6]=pa.z,r[10]=ma.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ca.set(r[0],r[1],r[2]).length(),o=ca.set(r[4],r[5],r[6]).length(),s=ca.set(r[8],r[9],r[10]).length();i<0&&(a=-a),la.copy(this);let c=1/a,l=1/o,u=1/s;return la.elements[0]*=c,la.elements[1]*=c,la.elements[2]*=c,la.elements[4]*=l,la.elements[5]*=l,la.elements[6]*=l,la.elements[8]*=u,la.elements[9]*=u,la.elements[10]*=u,t.setFromRotationMatrix(la),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Qr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Qr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ca=new W,la=new sa,ua=new W(0,0,0),da=new W(1,1,1),fa=new W,pa=new W,ma=new W,ha=new sa,ga=new Ri,_a=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(hi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-hi(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(hi(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-hi(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(hi(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-hi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ha.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ha,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ga.setFromEuler(this),this.setFromQuaternion(ga,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_a.DEFAULT_ORDER=`XYZ`;var va=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ya=0,ba=new W,xa=new Ri,Sa=new sa,Ca=new W,wa=new W,Ta=new W,Ea=new Ri,Da=new W(1,0,0),Oa=new W(0,1,0),ka=new W(0,0,1),Aa={type:`added`},ja={type:`removed`},Ma={type:`childadded`,child:null},Na={type:`childremoved`,child:null},Pa=class e extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ya++}),this.uuid=mi(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new _a,r=new Ri,i=new W(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sa},normalMatrix:{value:new G}}),this.matrix=new sa,this.matrixWorld=new sa,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.multiply(xa),this}rotateOnWorldAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.premultiply(xa),this}rotateX(e){return this.rotateOnAxis(Da,e)}rotateY(e){return this.rotateOnAxis(Oa,e)}rotateZ(e){return this.rotateOnAxis(ka,e)}translateOnAxis(e,t){return ba.copy(e).applyQuaternion(this.quaternion),this.position.add(ba.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Da,e)}translateY(e){return this.translateOnAxis(Oa,e)}translateZ(e){return this.translateOnAxis(ka,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sa.lookAt(wa,Ca,this.up):Sa.lookAt(Ca,wa,this.up),this.quaternion.setFromRotationMatrix(Sa),r&&(Sa.extractRotation(r.matrixWorld),xa.setFromRotationMatrix(Sa),this.quaternion.premultiply(xa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Aa),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ja),Na.child=e,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Aa),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,e,Ta),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,Ea,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Pa.DEFAULT_UP=new W(0,1,0),Pa.DEFAULT_MATRIX_AUTO_UPDATE=!0,Pa.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var K=class extends Pa{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Fa={type:`move`},Ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new K,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new K,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new K,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fa)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new K;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},La={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ra={h:0,s:0,l:0},za={h:0,s:0,l:0};function Ba(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gi.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Gi.workingColorSpace){return this.r=e,this.g=t,this.b=n,Gi.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Gi.workingColorSpace){if(e=gi(e,1),t=hi(t,0,1),n=hi(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ba(i,r,e+1/3),this.g=Ba(i,r,e),this.b=Ba(i,r,e-1/3)}return Gi.colorSpaceToWorking(this,r),this}setStyle(e,t=Gr){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gr){let n=La[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gr){return Gi.workingToColorSpace(Va.copy(this),e),Math.round(hi(Va.r*255,0,255))*65536+Math.round(hi(Va.g*255,0,255))*256+Math.round(hi(Va.b*255,0,255))}getHexString(e=Gr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gi.workingColorSpace){Gi.workingToColorSpace(Va.copy(this),t);let n=Va.r,r=Va.g,i=Va.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Gi.workingColorSpace){return Gi.workingToColorSpace(Va.copy(this),t),e.r=Va.r,e.g=Va.g,e.b=Va.b,e}getStyle(e=Gr){Gi.workingToColorSpace(Va.copy(this),e);let t=Va.r,n=Va.g,r=Va.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ra),this.setHSL(Ra.h+e,Ra.s+t,Ra.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ra),e.getHSL(za);let n=yi(Ra.h,za.h,t),r=yi(Ra.s,za.s,t),i=yi(Ra.l,za.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Va=new q;q.NAMES=La;var Ha=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new q(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ua=class extends Pa{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _a,this.environmentIntensity=1,this.environmentRotation=new _a,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wa=new W,Ga=new W,Ka=new W,qa=new W,Ja=new W,Ya=new W,Xa=new W,Za=new W,Qa=new W,$a=new W,eo=new na,to=new na,no=new na,ro=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Wa.subVectors(e,t),r.cross(Wa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Wa.subVectors(r,t),Ga.subVectors(n,t),Ka.subVectors(e,t);let a=Wa.dot(Wa),o=Wa.dot(Ga),s=Wa.dot(Ka),c=Ga.dot(Ga),l=Ga.dot(Ka),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,qa)!==null&&qa.x>=0&&qa.y>=0&&qa.x+qa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,qa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,qa.x),s.addScaledVector(a,qa.y),s.addScaledVector(o,qa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return eo.setScalar(0),to.setScalar(0),no.setScalar(0),eo.fromBufferAttribute(e,t),to.fromBufferAttribute(e,n),no.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(eo,i.x),a.addScaledVector(to,i.y),a.addScaledVector(no,i.z),a}static isFrontFacing(e,t,n,r){return Wa.subVectors(n,t),Ga.subVectors(e,t),Wa.cross(Ga).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wa.subVectors(this.c,this.b),Ga.subVectors(this.a,this.b),Wa.cross(Ga).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ja.subVectors(r,n),Ya.subVectors(i,n),Za.subVectors(e,n);let s=Ja.dot(Za),c=Ya.dot(Za);if(s<=0&&c<=0)return t.copy(n);Qa.subVectors(e,r);let l=Ja.dot(Qa),u=Ya.dot(Qa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ja,a);$a.subVectors(e,i);let f=Ja.dot($a),p=Ya.dot($a);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ya,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Xa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Xa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ja,a).addScaledVector(Ya,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},io=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,oo):oo.fromBufferAttribute(r,t),oo.applyMatrix4(e.matrixWorld),this.expandByPoint(oo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),so.copy(e.boundingBox)),so.applyMatrix4(e.matrixWorld),this.union(so)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oo),oo.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ho),go.subVectors(this.max,ho),co.subVectors(e.a,ho),lo.subVectors(e.b,ho),uo.subVectors(e.c,ho),fo.subVectors(lo,co),po.subVectors(uo,lo),mo.subVectors(co,uo);let t=[0,-fo.z,fo.y,0,-po.z,po.y,0,-mo.z,mo.y,fo.z,0,-fo.x,po.z,0,-po.x,mo.z,0,-mo.x,-fo.y,fo.x,0,-po.y,po.x,0,-mo.y,mo.x,0];return!yo(t,co,lo,uo,go)||(t=[1,0,0,0,1,0,0,0,1],!yo(t,co,lo,uo,go))?!1:(_o.crossVectors(fo,po),t=[_o.x,_o.y,_o.z],yo(t,co,lo,uo,go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ao[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ao[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ao[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ao[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ao[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ao[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ao[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ao[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ao)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ao=[new W,new W,new W,new W,new W,new W,new W,new W],oo=new W,so=new io,co=new W,lo=new W,uo=new W,fo=new W,po=new W,mo=new W,ho=new W,go=new W,_o=new W,vo=new W;function yo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){vo.fromArray(e,a);let o=i.x*Math.abs(vo.x)+i.y*Math.abs(vo.y)+i.z*Math.abs(vo.z),s=t.dot(vo),c=n.dot(vo),l=r.dot(vo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var bo=new W,xo=new U,So=0,Co=class extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:So++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Xr,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=e===void 0?void 0:Pi(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix4(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyNormalMatrix(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.transformDirection(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Fi(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ii(e,this.array):Math.round(e*t)}},wo=class extends Co{constructor(e,t,n){super(new Uint16Array(e),t,n)}},To=class extends Co{constructor(e,t,n){super(new Uint32Array(e),t,n)}},J=class extends Co{constructor(e,t,n){super(new Float32Array(e),t,n)}},Eo=new io,Do=new W,Oo=new W,ko=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Eo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Do.subVectors(e,this.center);let t=Do.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Do,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Do.copy(e.center).add(Oo)),this.expandByPoint(Do.copy(e.center).sub(Oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ao=0,jo=new sa,Mo=new Pa,No=new W,Po=new io,Fo=new io,Io=new W,Lo=class e extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ao++}),this.uuid=mi(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new($r(e)?To:wo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jo.makeRotationFromQuaternion(e),this.applyMatrix4(jo),this}rotateX(e){return jo.makeRotationX(e),this.applyMatrix4(jo),this}rotateY(e){return jo.makeRotationY(e),this.applyMatrix4(jo),this}rotateZ(e){return jo.makeRotationZ(e),this.applyMatrix4(jo),this}translate(e,t,n){return jo.makeTranslation(e,t,n),this.applyMatrix4(jo),this}scale(e,t,n){return jo.makeScale(e,t,n),this.applyMatrix4(jo),this}lookAt(e){return Mo.lookAt(e),Mo.updateMatrix(),this.applyMatrix4(Mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(No).negate(),this.translate(No.x,No.y,No.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new J(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new io);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Po.setFromBufferAttribute(n),this.morphTargetsRelative?(Io.addVectors(this.boundingBox.min,Po.min),this.boundingBox.expandByPoint(Io),Io.addVectors(this.boundingBox.max,Po.max),this.boundingBox.expandByPoint(Io)):(this.boundingBox.expandByPoint(Po.min),this.boundingBox.expandByPoint(Po.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ko);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(Po.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Fo.setFromBufferAttribute(n),this.morphTargetsRelative?(Io.addVectors(Po.min,Fo.min),Po.expandByPoint(Io),Io.addVectors(Po.max,Fo.max),Po.expandByPoint(Io)):(Po.expandByPoint(Fo.min),Po.expandByPoint(Fo.max))}Po.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Io.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Io));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Io.fromBufferAttribute(a,t),o&&(No.fromBufferAttribute(e,t),Io.add(No)),r=Math.max(r,n.distanceToSquared(Io))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Co(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Co(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Io.fromBufferAttribute(e,t),Io.normalize(),e.setXYZ(t,Io.x,Io.y,Io.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Co(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ro=new W,zo=new W,Bo=new G,Vo=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ro.subVectors(n,t).cross(zo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ro),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bo.getNormalMatrix(e),r=this.coplanarPoint(Ro).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ho=0,Uo=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ho++}),this.uuid=mi(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yr,this.stencilZFail=Yr,this.stencilZPass=Yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Vo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Wo=new W,Go=new W,Ko=new W,qo=new W,Jo=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wo.copy(this.origin).addScaledVector(this.direction,t),Wo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Go.copy(e).add(t).multiplyScalar(.5),Ko.copy(t).sub(e).normalize(),qo.copy(this.origin).sub(Go);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ko),o=qo.dot(this.direction),s=-qo.dot(Ko),c=qo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Go).addScaledVector(Ko,d),f}intersectSphere(e,t){if(e.radius<0)return null;Wo.subVectors(e.center,this.origin);let n=Wo.dot(this.direction),r=Wo.dot(Wo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Wo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,oe=k-te*A,se=j-ee*N,ce=M-te*N,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ne*(le*D+ue*A+de*N);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yo=class extends Uo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _a,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xo=new sa,Zo=new Jo,Qo=new ko,$o=new W,es=new W,ts=new W,ns=new W,rs=new W,is=new W,as=new W,os=new W,ss=class extends Pa{constructor(e=new Lo,t=new Yo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){is.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(rs.fromBufferAttribute(s,e),a?is.addScaledVector(rs,r):is.addScaledVector(rs.sub(t),r))}t.add(is)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(i),Zo.copy(e.ray).recast(e.near),Qo.containsPoint(Zo.origin)===!1&&(Zo.intersectSphere(Qo,$o)===null||Zo.origin.distanceToSquared($o)>(e.far-e.near)**2)||(Xo.copy(i).invert(),Zo.copy(e.ray).applyMatrix4(Xo),(n.boundingBox===null||Zo.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Zo)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ls(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ls(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ls(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ls(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function cs(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;os.copy(s),os.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(os);return l<n.near||l>n.far?null:{distance:l,point:os.clone(),object:e}}function ls(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,es),e.getVertexPosition(c,ts),e.getVertexPosition(l,ns);let u=cs(e,t,n,r,es,ts,ns,as);if(u){let e=new W;ro.getBarycoord(as,es,ts,ns,e),i&&(u.uv=ro.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=ro.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=ro.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};ro.getNormal(es,ts,ns,t.normal),u.face=t,u.barycoord=e}return u}var us=class extends ta{constructor(e=null,t=1,n=1,r,i,a,o,s,c=En,l=En,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ds=class extends Co{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fs=new sa,ps=new sa,ms=[],hs=new io,gs=new sa,_s=new ss,vs=new ko,ys=class extends ss{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,gs)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new io),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),hs.copy(e.boundingBox).applyMatrix4(fs),this.boundingBox.union(hs)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ko),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),vs.copy(e.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(n),e.ray.intersectsSphere(vs)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,fs),ps.multiplyMatrices(n,fs),_s.matrixWorld=ps,_s.raycast(e,ms);for(let e=0,n=ms.length;e<n;e++){let n=ms[e];n.instanceId=i,n.object=this,t.push(n)}ms.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new us(new Float32Array(r*this.count),r,this.count,Xn,Rn));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bs=new ko,xs=new U(.5,.5),Ss=new W,Cs=class{constructor(e=new Vo,t=new Vo,n=new Vo,r=new Vo,i=new Vo,a=new Vo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){return bs.center.set(0,0,0),bs.radius=.7071067811865476+xs.distanceTo(e.center),bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ss.x=r.normal.x>0?e.max.x:e.min.x,Ss.y=r.normal.y>0?e.max.y:e.min.y,Ss.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ss)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ws=new sa,Ts=class e{constructor(){this.coordinateSystem=Qr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ws.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Cs),n[e].setFromProjectionMatrix(ws,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Cs),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Es=class extends Uo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ds=new W,Os=new W,ks=new sa,As=new Jo,js=new ko,Ms=new W,Ns=new W,Ps=class extends Pa{constructor(e=new Lo,t=new Es){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ds.fromBufferAttribute(t,e-1),Os.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ds.distanceTo(Os);e.setAttribute(`lineDistance`,new J(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(r),js.radius+=i,e.ray.intersectsSphere(js)===!1)return;ks.copy(r).invert(),As.copy(e.ray).applyMatrix4(ks);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Fs(this,e,As,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Fs(this,e,As,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Fs(this,e,As,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Fs(this,e,As,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Fs(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ds.fromBufferAttribute(s,i),Os.fromBufferAttribute(s,a),n.distanceSqToSegment(Ds,Os,Ms,Ns)>r)return;Ms.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ms);if(!(c<t.near||c>t.far))return{distance:c,point:Ns.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Is=new W,Ls=new W,Rs=class extends Ps{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Is.fromBufferAttribute(t,e),Ls.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Is.distanceTo(Ls);e.setAttribute(`lineDistance`,new J(n,1))}else V(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},zs=class extends Uo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bs=new sa,Vs=new Jo,Hs=new ko,Us=new W,Ws=class extends Pa{constructor(e=new Lo,t=new zs){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(r),Hs.radius+=i,e.ray.intersectsSphere(Hs)===!1)return;Bs.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(Bs);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Us.fromBufferAttribute(l,n),Gs(Us,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Us.fromBufferAttribute(l,a),Gs(Us,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Gs(e,t,n,r,i,a,o){let s=Vs.distanceSqToPoint(e);if(s<n){let n=new W;Vs.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ks=class extends ta{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qs=class extends ta{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Js=class extends ta{constructor(e,t,n=Ln,r,i,a,o=En,s=En,c,l=Jn,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ys=class extends Js{constructor(e,t=Ln,n=301,r,i,a=En,o=En,s,c=Jn){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xs=class extends ta{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zs=class e extends Lo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Qs=class e extends Lo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`normal`,new J(o,3)),this.setAttribute(`uv`,new J(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$s=class e extends Lo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function _(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ec=class e extends $s{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tc=class e extends Lo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new J(i,3)),this.setAttribute(`normal`,new J(i.slice(),3)),this.setAttribute(`uv`,new J(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},nc=class e extends tc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},rc=new W,ic=new W,ac=new W,oc=new ro,sc=class extends Lo{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(fi*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=oc;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),oc.getNormal(ac),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=oc[c[e]],o=oc[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(ac.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:ac.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;rc.fromBufferAttribute(a,t),ic.fromBufferAttribute(a,n),d.push(rc.x,rc.y,rc.z),d.push(ic.x,ic.y,ic.z)}this.setAttribute(`position`,new J(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},cc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new W);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new sa;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(hi(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(hi(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},lc=class extends cc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uc=class extends lc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function dc(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var fc=new W,pc=new W,mc=new dc,hc=new dc,gc=new dc,_c=class extends cc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(pc.subVectors(r[0],r[1]).add(r[0]),c=pc);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(fc.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=fc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),mc.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),hc.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),gc.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(mc.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),hc.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),gc.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(mc.calc(s),hc.calc(s),gc.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vc(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function yc(e,t){let n=1-e;return n*n*t}function bc(e,t){return 2*(1-e)*e*t}function xc(e,t){return e*e*t}function Sc(e,t,n,r){return yc(e,t)+bc(e,n)+xc(e,r)}function Cc(e,t){let n=1-e;return n*n*n*t}function wc(e,t){let n=1-e;return 3*n*n*e*t}function Tc(e,t){return 3*(1-e)*e*e*t}function Ec(e,t){return e*e*e*t}function Dc(e,t,n,r,i){return Cc(e,t)+wc(e,n)+Tc(e,r)+Ec(e,i)}var Oc=class extends cc{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Dc(e,r.x,i.x,a.x,o.x),Dc(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kc=class extends cc{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Dc(e,r.x,i.x,a.x,o.x),Dc(e,r.y,i.y,a.y,o.y),Dc(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ac=class extends cc{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jc=class extends cc{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mc=class extends cc{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Sc(e,r.x,i.x,a.x),Sc(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nc=class extends cc{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Sc(e,r.x,i.x,a.x),Sc(e,r.y,i.y,a.y),Sc(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pc=class extends cc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(vc(o,s.x,c.x,l.x,u.x),vc(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},Fc=Object.freeze({__proto__:null,ArcCurve:uc,CatmullRomCurve3:_c,CubicBezierCurve:Oc,CubicBezierCurve3:kc,EllipseCurve:lc,LineCurve:Ac,LineCurve3:jc,QuadraticBezierCurve:Mc,QuadraticBezierCurve3:Nc,SplineCurve:Pc}),Ic=class extends cc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Fc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Fc[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Lc=class extends Ic{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ac(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Mc(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Oc(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Pc([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new lc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Rc=class extends Lc{constructor(e){super(e),this.uuid=mi(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Lc().fromJSON(n))}return this}};function zc(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Bc(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=qc(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Hc(a,o,n,s,c,l,0),o}function Bc(e,t,n,r,i){let a;if(i===_l(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ml(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ml(i/r|0,e[i],e[i+1],a);return a&&ol(a,a.next)&&(hl(a),a=a.next),a}function Vc(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ol(n,n.next)||al(n.prev,n,n.next)===0)){if(hl(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Hc(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Qc(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Wc(e,r,i,a):Uc(e))t.push(c.i,e.i,l.i),hl(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Gc(Vc(e),t),Hc(e,t,n,r,i,a,2)):o===2&&Kc(e,t,n,r,i,a):Hc(Vc(e),t,n,r,i,a,1);break}}}function Uc(e){let t=e.prev,n=e,r=e.next;if(al(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&rl(i,s,a,c,o,l,m.x,m.y)&&al(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Wc(e,t,n,r){let i=e.prev,a=e,o=e.next;if(al(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=el(p,m,t,n,r),v=el(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&rl(s,u,c,d,l,f,y.x,y.y)&&al(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&rl(s,u,c,d,l,f,b.x,b.y)&&al(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&rl(s,u,c,d,l,f,y.x,y.y)&&al(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&rl(s,u,c,d,l,f,b.x,b.y)&&al(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Gc(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ol(r,i)&&sl(r,n,n.next,i)&&dl(r,i)&&dl(i,r)&&(t.push(r.i,n.i,i.i),hl(n),hl(n.next),n=e=i),n=n.next}while(n!==e);return Vc(n)}function Kc(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&il(o,e)){let s=pl(o,e);o=Vc(o,o.next),s=Vc(s,s.next),Hc(o,t,n,r,i,a,0),Hc(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function qc(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Bc(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(tl(o))}i.sort(Jc);for(let e=0;e<i.length;e++)n=Yc(i[e],n);return n}function Jc(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Yc(e,t){let n=Xc(e,t);if(!n)return t;let r=pl(n,e);return Vc(r,r.next),Vc(n,n.next)}function Xc(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ol(e,n))return n;do{if(ol(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&nl(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);dl(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Zc(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Zc(e,t){return al(e.prev,e,t.prev)<0&&al(t.next,e,e.next)<0}function Qc(e,t,n,r){let i=e;do i.z===0&&(i.z=el(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,$c(i)}function $c(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function el(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function tl(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function nl(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function rl(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&nl(e,t,n,r,i,a,o,s)}function il(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ul(e,t)&&(dl(e,t)&&dl(t,e)&&fl(e,t)&&(al(e.prev,e,t.prev)||al(e,t.prev,t))||ol(e,t)&&al(e.prev,e,e.next)>0&&al(t.prev,t,t.next)>0)}function al(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ol(e,t){return e.x===t.x&&e.y===t.y}function sl(e,t,n,r){let i=ll(al(e,t,n)),a=ll(al(e,t,r)),o=ll(al(n,r,e)),s=ll(al(n,r,t));return!!(i!==a&&o!==s||i===0&&cl(e,n,t)||a===0&&cl(e,r,t)||o===0&&cl(n,e,r)||s===0&&cl(n,t,r))}function cl(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ll(e){return e>0?1:e<0?-1:0}function ul(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&sl(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function dl(e,t){return al(e.prev,e,e.next)<0?al(e,t,e.next)>=0&&al(e,e.prev,t)>=0:al(e,t,e.prev)<0||al(e,e.next,t)<0}function fl(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function pl(e,t){let n=gl(e.i,e.x,e.y),r=gl(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ml(e,t,n,r){let i=gl(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function hl(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function gl(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _l(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var vl=class{static triangulate(e,t,n=2){return zc(e,t,n)}},yl=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];bl(e),xl(n,e);let a=e.length;t.forEach(bl);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,xl(n,t[e]);let o=vl.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function bl(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function xl(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Sl=class e extends Lo{constructor(e=new Rc([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new J(r,3)),this.setAttribute(`uv`,new J(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Cl:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new W,b=new W,x=new W}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!yl.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];yl.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||H(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,ee=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}let te;if(p===0)te=yl.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=yl.triangulateShape(e,t)}let ne=te.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ee[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ee[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}ie(),ae();function ie(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ne;e++){let n=te[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ne;e++){let n=te[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=te[e];ce(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=te[e];ce(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ae(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){ue(e),ue(t),ue(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);de(o[0]),de(o[1]),de(o[2])}function le(e,t,i,a){ue(e),ue(t),ue(a),ue(t),ue(i),ue(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);de(s[0]),de(s[1]),de(s[3]),de(s[1]),de(s[2]),de(s[3])}function ue(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function de(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return wl(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Fc[i.type]().fromJSON(i)),new e(r,t.options)}},Cl={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}};function wl(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Tl=class e extends tc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},El=class e extends tc{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Dl=class e extends Lo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ol=class e extends Lo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new W,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new J(s,3)),this.setAttribute(`normal`,new J(c,3)),this.setAttribute(`uv`,new J(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},kl=class e extends Lo{constructor(e=new Rc([new U(0,.5),new U(-.5,-.5),new U(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new J(r,3)),this.setAttribute(`normal`,new J(i,3)),this.setAttribute(`uv`,new J(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;yl.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];yl.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=yl.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Al(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Al(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var jl=class e extends Lo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ml=class e extends Lo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Nl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Fl(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Fl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Pl(e){let t={};for(let n=0;n<e.length;n++){let r=Nl(e[n]);for(let e in r)t[e]=r[e]}return t}function Fl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Il(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ll(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Gi.workingColorSpace}var Rl={clone:Nl,merge:Pl},zl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vl=class extends Uo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zl,this.fragmentShader=Bl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nl(e.uniforms),this.uniformsGroups=Il(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new na().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new sa().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Hl=class extends Vl{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ul=class extends Uo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _a,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wl=class extends Uo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Wr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gl=class extends Uo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Kl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ql(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Jl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Yl=class extends Jl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vr,endingEnd:Vr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hr:i=e,o=2*t-n;break;case Ur:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Hr:a=e,s=2*n-t;break;case Ur:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Xl=class extends Jl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Zl=class extends Jl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ql=class extends Jl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tu(n,t,g,y,r);i[p]=$l(x,o,_,b,m)}return i}};function $l(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function eu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=$l(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=eu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var nu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Kl(t,this.TimeBufferType),this.values=Kl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Kl(e.times,Array),values:Kl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ql(e.settings)&&(n.settings={inTangents:Kl(e.settings.inTangents,Array),outTangents:Kl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ql(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Lr:t=this.InterpolantFactoryMethodDiscrete;break;case Rr:t=this.InterpolantFactoryMethodLinear;break;case zr:t=this.InterpolantFactoryMethodSmooth;break;case Br:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return Rr;case this.InterpolantFactoryMethodSmooth:return zr;case this.InterpolantFactoryMethodBezier:return Br}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ql(this.settings)&&(ru(this.settings.inTangents,e),ru(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ql(this.settings)&&(iu(this.settings.inTangents,e),iu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ei(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===zr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ql(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ru(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function iu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}nu.prototype.ValueTypeName=``,nu.prototype.TimeBufferType=Float32Array,nu.prototype.ValueBufferType=Float32Array,nu.prototype.DefaultInterpolation=Rr;var au=class extends nu{constructor(e,t,n){super(e,t,n)}};au.prototype.ValueTypeName=`bool`,au.prototype.ValueBufferType=Array,au.prototype.DefaultInterpolation=Lr,au.prototype.InterpolantFactoryMethodLinear=void 0,au.prototype.InterpolantFactoryMethodSmooth=void 0;var ou=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}};ou.prototype.ValueTypeName=`color`;var su=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}};su.prototype.ValueTypeName=`number`;var cu=class extends Jl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ri.slerpFlat(i,0,a,c-o,a,c,s);return i}},lu=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cu(this.times,this.values,this.getValueSize(),e)}};lu.prototype.ValueTypeName=`quaternion`,lu.prototype.InterpolantFactoryMethodSmooth=void 0;var uu=class extends nu{constructor(e,t,n){super(e,t,n)}};uu.prototype.ValueTypeName=`string`,uu.prototype.ValueBufferType=Array,uu.prototype.DefaultInterpolation=Lr,uu.prototype.InterpolantFactoryMethodLinear=void 0,uu.prototype.InterpolantFactoryMethodSmooth=void 0;var du=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}};du.prototype.ValueTypeName=`vector`;var fu=class extends Pa{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pu=class extends fu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Pa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mu=new sa,hu=new W,gu=new W,_u=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new sa,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new na(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hu.setFromMatrixPosition(e.matrixWorld),t.position.copy(hu),gu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){mu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mu,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vu=new W,yu=new Ri,bu=new W,xu=class extends Pa{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sa,this.projectionMatrix=new sa,this.projectionMatrixInverse=new sa,this.coordinateSystem=Qr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vu,yu,bu),bu.x===1&&bu.y===1&&bu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vu,yu,bu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(vu,yu,bu),bu.x===1&&bu.y===1&&bu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vu,yu,bu.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Su=new W,Cu=new U,wu=new U,Tu=class extends xu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pi*2*Math.atan(Math.tan(fi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Su.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Su.x,Su.y).multiplyScalar(-e/Su.z),Su.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Su.x,Su.y).multiplyScalar(-e/Su.z)}getViewSize(e,t){return this.getViewBounds(e,Cu,wu),t.subVectors(wu,Cu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Eu=class extends xu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Du=class extends _u{constructor(){super(new Eu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ou=class extends fu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Pa.DEFAULT_UP),this.updateMatrix(),this.target=new Pa,this.shadow=new Du}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ku=-90,Au=1,ju=class extends Pa{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tu(ku,Au,e,t);r.layers=this.layers,this.add(r);let i=new Tu(ku,Au,e,t);i.layers=this.layers,this.add(i);let a=new Tu(ku,Au,e,t);a.layers=this.layers,this.add(a);let o=new Tu(ku,Au,e,t);o.layers=this.layers,this.add(o);let s=new Tu(ku,Au,e,t);s.layers=this.layers,this.add(s);let c=new Tu(ku,Au,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Mu=class extends Tu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Nu=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Pu.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Pu(){this._document.hidden===!1&&this.reset()}var Fu=`\\[\\]\\.:\\/`,Iu=RegExp(`[\\[\\]\\.:\\/]`,`g`),Lu=`[^\\[\\]\\.:\\/]`,Ru=`[^`+Fu.replace(`\\.`,``)+`]`,zu=`((?:WC+[\\/:])*)`.replace(`WC`,Lu),Bu=`(WCOD+)?`.replace(`WCOD`,Ru),Vu=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Lu),Hu=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Lu),Uu=RegExp(`^`+zu+Bu+Vu+Hu+`$`),Wu=[`material`,`materials`,`bones`,`map`],Gu=class{constructor(e,t,n){let r=n||Ku.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ku=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Iu,``)}static parseTrackName(e){let t=Uu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Wu.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ku.Composite=Gu,Ku.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ku.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ku.prototype.GetterByBindingType=[Ku.prototype._getValue_direct,Ku.prototype._getValue_array,Ku.prototype._getValue_arrayElement,Ku.prototype._getValue_toArray],Ku.prototype.SetterByBindingTypeAndVersioning=[[Ku.prototype._setValue_direct,Ku.prototype._setValue_direct_setNeedsUpdate,Ku.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ku.prototype._setValue_array,Ku.prototype._setValue_array_setNeedsUpdate,Ku.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ku.prototype._setValue_arrayElement,Ku.prototype._setValue_arrayElement_setNeedsUpdate,Ku.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ku.prototype._setValue_fromArray,Ku.prototype._setValue_fromArray_setNeedsUpdate,Ku.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qu=new sa,Ju=class{constructor(e,t,n=0,r=1/0){this.ray=new Jo(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new va,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):H(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return qu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qu),this}intersectObject(e,t=!0,n=[]){return Xu(e,this,n,t),n.sort(Yu),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Xu(e[r],this,n,t);return n.sort(Yu),n}};function Yu(e,t){return e.distance-t.distance}function Xu(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Xu(r[e],t,n,!0)}}var Zu=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=hi(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(hi(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Qu=new U,$u=class{constructor(e=new U(1/0,1/0),t=new U(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qu.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qu).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ed=class extends li{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function td(e,t,n,r){let i=nd(r);switch(n){case Gn:return e*t;case Xn:case Zn:return e*t/i.components*i.byteLength;case Qn:case $n:return e*t*2/i.components*i.byteLength;case Kn:return e*t*3/i.components*i.byteLength;case qn:case er:return e*t*4/i.components*i.byteLength;case tr:case nr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case rr:case ir:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case or:case cr:return Math.max(e,16)*Math.max(t,8)/4;case ar:case sr:return Math.max(e,8)*Math.max(t,8)/2;case lr:case ur:case fr:case pr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case dr:case mr:case hr:case gr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _r:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case vr:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case yr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case br:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case xr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Sr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Cr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case wr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Tr:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Er:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Dr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Or:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case kr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ar:case jr:case Mr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Nr:case Pr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Fr:case Ir:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function nd(e){switch(e){case Mn:case Nn:return{byteLength:1,components:1};case Fn:case Pn:case zn:return{byteLength:2,components:1};case Bn:case Vn:return{byteLength:2,components:4};case Ln:case In:case Rn:return{byteLength:4,components:1};case Un:case Wn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function rd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function id(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var ad={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Y={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},od={basic:{uniforms:Pl([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:ad.meshbasic_vert,fragmentShader:ad.meshbasic_frag},lambert:{uniforms:Pl([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:ad.meshlambert_vert,fragmentShader:ad.meshlambert_frag},phong:{uniforms:Pl([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ad.meshphong_vert,fragmentShader:ad.meshphong_frag},standard:{uniforms:Pl([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ad.meshphysical_vert,fragmentShader:ad.meshphysical_frag},toon:{uniforms:Pl([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new q(0)}}]),vertexShader:ad.meshtoon_vert,fragmentShader:ad.meshtoon_frag},matcap:{uniforms:Pl([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:ad.meshmatcap_vert,fragmentShader:ad.meshmatcap_frag},points:{uniforms:Pl([Y.points,Y.fog]),vertexShader:ad.points_vert,fragmentShader:ad.points_frag},dashed:{uniforms:Pl([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ad.linedashed_vert,fragmentShader:ad.linedashed_frag},depth:{uniforms:Pl([Y.common,Y.displacementmap]),vertexShader:ad.depth_vert,fragmentShader:ad.depth_frag},normal:{uniforms:Pl([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:ad.meshnormal_vert,fragmentShader:ad.meshnormal_frag},sprite:{uniforms:Pl([Y.sprite,Y.fog]),vertexShader:ad.sprite_vert,fragmentShader:ad.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ad.background_vert,fragmentShader:ad.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:ad.backgroundCube_vert,fragmentShader:ad.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ad.cube_vert,fragmentShader:ad.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ad.equirect_vert,fragmentShader:ad.equirect_frag},distance:{uniforms:Pl([Y.common,Y.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ad.distance_vert,fragmentShader:ad.distance_frag},shadow:{uniforms:Pl([Y.lights,Y.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:ad.shadow_vert,fragmentShader:ad.shadow_frag}};od.physical={uniforms:Pl([od.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:ad.meshphysical_vert,fragmentShader:ad.meshphysical_frag};var sd={r:0,b:0,g:0},cd=new sa,ld=new G;ld.set(-1,0,0,0,1,0,0,0,1);function ud(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ss(new Zs(1,1,1),new Vl({name:`BackgroundCubeMaterial`,uniforms:Nl(od.backgroundCube.uniforms),vertexShader:od.backgroundCube.vertexShader,fragmentShader:od.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cd.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ld),l.material.toneMapped=Gi.getTransfer(i.colorSpace)!==Jr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ss(new Dl(2,2),new Vl({name:`BackgroundMaterial`,uniforms:Nl(od.background.uniforms),vertexShader:od.background.vertexShader,fragmentShader:od.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Gi.getTransfer(i.colorSpace)!==Jr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(sd,Ll(e)),n.buffers.color.setClear(sd.r,sd.g,sd.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function dd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function fd(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function pd(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(V(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function md(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Vo,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var hd=class extends ia{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ks(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Zs(5,5,5),i=new Vl({name:`CubemapFromEquirect`,uniforms:Nl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ss(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=kn),new ju(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},gd=256,_d=3,vd=20,yd=256,bd=16,xd=3,Sd=new W,Cd=new q,wd=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ju(1,10,null),this._boxMesh=new ss(new Zs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Sd}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Cd));let h=new ju(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gd,Mi(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?gd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Td(e,!1,!1),n=Math.log2(e)-_d;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Td(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=jd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ad()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dd(),this._integrationMaterial=Od());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/bd);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-xd)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(yd*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kd());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Td(e,t,n){return new hd(e,{minFilter:jn,generateMipmaps:t,type:zn,colorSpace:Kr,depthBuffer:n})}function Ed(e,t,n){return new Vl({name:e,uniforms:t,vertexShader:ad.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Dd(){return Ed(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Od(){return Ed(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kd(){return Ed(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vd}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ad(){return Ed(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function jd(){return Ed(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Md(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new hd(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new wd(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new wd(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Nd(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&oi(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Pd(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?To:wo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Fd(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Id(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ld(e,t,n){let r=new WeakMap,i=new na;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new aa(h,p,m,u);g.type=Rn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Rd(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var zd={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Bd(e,t,n,r,i,a){let o=new ia(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Lo;u.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new J([0,2,0,0,2,0],2));let d=new Hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ss(u,d),p=new Eu(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ia(t,n,{type:zn,depthBuffer:!1,stencilBuffer:!1}),c=new ia(t,n,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Js(t,n),a===!0&&(l.format=Yn,l.type=Hn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Gi.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=zd[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Vd=new ta,Hd=new Js(1,1),Ud=new Ys(1),Wd=new aa,Gd=new oa,Kd=new Ks,qd=[],Jd=[],Yd=new Float32Array(16),Xd=new Float32Array(9),Zd=new Float32Array(4);function Qd(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=qd[i];if(a===void 0&&(a=new Float32Array(i),qd[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function $d(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ef(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function tf(e,t){let n=Jd[t];n===void 0&&(n=new Int32Array(t),Jd[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function nf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function rf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($d(n,t))return;e.uniform2fv(this.addr,t),ef(n,t)}}function af(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if($d(n,t))return;e.uniform3fv(this.addr,t),ef(n,t)}}function of(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($d(n,t))return;e.uniform4fv(this.addr,t),ef(n,t)}}function sf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if($d(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ef(n,t)}else{if($d(n,r))return;Zd.set(r),e.uniformMatrix2fv(this.addr,!1,Zd),ef(n,r)}}function cf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if($d(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ef(n,t)}else{if($d(n,r))return;Xd.set(r),e.uniformMatrix3fv(this.addr,!1,Xd),ef(n,r)}}function lf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if($d(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ef(n,t)}else{if($d(n,r))return;Yd.set(r),e.uniformMatrix4fv(this.addr,!1,Yd),ef(n,r)}}function uf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function df(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($d(n,t))return;e.uniform2iv(this.addr,t),ef(n,t)}}function ff(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if($d(n,t))return;e.uniform3iv(this.addr,t),ef(n,t)}}function pf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($d(n,t))return;e.uniform4iv(this.addr,t),ef(n,t)}}function mf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($d(n,t))return;e.uniform2uiv(this.addr,t),ef(n,t)}}function gf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if($d(n,t))return;e.uniform3uiv(this.addr,t),ef(n,t)}}function _f(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($d(n,t))return;e.uniform4uiv(this.addr,t),ef(n,t)}}function vf(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function yf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?vf(Hd):Vd,n.setTexture2D(t||a,i)}function bf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Gd,i)}function xf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?vf(Ud):Kd,n.setTextureCube(t||a,i)}function Sf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Wd,i)}function Cf(e){switch(e){case 5126:return nf;case 35664:return rf;case 35665:return af;case 35666:return of;case 35674:return sf;case 35675:return cf;case 35676:return lf;case 5124:case 35670:return uf;case 35667:case 35671:return df;case 35668:case 35672:return ff;case 35669:case 35673:return pf;case 5125:return mf;case 36294:return hf;case 36295:return gf;case 36296:return _f;case 35678:case 36198:case 36298:case 36306:case 35682:return yf;case 35679:case 36299:case 36307:return bf;case 35680:case 36300:case 36308:case 36293:return xf;case 36289:case 36303:case 36311:case 36292:return Sf}}function wf(e,t){e.uniform1fv(this.addr,t)}function Tf(e,t){let n=Qd(t,this.size,2);e.uniform2fv(this.addr,n)}function Ef(e,t){let n=Qd(t,this.size,3);e.uniform3fv(this.addr,n)}function Df(e,t){let n=Qd(t,this.size,4);e.uniform4fv(this.addr,n)}function Of(e,t){let n=Qd(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function kf(e,t){let n=Qd(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Af(e,t){let n=Qd(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function jf(e,t){e.uniform1iv(this.addr,t)}function Mf(e,t){e.uniform2iv(this.addr,t)}function Nf(e,t){e.uniform3iv(this.addr,t)}function Pf(e,t){e.uniform4iv(this.addr,t)}function Ff(e,t){e.uniform1uiv(this.addr,t)}function If(e,t){e.uniform2uiv(this.addr,t)}function Lf(e,t){e.uniform3uiv(this.addr,t)}function Rf(e,t){e.uniform4uiv(this.addr,t)}function zf(e,t,n){let r=this.cache,i=t.length,a=tf(n,i);$d(r,a)||(e.uniform1iv(this.addr,a),ef(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?vf(Hd):Vd;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Bf(e,t,n){let r=this.cache,i=t.length,a=tf(n,i);$d(r,a)||(e.uniform1iv(this.addr,a),ef(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Gd,a[e])}function Vf(e,t,n){let r=this.cache,i=t.length,a=tf(n,i);$d(r,a)||(e.uniform1iv(this.addr,a),ef(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?vf(Ud):Kd;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Hf(e,t,n){let r=this.cache,i=t.length,a=tf(n,i);$d(r,a)||(e.uniform1iv(this.addr,a),ef(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Wd,a[e])}function Uf(e){switch(e){case 5126:return wf;case 35664:return Tf;case 35665:return Ef;case 35666:return Df;case 35674:return Of;case 35675:return kf;case 35676:return Af;case 5124:case 35670:return jf;case 35667:case 35671:return Mf;case 35668:case 35672:return Nf;case 35669:case 35673:return Pf;case 5125:return Ff;case 36294:return If;case 36295:return Lf;case 36296:return Rf;case 35678:case 36198:case 36298:case 36306:case 35682:return zf;case 35679:case 36299:case 36307:return Bf;case 35680:case 36300:case 36308:case 36293:return Vf;case 36289:case 36303:case 36311:case 36292:return Hf}}var Wf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cf(t.type)}},Gf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uf(t.type)}},Kf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},qf=/(\w+)(\])?(\[|\.)?/g;function Jf(e,t){e.seq.push(t),e.map[t.id]=t}function Yf(e,t,n){let r=e.name,i=r.length;for(qf.lastIndex=0;;){let a=qf.exec(r),o=qf.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Jf(n,l===void 0?new Wf(s,e,t):new Gf(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Kf(s),Jf(n,e)),n=e}}}var Xf=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Yf(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Zf(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Qf=37297,$f=0;function ep(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var tp=new G;function np(e){Gi._getMatrix(tp,Gi.workingColorSpace,e);let t=`mat3( ${tp.elements.map(e=>e.toFixed(4))} )`;switch(Gi.getTransfer(e)){case qr:return[t,`LinearTransferOETF`];case Jr:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function rp(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ep(e.getShaderSource(t),r)}return i}function ip(e,t){let n=np(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var ap={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function op(e,t){let n=ap[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var sp=new W;function cp(){return Gi.getLuminanceCoefficients(sp),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${sp.x.toFixed(4)}, ${sp.y.toFixed(4)}, ${sp.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function lp(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(fp).join(`
`)}function up(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function dp(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function fp(e){return e!==``}function pp(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hp=/^[ \t]*#include +<([\w\d./]+)>/gm;function gp(e){return e.replace(hp,_p)}function _p(e,t){let n=ad[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return gp(n)}var vp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yp(e){return e.replace(vp,bp)}function bp(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function xp(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Sp={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Cp(e){return Sp[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var wp={302:`ENVMAP_MODE_REFRACTION`};function Tp(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:wp[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ep={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Dp(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ep[e.combine]||`ENVMAP_BLENDING_NONE`}function Op(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Cp(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Tp(n),d=Dp(n),f=lp(n),p=up(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fp).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fp).join(`
`),g.length>0&&(g+=`
`)):(h=[xp(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(fp).join(`
`),g=[xp(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ad.tonemapping_pars_fragment,n.toneMapping===0?``:op(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ad.colorspace_pars_fragment,ip(`linearToOutputTexel`,n.outputColorSpace),cp(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(fp).join(`
`)),o=gp(o),o=pp(o,n),o=mp(o,n),s=gp(s),s=pp(s,n),s=mp(s,n),o=yp(o),s=yp(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Zf(i,i.VERTEX_SHADER,v),x=Zf(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=rp(i,b,`vertex`),n=rp(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Xf(i,m),w=dp(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Qf)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=$f++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var kp=0,Ap=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new jp(e),t.set(e,n)),n}},jp=class{constructor(e){this.id=kp++,this.code=e,this.usedTimes=0}};function Mp(e){return e===1030||e===37490||e===36285}function Np(e,t,n,r,i,a){let o=new va,s=new Ap,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=od[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,P=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,F=ve&&!!i.sheenRoughnessMap,I=!!i.specularMap,De=!!i.specularColorMap,L=!!i.specularIntensityMap,Oe=ye&&!!i.transmissionMap,ke=ye&&!!i.thicknessMap,Ae=!!i.gradientMap,je=!!i.alphaMap,Me=i.alphaTest>0,Ne=!!i.alphaHash,Pe=!!i.extensions,R=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(R=e.toneMapping);let Fe=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ie={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Gi.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?Fe.length-1:null,envMapSize:re?Fe[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Mp(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:P,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:F,specularMap:I,specularColorMap:De,specularIntensityMap:L,transmission:ye,transmissionMap:Oe,thicknessMap:ke,gradientMap:Ae,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:je,alphaTest:Me,alphaHash:Ne,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:P&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:F&&p(i.sheenRoughnessMap.channel),specularMapUv:I&&p(i.specularMap.channel),specularColorMapUv:De&&p(i.specularColorMap.channel),specularIntensityMapUv:L&&p(i.specularIntensityMap.channel),transmissionMapUv:Oe&&p(i.transmissionMap.channel),thicknessMapUv:ke&&p(i.thicknessMap.channel),alphaMapUv:je&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(ee||je),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:R,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&Gi.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Gi.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=od[t];n=Rl.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Op(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Pp(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Fp(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ip(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Lp(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Fp),r.length>1&&r.sort(t||Ip),i.length>1&&i.sort(t||Ip)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Rp(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Lp,e.set(t,[i])):n>=r.length?(i=new Lp,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function zp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new q};break;case`SpotLight`:n={position:new W,direction:new W,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function Bp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Vp=0;function Hp(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Up(e){let t=new zp,n=Bp(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new sa,o=new sa;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Hp);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Vp++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Wp(e){let t=new Up(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Gp(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Wp(e),t.set(n,[a])):r>=i.length?(a=new Wp(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Kp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Jp=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Yp=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Xp=new sa,Zp=new W,Qp=new W;function $p(e,t,n){let r=new Cs,i=new U,a=new U,o=new na,s=new Wl,c=new Gl,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Vl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:Kp,fragmentShader:qp}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Lo;m.setAttribute(`position`,new Co(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ss(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ia(i.x,i.y,{format:Qn,type:zn,minFilter:kn,magFilter:kn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Js(i.x,i.y,Rn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Jn,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=En,d.map.depthTexture.magFilter=En}else l.isPointLight?(d.map=new hd(i.x),d.map.depthTexture=new Ys(i.x,Ln)):(d.map=new ia(i.x,i.y),d.map.depthTexture=new Js(i.x,i.y,Ln)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Jn,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=kn,d.map.depthTexture.magFilter=kn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=En,d.map.depthTexture.magFilter=En);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Zp.setFromMatrixPosition(l.matrixWorld),e.position.copy(Zp),Qp.copy(e.position),Qp.add(Jp[t]),e.up.copy(Yp[t]),e.lookAt(Qp),e.updateMatrixWorld(),n.makeTranslation(-Zp.x,-Zp.y,-Zp.z),Xp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Xp,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ia(i.x,i.y,{format:Qn,type:zn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function em(e,t){function n(){let t=!1,n=new na,r=null,i=new na(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ci[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),N=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),N=ee>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new na().fromArray(ie),se=new na().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(N&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+M-1),ne!==t&&(e.activeTexture(t),ne=t)}function P(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+M-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function F(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function I(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function L(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function R(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Fe(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Ie(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Le(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:P,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:F,texImage2D:je,texImage3D:Me,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:Ie,uniformBlockBinding:Le,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:I,texSubImage3D:De,compressedTexSubImage2D:L,compressedTexSubImage3D:Oe,scissor:R,viewport:Fe,reset:Re}}function tm(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ti(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?qr:Gi.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ee=0;function te(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&be(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[Cn]:e.REPEAT,[wn]:e.CLAMP_TO_EDGE,[Tn]:e.MIRRORED_REPEAT},ae={[En]:e.NEAREST,[Dn]:e.NEAREST_MIPMAP_NEAREST,[On]:e.NEAREST_MIPMAP_LINEAR,[kn]:e.LINEAR,[An]:e.LINEAR_MIPMAP_NEAREST,[jn]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=te(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Gi.getPrimaries(Gi.workingColorSpace),r=o.colorSpace===``?null:Gi.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=xe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Yn,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=td(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=td(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Se(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Gi.getPrimaries(Gi.workingColorSpace),r=o.colorSpace===``?null:Gi.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);se(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Yn,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ve(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):ne(i.depthTexture,0);let u=c.__webglTexture,d=ve(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(i.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Gi.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ye(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function nm(e,t){function n(n,r=``){let i,a=Gi.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var rm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,im=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,am=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vl({vertexShader:rm,fragmentShader:im,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ss(new Dl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},om=class extends li{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new am,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new Tu;T.viewport=new na;let E=new Tu;E.viewport=new na;let D=[T,E],O=new Mu,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ia,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ia,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ia,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Yn:Jn,a=_.stencil?Hn:Ln);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ia(d.textureWidth,d.textureHeight,{format:qn,type:Mn,depthTexture:new Js(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ia(f.framebufferWidth,f.framebufferHeight,{format:qn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),te(e,O,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null;function re(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Tu,o.layers.enable(n),o.viewport=new na,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Xs,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ie=new rd;ie.setAnimationLoop(re),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},sm=new sa,cm=new G;cm.set(-1,0,0,0,1,0,0,0,1);function lm(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ll(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(sm.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(cm),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function um(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var dm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fm=null;function pm(){return fm===null&&(fm=new us(dm,16,16,Qn,zn),fm.name=`DFG_LUT`,fm.minFilter=kn,fm.magFilter=kn,fm.wrapS=wn,fm.wrapT=wn,fm.generateMipmaps=!1,fm.needsUpdate=!0),fm}var mm=class{constructor(e={}){let{canvas:t=ni(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Mn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([er,$n,Zn]),g=new Set([Mn,Ln,Fn,Hn,Bn,Vn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Gr;let j=0,M=0,N=null,ee=-1,te=null,ne=new na,re=new na,ie=null,ae=new q(0),oe=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new na(0,0,se,ce),pe=new na(0,0,se,ce),me=!1,he=new Cs,ge=new Ts,_e=!1,ve=!1,ye=new sa,be=new W,xe=new na,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return N===null?le:1}let P=n;function Te(e,n){return t.getContext(e,n)}let Ee,F,I,De,L,Oe,ke,Ae,je,Me,Ne,Pe,R,Fe,Ie,Le,Re,ze,Be,Ve,z,He,Ue;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ke,!1),t.addEventListener(`webglcontextrestored`,qe,!1),t.addEventListener(`webglcontextcreationerror`,Je,!1),P===null){let t=`webgl2`;if(P=Te(t,e),P===null)throw Te(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}We()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ke,!1),t.removeEventListener(`webglcontextrestored`,qe,!1),t.removeEventListener(`webglcontextcreationerror`,Je,!1),H(`WebGLRenderer: `+e.message),e}function We(){Ee=new Nd(P),Ee.init(),z=new nm(P,Ee),F=new pd(P,Ee,e,z),I=new em(P,Ee),F.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),De=new Id(P),L=new Pp,Oe=new tm(P,Ee,I,L,F,z,De),ke=new Md(T),Ae=new id(P),He=new dd(P,Ae),je=new Pd(P,Ae,De,He),Me=new Rd(P,je,Ae,He,De),ze=new Ld(P,F,Oe),Ie=new md(L),Ne=new Np(T,ke,Ee,F,He,Ie),Pe=new lm(T,L),R=new Rp,Fe=new Gp(Ee),Re=new ud(T,ke,I,Me,p,s),Le=new $p(T,Me,F),Ue=new um(P,De,F,I),Be=new fd(P,Ee,De),Ve=new Fd(P,Ee,De),De.programs=Ne.programs,T.capabilities=F,T.extensions=Ee,T.properties=L,T.renderLists=R,T.shadowMap=Le,T.state=I,T.info=De}m!==1009&&(w=new Bd(m,t.width,t.height,o,r,i));let Ge=new om(T,P);this.xr=Ge,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){Ge.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),I.viewport(ne.copy(fe).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),I.scissor(re.copy(pe).multiplyScalar(we()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){I.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Re.getClearColor(),r=Re.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ke,!1),t.removeEventListener(`webglcontextrestored`,qe,!1),t.removeEventListener(`webglcontextcreationerror`,Je,!1),Re.dispose(),R.dispose(),Fe.dispose(),Oe.dispose(),L.dispose(),ke.dispose(),Me.dispose(),je.dispose(),He.dispose(),Ue.dispose(),Ne.dispose(),Ge.dispose(),Ge.removeEventListener(`sessionstart`,et),Ge.removeEventListener(`sessionend`,tt),nt.stop()};function Ke(e){e.preventDefault(),ii(`WebGLRenderer: Context Lost.`),E=!0}function qe(){ii(`WebGLRenderer: Context Restored.`),E=!1;let e=De.autoReset,t=Le.enabled,n=Le.autoUpdate,r=Le.needsUpdate,i=Le.type;We(),De.autoReset=e,Le.enabled=t,Le.autoUpdate=n,Le.needsUpdate=r,Le.type=i}function Je(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ye(e){let t=e.target;t.removeEventListener(`dispose`,Ye),Xe(t)}function Xe(e){B(e),L.remove(e)}function B(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ne.releaseProgram(e)}),e.isShaderMaterial&&Ne.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=pt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=je.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;He.setup(i,r,s,n,c);let h,g=Be;if(c!==null&&(h=Ae.get(c),g=Ve,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*we()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*we()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Ee.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ae.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ze(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&Ie.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,lt(e,t,r),e.side=0,e.needsUpdate=!0,lt(e,t,r),e.side=2):lt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Fe.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,_e=Ie.init(this.clippingPlanes,ve),_e===!0&&Ie.setGlobalState(this.clippingPlanes,t),D!==null&&Le.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ze(o,n,t,e),r.add(o)}else Ze(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ee.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Qe=null;function $e(e){Qe&&Qe(e)}function et(){nt.stop()}function tt(){nt.start()}let nt=new rd;nt.setAnimationLoop($e),typeof self<`u`&&nt.setContext(self),this.setAnimationLoop=function(e){Qe=e,Ge.setAnimationLoop(e),e===null?nt.stop():nt.start()},Ge.addEventListener(`sessionstart`,et),Ge.addEventListener(`sessionend`,tt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Ge.enabled===!0&&Ge.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(t),t=Ge.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Fe.get(e,C.length),x.init(t),x.state.textureUnits=Oe.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,Qr,t.reversedDepth),ve=this.localClippingEnabled,_e=Ie.init(this.clippingPlanes,ve),b=R.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Ge.enabled===!0&&Ge.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&rt(e,t,-1/0,T.sortObjects)}rt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),Ce=Ge.enabled===!1||Ge.isPresenting===!1||Ge.hasDepthSensing()===!1,Ce&&Re.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&Ie.beginShadows();let i=x.state.shadowsArray;if(Le.render(i,e,t),_e===!0&&Ie.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)at(n,r,e,i[t]);Ce&&Re.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];it(b,e,n,n.viewport)}}else r.length>0&&at(n,r,e,t),Ce&&Re.render(e),it(b,e,t)}N!==null&&M===0&&(Oe.updateMultisampleRenderTarget(N),Oe.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),He.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],Oe.setTextureUnits(x.state.textureUnits),_e===!0&&Ie.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function rt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=Me.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Me.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rt(i[e],t,n,r)}function it(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&Ie.setGlobalState(T.clippingPlanes,n),r&&I.viewport(ne.copy(r)),i.length>0&&ot(i,t,n),a.length>0&&ot(a,t,n),o.length>0&&ot(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function at(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ee.has(`EXT_color_buffer_half_float`)||Ee.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ia(1,1,{generateMipmaps:!0,type:e?zn:Mn,minFilter:jn,samples:Math.max(4,F.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gi.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),oe=T.getClearAlpha(),oe<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&Re.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&Ie.setGlobalState(T.clippingPlanes,r),ot(e,n,r),Oe.updateMultisampleRenderTarget(a),Oe.updateRenderTargetMipmap(a),Ee.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,st(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Oe.updateMultisampleRenderTarget(a),Oe.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function ot(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&st(o,t,n,s,l,c)}}function st(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function lt(e,t,n){t.isScene!==!0&&(t=Se);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ne.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ne.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ke.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ye),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ft(e,s),d}else s.uniforms=Ne.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ne.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ie.uniform),ft(e,s),r.needsLights=ht(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ct(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ut(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=lt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Xf.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ft(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pt(e,t,n,r,i){t.isScene!==!0&&(t=Se),Oe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Gi.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ke.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==te)){let t=e===te&&r.id===ee;Ie.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ie.numPlanes||v.numIntersection!==Ie.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ct(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?ut(r,t,i,s,h):lt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),F.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,Oe),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,Oe),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,Oe),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,Oe)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,Oe))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,Oe),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,Oe),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,Oe));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&ze.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=pm()),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&mt(j,k),a&&r.fog===!0&&Pe.refreshFogUniforms(j,a),Pe.refreshMaterialUniforms(j,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Xf.upload(P,dt(v),j,Oe)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Xf.upload(P,dt(v),j,Oe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ue.update(n,w),Ue.bind(n,w)}}return w}function mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ht(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,I.viewport(ne),I.scissor(re),I.setScissorTest(ie),ee=-1;return}if(o.__webglFramebuffer===void 0)Oe.setupRenderTarget(e);else if(o.__hasExternalTextures)Oe.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Oe.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Oe.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(fe).multiplyScalar(le).floor(),re.copy(pe).multiplyScalar(le).floor(),ie=me;if(n!==0&&(r=O),I.bindFramebuffer(P.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(ne),I.scissor(re),I.setScissorTest(ie),i){let r=L.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}ee=-1};function gt(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=F.textureFormatReadable(e.format),t.__typeReadable=F.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=gt(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,z.convert(c),z.convert(l),a)}finally{let e=N===null?null:L.get(N).__webglFramebuffer;I.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=gt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,z.convert(l),z.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=N===null?null:L.get(N).__webglFramebuffer;I.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await si(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Oe.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=z.convert(t.format),_=z.convert(t.type),v;t.isData3DTexture?(Oe.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Oe.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(Oe.setTexture2D(t,0),v=P.TEXTURE_2D),I.activeTexture(P.TEXTURE0),I.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(P.UNPACK_ROW_LENGTH),b=I.getParameter(P.UNPACK_IMAGE_HEIGHT),x=I.getParameter(P.UNPACK_SKIP_PIXELS),S=I.getParameter(P.UNPACK_SKIP_ROWS),C=I.getParameter(P.UNPACK_SKIP_IMAGES);I.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(P.UNPACK_SKIP_PIXELS,l),I.pixelStorei(P.UNPACK_SKIP_ROWS,u),I.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);I.bindFramebuffer(P.READ_FRAMEBUFFER,null),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(P.READ_FRAMEBUFFER,k),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);I.bindFramebuffer(P.READ_FRAMEBUFFER,null),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(P.UNPACK_ROW_LENGTH,y),I.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(P.UNPACK_SKIP_PIXELS,x),I.pixelStorei(P.UNPACK_SKIP_ROWS,S),I.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&Oe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Oe.setTextureCube(e,0):e.isData3DTexture?Oe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Oe.setTexture2DArray(e,0):Oe.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,I.reset(),He.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Qr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Gi._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gi._getUnpackColorSpace()}},hm=256,gm=128;function _m(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function vm(e,t=1){return`rgba(${e>>16&255}, ${e>>8&255}, ${e&255}, ${t})`}function ym(e,t){let n=hm/2-t;e.beginPath();for(let t=0;t<6;t+=1){let r=t*Math.PI/3,i=hm/2+n*Math.cos(r),a=hm/2-n*Math.sin(r);t===0?e.moveTo(i,a):e.lineTo(i,a)}e.closePath()}function bm(e){e.lineJoin=`round`,ym(e,1.5),e.strokeStyle=`rgba(46, 42, 36, 0.5)`,e.lineWidth=3,e.stroke(),ym(e,5.5),e.strokeStyle=`rgba(255, 255, 255, 0.26)`,e.lineWidth=1.5,e.stroke()}function xm(e,t,n){e.fillStyle=vm(t),e.fillRect(0,0,hm,hm);for(let t=0;t<460;t+=1){let t=n()*hm,r=n()*hm,i=.7+n()*1.5;e.fillStyle=n()>.5?`rgba(58, 42, 22, ${.03+n()*.05})`:`rgba(255, 246, 222, ${.03+n()*.05})`,e.beginPath(),e.arc(t,r,i,0,Math.PI*2),e.fill()}e.lineCap=`round`;for(let t of[-34,30]){let n=e.createLinearGradient(0,t-16,0,t+16);n.addColorStop(0,`rgba(58, 42, 22, 0)`),n.addColorStop(.5,`rgba(58, 42, 22, 0.08)`),n.addColorStop(1,`rgba(58, 42, 22, 0)`),e.save(),e.translate(hm/2,hm/2),e.rotate(-.5),e.translate(-128,-128),e.fillStyle=n,e.fillRect(-40,t-16+hm/2-40,336,32),e.restore()}for(let t=0;t<9;t+=1){let t=40+n()*176,r=40+n()*176;e.fillStyle=`rgba(58, 42, 22, 0.06)`,e.beginPath(),e.ellipse(t,r,5+n()*3,3+n()*2,n()*Math.PI,0,Math.PI*2),e.fill()}e.strokeStyle=`rgba(58, 42, 22, 0.09)`,e.lineWidth=1;for(let t=0;t<5;t+=1){let t=30+n()*196,r=30+n()*196;e.beginPath(),e.moveTo(t,r);for(let i=0;i<4;i+=1)t+=(n()-.5)*34,r+=(n()-.5)*34,e.lineTo(t,r);e.stroke()}}function Sm(e,t,n,r){e.fillStyle=vm(t),e.fillRect(0,0,hm,hm);let i=hm/8;for(let t=0;t<8;t+=1){let n=t*i,r=e.createLinearGradient(0,n,0,n+i);r.addColorStop(0,`rgba(30, 40, 20, 0)`),r.addColorStop(.5,`rgba(30, 40, 20, 0.16)`),r.addColorStop(1,`rgba(30, 40, 20, 0)`),e.fillStyle=r,e.fillRect(0,n,hm,i),e.fillStyle=`rgba(255, 250, 225, 0.06)`,e.fillRect(0,n+i*.82,hm,i*.16)}let a=(t,n,i)=>{e.fillStyle=t,e.strokeStyle=t;for(let e=0;e<n;e+=1)i(16+r()*224,16+r()*224)};if(n===`spring`)e.lineCap=`round`,e.lineWidth=1.4,a(`rgba(126, 186, 112, 0.12)`,46,(t,n)=>{e.beginPath(),e.moveTo(t,n),e.lineTo(t+(r()-.5)*7,n-5-r()*5),e.stroke()});else if(n===`summer`)a(`rgba(52, 84, 38, 0.11)`,54,(t,n)=>{e.fillRect(t,n,2.2,4.5)}),a(`rgba(232, 240, 186, 0.09)`,30,(t,n)=>{e.fillRect(t,n,1.8,3.4)});else if(n===`autumn`)a(`rgba(206, 166, 88, 0.13)`,44,(t,n)=>{e.beginPath(),e.ellipse(t,n,3.4,1.5,r()*Math.PI,0,Math.PI*2),e.fill()});else{a(`rgba(255, 255, 255, 0.13)`,60,(t,n)=>{e.beginPath(),e.arc(t,n,.9+r()*1.3,0,Math.PI*2),e.fill()}),e.lineWidth=1,e.strokeStyle=`rgba(255, 255, 255, 0.1)`;for(let t=0;t<6;t+=1){let t=24+r()*208;e.beginPath(),e.moveTo(20,t),e.bezierCurveTo(80,t-8,170,t+8,236,t),e.stroke()}}}function Cm(e,t){let n=new qs(e);return n.name=t,n.colorSpace=Gr,n.anisotropy=4,n}function wm(e,t){let n=document.createElement(`canvas`);n.width=n.height=hm;let r=n.getContext(`2d`);if(!r)throw Error(`无法创建沙盘顶面纹理画布`);return t(r),bm(r),Cm(n,e)}function Tm(e,t){if(typeof document>`u`)return{path:null,field:null,dispose(){}};let n=wm(`board:path`,t=>xm(t,e.path,_m(20260101))),r=wm(`board:field`,n=>Sm(n,e.grass,t,_m(20260202)));return{path:n,field:r,dispose(){n.dispose(),r.dispose()}}}function Em(){let e=new Qs(1,28);e.rotateX(-Math.PI/2),e.name=`board:contact-shadow`,e.userData.shared=!0;let t=null,n;if(typeof document>`u`)n=new Yo({color:1709584,transparent:!0,opacity:.28,depthWrite:!1});else{let e=document.createElement(`canvas`);e.width=e.height=gm;let r=e.getContext(`2d`);if(!r)throw Error(`无法创建接触阴影画布`);let i=gm/2,a=r.createRadialGradient(i,i,0,i,i,i);a.addColorStop(0,`rgba(26, 22, 16, 0.5)`),a.addColorStop(.5,`rgba(26, 22, 16, 0.3)`),a.addColorStop(.82,`rgba(26, 22, 16, 0.09)`),a.addColorStop(1,`rgba(26, 22, 16, 0)`),r.fillStyle=a,r.fillRect(0,0,gm,gm),t=new qs(e),t.name=`board:contact-shadow`,t.colorSpace=Gr,n=new Yo({map:t,transparent:!0,depthWrite:!1})}return{create(t){let r=new ss(e,n);return r.name=`contact-shadow`,r.scale.setScalar(t),r.renderOrder=1,r.raycast=()=>{},r},dispose(){e.dispose(),n.dispose(),t?.dispose()}}}var Dm=class{positions=[];colors=[];tint=new q;vertex(e,t){this.positions.push(...e);let n=this.tint.set(t);this.colors.push(n.r,n.g,n.b)}tri(e,t,n,r,i=r,a=r){this.vertex(e,r),this.vertex(t,i),this.vertex(n,a)}quad(e,t,n,r,i,a=i){this.tri(e,t,n,i,i,a),this.tri(e,n,r,i,a,a)}taper(e,t,n,r,i,a=6,o=1,s=i){let c=([e,t,n],r,i)=>{let s=i*Math.PI*2/a;return[e+Math.cos(s)*r,t,n+Math.sin(s)*r*o]};for(let o=0;o<a;o++){let a=c(e,n,o),l=c(e,n,o+1);if(!r)this.tri(a,l,t,i,i,s);else{let e=c(t,r,o),n=c(t,r,o+1);this.quad(a,l,n,e,i,s),this.tri(t,n,e,s)}}}geometry(e){let t=new Lo;return t.setAttribute(`position`,new J(this.positions,3)),t.setAttribute(`color`,new J(this.colors,3)),e&&t.computeVertexNormals(),t}},Om=class{items=new Set;keep(e){return e.userData.shared=!0,this.items.add(e),e}mesh(e,t,n){let r=n instanceof Ul,i=new ss(this.keep(t.geometry(r)),this.keep(n));return i.name=e,i.receiveShadow=r,i}dispose(){for(let e of this.items)e.dispose();this.items.clear()}},km=256;function Am(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0,e/4294967296)}function jm(e,t,n){e.strokeStyle=t,e.lineWidth=n,e.stroke()}function Mm(e){let t=Am(1247),n=e.createLinearGradient(0,0,0,km);n.addColorStop(0,`#d5d1cb`),n.addColorStop(.34,`#fffdf6`),n.addColorStop(.74,`#eeebe5`),n.addColorStop(1,`#c5c2bc`),e.fillStyle=n,e.fillRect(0,0,km,km);for(let n=0;n<200;n+=1){let r=t()*km,i=t()*km;e.beginPath(),e.moveTo(r,i),e.quadraticCurveTo(r+15,i+2,r+12+t()*52,i-1),jm(e,n%2?`#6d57311a`:`#ffffff44`,.8)}for(let t=0;t<km;t+=32)e.beginPath(),e.moveTo(t,195),e.lineTo(t+16,167),e.lineTo(t+25,183),e.lineTo(t+15,183),jm(e,`#70512c35`,2.5)}function Nm(e,t){let n=t?`#315a79`:`#723418`,r=t?`#e0fbff`:`#ffdf87`,i=e.createLinearGradient(0,0,km,km);i.addColorStop(0,t?`#366582eb`:`#943322ed`),i.addColorStop(.49,t?`#7cbacfaa`:`#ef9a45a8`),i.addColorStop(.85,t?`#d6faff80`:`#ffe9a77d`),i.addColorStop(1,t?`#658ab6c2`:`#ca642196`),e.fillStyle=i,e.fillRect(0,0,km,km);let a=Am(380);e.beginPath();for(let t=0;t<10;t+=1){let n=62+t*20;e.moveTo(n,0);for(let t=1;t<=6;t+=1)e.lineTo(n-t*6+a()*13,t*km/6)}jm(e,n+`91`,2),jm(e,r+`af`,1),e.beginPath();for(let t of[16,73,138,198,246])e.moveTo(0,100),e.bezierCurveTo(92,74,157,t,km,t);e.rect(1,3,254,250),e.moveTo(68,88),e.lineTo(128,27),e.lineTo(195,4),e.moveTo(109,146),e.lineTo(175,242),jm(e,n,7),jm(e,r,3.3),e.beginPath(),e.ellipse(197,18,25,10,-.12,0,Math.PI*2),e.fillStyle=t?`#f3fcffe0`:`#ad431de3`,e.fill(),jm(e,r,2),e.fillStyle=r,e.fillRect(0,0,km,6)}function Pm(e){let t=Am(898);e.fillStyle=`#302833`,e.fillRect(0,0,km,km),e.beginPath();for(let n=0;n<4;n+=1){let r=12+n*68;e.moveTo(r,0);for(let n=16;n<=km;n+=16)r+=(t()-.5)*44,e.lineTo(r,n),t()>.68&&(e.lineTo(r+28,n-7),e.lineTo(r+40,n+11),e.moveTo(r,n))}jm(e,`#82291c`,13),jm(e,`#ec4d16`,6),jm(e,`#ffbe58`,2.3)}function Fm(e){let t=Am(2701),n=[`#92c5e9`,`#d3f1ff`,`#76a1cc`,`#f1fdff`,`#afd5ee`],r=e=>Array.from({length:7},(n,r)=>[r*52-26+t()*23,e+t()*32]),i=r(-32);for(let a=48;a<=288;a+=80){let o=r(a);for(let r=0;r<6;r+=1)for(let a of[i[r+1],o[r]])e.beginPath(),e.moveTo(...i[r]),e.lineTo(...o[r+1]),e.lineTo(...a),e.closePath(),e.fillStyle=n[Math.floor(t()*n.length)],e.fill(),jm(e,`#e6fcffc4`,1.6);i=o}}var Im={lacquer:Mm,goldWing:e=>Nm(e,!1),frostWing:e=>Nm(e,!0),lava:Pm,ice:Fm},Lm=new Map,Rm=0;function zm(e){let t=Lm.get(e);if(t)return t;if(typeof document>`u`)return null;let n=document.createElement(`canvas`);n.width=n.height=km;let r=n.getContext(`2d`);if(!r)return null;r.lineJoin=r.lineCap=`round`,Im[e](r);let i=new qs(n);return i.name=`enemy:`+e,i.colorSpace=Gr,i.anisotropy=4,i.userData.shared=!0,Lm.set(e,i),i}function Bm(){Rm+=1;let e=!1;return{get:zm,dispose(){if(!e&&(e=!0,!(--Rm>0))){for(let e of Lm.values())e.dispose();Lm.clear()}}}}var Vm=Math.PI*2,Hm=[-1,1],Um=0xe1a64e,Wm=9724207,Gm=3632744,Km=0x9c4330,qm=0xf3f1dc,Jm=2695221,Ym=class{positions=[];uv=[];colors=[];indices=[];cut(e,t,n=6){let r=t.map(([e,t,n])=>new W(e,t,n)),i=new W,a=new W,o=new W,s=new W,c=new q,l=t.length-1;for(let u=0;u<=l;u+=1){let[,,,d,f=d]=t[u];i.subVectors(r[Math.min(u+1,l)],r[Math.max(0,u-1)]).normalize(),u||(a.set(i.z,0,-i.x),a.lengthSq()||a.set(1,0,0)),o.crossVectors(i,a).normalize(),a.crossVectors(o,i).normalize(),c.setHex(typeof e==`number`?e:e[u]);for(let e=0;e<=n;e+=1){let i=Vm*e/n;s.copy(r[u]).addScaledVector(a,d*Math.cos(i)).addScaledVector(o,f*Math.sin(i));let p=this.positions.length/3;this.positions.push(s.x,s.y,s.z),this.colors.push(c.r,c.g,c.b),this.uv.push(e/n,u/l),u&&e&&(t[u-1][3]&&this.indices.push(p-n-2,p-n-1,p-1),d&&this.indices.push(p-n-1,p,p-1))}}}geometry(){let e=new Lo;return e.setAttribute(`position`,new J(this.positions,3)),e.setAttribute(`color`,new J(this.colors,3)),e.setAttribute(`uv`,new J(this.uv,2)),e.setIndex(this.indices),e.computeVertexNormals(),e}};function Xm(e,t,n,r){let i=new ss(n,r);return i.name=t,n.userData.shared=r.userData.shared=!0,i.castShadow=!r.transparent,i.receiveShadow=!r.transparent,e.add(i),i}function Zm(e,t={}){return new Ul({map:e,vertexColors:!0,flatShading:!0,roughness:.5,metalness:.23,...t})}function Qm(e,t,n,r,i,a,o,s){e.cut([s,s,o,o,o,Jm],[[0,t+i*.34,n-a,0],[0,t+1,n-a*.59,r*.84,i*.89],[0,t+1,n-a*.45,r*.9,i*.94],[0,t,n,r,i],[0,t-1,n+a*.46,r*.78,i*.79],[0,t,n+a*.78,0]],10)}function $m(e,t,n,r,i,a,o=5){let s=t*r,c=n+(n>0?14:-14);e.cut([Jm,i,i,a,Jm,i,Jm],[[t*9,30,n,0],[t*17,27,n,o],[s*.78,32,n,o*1.16],[s*.84,30,n,o],[s*.89,25,n,o*.68],[s,6,c,o*.48],[s+4*t,2,c+7,0]],5)}function eh(e,t,n,r,i,a){e.cut(r,[[2*n,42,61,0],[11*n,45,53,8,8],[17*n,45,42,6],[12*n,39,35,0]]),t.cut([a,a,0xfff9d9,a],[[4*n,45,61,0],[10*n,46,58,4.8,4],[15*n,48,53,4,3],[19*n,48,47,0]],8),e.cut([r,r,i,i],[[8*n,34,47,0],[13*n,32,55,5],[12*n,28,62,3.5],[5*n,30,69,0]])}function th(e){let t=new Dl(1,1,12,2),{position:n,uv:r}=t.attributes;for(let t=0;t<n.count;t+=1){let i=r.getX(t),a=r.getY(t)*2-1,o=Math.sin(Math.PI*i)**.59,s=1+o*(e?14:12)*(.65+i*.69);n.setXYZ(t,(e?56:66)*i,(1-Math.abs(a))*o*3,s*a+o*3)}return t}function nh(e,t,n){let r=t.get(n?`frostWing`:`goldWing`),i=new Yo({map:r,transparent:!0,side:2,depthWrite:!1,color:r?0xffffff:n?0xc5efff:0xf3ba57,opacity:r?.96:.56});i.forceSinglePass=!0;for(let t of[!1,!0]){let r=th(t);for(let a of Hm){let o=Xm(e,t?`hindwing`:`forewing`,r,i);o.position.set(a*(t?12:14),t?48:50,t?-3:9),o.scale.x=a,o.rotation.order=`YZX`,o.rotation.y=a*((t?.89:.18)+(n?.13:-.12)),o.renderOrder=3}}}function rh(e,t,n,r){for(let e=0;e<4;e+=1)Qm(t,34-2*e,-7-e*14,21-3*e,16-2*e,22,e%2?9510954:n.body,Um);Qm(t,38,11,24,21,26,Gm,Wm),Qm(t,41,21,23,20,23,n.body,Um),Qm(t,39,43,20,17,24,8527392,Gm),t.cut([Wm,Um,n.accent,0xffdfa0],[[0,48,33,0],[0,54,45,8,6],[0,64,54,5,4],[0,78,65,0]]),t.cut([Gm,Um,Wm],[[0,55,-8,0],[0,61,17,3.5,2],[0,54,37,0]],4);for(let e of Hm){$m(t,e,20,41,Gm,Um),$m(t,e,0,45,n.dark,Wm),t.cut([Gm,Gm,Um,Um],[[8*e,45,39,0],[12*e,53,40,5],[20*e,60,38,2.5],[25*e,66,32,0]]),t.cut([Wm,Um,Wm,Um,Um],[[9*e,48,46,0],[13*e,58,49,2],[28*e,72,53,1.4],[41*e,75,51,1.2],[48*e,69,52,0]],5),t.cut(Um,[[0,60,20,0],[11*e,58,15,1.55],[17*e,54,18,1.7],[22*e,43,27,0]],4),t.cut([Um,Gm,Um],[[12*e,49,3,0],[21*e,52,9,4.5,3],[27*e,43,19,0]],5),t.cut([n.dark,n.body,n.body,Um,Gm],[[10*e,31,1,0],[23*e,33,-9,9],[32*e,42,-23,10,12],[36*e,47,-36,6],[38*e,49,-40,0]]),t.cut([Um,Gm,Gm,Wm,n.dark],[[34*e,49,-34,0],[37*e,44,-35,6],[46*e,24,-24,4],[49*e,6,-15,3],[54*e,2,-24,0]]);for(let n=0;n<3;n+=1){let r=(40+3*n)*e;t.cut(Um,[[r,35-9*n,-29+5*n,0],[r,35-9*n,-31+5*n,3],[r+e*4,39-9*n,-40+5*n,0]],4)}}nh(e,r,!1);let i=new Ym;for(let e=0;e<8;e+=1){let t=[];for(let n=0;n<=8;n+=1){let r=(e+n/9)*Vm/8,i=n===0?71:78;t.push([i*Math.cos(r),0,i*Math.sin(r),n===0||n===8?0:n===1?3.3:1.05,.35])}i.cut(8854558,t,4)}Xm(e,`aura`,i.geometry(),new Yo({vertexColors:!0,transparent:!0,opacity:.74,depthWrite:!1})).renderOrder=1.5}function ih(e,t){let n=new Yo({color:t?0xffac4c:0xe5faff,transparent:!0,depthWrite:!1,opacity:t?.96:.82}),r=new El(1);for(let i=0;i<7;i+=1){let a=Xm(e,t?`ember`:`rime`,r,n);a.userData.index=i,a.renderOrder=4}}function ah(e,t,n,r){let i=new Ym,a=3418419,o=0xff731d,s=new Ym;Qm(t,34,-9,41,23,55,n.body,o),Qm(i,36,-30,32,24,38,0xffffff,0xceac86),Qm(i,36,-6,41,30,32,0xffffff,0xffd28b),Qm(t,40,14,43,26,23,a,o),Qm(t,39,40,25,20,26,a,Wm),t.cut([o,n.body,n.accent],[[0,61,16,0],[0,59,37,6,4],[0,40,60,0]],4);for(let e of Hm)$m(t,e,-32,45,a,n.body,8),$m(t,e,-8,59,a,Wm,9),t.cut([Jm,a,n.body,Um,a,0xffab4b],[[12*e,46,32,0],[23*e,50,38,13],[34*e,59,41,9],[37*e,63,41,8.5],[40*e,77,37,6],[33*e,91,35,0]],7),s.cut(0xff952f,[[0,66,13,0],[14*e,65,14,1.7],[19*e,60,19,2],[32*e,57,13,1.6],[42*e,43,9,0]],4),t.cut([Wm,a,n.body],[[2*e,56,42,0],[12*e,53,49,5],[24*e,59,52,0]]),t.cut([n.dark,a,Wm,a],[[17*e,28,19,0],[36*e,35,19,15],[48*e,35,22,11],[54*e,34,26,0]]),i.cut(0xffffff,[[45*e,34,17,0],[48*e,34,27,15,16],[48*e,26,40,12,15],[47*e,16,48,0]],8),t.cut([n.body,o,a,Jm],[[47*e,26,36,0],[48*e,22,42,11],[45*e,13,51,10],[35*e,3,60,0]]),t.cut([o,a,n.body],[[41*e,40,-16,0],[38*e,40,-13,10],[54*e,54,-24,0]],5);Xm(e,`fire-seams`,s.geometry(),Zm(null,{emissive:n.body}));let c=r.get(`lava`);Xm(e,`obsidian`,i.geometry(),Zm(c,{color:c?0xffffff:a,emissive:c?0xff8b42:n.dark,emissiveMap:c,metalness:.14}));let l=new Ym;for(let e of[17,26]){let t=[];for(let n=0;n<=24;n+=1){let r=n*Vm/24;t.push([e*Math.cos(r),0,e*Math.sin(r),e===17?1.5:3,2.3])}l.cut(e===17?o:Wm,t,5)}for(let e=0;e<8;e+=1){let t=e*Vm/8,n=Math.cos(t),r=Math.sin(t);l.cut([Wm,Um,o],[[19*n,0,19*r,0],[27*n,0,27*r,6,4],[37*n-r*10,1,37*r+n*10,0]],4),e%2==0&&l.cut(Wm,[[0,0,0,0],[6*n,0,6*r,2],[26*n,0,26*r,1.6]])}l.cut([o,Um,o],[[0,-6,0,0],[0,0,0,8],[0,8,0,0]],8);let u=Xm(e,`drought-wheel`,l.geometry(),Zm(null,{emissive:9250572,emissiveIntensity:.38}));u.position.set(0,81,-15),u.rotation.x=.21,u.scale.setScalar(1.08),ih(e,!0)}function oh(e,t,n,r){for(let e=0;e<5;e+=1)Qm(t,33-2*e+e*e*.76,-7-13*e,17-e*2.5,14-e*1.9,22,e%2?Km:n.body,e%2?Um:n.dark);Qm(t,36,10,20,18,26,Km,Um),Qm(t,38,23,19,18,24,n.body,Km),Qm(t,40,41,17,15,22,qm,Km);let i=new Ym;t.cut([Km,Km,Um],[[0,57,9,0],[0,55,35,3],[0,49,53,0]],4);for(let e of Hm)$m(t,e,-14,40,Km,qm),$m(t,e,6,36,n.dark,Km),t.cut([Km,Km,Um,qm],[[7*e,49,42,0],[12*e,54,42,3.5],[21*e,67,32,2.5],[21*e,77,23,0]],5),t.cut([Jm,Km,Km,Um,n.dark],[[11*e,31,21,0],[25*e,27,21,7],[45*e,33,16,8],[53*e,37,19,7],[59*e,40,22,0]]),t.cut([Km,0xb74e29,qm],[[9*e,53,41,0],[18*e,60,35,4,2],[32*e,69,26,0]],4),t.cut([Km,Km,Um],[[6*e,54,24,0],[13*e,51,21,2],[18*e,42,29,0]],4),i.cut([n.dark,5610435,0xb8ecff,0xe1faff,0xffffff],[[52*e,34,12,0],[57*e,40,24,9,6],[55*e,44,40,12,5],[44*e,42,54,7,4],[23*e,32,66,0]],4),t.cut(Km,[[51*e,34,16,0],[58*e,41,24,5.5],[65*e,44,40,2],[51*e,43,55,0]],4);Xm(e,`ice-scythes`,i.geometry(),Zm(r.get(`ice`),{emissive:4627646,emissiveIntensity:.5,metalness:.09})),nh(e,r,!0),ih(e,!1)}function sh(e,t,n,r){let i=new Ym,a=r.get(`ice`);Qm(t,34,-24,33,24,40,n.body,n.accent),Qm(t,36,2,38,26,32,n.dark,6788278),Qm(t,40,35,24,19,32,n.body,8502747),i.cut([n.body,n.accent,0xffffff],[[0,49,32,0],[0,60,42,6,4],[0,39,64,0]],4),i.cut([n.body,n.accent,qm],[[0,38,-21,0],[0,56,-29,13],[0,86,-42,0]],5);for(let e of Hm){for(let r of[-28,-3,24])$m(t,e,r,r===-3?55:44,n.body,9358574,8);t.cut([n.dark,n.body,4482706,n.dark],[[19*e,40,-35,0],[27*e,42,-12,14,18],[27*e,40,14,13,15],[17*e,34,36,0]]);for(let t=0;t<3;t+=1){let r=14+t*7,a=-32+t*23;i.cut([n.dark,5605307,n.accent,0xffffff],[[r*e,37,a,0],[r*e,50,a,11],[(r+5)*e,59,a-5,8],[(r+15)*e,79-6*t,a-21,0]],5)}i.cut(n.accent,[[2*e,50,49,0],[12*e,54,45,5],[29*e,66,35,0]],4),i.cut([n.body,n.accent,0xe0fcff],[[14*e,40,38,0],[22*e,33,48,6],[18*e,17,68,0]],5),t.cut(n.dark,[[0,56,26,0],[13*e,56,18,5],[15*e,59,5,5],[10*e,64,-7,0]])}let o=Zm(a,{roughness:.26,emissive:3566509,emissiveIntensity:.28});Xm(e,`glacier`,i.geometry(),o);let s=new Ym;s.cut([1190229,2713786,5355755,0xdafaff],[[0,43,10,0],[0,59,10,16],[0,71,9,13],[0,80,7,0]],8);let c=new Ym;c.cut([4623312,0xb8efff,0xf3ffff],[[0,49,10,0],[0,65,10,10],[0,78,8,0]],5),Xm(e,`frozen-light`,c.geometry(),Zm(null,{emissive:n.accent})),Xm(e,`ice-core`,s.geometry(),Zm(a,{roughness:.19,emissive:2657513,transparent:!0,opacity:.62,depthWrite:!1})).renderOrder=3;let l=new Ym;l.cut([n.body,7193343,0xffffff,n.accent],[[0,-1,0,0],[0,-.13,0,.41],[0,.22,0,.37],[0,1,0,0]],5);let u=l.geometry();for(let t=0;t<7;t+=1){let n=Xm(e,`orbit-ice`,u,o);n.userData.index=t,n.scale.setScalar(9+t%3*3),n.rotation.z=.38}}function ch(e,t){let n=new K;n.name=`boss:`+e.type,n.scale.setScalar(.01/e.scale);let r=new Ym,i=new Ym,{type:a,look:o}=e;switch(a){case`boss`:rh(n,r,o,t);break;case`fireboss`:ah(n,r,o,t);break;case`frostboss`:oh(n,r,o,t);break;case`iceboss`:sh(n,r,o,t)}let s=a===`iceboss`,c=a===`frostboss`?0xff822f:o.accent;for(let e of Hm)eh(r,i,e,a===`frostboss`?Km:o.dark,s?o.accent:Um,c);return Xm(n,`shell`,r.geometry(),Zm(t.get(`lacquer`))),Xm(n,`eyes`,i.geometry(),Zm(null,{emissive:c,emissiveIntensity:.55})),n}var lh=class{textures=Bm();templates=new Map;create(e){let t=this.templates.get(e.type);t||(t=ch(e,this.textures),this.templates.set(e.type,t));let n=t.clone(),r=n.getObjectByName(`shell`);return r.material=r.material.clone(),r.material.userData={owned:!0,flash:!0},uh(n,0,!0),n}dispose(){let e=new Set;for(let t of this.templates.values())for(let n of t.children){let t=n;e.add(t.geometry),e.add(t.material)}for(let t of e)t.dispose();this.templates.clear(),this.textures.dispose()}};function uh(e,t,n){let r=e.name===`boss:frostboss`;for(let i of e.children){let e=i,a=e.userData.index;switch(e.name){case`forewing`:case`hindwing`:{let n=e.name===`forewing`?0:r?Math.PI:.72,i=Math.sin(t*(r?32:39)+n);e.rotation.z=e.scale.x*(.055+i*(r?.16:.11));break}case`aura`:e.position.y=4,e.rotation.y=t*.48;break;case`fire-seams`:case`obsidian`:e.material.emissiveIntensity=.67+.32*Math.sin(t*2.6);break;case`drought-wheel`:e.rotation.y=-t*.77,e.position.y=81+Math.sin(t*1.9)*2;break;case`rime`:case`ember`:{let r=e.name===`ember`;e.visible=r||n;let i=(t*(r?.46:.69)+a/7)%1,o=a*2.4+i*.6,s=Math.sin(i*Math.PI)*(1.6+a%3*.45);e.position.set((r?54:56)*Math.cos(o),(r?53:15)+i*42,38*Math.sin(o)-19*i),e.scale.set(s,s*(r?1.7:.67),s);break}case`frozen-light`:case`ice-core`:e.material.emissiveIntensity=.59+Math.sin(t*2.1)*.27;break;case`orbit-ice`:{let n=a*Vm/7+t*.82,r=(a%2?-1:1)*(.17+a*.024),i=70+a%2*3;e.position.set(i*Math.cos(n),44+i*Math.sin(n)*Math.sin(r),i*Math.sin(n)*Math.cos(r)),e.rotation.y=-n;break}}}}var dh=[-1,1],fh=2497837,ph=0xf5bc56,mh=2318931,hh=0xb66c36,gh=0x9c3926,_h=0xd5f6ff,vh=2836592,yh={caterpillar:[.52,.52,1.024,.14,-.002],hopper:[.63,.671348,.826388,.249013,.002817],beetle:[.6,.645374,1.252731,.202687,.111366],wasp:[1.00453,.575338,1.18,.257669,-.05],locust:[.811034,.633669,.92148,.234658,-.00474],frostbug:[.72,.71,1.01,.255,.075],iceworm:[.58,.67,1.29,.225,.105],flea:[.62,.591841,.758122,.2,-.064352]},bh=class{skin;motion;xyz=[];uv=[];rgb=[];faces=[];sin=[];cos=[];joint=0;constructor(e,t){this.skin=e,this.motion=t}cut(e,t,n=6){let r=t.map(([e,t,n])=>new W(e,t,n)),i=new W,a=new W,o=new W,s=new W,c=new q,l=t.length-1,u=n+1;for(let d=0;d<=l;d+=1){let[,,,f,p=f]=t[d];i.subVectors(r[Math.min(d+1,l)],r[Math.max(0,d-1)]).normalize(),d||a.set(i.z,0,-i.x),a.lengthSq()<1e-6&&a.set(1,0,0),o.crossVectors(i,a).normalize(),a.crossVectors(o,i),c.setHex(typeof e==`number`?e:e[d]);for(let e=0;e<=n;e+=1){let i=e*Math.PI*2/n;s.copy(r[d]).addScaledVector(a,Math.cos(i)*f).addScaledVector(o,Math.sin(i)*p);let m=this.xyz.length/3;this.xyz.push(s.x,s.y,s.z),this.rgb.push(c.r,c.g,c.b),this.uv.push(e/n,d/l),this.motion&&this.bind(s,this.motion),d&&e&&(t[d-1][3]&&this.faces.push(m-u-1,m-u,m-1),f&&this.faces.push(m-u,m,m-1))}}}bind(e,t){if(t===`crawl`){let t=this.joint*1.19,n=Li.clamp(e.y/10,0,1);this.sin.push(1.35*Math.cos(t),n*2.5*Math.cos(t),-1.2*Math.sin(t)),this.cos.push(1.35*Math.sin(t),n*2.5*Math.sin(t),1.2*Math.cos(t))}else if(t===`step`){let t=this.joint*Li.clamp(1-e.y/18,0,1);this.sin.push(0,0,4.2*t),this.cos.push(0,2.1*t,0)}else{let t=this.joint*Li.clamp(1-e.y/24,0,1);this.sin.push(0,3.5*t,-7*t)}}geometry(){let e=new Lo;if(e.setAttribute(`position`,new J(this.xyz,3)),e.setAttribute(`color`,new J(this.rgb,3)),e.setAttribute(`uv`,new J(this.uv,2)),e.setIndex(this.faces),this.motion){e.morphTargetsRelative=!0;let t=this.motion===`jump`?[this.sin]:[this.sin,this.cos];e.morphAttributes.position=t.map(e=>new J(e,3))}return e.computeVertexNormals(),e}};function xh(e,t,n,r,i,a){e.cut([fh,i,i,i,fh],[[0,t,n-11,0],[0,t,n-6,r*.92,8],[0,t,n,r,9],[0,t-1,n+6,r*.73,6],[0,t-3,n+9,0]],8);for(let i of dh)e.cut([a,a,a,0xfff4bf,fh],[[i*r*.25,t+1,n+8,0],[i*r*.6,t+2,n+6,3.4,3],[i*r*.82,t+3,n+3,3.6,3.1],[i*r*.91,t+4,n+1,1.8],[i*r,t+3,n-3,0]]),e.cut(0xfff4ce,[[i*r*.58,t+3,n+6,0],[i*(r*.7+1),t+4.3,n+6.4,1.25],[i*(r*.8+1),t+4.8,n+5.4,0]],4)}function Sh(e,t){let n=e===`caterpillar`,r=e===`iceborer`,i=new bh(`lacquer`,`crawl`),a=r?new bh(`ice`,`crawl`):i,o=r?_h:n?0xe2f18c:ph,s=r?vh:n?mh:t.dark,c=n?19:23,l=n?4:5;for(let e=1;e<=l;e+=1){i.joint=a.joint=e;let l=c-12-(e-1)*(n?11:10),u=(n?13:18)-(e-1)*1.65,d=9+u*.41,f=e%2?t.body:n?8245076:r?5937103:0xb23728;i.cut([s,s,f,f,s],[[0,d,l-10,0],[0,d,l-6,u*.74,d*.68],[0,d,l,u,d*.9],[0,d,l+5,u*.92,d*.81],[0,d,l+9,0]],8);for(let e of dh)i.cut([s,s,n?0xb2cf45:o],[[e*5,12,l,0],[e*u*.9,7,l,4,3.5],[e*(u+3),1,l+3,0]],5),n&&i.cut(o,[[e*(u-2),d+3,l-4,0],[e*u,d+2,l,2.2],[e*(u-2),d,l+4,0]],5);r?a.cut([vh,t.body,_h,0xffffff],[[0,d+3,l,0],[0,d+9,l,u*.82,7],[0,d+14,l-1,u*.52,5],[0,d+27-e*1.8,l-7,0]],5):n?i.cut([mh,0xbfe865,o],[[0,d+5,l+2,0],[0,d+12,l,4.6,3],[0,d+17-e,l-6,0]],4):i.cut([hh,ph,ph,f,0xce3e25,s],[[0,d+7,l-10,0],[0,d+6,l-6,u*.86,8],[0,d+6,l-4.5,u,10],[0,d+6,l-3,u,11],[0,d+6,l+3,u*.8,8],[0,d+5,l+9,0]],8)}i.joint=0,xh(i,17,c,n?13:16,n?6670676:s,n?fh:r?9693695:ph);for(let e of dh){i.cut([s,s,o,o],[[e*4,22,c,0],[e*6,26,c+1,1.5],[e*10,32,c+6,n?2.3:1.6],[e*12,34,c+9,0]],5);let t=n?8:13;i.cut([s,s,o,o],[[e*5,14,c,0],[e*t,11,c+6,n?3:5],[e*t,10,c+(n?10:13),n?2:3.5],[e*3,12,c+(n?13:18),0]],5)}return r?[i,a]:[i]}function Ch(e,t){let n=e===`snowflea`,r=e===`locust`,i=new bh(`lacquer`,`jump`),a=n?vh:r?gh:mh,o=n?_h:r?0xffda84:ph,s=n?-26:r?-39:-34,c=n?17:21,l=n?13:10;i.cut([a,t.dark,o,t.body,a,t.body,t.body],[[0,16,s,0],[0,16,s+9,6,6],[0,17,-14,l-1,8],[0,17,-9,l,9],[0,17,-2,l,9],[0,18,7,l+2,11],[0,18,c,0]],8),xh(i,19,c,l,r?0xbc5026:t.body,fh);for(let e of dh){i.cut([a,a,o,o],[[e*3,24,c,0],[e*5,28,c+1,n?3:1.7],[e*10,33,c+4,n?2.7:1.3],[e*14,35,c+(n?7:11),0]],5);for(let t of[0,11]){let n=t?22:4;i.cut([a,a,a,o,a],[[e*5,15,t,0],[e*15,16,t+4,2.4],[e*17,8,(t+n)/2,1.65],[e*18,2,n-4,1.15],[e*19,2.4,n,0]],4)}let r=n?19:21;i.cut([a,a,t.body,o,a],[[e*6,14,4,0],[e*11,15,0,4],[e*16,23,-10,5.5,7],[e*r,29,-21,3.5],[e*r,30,-24,0]]),i.joint=1,i.cut([o,a,a,a,o],[[e*r,31,-22,0],[e*r,28,-21,3.4],[e*23,12,-9,2],[e*24,3,-2,1.8],[e*26,2,-10,0]],5),i.joint=0}return r?i.cut([gh,gh,0xffcf69,gh],[[0,21,-17,0],[0,26,-4,6,3],[0,28,9,5,4],[0,23,20,0]],4):n&&i.cut([vh,9622262,_h],[[0,23,15,0],[0,30,9,6,4],[0,34,-8,0]],4),[i]}function wh(e){let t=new bh(`lacquer`),n=e.body;t.cut([fh,fh,ph,fh,fh,n,n,fh,fh,n,fh],[[0,16,-40,0],[0,20,-31,2.4],[0,22,-29,4],[0,23,-26,7,7],[0,24,-22,10,9],[0,24,-20,11,10],[0,24,-13,12,10],[0,24,-12,12,10],[0,25,-7,9,8],[0,25,-4,4],[0,26,3,2.8]],8),t.cut([fh,e.dark,n,e.accent,fh],[[0,26,-1,0],[0,26,2,9,8],[0,27,7,12,11],[0,27,13,9],[0,26,18,0]],8),xh(t,26,21,11,fh,e.accent);for(let e of dh){t.cut([n,n,fh,fh],[[e*3,31,20,0],[e*6,35,22,1.5],[e*10,39,26,1],[e*16,37,29,0]],4);for(let n of[1,7,13])t.cut(fh,[[e*5,23,n,0],[e*12,21,n-4,1.75],[e*13,13,n*1.35-10,1.15],[e*10,12,n*1.6-15,0]],4)}return[t]}function Th(e,t){let n=new bh(`lacquer`,`step`),r=new bh(t?`ice`:`lava`),i=t?vh:4465194,a=t?_h:ph,o=t?gh:0xe35728;n.cut([i,e.dark,e.body,e.dark,i],[[0,14,-34,0],[0,15,-25,17,10],[0,17,-6,24,14],[0,16,14,19,12],[0,14,22,0]],8),xh(n,17,21,15,i,t?0xff9551:ph);for(let s of dh){(t?r:n).cut([i,e.dark,t?9685759:e.body,t?_h:0xca8034,i],[[s*5,18,-36,0],[s*10,21,-27,9,10],[s*13,22,-12,12,16],[s*12,21,4,11,14],[s*7,21,12,0]],8),n.cut([i,a,a],[[s*4,23,-29,0],[s*7,36,-10,1.55],[s*8,32,6,0]],4),r.cut(0xffffff,[[s*15,21,-18,0],[s*22,23,-9,5,7],[s*22,22,5,5,6],[s*14,18,15,0]]),n.cut([i,a,e.dark,i],[[0,32,4,0],[s*11,30,8,7,6],[s*18,24,12,7,7],[s*24,20,11,0]]),n.cut([i,o,a,a],[[s*8,14,19,0],[s*14,14,25,5],[s*14,15,34,3],[s*6,17,39,0]],5),t&&r.cut([vh,9100287,_h],[[s*12,26,-9,0],[s*13,33,-10,6],[s*17,44,-19,0]],5);for(let r=-1;r<=1;r+=1){let a=s*(t?r?25:29:r?22:24);n.joint=r?s:-s,n.cut([i,e.dark,o,i,i,i],[[s*9,15,r*12,0],[s*19,14,r*13,5.5],[a,17,r*15,4.6],[a+s*3,7,r*20,2.9],[a+s*3,3.8,r*22,1.65],[a+s*5,2.8,r*22+3,0]],5)}n.joint=0}return t||n.cut([i,hh,i,ph],[[0,19,15,0],[0,25,21,7],[0,33,27,4],[0,43,26,0]],6),[n,r]}function Eh(e,t){let n=new Dl(1,1,9,2),{position:r,uv:i}=n.attributes;for(let n=0;n<r.count;n+=1){let a=i.getX(n),o=i.getY(n)*2-1,s=Math.sin(Math.PI*a)**.64;r.setXYZ(n,e*a,s*(1-Math.abs(o))*2,s*t*(o*(.72+a*.6)+.2)+o)}return n}var Dh={grasshopper:[34,6,1.24],locust:[35,8,.58],snowflea:[24,7,1.03],wasp:[32,9,.24]};function Oh(e){switch(e.type){case`caterpillar`:case`borer`:case`iceborer`:return Sh(e.type,e.look);case`grasshopper`:case`snowflea`:case`locust`:return Ch(e.type,e.look);case`wasp`:return wh(e.look);case`beetle`:case`frostbug`:return Th(e.look,e.type===`frostbug`);default:throw Error(`未知小虫类型 `+e.type)}}var kh=class{textures=Bm();templates=new Map;shades=new Map;boxes=new Map;resources=new Set;share(e){return e.userData.shared=!0,this.resources.add(e),e}hitbox(e,t){let[n,r,i,a,o]=yh[e],s=this.boxes.get(e);s||(s=this.share(new Zs(n,r,i)),this.boxes.set(e,s));let c=new ss(s,t);return c.position.set(0,a,o),c}surface(e){let t=this.shades.get(e);if(!t){let n=this.textures.get(e),r=new Ul({map:n,flatShading:!0,vertexColors:!0,roughness:.51,metalness:.2,color:e===`lava`&&!n?7155749:0xffffff});t=[this.share(r)];for(let e=1;e<=6;e+=1){let n=this.share(r.clone());n.emissive.setScalar(e*.12),t.push(n)}this.shades.set(e,t)}return t[0]}template(e){let t=new K;t.name=e.type,t.scale.setScalar(.01);for(let n of Oh(e)){let e=new ss(this.share(n.geometry()),this.surface(n.skin));e.name=n.skin,e.castShadow=!0,e.receiveShadow=!0,t.add(e)}let n=Dh[e.type];if(n){let[r,i,a]=n,o=this.share(Eh(r,i)),s=e.type===`snowflea`,c=this.textures.get(s?`frostWing`:`goldWing`),l=this.share(new Yo({map:c,side:2,depthWrite:!1,transparent:!0,color:c?0xffffff:s?_h:ph,opacity:c?.96:.56}));l.forceSinglePass=!0;for(let n of dh){let r=new ss(o,l);r.name=`wing`,r.position.set(n*7,e.type===`wasp`?34:26,8),r.rotation.order=`YZX`,r.rotation.y=n*a,r.scale.x=n,r.renderOrder=3,t.add(r)}}return this.templates.set(e.type,t),t}create(e){let t=(this.templates.get(e.type)??this.template(e)).clone(),n={model:t,solids:[],wings:[]};for(let e of t.children){let t=e;t.name===`wing`?n.wings.push(t):n.solids.push({mesh:t,shades:this.shades.get(t.name)})}return Ah(n,0),n}dispose(){for(let e of this.resources)e.dispose();this.resources.clear(),this.templates.clear(),this.shades.clear(),this.boxes.clear(),this.textures.dispose()}};function Ah({model:e,solids:t,wings:n},r){let i=e.name;if(n.length){let a=i===`wasp`,o=i===`locust`,s=Math.abs(Math.sin(r)),c=Math.sin(r*(a?5.6:o?3.8:2.6)),l=a?.08+c*.27:.08+s*.13+c*.08;for(let e of n)e.rotation.z=e.scale.x*l;a?(e.position.y=Math.sin(r*.57)*.035,e.rotation.x=Math.cos(r*.57)*.06):(e.position.y=o?.045+s*.035:i===`snowflea`?s*.1:0,e.rotation.x=-Math.sin(r*2)*(o?.045:.095),t[0].mesh.morphTargetInfluences[0]=s);return}let a=i===`beetle`||i===`frostbug`,o=r*(a?2.6:1.9),s=Math.sin(o),c=Math.cos(o);e.rotation.z=s*(a?.028:.018);for(let{mesh:e}of t){let t=e.morphTargetInfluences;t&&(t[0]=s,t[1]=c)}}var jh={box:()=>new Zs(1,1,1),post:()=>new $s(.78,1,1,6),thorn:()=>new ec(1,1,4),grain:()=>new Tl(1,0),stone:()=>new nc(1,0),rim:()=>new Ml(1,.083,4,16)},Mh=new W(0,1,0);function Nh(e,t,n,r,i){return{shape:e,color:t,position:n,scale:r,rotation:i}}function Ph(e,t,n,r,i,a=i){let o=new W(r[0]-n[0],r[1]-n[1],r[2]-n[2]),s=o.length();return Nh(e,t,[(n[0]+r[0])/2,(n[1]+r[1])/2,(n[2]+r[2])/2],[i,s,a],new Ri().setFromUnitVectors(Mh,o.divideScalar(s)))}var Fh=class{shared;geometries=new Map;surface=new Ul({color:0xffffff,roughness:.9,flatShading:!0});constructor(e=!1){this.shared=e,this.surface.name=`model-parts:surface`,this.surface.userData.owned=!e,this.surface.userData.shared=e}add(e,t,n){let r=new Pa,i=new q,a=new Map;for(let e of n){let t=a.get(e.shape);t?t.push(e):a.set(e.shape,[e])}for(let[n,o]of a){let a=this.geometries.get(n);a||(a=jh[n](),a.name=`model-parts:`+n,a.userData.shared=this.shared,this.geometries.set(n,a));let s=new ys(a,this.surface,o.length);s.name=t+`:`+n,o.forEach((e,t)=>{r.position.set(...e.position),r.scale.set(...e.scale),e.rotation?r.quaternion.copy(e.rotation):r.quaternion.identity(),r.updateMatrix(),s.setMatrixAt(t,r.matrix),s.setColorAt(t,i.setHex(e.color))}),s.computeBoundingSphere(),s.receiveShadow=!0,s.raycast=()=>{},e.add(s)}}dispose(){for(let e of this.geometries.values())e.dispose();this.geometries.clear(),this.surface.dispose()}},Ih={spring:{crop:7517779,leaf:5083467,height:.25,bamboo:6725212,node:4549700,water:6794928,waterLight:0x98c9bc,stone:9869700,earth:8745298,straw:0xd4aa64},summer:{crop:4626516,leaf:2648642,height:.34,bamboo:5538890,node:3827520,water:4693674,waterLight:9291193,stone:9081471,earth:7889733,straw:0xbe934f},autumn:{crop:0xd4ad56,leaf:0x9c6d37,height:.15,bamboo:0xa6814d,node:7820851,water:7511196,waterLight:0xafc8a4,stone:0xa69a7c,earth:9991245,straw:0xe0b461},winter:{crop:0xad956d,leaf:8415301,height:.13,bamboo:9274473,node:6381137,water:8960717,waterLight:0xdceff3,stone:9215913,earth:7433312,straw:0xa99570}},Lh=0xe6f0f3;function Rh(e,t){let n=[];for(let r=0;r<2;r+=1){let i=.2+r*.25;n.push(Nh(`box`,e.earth,[0,.022,i],[1.12-r*.16,.044,.17]));for(let a=0;a<4;a+=1){let o=(a-1.5)*.256+(r?.05:-.04),s=e.height+(a+r)%3*.025;n.push(Ph(`post`,e.leaf,[o,.048,i],[o+.014,s,i-.02],t?.022:.019));for(let t of[-1,1]){let r=e.height>.2?.085:.045;n.push(Ph(`thorn`,e.crop,[o,.052,i],[o+t*r,s*.83,i+.052],.024,.038))}e.height>.3&&n.push(Ph(`thorn`,e.crop,[o,.052,i],[o+.041,s*.94,i-.071],.024,.034)),t&&n.push(Nh(`stone`,Lh,[o+.038,.049,i+.028],[.076,.032,.071]))}}return n}function zh(e,t){let n=[];for(let r=0;r<5;r+=1){let i=(r-2)*.25,a=r%2?.28:.36;n.push(Ph(`post`,e.bamboo,[i,0,-.44],[i+.018,a,-.43],.039));for(let t of[.14,a-.048])n.push(Nh(`post`,e.node,[i+.01,t,-.435],[.045,.023,.043]));t&&n.push(Nh(`stone`,Lh,[i+.01,a,-.432],[.055,.038,.055]))}for(let r of[.1,.23])n.push(Ph(`post`,e.bamboo,[-.585,r,-.383],[.58,r+.008,-.38],.027)),n.push(Ph(`post`,t?Lh:e.node,[-.56,r+.023,-.38],[.57,r+.031,-.377],.014));return n}function Bh(e,t){let n=[Nh(`box`,e.earth,[0,.025,.05],[1.32,.05,.44]),Nh(`box`,e.water,[0,.055,.05],[1.27,.032,.305])];for(let r of[-.147,.248])for(let i=0;i<6;i+=1){let a=(i-2.5)*.209;n.push(Nh(`stone`,e.stone,[a,.076,r+i%2*.021],[.121,.077,.084])),t&&n.push(Nh(`stone`,Lh,[a,.133,r+.012],[.1,.026,.07]))}for(let[t,r,i]of[[-.36,.004,.37],[.14,.109,.43],[.48,-.025,.21]])n.push(Nh(`box`,e.waterLight,[t,.078,r],[i,.008,.022]));return n}function Vh(e,t){let n=[];for(let r of[.17,.42])n.push(Nh(`stone`,e.earth,[-.12,.035,r],[.622,.095,.14])),n.push(Nh(`stone`,t?Lh:e.straw,[-.12,.095,r],[.57,.029,.091]));for(let[r,i,a]of[[-.35,.24,1],[.04,.38,.75]]){n.push(Nh(`box`,e.straw,[r,.16,i],[.31*a,.194*a,.235*a]));for(let t of[-.082,.082])n.push(Nh(`box`,e.earth,[r+t*a,.163,i],[.026,.204*a,.246*a]));t&&n.push(Nh(`stone`,Lh,[r,.16+.1*a,i],[.153*a,.038,.105*a]))}return n}var Hh={seedlings:Rh,bamboo:zh,channel:Bh,ridge:Vh};function Uh(e,t,n,r){r.add(e,`farm-`+t,Hh[t](Ih[n],n===`winter`))}var Wh=.89,Gh=.975,Kh={path:0xe3d2aa,pathEdge:0xc9b389,soil:0xa48d6e,farmlandTop:0xd2b078,furrow:0xb8925c,mud:7300694,trunk:8020552,wheat:0xffc531,wheatDark:0xe09a1a,wheatGlow:0xffe07a,paddyWater:4179176,paddyWaterDeep:2072528,rice:4572259,straw:0xe6c26a,strawDark:0xc79f48,cloth:3104668,shield:0xc89a5c,shieldDark:9200184,gold:0xf5c542,bush:3107644,bushDark:2051884,stone:0xbdb5a6,pondWater:8370372,rock:0x9d978d,caterpillar:3724907,caterpillarDark:2074184,grasshopper:0xf0b832,grasshopperDark:0xb07a1c,borer:9183007,borerDark:3804429,bossShell:0xc8202a,bossGold:0xf5c542,bossWing:0xf0a23c,eye:1842204,hint:8300228,range:5020266},qh=new Map;function Jh(e,t=1,n=.92){let r=`${e}:${t}:${n}`,i=qh.get(r);return i||(i=new Ul({color:e,roughness:n,metalness:0,flatShading:!0,transparent:t<1,opacity:t}),qh.set(r,i)),i}function Yh(e,t=1,n=.88){let r=new Ul({color:e,roughness:n,metalness:0,flatShading:!0,transparent:!0,opacity:t});return r.userData.owned=!0,r.userData.base=new q(e),r}function Xh(e,t=1){let n=new Yo({color:e,transparent:!0,opacity:t,depthWrite:!1});return n.userData.owned=!0,n.userData.base=new q(e),n}function Zh(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function Qh(e,t){return .24+(Math.abs(e)+Math.abs(t)+Math.abs(e+t))/2*.016+Zh(e,t)*.045}function $h(e,t,n){return Qh(e,t)+(n===`high`?l:0)}function eg(e,t,n,r){let i=new ss(new $s(e,e*.96,t,6,1),[Jh(n),Jh(r),Jh(n)]);return i.position.y=t/2,i.castShadow=!0,i.receiveShadow=!0,i}function tg(e,t,n){let r=new Rc;r.moveTo(-e/2,0),r.lineTo(e/2,0),r.lineTo(0,t),r.closePath();let i=new Sl(r,{depth:n,bevelEnabled:!1});return i.translate(0,0,-n/2),i}function ng(e,t,n,r,i,a,o=!0){let s=new ss(t,n);return s.position.set(r,i,a),s.castShadow=o,s.receiveShadow=!0,e.add(s),s}function rg(e,t,n,r,i,a,o){let s=new K;s.position.set(r,i,a);let c=new ss(t,n);return c.position.y=o,c.castShadow=!0,s.add(c),e.add(s),s}function ig(e,t){let n=e.userData.anim??[];n.push(t),e.userData.anim=n}function ag(e,t){for(let[n,r,i,a]of[[0,.05,.34,.42],[-.36,-.2,.24,.28],[.34,-.26,.2,.22],[.2,.36,.16,.18]]){let o=ng(e,new nc(i,0),Jh(Kh.rock),n,t+a*.45,r);o.scale.y=a/i,o.rotation.y=n*3+r*5}}function og(e,t,n){let r=Yh(n,.85,.2);ng(e,new $s(.62,.62,.04,6,1),r,0,t+.02,0,!1),ig(e,{kind:`shimmer`,material:r,base:new q(n),phase:t*17});for(let[n,r,i]of[[.56,.2,.12],[-.5,.28,.1],[.12,-.6,.11]])ng(e,new nc(i,0),Jh(Kh.stone),n,t+i*.6,r)}function sg(e,t,n){let r=new sa,i=new q;return[!1,!0].map(o=>{let s=e.cells.filter(t=>d(e,t)===`path`===o),c=Jh(o?t.pathEdge:t.grassEdge),l=o?n.path:n.field,u=l?new Ul({color:0xffffff,map:l,roughness:.92,metalness:0,flatShading:!0}):Jh(o?t.path:t.grass);l&&(u.userData.owned=!0);let f=new ys(new $s(Gh,Gh,1,6),[c,u,c],s.length);return f.userData.cells=s,f.castShadow=!0,f.receiveShadow=!0,s.forEach((t,n)=>{let o=$h(t.q,t.r,d(e,t)??`high`),{x:s,z:c}=a(t,1);r.makeScale(1,o,1).setPosition(s,o/2,c),f.setMatrixAt(n,r);let l=1+(Zh(t.q,t.r)-.5)*.08,u=(Zh(t.r+17,t.q-5)-.5)*.03;f.setColorAt(n,i.setRGB(l*(1+u),l,l*(1-u)))}),f.computeBoundingSphere(),f})}function cg(e,t,n,r,i){let a=e===`rock`?r%2==0?`bamboo`:`ridge`:r%2==0?`seedlings`:`channel`,o=new K;o.name=`farm-decor:`+a;let s=new K;e===`rock`?(ag(s,0),s.scale.setScalar(a===`bamboo`?.65:.57),s.position.set(a===`bamboo`?-.06:.36,t,a===`bamboo`?.15:-.22)):(og(s,0,n===`winter`?0xa9ced9:Kh.pondWater),a===`seedlings`?(s.scale.set(.84,.84,.61),s.position.set(0,t,-.28)):(s.scale.set(.39,.8,.35),s.position.set(-.42,t,-.28)),o.userData.anim=s.userData.anim);let c=new K;return c.position.y=t,Uh(c,a,n,i),o.add(s,c),o}function lg(){let e=new Rc;e.moveTo(0,-.28),e.lineTo(.24,.02),e.lineTo(.08,.02),e.lineTo(.08,.18),e.lineTo(-.08,.18),e.lineTo(-.08,.02),e.lineTo(-.24,.02),e.closePath();let t=new kl(e);t.rotateX(-Math.PI/2);let n=new Yo({color:0xfff8d7,transparent:!0,opacity:.55,depthWrite:!1});n.userData.owned=!0;let r=new ss(t,n);return r.renderOrder=2,r}function ug(e,t,n,r){e.add(eg(Wh,t,Kh.soil,Kh.farmlandTop));let i=eg(.83,.09,Kh.mud,Kh.stone);i.position.y+=t,e.add(i);let a=.17,o=t+.15+(n-1)*a;for(let r=0;r<n;r+=1){let n=r===0?.06:a,i=eg(.79-r*.065,n,Kh.trunk,Kh.farmlandTop);i.position.y=t+.15+r*a-n/2,e.add(i)}let s=[];for(let e of[-.35,0,.35])s.push(Nh(`box`,Kh.furrow,[0,o+.027,e],[1.07,.054,.14]));for(let e of[-.44,-.22,0,.22,.44])s.push(Nh(`stone`,e===0?0xb3aa92:0x9d957e,[e,t+.054,.61-Math.abs(e)*.23],[.13,.066,.105]));for(let e of[-.55,.55])s.push(Nh(`box`,9265979,[0,o-.035,e],[1.02,.083,.094]));r.add(e,`wheat-terrace`,s);let c=[[0,0,.68],[-.25,.17,.56],[.23,-.17,.59],[.17,.29,.5],[-.22,-.26,.53],[-.34,-.05,.48],[.34,.11,.47],[.09,-.35,.56],[-.39,.25,.51],[.4,-.21,.55],[-.11,.38,.61]],l=[[],[]];c.slice(0,5+n*2).forEach(([e,t,r],i)=>{let a=r+(n-1)*.055,o=.065+n*.008,s=l[i%2];s.push(Ph(`post`,0xb88729,[e*.7,0,t*.72],[e,a,t],.023)),s.push(Ph(`thorn`,0xc18f21,[e*.82,a*.37,t],[e-.14,a*.71,t+.05],.037,.021)),s.push(Nh(`grain`,Kh.wheat,[e,a+.05,t],[o,.12+n*.014,.065]));for(let r of[-1,1])s.push(Nh(`grain`,r===1?0xe3a530:0xffd260,[e+o*.63*r,a+.018+r*.033,t+.03],[.048,.083,.056])),s.push(Ph(`thorn`,r===1?0xeeb94e:0xffdd75,[e+.03*r,a+.087,t],[e+(.105+n*.016)*r,a+.205+n*.023,t+.025],.017));n===3&&s.push(Ph(`thorn`,0xffe39a,[e,a+.145,t],[e+.016,a+.32,t-.067],.014))}),l.forEach((t,n)=>{let i=new K;i.name=`wheat-clump`,i.position.y=o+.036,r.add(i,`wheat-stems`,t),e.add(i),ig(e,{kind:`sway`,mesh:i,axis:`z`,amp:.046,speed:1.3,phase:n*.63})});let u=new K;u.position.y=o+1.13+(n-1)*.095;let d=Xh(Kh.wheatGlow,.96);for(let e of n===1?[0]:[-.19,.19]){let t=new ss(new ec(.115,.27,6),d);t.position.set(e,.14,0);let n=new ss(new $s(.033,.033,.2,6),d);n.position.set(e,-.07,0),u.add(t,n)}let f=new ss(new Ml(n===1?.22:.36,.021,6,20),Xh(Kh.wheatGlow,.7));f.rotation.x=Math.PI/2,u.add(f),e.add(u),ig(e,{kind:`spin`,mesh:u,speed:2.4,axis:`y`}),ig(e,{kind:`pulse`,mesh:u,base:1,amp:.12,speed:4})}function dg(e,t,n,r){e.add(eg(Wh,t,Kh.soil,Kh.mud));let i=n===1?Kh.paddyWaterDeep:n===2?Kh.paddyWater:8117733,a=new Ol(.91,1,18).rotateX(-Math.PI/2),o=Xh(0xc8f5e8,.72),s=[];for(let r=0;r<=n;r+=1){let n=.82-r*.16,c=t+r*.19;r>0&&ng(e,new $s(n+.036,n+.073,.19,6),Jh(Kh.mud),0,c-.095,0);let l=Yh(i,.95,.05);ng(e,new $s(n,n,.03,6),l,0,c+.015,0,!1),ig(e,{kind:`shimmer`,material:l,base:new q(i),phase:r*1.7});let u=ng(e,a,o,0,c+.043,0,!1);u.renderOrder=2,u.raycast=()=>{},ig(e,{kind:`pulse`,mesh:u,base:n*.72,amp:n*.1,speed:2.5});for(let e of[-1,1])s.push(Nh(`stone`,0xb5b698,[e*n*.66,c+.048,-n*.54],[.096,.061,.084]))}let c=new K;c.position.set(.265,t+.33+(n-1)*.079,.345),c.rotation.y=-.22;let l=new K;l.name=`paddy-waterwheel`;let u=.27+n*.031,d=7753260,f=[Nh(`rim`,d,[0,0,.067],[u,u,.66]),Ph(`post`,0xc09b68,[0,0,-.143],[0,0,.142],.055+n*.006)];n>=2&&f.push(Nh(`rim`,0xa77446,[0,0,-.058],[u,u,.6]));let p=4+n*2;for(let e=0;e<p;e+=1){let t=e*Math.PI*2/p,n=Math.cos(t),r=Math.sin(t);f.push(Ph(`box`,0xbc8851,[0,0,.062],[n*u*.96,r*u*.96,.062],.048,.041)),f.push(Ph(`box`,e%2?0x9c643b:0xd6a868,[n*u*.82,r*u*.82,0],[n*u*1.12,r*u*1.12,0],.131,.202))}r.add(l,`waterwheel`,f),r.add(c,`waterwheel-stand`,[Ph(`box`,d,[-.05,-.31,-.17],[0,.045,-.17],.095),Ph(`box`,d,[.077,-.28,.157],[0,.043,.157],.086),Nh(`stone`,0xa7af98,[.08,-.274,.149],[.115,.059,.105])]),c.add(l),e.add(c),ig(e,{kind:`spin`,mesh:l,speed:.94,axis:`z`}),r.add(e,`paddy-coping`,s),[[-.42,.29],[-.5,-.03],[-.38,-.31],[-.08,-.54],[.35,-.32],[-.16,-.1],[.03,-.19],[-.34,.1]].forEach(([r,i],a)=>{let o=Math.min(n,Math.max(0,Math.floor((.75-Math.hypot(r,i))/.17)));ig(e,{kind:`sway`,mesh:rg(e,new ec(.049,.31,4),Jh(Kh.rice),r,t+o*.19+.03,i,.15),axis:`x`,amp:.18,speed:1.7,phase:a*.8})})}function fg(e,t,n,r){e.add(eg(Wh,t,Kh.soil,Kh.furrow));let i=t+.59+(n-1)*.105,a=.083+n*.022,o=[Nh(`box`,8807752,[0,t+.062,0],[1.01,.124,.88]),Nh(`box`,Kh.strawDark,[0,t+.34,-.33],[.73,.5,.065])];for(let e of[-.38,.38]){for(let n of[-.32,.32])o.push(Nh(`box`,7359798,[e,(i+t)/2,n],[a,i-t,a])),o.push(Nh(`stone`,0xa4a093,[e,t+.09,n],[.096,.076,.092]));n>1&&o.push(Ph(`box`,0x9a7049,[e,i-.27,.32],[e*.43,i-.025,.32],a*.52))}let s=.37,c=.63,l=Math.atan2(s,c);ng(e,tg(c*2,s,.96),Jh(Kh.strawDark),0,i,0);let u=n===1?3:4;for(let e of[-1,1]){let t=new Ri().setFromEuler(new _a(0,0,-e*l));for(let n=0;n<u;n+=1){let r=(n+.5)/u,a=e*c*(1-r),l=i+s*r+.028+n*.014,d=1.08-.07*r;o.push(Nh(`box`,n%2==0?0xe1bc68:0xc69751,[a,l,0],[Math.hypot(c,s)/u+.046,.06,d],t)),o.push(Nh(`box`,0xeac977,[a,l+.036,d*.47],[Math.hypot(c,s)/u+.034,.027,.053],t))}}o.push(Nh(`box`,7358251,[0,i+s+.049,0],[.1+n*.023,.06+n*.016,1.11])),n>=2&&o.push(Nh(`box`,0xac7945,[0,i+s+.091,0],[.082+n*.012,.046,1.02]));for(let[e,n,r]of[[-.57,.32,1],[-.54,.075,.76]]){o.push(Nh(`box`,0xc89650,[e,t+.1,n],[.31*r,.19*r,.22*r]));for(let i of[-.079,.079])o.push(Nh(`box`,9463867,[e+i*r,t+.103,n],[.025,.2*r,.231*r]))}for(let e of[.01,.3,.5])o.push(Nh(`post`,7886139,[.62,t+.105,e],[.045,.21,.045]));o.push(Ph(`box`,0xa47a4e,[.62,t+.145,-.015],[.62,t+.145,.53],.053,.048)),r.add(e,`barracks-thatch`,o);let d=n>1?0xbd4335:3958359;if(ng(e,new Zs(.31,.18,.045),Jh(d),0,i+.105,.525),ng(e,new Zs(.14,.045,.012),Jh(Kh.gold),0,i+.105,.552),n===3)for(let t of[-.43,.43])ng(e,new jl(.084,6,5),Jh(0xe98644),t,i-.12,.44)}function pg(e){let t=new K,n=Yh(e?0xb14c38:Kh.cloth),r=Yh(Kh.straw);for(let e of[-.08,.08])ng(t,new Zs(.065,.24,.065),Jh(Kh.trunk),e,.13,0);ng(t,new $s(.12,.19,.27,7),n,0,.34,0);let i=ng(t,new $s(.025,.026,.47,5),r,0,.44,0);i.rotation.z=Math.PI/2,ng(t,new jl(.11,8,6),r,0,.58,0),ng(t,new ec(.23,.14,9),r,0,.71,0);let a=ng(t,new $s(.16,.16,.07,9),Jh(Kh.shield),.1,.35,.15);return a.rotation.x=Math.PI/2,ng(t,new jl(.052,6,5),Jh(Kh.shieldDark),.1,.35,.198),t}function mg(){let e=new K;ng(e,new $s(.024,.031,.83,6),Jh(Kh.trunk),0,.42,0),ng(e,new jl(.046,7,5),Jh(Kh.gold),0,.85,0);let t=new Rc;t.moveTo(0,0),t.lineTo(.49,-.03),t.lineTo(.37,-.15),t.lineTo(.49,-.27),t.lineTo(0,-.25),t.closePath();let n=new Yo({color:0xba3d2a,side:2});return n.userData.owned=!0,ig(e,{kind:`sway`,mesh:ng(e,new kl(t),n,0,.77,0),axis:`z`,amp:.12,speed:3.2,phase:0}),e}function hg(e,t,n,r){e.add(eg(Wh,t,Kh.pathEdge,Kh.path));let i=[[0,0,.39,Kh.bush],[-.32,.16,.3,Kh.bushDark],[.3,-.18,.32,3896395],[.12,.32,.27,3233083],[-.1,-.32,.28,4092229],[.36,.17,.2,4484681]];r.add(e,`bramble-leaves`,i.map(([e,n,r,i])=>Nh(`grain`,i,[e,t+r*.84,n],[r,r*.92,r])));let a=[],o=n===1?8:13;for(let e=0;e<o;e+=1){let r=e*Math.PI*2/o,i=Math.cos(r),s=Math.sin(r),c=t+.37+e%3*.038,l=e%3==1?.29:.43,u=e%3==1?.152:.22;a.push(Ph(`thorn`,e%2?7158062:5385001,[i*l,c,s*l],[i*(l+u),c+.22+n*.044+e%2*.059,s*(l+u)],.05+n*.012))}let s=[];for(let e=0;e<10;e+=1){let r=e*.64-.3,i=r+.64,a=t+.19+e*.039,o=.57-e*.009;s.push(Ph(`post`,e%3==0?9658686:7423791,[Math.cos(r)*o,a,Math.sin(r)*o],[Math.cos(i)*(o-.01),a+.041,Math.sin(i)*(o-.01)],n===2?.04:.031))}for(let[e,n,r]of[[.21,.55,.19],[-.27,.51,.19],[-.16,.59,-.13]])s.push(Nh(`grain`,0xb85239,[e,t+n,r],[.051,.051,.052]));r.add(e,`bramble-spines`,a),r.add(e,`bramble-vines`,s)}var gg={farmland:ug,paddy:dg,scarecrow:fg,bush:hg};function _g(e,t,n=1,r=new Fh){let i=new K;return gg[e](i,t,n,r),i}function vg(e){let t=new K,n=Xh(5719595,.95),r=Xh(0xffd96b,1);for(let i=0;i<e;i+=1){let a=(i-(e-1)/2)*.245;ng(t,new Qs(.108,8),n,a,0,0,!1),ng(t,new Qs(.068,8),r,a,0,.003,!1)}return t}function yg(e,t){let n=_g(e,t);delete n.userData.anim;let r=new Map,i=e=>{let t=r.get(e);if(t)return t;let n=e.userData.owned?e:e.clone();return n.transparent=!0,n.opacity=.55,n.depthWrite=!1,n.userData.baseColor=n.color.clone(),n.userData.owned=!0,r.set(e,n),n};return n.traverse(e=>{let t=e;t.isMesh&&(t.material=Array.isArray(t.material)?t.material.map(i):i(t.material),t.castShadow=!1,t.receiveShadow=!1)}),n}function bg(e,t){e.traverse(e=>{let n=e;if(!n.isMesh)return;let r=Array.isArray(n.material)?n.material:[n.material];for(let e of r){let n=e,r=n.userData.baseColor;r&&(n.color.copy(r),t||n.color.lerp(new q(0xc0392b),.6))}})}function xg(e,t,n){let r=new K;if(e.look.shape===`boss`){let n=t??new lh,i=n.create(e);r.add(i),ig(r,{kind:`boss`,model:i}),t||(r.userData.disposeEnemy=()=>n.dispose())}else{let t=n??new kh,i=t.create(e);r.add(i.model),r.userData.minion=i,n||(r.userData.disposeEnemy=()=>t.dispose())}return r}function Sg(e,t,n=0xffffff){let r=e.userData.minion;if(r){let e=Math.round(Li.clamp(t,0,1)*(r.solids[0].shades.length-1));for(let{mesh:t,shades:n}of r.solids)t.material=n[e];return}let i=new q(n);e.traverse(e=>{let n=e;if(!n.isMesh)return;let r=Array.isArray(n.material)?n.material:[n.material];for(let e of r){let n=e;n.userData.flash&&n.emissive.copy(i).multiplyScalar(t*.72);let r=n.userData.base;r&&(n.color.copy(r),t>0&&n.color.lerp(i,Math.min(1,t)))}})}function Cg(e,t){let n=new K,r=new ss(new Dl(e,.1),new Yo({color:3025444,transparent:!0,opacity:.6,depthTest:!1})),i=new ss(new Dl(e,.07),new Yo({color:t,depthTest:!1}));return r.material.userData.owned=!0,i.material.userData.owned=!0,r.renderOrder=20,i.renderOrder=21,i.position.z=.001,n.add(r,i),n.userData.fill=i,n.userData.width=e,n}function wg(e,t){let n=e.userData.fill,r=e.userData.width;if(!n||r===void 0)return;let i=Math.max(0,Math.min(1,t));n.scale.x=Math.max(.001,i),n.position.x=-((1-i)*r)/2}function Tg(e){let t=new K;if(e===`wheat`){let e=new ss(new ec(.075,.34,6),Xh(Kh.wheatGlow));e.rotation.x=Math.PI/2,e.position.z=.12;let n=new ss(new $s(.03,.005,.5,6),Xh(Kh.wheat,.7));n.rotation.x=Math.PI/2,n.position.z=-.2,t.add(e,n)}else{let e=new ss(new jl(.14,10,8),Xh(Kh.paddyWater,.95)),n=new ss(new jl(.2,10,8),Xh(Kh.paddyWaterDeep,.35));t.add(e,n)}return t}function Eg(e,t=Kh.range){let n=new Ol(e-.06,e,56);n.rotateX(-Math.PI/2);let r=new Yo({color:t,transparent:!0,opacity:.6,depthWrite:!1});r.userData.owned=!0;let i=new ss(n,r);return i.renderOrder=2,i}function Dg(e=Kh.hint){let t=new Ol(.78,.95,6,1,Math.PI/6);t.rotateX(-Math.PI/2);let n=new Yo({color:e,transparent:!0,opacity:.65,depthWrite:!1});n.userData.owned=!0;let r=new ss(t,n);return r.renderOrder=2,r}function Og(e,t=.14){let n=new Ol(1-t,1,48);n.rotateX(-Math.PI/2);let r=new Yo({color:e,transparent:!0,opacity:.8,depthWrite:!1});r.userData.owned=!0;let i=new ss(n,r);return i.renderOrder=2,i}function kg(e,t,n,r){let i=new K,a=Xh(e,.95),o=new El(r,0);for(let e=0;e<t;e+=1){let r=new ss(o,a),s=e/t*Math.PI*2+e%2*.4,c=n*(.7+e%4*.25);r.userData.vx=Math.cos(s)*c,r.userData.vz=Math.sin(s)*c,r.userData.vy=c*(.6+e%3*.3),i.add(r)}return i.userData.material=a,i}function Ag(){let e=new K,t=Xh(0xffd24a,.95);for(let n=0;n<5;n+=1){let r=new ss(new El(.06,0),t),i=n/5*Math.PI*2;r.position.set(Math.cos(i)*.26,0,Math.sin(i)*.26),e.add(r)}let n=new ss(new Ml(.26,.015,6,20),t);return n.rotation.x=Math.PI/2,e.add(n),e}function jg(e,t,n=!0,r){let i=e.userData.minion;if(i){n&&Ah(i,r??t);return}let a=e.userData.anim;if(a)for(let e of a)if(e.kind===`boss`)uh(e.model,t,n);else if(e.kind===`sway`)e.mesh.rotation[e.axis]=Math.sin(t*e.speed+e.phase)*e.amp;else if(e.kind===`shimmer`){let n=.5+.5*Math.sin(t*1.4+e.phase);e.material.opacity=.6+n*.3,e.material.color.copy(e.base).offsetHSL(0,0,n*.08)}else e.kind===`spin`?e.mesh.rotation[e.axis]=t*e.speed:e.kind===`pulse`&&e.mesh.scale.setScalar(e.base+Math.sin(t*e.speed)*e.amp)}function Mg(e){let t=new Set,n=new Set;e.traverse(e=>{let r=e;e instanceof ys&&e.dispose(),r.geometry&&!r.geometry.userData.shared&&t.add(r.geometry);let i=Array.isArray(r.material)?r.material:r.material?[r.material]:[];for(let e of i)e.userData.owned&&n.add(e)});for(let e of t)e.dispose();for(let e of n)e.dispose();e.userData.disposeEnemy?.()}var Ng=Math.PI*2,Pg={hatch:0x991d17,drought:0xf5751b,armor:8641023,freeze:1471177};function Fg(){let e=new Dm,t=(e,t)=>[t*Math.cos(e),0,t*Math.sin(e)];for(let n=0;n<60;n++){let r=n*Ng/60,i=(n+1)*Ng/60;e.quad(t(r,.83),t(i,.83),t(i,.86),t(r,.86),0xffffff),n%10<8?e.quad(t(r,.69),t(i,.69),t(i,.79),t(r,.79),0xb0b0b0,0xffffff):n%10==9&&e.quad(t(r,.54),t(r-.1,.73),t(r,.88),t(r+.1,.73),0xffffff)}return e.geometry(!1)}function Ig(){let e=new Dm;for(let t=0;t<7;t++){let n=Ng*t/7,r=Math.cos(n),i=Math.sin(n),a=1.18+t%3*.16;e.taper([r*.36,0,i*.36],[r*.5,a*.7,i*.5],.42,.33,2191283,5,1,7789823),e.taper([r*.5,a*.7,i*.5],[r*.61,a,i*.61],.33,0,9497343,5,1,0xffffff)}return e.geometry(!1)}var Lg=class{group=new K;pool=new Om;seal=this.pool.keep(Fg());warning=this.mesh(`warning`,this.seal,0xffffff,1);quiz=this.mesh(`boss-quiz-aura`,this.seal,0xffffff,1);pulse=this.mesh(`countdown`,this.seal,0xffefbf,.96);eggs=this.mesh(`hatch-eggs`,new El(1),0xff9941,.96);heat=this.mesh(`heat`,this.seal,0xff8028,.96);plume=this.mesh(`rising-heat`,this.seal,0xffc452,.75);armor=this.mesh(`frost-armor`,new Tl(1,1),9690367,.26);orbit=this.mesh(`armor-orbit`,this.seal,0xf1fcff,.98);ice=this.mesh(`frozen-tower`,Ig(),0xffffff,.52);rim=this.mesh(`ice-rim`,this.seal,0xa3edff,1);constructor(){this.group.name=`boss-effects`;let e=new Rs(this.pool.keep(new sc(this.armor.geometry,12)),this.pool.keep(new Es({color:0xe3fcff,transparent:!0,opacity:.38,depthWrite:!1})));e.renderOrder=4,this.armor.add(e),this.armor.material.side=0,this.clear()}mesh(e,t,n,r){let i=this.pool.keep(new Yo({color:n,transparent:!0,depthWrite:!1,side:2,opacity:r,vertexColors:t.hasAttribute(`color`)}));i.forceSinglePass=!0;let a=new ss(this.pool.keep(t),i);return a.renderOrder=3,a.name=e,this.group.add(a),a}clear(){for(let e of this.group.children)e.visible=!1}warn(e,t,n,r,i){this.warning.visible=this.pulse.visible=!0,this.warning.position.set(t,n,r),this.warning.material.color.setHex(Pg[e]),this.warning.rotation.y=i*2,this.pulse.position.set(t,n+.025,r),this.pulse.scale.setScalar(.55+i*.44),this.pulse.rotation.y=-i*3,this.pulse.material.color.setHex(e===`freeze`||e===`armor`?0xddfaff:0xffdc93),e===`hatch`&&(this.eggs.visible=!0,this.eggs.position.set(t,n+.17,r),this.eggs.scale.set(.18,.21+Math.sin(i*24)*.05,.18))}update(e,t){this.clear();let n=e.time,r=t?.boss,i=r?.cast,a=r&&i?fe(r,n)/te[i.kind].warning:0;if(t&&r){if(i?.kind===`hatch`){let{x:n,z:r}=e.pathWorld[t.lane][i.index],o=e.map.paths[t.lane][i.index];this.warn(`hatch`,n,$h(o.q,o.r,`path`)+.08,r,a)}let o=e.map.paths[t.lane][t.seg],s=$h(o.q,o.r,`path`),c=zt(e,t);if(c){let e=c===`破阵减速`,r=Math.sin(n*(e?4:9));this.quiz.visible=!0,this.quiz.position.set(t.x,s+.19,t.z),this.quiz.rotation.y=n*(e?-.9:2.3),this.quiz.scale.setScalar(1.05+.05*r),this.quiz.material.color.setHex(e?2741993:0xb52015),this.quiz.material.opacity=.82+.17*r}i?.kind===`armor`&&this.warn(`armor`,t.x,s+.17,t.z,a);let l=(n-r.exposedUntil+te.armor.exposedSeconds)/.4;(n<r.armorUntil||r.exposedUntil>0&&l<1)&&(this.armor.visible=n<r.armorUntil,this.orbit.visible=!0,this.armor.position.set(t.x,s+.39,t.z),this.armor.scale.set(.93,.78,.93),this.armor.rotation.y=n*.55,this.orbit.position.copy(this.armor.position),this.orbit.rotation.set(.32,n*1.7,-.16),this.orbit.scale.setScalar(this.armor.visible?1.1:1.1+.6*l),this.orbit.material.opacity=this.armor.visible?.98:1-l)}for(let t of e.units){let e=i&&`unitId`in i&&i.unitId===t.id;if(!e&&n>=t.droughtUntil&&n>=t.frozenUntil)continue;let r=$h(t.cell.q,t.cell.r,`high`),{x:o,z:s}=t;if(e&&this.warn(i.kind,o,r+.24+t.level*.17,s,a),n<t.droughtUntil){let e=n*1.4%1;this.heat.visible=this.plume.visible=!0,this.heat.position.set(o,r+.52,s),this.heat.rotation.y=-n*2,this.plume.position.set(o,r+.49+e*.77,s),this.plume.rotation.y=n*2,this.plume.material.opacity=1-e}n<t.frozenUntil&&(this.ice.visible=this.rim.visible=!0,this.ice.position.set(o,r+.02,s),this.ice.scale.y=.8+.12*t.level,this.rim.position.set(o,r+.47,s))}}dispose(){this.group.removeFromParent(),this.group.clear(),this.pool.dispose()}},Rg={lichun:{id:`lichun`,name:`立春`,season:`spring`,motif:`破土双叶嫩芽`,innerSvg:`
      <path d="M24 33.1c-.5-7.1 1.2-12.8 4.7-17.6"/>
      <path d="M24.3 25.1c-7.2.1-11.6-3.5-12.8-10.8 6.8.3 11.8 4 12.8 10.8Z"/>
      <path d="M26.1 22.3c.7-7.4 4.6-11.5 11.2-12.5-.1 6.7-3.8 11.7-11.2 12.5Z"/>
      <path d="M9.8 35.3c4.7-2.2 9.5-2.2 14.2-2.1 5-.1 9.5-.2 14.2 2.1"/>
      <path d="M15.1 38.3c5.7-1 12.1-1 17.8 0"/>
    `},yushui:{id:`yushui`,name:`雨水`,season:`spring`,motif:`斜风细雨与水纹`,innerSvg:`
      <path d="M10 13.3c4.8-.1 6.8-3.4 11.4-3.4 2.2 0 4.1.9 5.3 2.2"/>
      <path d="M29.3 13.4c3.3-.1 5.4-2.5 8.8-1.7"/>
      <path d="M17.2 17.7l-4.8 7.4"/>
      <path d="M25.8 17.1l-5 7.8"/>
      <path d="M34.2 17.7l-4.4 6.2"/>
      <path d="M10 32.8c3.9-2.9 10.2-4.4 15.8-4.1 4.9.2 7.8 1.4 7.8 3 0 1.9-4 3.4-8.5 3.4-3.7 0-6.2-1-6.2-2.1 0-1 2-1.9 4.6-1.9"/>
      <path d="M13 37.3c6.3 1.9 18.8 1.4 24.8-1.1"/>
    `},jingzhe:{id:`jingzhe`,name:`惊蛰`,season:`spring`,motif:`古雷云纹与醒芽`,innerSvg:`
      <path d="M10.4 20.4c-2.1-3.8.7-6.9 4.6-6.8.8-3.1 3.6-4.8 6.7-4.3 2.5.3 4.3 1.6 5.5 3.8 3.9-.9 7 1.4 7.3 4.5h3.7"/>
      <path d="M11.8 21.6h8.8c3.3 0 4.9-1.4 4.9-3.3 0-1.6-1.2-2.7-2.8-2.7-1 0-1.9.5-2.2 1.4"/>
      <path d="M37.8 21.7h-6.6l-3 3.9H33l-4.1 4.4"/>
      <path d="M22.8 38.6c-.2-5.7-2.1-8.1-6.5-10.8"/>
      <path d="M22.3 34c-5.3-.3-8.5-2.8-9.8-7.3 4.9-.1 8.9 2.7 9.8 7.3Z"/>
      <path d="M23.3 36.9c2.4-4.1 5.7-5.5 9.3-5.3-1.6 3.5-4.6 5.5-9.3 5.3Z"/>
    `},chunfen:{id:`chunfen`,name:`春分`,season:`spring`,motif:`日晷与平分圆盘`,innerSvg:`
      <path d="M21 15c-6.6 1-11.4 5.1-11.4 10 0 5.8 6.4 10.4 14.4 10.4S38.4 30.8 38.4 25c0-4.9-4.8-9-11.4-10"/>
      <path d="M9.9 25h6.9m14.4 0h6.9"/>
      <path d="M19.9 27.5 24 13.1l5.8 14.4Z"/>
      <path d="M24.1 27.5l4.8 4.4"/>
      <path d="M24 9.5v.9"/>
      <path d="M14.7 14.6l1.9 1.6m14.7 0 1.9-1.6"/>
      <path d="M16.4 38.6h15.2"/>
    `},qingming:{id:`qingming`,name:`清明`,season:`spring`,motif:`垂柳细枝与嫩叶`,innerSvg:`
      <path d="M9.9 15.6c7.1-5.6 16.4-7.1 21.8-4.7 2.2 1 4.3 3 5.7 5.1"/>
      <path d="M17.8 12.1c2.2 7.5.8 15.8-3.9 23.6"/>
      <path d="M26.2 10.2c4.4 6.8 4.3 14.6 1.1 22.9"/>
      <path d="M32.3 11.3c4.8 6.8 6 14.2 2.1 26.9"/>
      <path d="M18.7 20c-4.3-.5-6.6 1.3-8.1 4.7 3.8.4 6.7-1.4 8.1-4.7Z"/>
      <path d="M16.8 28.9c-3.8-.1-6.1 1.7-6.8 5 3.3-.6 5.6-2.3 6.8-5Z"/>
      <path d="M29.2 23.1c-3.3.4-5.3 2.6-5.8 5.9 3.2-.8 5.4-2.9 5.8-5.9Z"/>
      <path d="M36.2 29.2c-3.8.8-5.6 2.8-5.4 6.2 3.4-1.2 5.1-3.4 5.4-6.2Z"/>
    `},guyu:{id:`guyu`,name:`谷雨`,season:`spring`,motif:`垂首谷穗与雨滴`,innerSvg:`
      <path d="M12.1 38.5c1.9-12.1 7.1-24.8 15-27.5 5.3-1.8 8.6 1.5 8.3 6.5-.1 2.3-.7 4.1-1.7 6"/>
      <path d="M16.1 26.3c-4.3-.7-6-3.5-6.5-7.4 4.1 1.1 6.6 3.4 6.5 7.4Z"/>
      <path d="M19 20.5c.2-5.3 1.9-8.7 5.3-10.1.8 4.1-1.1 8.1-5.3 10.1Z"/>
      <path d="M23.1 14.9c1.8 3.6 4.6 4.9 8.2 4.6-.8-3.5-3.5-5.2-8.2-4.6Z"/>
      <path d="M30.9 10.6c4.5-.4 7.2 1.6 7.4 4.8-3.8 0-6.2-1.8-7.4-4.8Z"/>
      <path d="M28.9 24.5c-3.2 4.3-4.8 6.8-4.8 8.9 0 2.7 2.1 4.7 4.8 4.7s4.8-2 4.8-4.7c0-2.1-1.6-4.6-4.8-8.9Z"/>
    `},lixia:{id:`lixia`,name:`立夏`,season:`summer`,motif:`初绽荷苞与水纹`,innerSvg:`
      <path d="M24 9.6c5.6 5.2 9.1 10.2 9.1 14.2 0 4.6-4.1 7.6-9.1 7.6s-9.1-3-9.1-7.6c0-4 3.5-9 9.1-14.2Z"/>
      <path d="M24 10.8c-1.1 5.1-4.5 9.1-3.2 13.8.5 2.1 1.6 3.8 3.2 5.1"/>
      <path d="M28.7 19.6c.2 4.5-1.3 7.4-4.7 10.1"/>
      <path d="M14.9 23.9c-2.5-1.6-4-2.1-5.1-2 1.2 4.1 3.5 6.8 7.6 8.2m15.7-6.2c2.5-1.6 4-2.1 5.1-2-1.2 4.1-3.5 6.8-7.6 8.2"/>
      <path d="M24 31.5v3.3"/>
      <path d="M9.8 35.6c3.8 1.2 6.9-1 10.5-.7 2.9.3 4.4 1.5 7.6 1.2 3.6-.4 5.2-1.8 10.3-1.1"/>
      <path d="M16.2 38.4c5.1-.7 10.4.2 15.6-.3"/>
    `},xiaoman:{id:`xiaoman`,name:`小满`,season:`summer`,motif:`饱满麦穗与麦芒`,innerSvg:`
      <path d="M24 38.6V12.8"/>
      <path d="M24 21.9c-5.6-.9-8.6-3.6-9.4-8.7 5.3.4 8.6 3 9.4 8.7Z"/>
      <path d="M24 21.9c5.4-.7 8.5-3.5 9.2-8.7-5.1.5-8.4 3.2-9.2 8.7Z"/>
      <path d="M24 30.7c-5.4-.4-9.3-3.5-10.3-8.6 5.5.6 9.5 3.6 10.3 8.6Z"/>
      <path d="M24 30.7c5.5-.5 9.3-3.5 10.3-8.6-5.6.6-9.5 3.6-10.3 8.6Z"/>
      <path d="M14.7 13.4l-4.1-3.3m22.4 3.3 4.3-3.3"/>
      <path d="M13.8 22.3l-4.1-3.1m24.5 3.1 4.1-3.1"/>
      <circle cx="24" cy="10.6" r="1.65" fill="currentColor" stroke="none"/>
    `},mangzhong:{id:`mangzhong`,name:`芒种`,season:`summer`,motif:`新月镰刀与稻穗`,innerSvg:`
      <path d="M10.2 10.7c-.8 13.4 7.4 22.3 19 21.2l3.7-3.9c-10.9 1.6-17.2-5.8-20.2-14.5Z"/>
      <path d="M29.3 32l5.6 5.8c.9 1 2.1 1 3 .2.8-.8.8-1.9-.1-2.8L32 29"/>
      <path d="M20.4 34.2c6.3-6.7 10.8-14.1 12.9-23.7"/>
      <path d="M30.6 18.8c-4.6-.1-7-2.2-7.5-6.1 4 .5 6.6 2.9 7.5 6.1Z"/>
      <path d="M30.5 18.9c3.8.6 6.3-1.3 7.8-5.2-3.8.3-6.5 2.1-7.8 5.2Z"/>
      <path d="M26.8 26.6c-4.2-1-6.2-3.3-6.2-6.7 3.6.8 6 3.1 6.2 6.7Z"/>
    `},xiazhi:{id:`xiazhi`,name:`夏至`,season:`summer`,motif:`日中光轮与圭表短影`,innerSvg:`
      <circle cx="24.8" cy="17.4" r="4.7"/>
      <path d="M24.8 9.4v.9m-7.3 7.1h-2.1m16.7 0h2.1m-14.6-5.2-1.6-1.5m12 1.5 1.6-1.5"/>
      <path d="M19.7 22.4l-1.5 1.9m11.6-1.9 1.5 1.9"/>
      <path d="M13.7 34.4h20.6l3.7 3.5H10Z"/>
      <path d="M23.3 34.2v-7.1h3v7.1"/>
      <path d="M26.4 31.8h4.8"/>
    `},xiaoshu:{id:`xiaoshu`,name:`小暑`,season:`summer`,motif:`热浪波纹与荷叶`,innerSvg:`
      <path d="M16.1 21.2c-3.5-2.8-3.4-5.3-.8-7.6 1.3-1.1 2.1-2.3 1.7-3.7"/>
      <path d="M24.4 20.1c-2.7-2.3-2.4-4.8.2-6.8 1.6-1.2 2.1-2.5 1.7-3.9"/>
      <path d="M32.5 21.2c-2.9-2.5-2.4-4.6-.2-6.4 1.6-1.3 2.4-2.4 2.2-3.6"/>
      <path d="M36.6 28c-4.6-4.4-18.7-5.4-24.2-.5-5.7 5 .5 9.3 9.1 9.5 7.5.1 13.9-2.3 16.7-6l-12.7.7Z"/>
      <path d="M25.5 31.7c-3.3-.3-6-1.2-8.3-2.7m8.3 2.7-5.5 2.7"/>
      <path d="M24.1 36.9l-1.2 1.7"/>
    `},dashu:{id:`dashu`,name:`大暑`,season:`summer`,motif:`盛放莲花与烈日`,innerSvg:`
      <circle cx="33.1" cy="15.6" r="3.7"/>
      <path d="M33.1 9.4v.8m5.2 5.4h.8m-11-4.7-1.1-1m10.1 10.1 1 .9"/>
      <path d="M24 34.2c-6.5-3.7-8.5-9.9-4.2-16.7 5.5 3 7.5 8.4 4.2 16.7Z"/>
      <path d="M24 34.2c1.8-7 6.4-10.8 12.9-11.3-.4 6.6-5.4 10.8-12.9 11.3Z"/>
      <path d="M24 34.2c-7 .2-12.6-3-14.3-9.2 5.8-.4 10.4 2.6 14.3 9.2Z"/>
      <path d="M10.1 33.9c2.9 3.5 8.2 5 13.9 4.5 6 .5 11.4-1.2 14.1-5.1"/>
    `},liqiu:{id:`liqiu`,name:`立秋`,season:`autumn`,motif:`飘落梧桐叶`,innerSvg:`
      <path d="M18.3 31.5c-4.7-.4-7.4-2.6-8.6-6l6.1-1.6-3.8-6 7.2 1.1 2.6-9.2 4.3 7.5 5.7-2.5-1.1 6.5 6.1.8c-3.6 5.6-9.3 8.5-18.5 9.4Z"/>
      <path d="M16.9 37.8c1.1-8.2 3.6-13.7 6.2-19.4"/>
      <path d="M19.9 28.2l-5-3.5m6.3.5 8.3-3.8"/>
      <path d="M30 12.5c2.5-.5 4.9-1.2 7.3-2.8"/>
      <path d="M30.1 33.6c3.1-.9 5.7-2 8.3-4"/>
      <path d="M27.9 38.3c2.9-.2 5.2-1.1 7.5-2.5"/>
    `},chushu:{id:`chushu`,name:`处暑`,season:`autumn`,motif:`舒卷流云散暑纹`,innerSvg:`
      <path d="M10.2 20.1c.1-2.9 2.8-4.8 5.7-4.2 1.2-3.6 4.7-5.1 8.1-3.9 2 .7 3.4 2.2 3.9 4.1 4.1-2.3 8.9-.1 10 3.1"/>
      <path d="M9.7 22.7h18.9c3.1 0 5-1.3 5-3.1"/>
      <path d="M10.4 28.2h19.1c4.2 0 5.8 1.7 5.5 4-.4 2.5-3.2 3.8-5.3 2.5-1.2-.7-1.7-1.9-1.2-3"/>
      <path d="M13.7 33.1h8.9"/>
      <path d="M18.9 38.1h12.3"/>
      <path d="M31.3 10.2h7"/>
    `},bailu:{id:`bailu`,name:`白露`,season:`autumn`,motif:`弯草凝露`,innerSvg:`
      <path d="M11.1 38.2c6.7-17 11.6-26.3 25.1-28.5-1.8 7.1-7.9 12.2-17.4 16.9"/>
      <path d="M13.7 33.7c5.4-8.1 11.8-13.9 17.8-18.7"/>
      <path d="M15.4 32.2c-3.9-3.5-5.2-7.8-4.5-12.1 4.6 2.1 6.8 6.8 4.5 12.1Z"/>
      <path d="M32.7 21.8c-2.4 4-4.2 6.4-4.2 8.6 0 2.7 1.9 4.4 4.3 4.4 2.5 0 4.4-1.9 4.4-4.4 0-2.2-1.7-4.6-4.5-8.6Z"/>
      <path d="M30.7 30.5c.1.9.6 1.6 1.4 1.9"/>
      <circle cx="22.2" cy="35.9" r="1.55" fill="currentColor" stroke="none"/>
    `},qiufen:{id:`qiufen`,name:`秋分`,season:`autumn`,motif:`昼夜平分日月盘`,innerSvg:`
      <circle cx="24" cy="24" r="14.55"/>
      <path d="M24 9.6v28.8"/>
      <circle cx="16.7" cy="24" r="2.85"/>
      <path d="M16.7 17.6v1.1m0 10.6v1.1m-5.3-6.4h.8m8.8 0h.7"/>
      <path d="M33 18.6c-3.6.3-6 2.7-6 5.4s2.4 5.2 6 5.4c-2-1.4-2.8-3.2-2.8-5.4s.8-4 2.8-5.4Z"/>
    `},hanlu:{id:`hanlu`,name:`寒露`,season:`autumn`,motif:`清雅秋菊枝`,innerSvg:`
      <circle cx="26.4" cy="18.1" r="1.58" fill="currentColor" stroke="none"/>
      <path d="M24.8 16.8c-3.2-1.5-6-3.6-5.4-5.7.5-1.9 2.7-2.2 3.9-.6 1.4 1.5 1.4 3.5 1.5 6.3Z"/>
      <path d="M27.8 16.6c.2-3 1.7-5.5 3.8-6.5 2.2-1 3.5.7 2.6 2.5-1 1.9-3.5 3.3-6.4 4Z"/>
      <path d="M24.3 18.4c-3.4-2-7.7-2.2-9.1.2-.9 1.5.5 3.2 2.6 3.1 2.4-.1 4.2-1.4 6.5-3.3Z"/>
      <path d="M28.6 18.5c3.5-1.7 7.2-1.3 8.5.8 1 1.7-.4 3.3-2.5 3-2-.3-4-1.7-6-3.8Z"/>
      <path d="M26.2 20.6c.2 2.9 1.6 5 3.7 5.1 1.5.1 2.2-1.1 1.2-2.5-.9-1.3-3-2.2-4.9-2.6Z"/>
      <path d="M15 38.4c2.4-7.3 5.8-12.5 10-17.6"/>
      <path d="M18.8 30.3c-4.5.6-7.6-.9-8.8-3.8 4-.8 6.9.6 8.8 3.8Z"/>
      <path d="M16.9 34.2c3.7-3.6 7.2-4.2 10.2-2.7-3.1 3.4-6.5 4.4-10.2 2.7Z"/>
    `},shuangjiang:{id:`shuangjiang`,name:`霜降`,season:`autumn`,motif:`六角寒霜与枫叶`,innerSvg:`
      <path d="M16.1 9.7l5.6 3.2v6.2l-5.6 3.2-5.5-3.2v-6.2Z"/>
      <path d="M16.1 10.1v11.6m-5-8.4 10 5.7m0-5.7-10 5.7"/>
      <path d="M28.8 34.7l-7.7.1 2-3-6.5-3.2 6.3-1.1-.3-6 4.3 3 3.1-7.8 3.1 7.7 5.1-2.7-1.5 5.8 2.1 1-6.2 3.3 2.6 3Z"/>
      <path d="M27.5 38.8l2.4-15.7"/>
      <path d="M28.7 32.2l-4.5-2.6m4.7 1.4 5.3-2.4"/>
    `},lidong:{id:`lidong`,name:`立冬`,season:`winter`,motif:`藏粮谷仓与丰囤`,innerSvg:`
      <path d="M9.5 20.7c3.8-.7 6.4-3.5 9.5-7 3-3.4 7-3.4 10 0 3.1 3.5 5.7 6.3 9.5 7Z"/>
      <path d="M13.9 21v13.5h20.2V21"/>
      <path d="M18.1 34.5v-7.3c0-1.5 1.1-2.5 2.4-2.5h7c1.3 0 2.4 1 2.4 2.5v7.3"/>
      <path d="M19.7 30.8c2.4-1 6.2-1 8.6 0"/>
      <path d="M19.6 15.4c3.4-1.3 5.4-1.3 8.8 0"/>
      <path d="M13.9 34.5l-1.6 3.5m21.8-3.5 1.6 3.5"/>
      <path d="M10 38.2h28"/>
    `},xiaoxue:{id:`xiaoxue`,name:`小雪`,season:`winter`,motif:`轻盈三朵落雪`,innerSvg:`
      <path d="M16.5 9.8v10.9m-4.7-8.1 9.4 5.4m0-5.4-9.4 5.4"/>
      <path d="M31.9 17.4v11.3m-4.9-8.4 9.8 5.5m0-5.5-9.8 5.5"/>
      <path d="M20.3 27.8v10.6m-4.6-8 9.2 5.3m0-5.3-9.2 5.3"/>
      <path d="M10.1 24.3c2.7.5 4.1.5 6.4 1"/>
      <path d="M27 37.6c4.1-.1 7.7-1.4 11.1-3.4"/>
    `},daxue:{id:`daxue`,name:`大雪`,season:`winter`,motif:`镂空剪纸雪花`,innerSvg:`
      <path d="M24 9.3L25.9 13.1L28.5 13L27.9 17.3L31.3 14.6L32.5 16.9L36.7 16.7L34.4 20.2L35.8 22.3L31.7 24L35.8 25.7L34.4 27.8L36.7 31.4L32.5 31.1L31.3 33.4L27.9 30.7L28.5 35L25.9 34.9L24 38.7L22.1 34.9L19.5 35L20.2 30.7L16.7 33.4L15.5 31.1L11.3 31.4L13.6 27.8L12.2 25.7L16.3 24L12.2 22.3L13.6 20.2L11.3 16.7L15.5 16.9L16.7 14.6L20.1 17.3L19.5 13L22.1 13.1Z"/>
      <path d="M24 19.8l3.6 2.1v4.2L24 28.2l-3.6-2.1v-4.2Z"/>
      <path d="M24 12.9v3.8m0 14.6v3.8"/>
      <path d="M33.6 18.5l-3.3 1.9m-12.6 7.2-3.3 1.9"/>
      <path d="M33.6 29.5l-3.3-1.9m-12.6-7.2-3.3-1.9"/>
    `},dongzhi:{id:`dongzhi`,name:`冬至`,season:`winter`,motif:`圭表长影与太极弧`,innerSvg:`
      <path d="M10.6 20.8c1.8-5.9 7-10.1 13.4-10.1 6.1 0 11.4 4 13.4 9.9"/>
      <path d="M10.9 21.2c3.7 4 9.7 3.4 13.2-1.5 3.2-4.2 9-4.6 12.7-.6"/>
      <circle cx="17.9" cy="17.4" r="1.55" fill="currentColor" stroke="none"/>
      <path d="M14.1 35.2h20.7l3.4 3H9.8Z"/>
      <path d="M15.7 34.9v-8.3h3.7v8.3"/>
      <path d="M19.5 30.9l15.4 1.3H19.5"/>
    `},xiaohan:{id:`xiaohan`,name:`小寒`,season:`winter`,motif:`傲雪寒梅初蕊`,innerSvg:`
      <path d="M26.8 12.6c-1.5-2.7.2-4.2 2.4-3.1 1.6.8 2 2.2 1.5 3.8 2.4-1.6 5.3-.1 5.2 2.3-.1 1.4-1.2 2.5-2.7 2.9 1.8 1.8.7 4.5-1.6 4.8-1.8.2-3.1-.9-3.8-2.5-1.6 1.9-4.4 1.1-5-1.2-.4-1.5.4-2.7 1.8-3.3-2.1-1.2-1.8-3.9.4-4.3.6-.1 1.2.1 1.8.6Z"/>
      <circle cx="28.9" cy="17.2" r="1.55" fill="currentColor" stroke="none"/>
      <path d="M10 38.4c4.8-2.7 8.5-6.5 11-10.2 1.9-2.9 4-5 6.1-7.2"/>
      <path d="M16.8 33.7c-2.1-2.3-2.7-5.1-2.3-7.8"/>
      <path d="M19.1 31.3c5.5 1.3 10.2.2 14.1-2.6"/>
      <path d="M14.6 26c-3.3-.5-4.6-2.1-4.6-4.5 2.9.2 4.6 1.9 4.6 4.5Z"/>
      <path d="M33.2 28.7c-.3-2.6 1.1-4.3 4-4.9.1 2.6-1.3 4.3-4 4.9Z"/>
      <path d="M15.9 37.2c1.7-.6 3.2-1.4 5-1.9"/>
    `},dahan:{id:`dahan`,name:`大寒`,season:`winter`,motif:`冰裂窗棂与岁寒松`,innerSvg:`
      <path d="M13 9.6h22l3.4 3.4v22L35 38.4H13L9.6 35V13Z"/>
      <path d="M10.2 19.1h5.4l3.6 5.2-3.2 3.3 5.4 3.3-1.7 6.8"/>
      <path d="M19.2 24.3l4.2-3.3-1.2-4.6 3.4-2.4-1-3.9"/>
      <path d="M36.2 34.9c-2.6-4.9-4.8-9.2-8.1-13.4"/>
      <path d="M31 25.6l-6.1-.2m5.2-.9-.5-6.4m3.6 10.7 1.3-6.2"/>
      <path d="M34.4 30.8l-6.5 1.2m7.5.7 2.6-5"/>
    `}},zg={spring:{id:`spring`,name:`春`,motif:`圆瓣窗与新芽`,innerSvg:`
      <path d="M24 9.3c4.3 0 7.5 3 7.9 7 4 .4 6.8 3.7 6.8 7.7 0 4.1-2.8 7.4-6.8 7.8-.4 4.1-3.6 6.9-7.9 6.9s-7.5-2.8-7.9-6.9c-4-.4-6.8-3.7-6.8-7.8 0-4 2.8-7.3 6.8-7.7.4-4 3.6-7 7.9-7Z"/>
      <path d="M24 31.2c-.6-6.5 1-10.7 3.2-14.1"/>
      <path d="M24.2 25.7c-4.8-.4-7.4-2.5-8.6-6.8 4.8.3 7.7 2.9 8.6 6.8Z"/>
      <path d="M25.9 22.5c.1-3.6 2.3-6.4 5.8-7.2.3 3.8-1.9 6.4-5.8 7.2Z"/>
      <path d="M15.6 30.4c2.3 0 4.4-.6 6.2-1.5m4.3 0c1.9.9 4 1.5 6.3 1.5"/>
      <path d="M19.7 34.1c2.8-.9 5.8-.9 8.6 0"/>
    `},summer:{id:`summer`,name:`夏`,motif:`菱窗与长日荷轮`,innerSvg:`
      <path d="M23 10.1a1.5 1.5 0 0 1 2 0L37.9 23a1.4 1.4 0 0 1 0 2L25 37.9a1.5 1.5 0 0 1-2 0L10.1 25a1.4 1.4 0 0 1 0-2Z"/>
      <circle cx="24" cy="15.9" r="1.55" fill="currentColor" stroke="none"/>
      <path d="M24 29.3c-3.9-2.4-4.4-6.3 0-9.6 4.4 3.3 3.9 7.2 0 9.6Z"/>
      <path d="M23.1 29.7c-4.7-.1-8-2-8.5-5.8 4.3.4 7.2 2.4 8.5 5.8Z"/>
      <path d="M24.9 29.7c4.8-.1 8-2 8.5-5.8-4.3.4-7.2 2.4-8.5 5.8Z"/>
      <path d="M20.4 32.7c2.2.5 5 .5 7.2 0"/>
    `},autumn:{id:`autumn`,name:`秋`,motif:`斜角方印与双穗`,innerSvg:`
      <path d="M14.2 9.5h19.6l4.7 4.7v19.6l-4.7 4.7H14.2l-4.7-4.7V14.2Z"/>
      <path d="M20.2 33c-.2-6.7 1.4-13.5 6-16.3 2.4-1.4 5.5-1.2 6.3 1.1.5 1.4.4 2.7-.3 4"/>
      <path d="M27.2 32.9c.2-5.1-1.2-9.7-5-13.5-2.2-2.2-5.6-3.4-7.2-.7-.6 1-.6 2.4.1 3.8"/>
      <path d="M20.7 25.3c-2.2-.4-3.8-1.6-4.4-3.6 2.7.3 4.2 1.4 4.4 3.6Z"/>
      <path d="M27.2 25.5c2.4-.6 4-1.9 4.4-3.9-2.8.5-4.2 1.7-4.4 3.9Z"/>
      <path d="M18.3 33c3.4 1.1 8 1.1 11.5 0"/>
    `},winter:{id:`winter`,name:`冬`,motif:`六角雪窗与松枝`,innerSvg:`
      <path d="M24 9.5l12.9 7.3v14.4L24 38.5l-12.9-7.3V16.8Z"/>
      <path d="M24 32.4V16.3"/>
      <path d="M24 19.7l-4 3.9m4-3.9 4 3.9"/>
      <path d="M24 24.1l-6.4 5.1m6.4-5.1 6.4 5.1"/>
      <path d="M16.2 19.9v4.3m-2.1-2.1h4.2"/>
      <path d="M31.5 17.9v4.8m-2.4-2.4h4.8"/>
      <path d="M20.3 33.4c2.4.9 5 .9 7.4 0"/>
    `}},Bg=new Map(Object.values(Rg).flatMap(e=>[[e.id,e],[e.name,e]])),Vg={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&apos;`};function Hg(e){return e.replace(/[&<>"']/g,e=>Vg[e])}function Ug(e,t={},n){let{className:r,size:i=48,ariaLabel:a}=t,o=Number.isFinite(i)&&i>0?i:48,s=r?` class="${Hg(r)}"`:``;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${o}" height="${o}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false" ${a?`role="img" aria-label="${Hg(a)}"`:`aria-hidden="true"`}${s}${n===void 0?``:` color="${Hg(n)}"`}>${e}</svg>`}function Wg(e,t){let n=Bg.get(e.trim().toLowerCase());return n?Ug(n.innerSvg,t):``}function Gg(e,t){return Ug(zg[e].innerSvg,t)}var Kg=Math.PI*2;function qg(e,t,n,r){e.strokeStyle=n,e.lineWidth=r,e.stroke(new Path2D(t))}function Jg(e,t,n){e.fillStyle=n,e.fill(new Path2D(t))}function Yg(e,t,n,r,i=0,a=Kg){e.beginPath(),e.arc(0,0,t,i,a),e.strokeStyle=n,e.lineWidth=r,e.stroke()}function Xg(e,t,n,r,i){e.beginPath(),e.arc(t,n,r,0,Kg),e.fillStyle=i,e.fill()}function Zg(e,t,n){let r=e.createLinearGradient(-52,42,47,-43);return r.addColorStop(0,t),r.addColorStop(.54,n),r.addColorStop(1,t),r}var Qg=`M-43 43Q-44-32 52-52C41 6 22 49-34 41L-43 43Z`,$g=`M-49 51Q-12 11 39-42M-18 20l-5-27m16 12 26-1m-11-14 2-19m10 9 15-5`,e_={inkRain:[128,e=>{let t=e.createLinearGradient(14,-58,-17,53);t.addColorStop(0,`rgba(111, 183, 177, 0)`),t.addColorStop(.38,`#4c908e`),t.addColorStop(.86,`#305c5e`),t.addColorStop(1,`#79bdb4`),Jg(e,`M23-59C20-28 5 10-13 48Q-20 61-19 49C-12 13 8-27 23-59Z`,t),qg(e,`M14-38Q3 2-15 45M1-28q-8 26-17 42`,`#b5e4d6bb`,2.6),qg(e,`M25-40Q13-4 5 9M-15 21l-8 22`,`#43828686`,2)}],inkRipple:[256,e=>{Yg(e,55,`#79c7bc40`,7),Yg(e,56,`#4c8d8e`,2.4,.25,3.71),Yg(e,54,`#d2f6e7df`,2.1,3.92,6.46),Yg(e,45,`#337e808c`,2.2,2.43,6.12),Yg(e,46,`#b1e8dfbc`,1.7,.08,2.28),Yg(e,39,`#72b6ad74`,1.35,3.4,5.65),Yg(e,36,`#d8f5e580`,1.2,.45,2.26),Xg(e,-40,-36,2,`#81beb4`),Xg(e,51,-17,1.65,`#e7fbef`)}],incense:[128,e=>{let t=`M-47 44C-38 36-12 39 2 30 13 23 7 9-5 11-15 12-14 22-6 22M-46 22C-31 13-42-7-21-11-16-29 16-32 24-12 47-13 56 9 40 18 34 22 25 18 25 12 25 7 31 5 33 9M8-28C8-37 21-38 24-45`;qg(e,t,`#b07c5457`,12),qg(e,t,Zg(e,`#895533c9`,`#ffe0a6`),4.3),qg(e,`M-38 48Q-18 45-7 42M-10-17Q-1-24 10-19M28 32q13-3 17-9`,`#f4bc818f`,2.4)}],incenseRing:[256,e=>{Yg(e,56,`#b179515c`,5.5),Yg(e,56,`#d8ac73d6`,1.8),Yg(e,43,`#bc8d5394`,1.7);for(let t=0;t<8;t+=1)e.save(),e.rotate(t*Kg/8),qg(e,`M-12-48H-7q1-5 7-5t7 5q4 0 4 3t-4 3H0q-3 0-3-2t3-2`,`#edc58edb`,1.8),e.restore()}],leaf:[128,e=>{Jg(e,Qg,Zg(e,`#247c51`,`#77cb55ed`)),qg(e,Qg,`#9ee785`,3.1),qg(e,$g,`#e1ffd0`,2.9)}],leafRing:[256,e=>{Yg(e,57,`#53bf7c60`,5),Yg(e,56,`#acffacbc`,1.65),Yg(e,39,`#70d9929c`,1.3);for(let t=0;t<8;t+=1){e.save(),e.rotate(t*Kg/8);let n=`M-10-43Q-5-53 9-51Q5-40-10-43Z`;Jg(e,n,`#3eaa658f`),qg(e,n,`#a9f5a0`,1.4),qg(e,`M-15-44q12 4 20-5`,`#d8ffb7`,1.1),e.restore()}}],wave:[256,e=>{Jg(e,`M-62 20C-51 6-41 7-33-7-27-17-13-20-11-9-15-13-22-8-18-2-12 6 0-2 8-18 16-35 37-33 36-18 32-23 25-20 25-14 25-2 40 0 47-10 52-15 59-15 62-13L62 23C44 17 32 27 12 21-6 15-24 30-45 24L-62 29Z`,Zg(e,`#135f61`,`#54bfb5e6`)),qg(e,`M-60 18q14-12 23-20c7-9 11-17 21-15 5 1 7 6 5 8-4-4-12 2-7 7 8 9 17-2 26-16 9-15 25-16 28-5-8-2-13 8-8 13 8 9 19 4 24-3l9-3`,`#d1fff0`,3.1),qg(e,`M-58 30q15-11 28-8t26-2 25 0 26-1 14-1M-50 37q20-7 34-5t30-3 30 1l7-2`,`#96e2cdcf`,2.2),Xg(e,45,-20,2.7,`#d8fff0`),Xg(e,-36,-13,2.1,`#bdfff2`)}],splash:[64,e=>{Jg(e,`M-15 35C-46 16-28-12-9-48-15-16 20 10 0 29Q-6 38-15 35Z`,`#85d9cbd9`),qg(e,`M-18 22Q-25 12-19-3`,`#dcfff2`,5),Jg(e,`M17 21Q16 0 39-15Q41 4 28 16Z`,`#c3f9e9df`),Xg(e,12,41,5.1,`#e2fff2`)}],waterwheel:[256,e=>{let t=Zg(e,`#a96b26`,`#ffdfa2`);Yg(e,47,`#97632577`,10),Yg(e,49,t,3),Yg(e,40,`#ffe5a5d9`,2.2);for(let n=0;n<8;n+=1)e.save(),e.rotate(n*Kg/8),Jg(e,`M-9-57H9L7-46H-7Z M-2-42H2L3-9H-3Z`,t),qg(e,`M-7-54H6M-5-48H4M0-29v9`,`#ffe3a8d4`,1.1),e.restore();Yg(e,10,`#ffdea1`,3),Yg(e,4,`#a46d2a`,2.1)}],glint:[64,e=>{Jg(e,`M0-53Q5-8 48 0Q6 5 0 53Q-6 7-48 0Q-6-6 0-53Z`,`#ffd581b2`),Jg(e,`M0-27Q4-5 22 0Q4 4 0 26Q-4 4-22 0Q-4-5 0-27Z`,`#fff6d0`)}],dryWind:[256,e=>{let t=e.createLinearGradient(-56,0,56,8);t.addColorStop(0,`#cf995200`),t.addColorStop(.43,`#edb970e0`),t.addColorStop(.74,`#fff0b5`),t.addColorStop(1,`#e3ad69b0`),Jg(e,`M-60 8C-37-52 32-48 59-7 61 0 59 7 54 7 33-35-28-44-60 8Z`,t),qg(e,`M-53 5C-22-38 40-35 57 9M-45 12C-21-19 26-25 49 8`,t,2.1),e.globalCompositeOperation=`destination-out`,qg(e,`M-55 7C-22-43 36-42 57-2M-26-24C-5-34 19-33 38-20M6-28Q34-25 54-5`,`#fff9`,1.4)}],maple:[128,e=>{let t=`M0-56 12-22 30-33 26-12 56-3 35 13 42 27 13 25 2 39-9 24-38 29-30 13-56-2-27-11-28-32-10-22Z`;Jg(e,t,Zg(e,`#94372a`,`#ef7950`)),qg(e,t,`#ffc08b`,2),qg(e,`M2 49Q3 13 0-37M2 19-27 2M2 14 33-1`,`#ffe0a0ca`,2.4)}],paperSnow:[128,e=>{e.scale(3.65,3.65),e.translate(-24,-24);let[t,n,...r]=[...Rg.daxue.innerSvg.matchAll(/d="([^"]+)"/g)].map(e=>new Path2D(e[1]));t.addPath(n),e.fillStyle=`#edfaff`,e.fill(t,`evenodd`),e.lineWidth=.8,e.strokeStyle=`#82a6c0`,e.stroke(t),e.strokeStyle=`#739bbba8`;for(let t of r)e.stroke(t)}],armillary:[512,e=>{let t=Zg(e,`#b07c37`,`#ffe5a3`);Yg(e,56,`#452e1f8c`,4.4),Yg(e,56,t,2.25),Yg(e,48,`#f0c676`,1.1),Yg(e,43,t,1.7),Yg(e,37,`#fae1a1a3`,.75,.1,5.17);for(let t=0;t<72;t+=1)e.save(),e.rotate(t*Kg/72),qg(e,t%6==0?`M0-54v5`:`M0-54v2.4`,t%6==0?`#ffeac1`:`#dca75e`,t%6==0?1.25:.7),t%18==0&&Jg(e,`M0-61 2.8-56 0-52-2.8-56Z`,`#ffe6aa`),e.restore();e.strokeStyle=t,e.lineWidth=1.25;for(let t of[-.63,.63])e.beginPath(),e.ellipse(0,0,42,17,t,0,Kg),e.stroke();qg(e,`M-31-11-21-19-7-16 1-12 15-17 27-10M-24 20l12 5 10-4 5-8`,`#ffe0a391`,.95);for(let[t,n]of[[-31,-11],[-21,-19],[-7,-16],[1,-12],[15,-17],[27,-10],[-24,20],[-12,25],[-2,21],[3,13]])Xg(e,t,n,1.45,`#ffe6ae`);Yg(e,6,`#ffe6ae`,1.25),Jg(e,`M0-4 2 0 0 4-2 0Z`,`#fff0be`)}],starSeal:[128,e=>{Yg(e,51,`#6d471eab`,6),Yg(e,51,`#ffd98c`,2.8),Yg(e,39,`#f9cb79ae`,2),qg(e,`M0-44 11-12 43 0 11 12 0 44-11 12-43 0-11-12Z M-20-20 20-20 20 20-20 20Z`,`#ffe4a1`,3.2),Xg(e,0,0,7,`#fff1bd`)}]};function t_(){let e=Object.entries(e_).map(([e,[t,n]])=>{let r=document.createElement(`canvas`);r.width=r.height=t;let i=r.getContext(`2d`);if(!i)throw Error(`无法创建技能纹样画布`);i.translate(t/2,t/2),i.scale(t/128,t/128),i.lineCap=`round`,i.lineJoin=`round`,n(i);let a=new qs(r);return a.name=`cultural:`+e,a.colorSpace=Gr,[e,a]});return Object.fromEntries(e)}var n_=Math.PI*2,r_=new Ri().setFromAxisAngle(new W(1,0,0),-Math.PI/2),i_=new W(0,0,1);function a_(e){return Array.from({length:e},(t,n)=>({angle:n*2.39996323,radius:Math.sqrt((n+.5)/e),phase:n*.61803399%1,size:(n*.75487767+.27)%1}))}function o_(e,t){return Math.hypot(t.x-e.x,t.z-e.z)<=e.radius}var s_=class{camera;map;root=new K;textures=t_();quad=new Dl(2,2);transform=new Pa;rotation=new Ri;pending=[];active=[];bounds=new $u;center;surface;farmhouse;constructor(e,t,n){this.camera=t,this.map=n;let r=0;for(let e of n.cells){let{x:t,z:i}=a(e,1);this.bounds.expandByPoint(new U(t,i)),r=Math.max(r,$h(e.q,e.r,d(n,e)??`high`))}this.center=this.bounds.getCenter(new U),this.surface=r+.035,this.farmhouse=a(n.farmhouse,1),this.root.name=`cultural-skill-effects`,e.add(this.root)}play(e,t){this.pending.push({kind:e,cast:t})}update(e,t){for(let{kind:t,cast:n}of this.pending)this.start(t,n,e);this.pending.length=0;for(let n=this.active.length-1;n>=0;--n){let r=this.active[n];if(r.age+=t,r.age>=r.life){this.release(r),this.active.splice(n,1);continue}let i=r.age/r.life,a=Math.min(1,r.age/.12,(1-i)/.24);r.paint(r.age,i,e);for(let{mesh:e,opacity:t}of r.layers)e.material.opacity=t*a,e.instanceMatrix.needsUpdate=!0}}clear(){for(let e of this.active)this.release(e);this.active.length=0,this.pending.length=0}dispose(){this.clear(),this.root.removeFromParent(),this.quad.dispose();for(let e of Object.values(this.textures))e.dispose()}release(e){e.group.removeFromParent();for(let{mesh:t}of e.layers)t.dispose(),t.material.dispose();e.group.clear()}start(e,t,n){let r={group:new K,layers:[]};r.group.name=`skill:`+t.skill;let i;switch(e){case`rain`:i=this.rain(r,t);break;case`smoke`:i=this.smoke(r,t);break;case`grow`:i=this.grow(r,t,n);break;case`canal`:i=this.canal(r,t,n);break;case`wheel`:i=this.wheel(r);break;case`wind`:i=this.wind(r,t);break;case`snow`:i=this.snow(r,t);break;case`star`:i=this.star(r,n)}this.root.add(r.group),this.active.push({...r,paint:i,age:0,life:t.duration})}layer(e,t,n,r,i=1){let a=new Yo({map:this.textures[t],transparent:!0,depthWrite:!1,alphaTest:.015,toneMapped:!1}),o=new ys(this.quad,a,n);o.name=t,o.instanceMatrix.setUsage(Zr),o.frustumCulled=!1,o.renderOrder=r?2:3,e.group.add(o);let s={mesh:o,flat:r,opacity:i};return e.layers.push(s),s}stamp(e,t,n,r,i,a,o=0,s=a){let c=this.transform;c.position.set(n,r,i),c.scale.set(a,s,1),c.quaternion.copy(e.flat?r_:this.camera.quaternion),c.quaternion.multiply(this.rotation.setFromAxisAngle(i_,o)),c.updateMatrix(),e.mesh.setMatrixAt(t,c.matrix)}groundAt(e,t){let n=o(e,t,1);return $h(n.q,n.r,d(this.map,n)??`path`)}rain(e,t){let n=a_(76),r=a_(12),i=this.layer(e,`inkRain`,n.length,!1,.96),a=this.layer(e,`inkRipple`,3,!0,.84),o=this.layer(e,`inkRipple`,r.length,!0,.66);return e=>{n.forEach((n,r)=>{let a=(n.phase+e*(1.12+n.size*.52))%1,o=n.radius*t.radius*.94;this.stamp(i,r,t.x+Math.cos(n.angle)*o+.47-a*.94,this.surface+.25+(1-a)*4.3,t.z+Math.sin(n.angle)*o,.46+n.size*.23,0,.64+n.size*.33)});for(let n=0;n<3;n+=1){let r=(e*.74+n/3)%1;this.stamp(a,n,t.x,this.surface,t.z,t.radius*(.2+.93*r),n*.93)}r.forEach((n,r)=>{let i=t.x+Math.cos(n.angle)*n.radius*t.radius,a=t.z+Math.sin(n.angle)*n.radius*t.radius;this.stamp(o,r,i,this.groundAt(i,a)+.043,a,.1+(e*1.55+n.phase)%1*.5)})}}smoke(e,t){let n=a_(32),r=this.layer(e,`incense`,n.length,!1,.83),i=this.layer(e,`incenseRing`,2,!0,.84);return(e,a)=>{n.forEach((n,i)=>{let a=(n.phase+e*(.49+n.size*.28))%1,o=n.angle+e*(.77+n.size*.5)+a*1.2,s=t.radius*n.radius*(.54+a*.4);this.stamp(r,i,t.x+Math.cos(o)*s,this.surface+a*3.3,t.z+Math.sin(o)*s,.38+a*.38+n.size*.13,Math.sin(o)*.36)}),this.stamp(i,0,t.x,this.surface,t.z,t.radius*(.82+.3*Math.min(1,e*4)),e*.28),this.stamp(i,1,t.x,this.surface+.008,t.z,t.radius*(.21+a*.65),-e*.45)}}grow(e,t,n){let r=new Set(n.guards.filter(e=>e.hp>0&&e.shieldUntil>n.time&&o_(t,e)).map(e=>e.id)),i=o_(t,this.farmhouse),a=this.layer(e,`leafRing`,1+m.maxUnits+r.size+Number(i),!0,.95),o=a_(38),s=this.layer(e,`leaf`,o.length,!1,.88);return(e,n,c)=>{let l=.64+.36*Math.min(1,e*4);this.stamp(a,0,t.x,this.surface,t.z,t.radius*1.1*l,e*.36);let u=1;for(let n of c.units)o_(t,n)&&this.stamp(a,u++,n.x,this.groundAt(n.x,n.z)+.075,n.z,.97*l,-e*1.22);for(let t of c.guards)!r.has(t.id)||t.hp<=0||t.shieldUntil<=c.time||this.stamp(a,u++,t.x,this.groundAt(t.x,t.z)+.068,t.z,.57*l,-e*1.5);if(i){let{x:t,z:n}=this.farmhouse;this.stamp(a,u++,t,this.groundAt(t,n)+.11,n,1.26*l,-e*.87)}a.mesh.count=u,o.forEach((n,r)=>{let i=(n.phase+e*(.57+n.size*.25))%1,a=n.angle+e*.62+i,o=t.radius*n.radius*(.86+.11*i);this.stamp(s,r,t.x+Math.cos(a)*o,this.surface+2.7*i,t.z+Math.sin(a)*o,.15+n.size*.19,a*1.4)})}}canal(e,t,n){let r=new U(1,0),i=1/0;for(let e of n.pathWorld)for(let n=1;n<e.length;n+=1){let a=e[n-1],o=e[n].x-a.x,s=e[n].z-a.z,c=Li.clamp(((t.x-a.x)*o+(t.z-a.z)*s)/(o*o+s*s),0,1),l=Math.hypot(t.x-a.x-o*c,t.z-a.z-s*c);l>=i||(i=l,r.set(-o,-s).normalize())}let{x:a,y:o}=r,s=Math.atan2(-a,-o),c=this.layer(e,`wave`,3,!0,.91),l=this.layer(e,`inkRipple`,1,!0,.56),u=a_(38),d=this.layer(e,`splash`,u.length,!1,.9);return e=>{this.stamp(l,0,t.x,this.surface,t.z,t.radius*1.1,s);for(let n=0;n<3;n+=1){let r=(e*.77+n/3)%1*1.76-.88,i=r*t.radius,l=Math.sqrt(1-r*r)*t.radius*.93;this.stamp(c,n,t.x+a*i,this.surface+.035+n*.012,t.z+o*i,l,s,1.1)}u.forEach((n,r)=>{let i=(e*.77+r%3/3)%1*1.68-.84,s=i*t.radius,c=(n.size*2-1)*Math.sqrt(1-i*i)*t.radius*.9,l=(e*1.82+n.phase)%1;this.stamp(d,r,t.x+a*s-o*c,this.surface+Math.sin(l*Math.PI)*1.38,t.z+o*s+a*c,.14+n.phase*.23,(n.size-.5)*1.3)})}}wheel(e){let t=this.layer(e,`waterwheel`,m.maxUnits,!0,.94),n=this.layer(e,`glint`,m.maxUnits*6,!1,.9);return(e,r,i)=>{let a=0,o=.55+.45*Math.min(1,e*4),s=(r,i)=>{let{x:s,z:c}=r,l=this.groundAt(s,c)+.06;this.stamp(t,a,s,l,c,i*o,e*1.62);for(let t=0;t<6;t+=1){let r=t*n_/6-e*1.9,o=.5+.5*Math.sin(e*5-t*1.94);this.stamp(n,a*6+t,s+Math.cos(r)*i*.85,l+.14+.7*o,c+Math.sin(r)*i*.85,.1+o*.15,r)}a+=1};for(let e of i.units)(e.type===`farmland`||e.type===`paddy`)&&s(e,1.12);a===0&&s(this.farmhouse,1.18),t.mesh.count=a,n.mesh.count=a*6}}wind(e,t){let n=this.layer(e,`dryWind`,4,!0,.91),r=a_(39),i=this.layer(e,`maple`,r.length,!1,.96);return(e,a)=>{let o=.61+.39*Math.min(1,e*4);for(let r=0;r<4;r+=1)this.stamp(n,r,t.x,this.surface+r*(.2+.33*a),t.z,t.radius*o*(1.03-r*.15),e*3.25+r*1.73);r.forEach((n,r)=>{let a=(n.phase+e*.82)%1,s=n.angle+e*(3.6+n.size)+a*1.46,c=t.radius*o*(.28+.66*n.radius);this.stamp(i,r,t.x+Math.cos(s)*c,this.surface+a*(1.6+n.size*1.6),t.z+Math.sin(s)*c,.15+n.size*.24,s+e*2.2)})}}snow(e,t){let n=a_(120),r=this.layer(e,`paperSnow`,n.length,!1,.95),i=this.layer(e,`paperSnow`,1,!0,.3),a=this.layer(e,`inkRipple`,1,!0,.56),{min:o,max:s}=this.bounds;return e=>{let c=.72+.28*Math.min(1,e*3);this.stamp(i,0,t.x,this.surface+.011,t.z,t.radius*1.14*c,e*.21),this.stamp(a,0,t.x,this.surface,t.z,t.radius*1.13*c,-e*.28),n.forEach((t,i)=>{let a=(t.phase+e*(.105+t.size*.11))%1,c=Li.lerp(o.x-3.2,s.x+3.2,i*.43844719%1),l=Li.lerp(o.y-3.6,s.y+5.2,(i+.5)/n.length),u=Math.sin(t.angle+e*1.15);this.stamp(r,i,c+u*.72,this.surface+.35+(1-a)*7,l+u*.29,.12+t.size**1.55*.55,t.angle+e*(t.size-.48)*3.6)})}}star(e,t){let{x:n,y:r}=this.center,i=this.bounds.getSize(new U),a=Math.min(i.x,i.y)*.72,o=this.layer(e,`armillary`,1,!0,.97),s=a_(24),c=this.layer(e,`glint`,s.length,!1,.86),l=new Set(t.enemies.filter(e=>e.hp>0&&e.stunTimer>0).map(e=>e.id)),u=l.size?this.layer(e,`starSeal`,l.size,!0,.99):null;return(e,t,i)=>{let d=.46+.54*Math.min(1,e*3.8);if(this.stamp(o,0,n,this.surface,r,a*d,e*.27),s.forEach((t,i)=>{let o=t.angle+e*.99,s=a*d*(.52+t.radius*.41),l=.5+.5*Math.sin(e*5+t.angle);this.stamp(c,i,n+Math.cos(o)*s,this.surface+.2+t.size+l*.42,r+Math.sin(o)*s,.11+l*.21,.3*o)}),!u)return;let f=0;for(let t of i.enemies){if(!l.has(t.id)||t.hp<=0||t.stunTimer<=0)continue;let n=this.map.paths[t.lane],r=n[t.seg],a=n[t.seg+1]??r,o=Math.max($h(r.q,r.r,`path`),$h(a.q,a.r,`path`)),s=st(i,t.type).scale;this.stamp(u,f++,t.x,o+.055,t.z,(.39+s*.32)*d,-e*1.08)}u.mesh.count=f}}},c_=Math.PI*2,l_=0xf5fbff,u_=2112578,d_=7749161;function f_(e=0){return new Ul({vertexColors:!0,roughness:.88,flatShading:!0,side:2,emissive:e})}function p_(e,t){let n=new K;n.name=`landmark:nest`;let r=new Dm,i=new Dm,a=[8934456,6570035,9657923,7685686,6240560],o=[-.055,.021,0],s=(e,t,n)=>{let r=c_*e/13;return[-.055+t*Math.cos(r),n,t*Math.sin(r)]},c=e=>{let t=c_*e/13,n=.369+.046*Math.cos(5*t),r=.045+(1-Math.cos(t))*.119+.094*Math.sin(4*t)**2,i=.173*Math.sin(4*t);return[s(e,n-.059,.028),s(e-i,n,r*.69),s(e+i,n+.068,r),s(e-i,.57+Math.sin(t*5)*.05,r*.87),s(e,.735+Math.cos(3*t)*.046,.012)]},l=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];for(let e=0;e<13;e++){let t=c(e),n=c(e+1);r.tri(o,t[0],n[0],1116435,3675952,3675952);let u=a[e%a.length];for(let a=0;a<4;a++){let o=l(t[a],n[a],a===0?.036:.125),s=l(t[a+1],n[a+1],a===3?.019:.125),c=e%3!=0&&a<2+e%3;(c?i:r).quad(t[a],o,s,t[a+1],c?5513271:3152930);let d=[4268857,u,0xb1734a,5255203][a],f=[1576218,4334634,u,u][a];r.quad(o,n[a],n[a+1],s,f,d)}if(e>0&&e<12){let t=s(e+.47,.651,.012),n=.063+e%3*.023;r.taper(t,s(e+.46,.614,.09+n*(e%2?1.72:.85)),n,n*.38,u,5,.81,0xa87856)}}let u=e.mesh(`nest:earth`,r,f_());return u.castShadow=!0,u.receiveShadow=!1,n.add(u,e.mesh(`nest:fissures`,i,t)),n}function m_(e,t,n){for(let r of[-1,1]){let i=(e,n,i=0)=>[t+e*(.345+n*.21),.865-.433*n+.122*n*n+(.044+.046*n)*e**4+i,.051+r*.341*n];for(let t=0;t<12;t++){let r=t/6-1,a=(t+1)/6-1;for(let o=0;o<4;o++){let s=o/4,c=s+.25,l=o%2?4547948:3692386;if(e.quad(i(r,s,.015),i(a,s,.015),i(a,c),i(r,c),l,2901323),e.quad(i(r,c),i(a,c),i(a,c,.015),i(r,c,.015),u_),e.quad(i(r,s,.022),i(r+.032,s,.022),i(r+.032,c,.022),i(r,c,.022),6652292),n){let n=o===3?.93+.045*Math.sin(t*4):c;e.quad(i(r,s,.034),i(a,s,.034),i(a,n,.033),i(r,n,.033),l_,0xd6ecf5)}}e.quad(i(r,1,-.044),i(a,1,-.044),i(a,1,.02),i(r,1,.02),u_,5006945),e.quad(i(r,0,.015),i(a,0,.015),i(a,0,.074),i(r,0,.074),u_,6256758),e.quad(i(r,0,.074),i(a,0,.074),i(a,.096,.116),i(r,.096,.116),n?l_:7637380)}for(let r of[-1,1]){let a=[t+r*.427,1.041,.051];e.tri(i(r,0,.011),a,i(r*.89,0,.084),0xc68d44);let o=[t+r*.534,.57,.051];for(let t=0;t<4;t++)e.tri(o,i(r,t/4,.016),i(r,(t+1)/4,.016),u_,n?l_:4809063,n?0xd0e5ec:6453371)}}}function h_(e,t,n){let r=new K;r.name=`landmark:granary`;let i=[],a=new Dm,o=new Dm,s=-.174,c=(e,t,n,r,a,o,c)=>i.push(Nh(`box`,e,[s+t,n,r],[a,o,c]));c(9406842,0,.068,.079,.966,.132,.62),c(0xffefce,0,.349,.013,.847,.448,.467),c(d_,0,.541,.05,.965,.059,.601),c(0xb66a36,0,.51,.354,.968,.026,.043),c(9449505,0,.303,.264,.184,.355,.032),c(5778724,0,.303,.286,.013,.35,.015),c(9711135,0,.516,.385,.232,.088,.036),c(0xf7c65a,0,.516,.407,.136,.027,.015);for(let e of[-1,1]){c(d_,e*.112,.311,.28,.036,.374,.041),c(d_,e*.42,.317,.342,.058,.417,.063),c(0xbead8e,e*.42,.151,.342,.085,.089,.087),c(9851694,e*.42,.475,.349,.113,.063,.086),c(0xf6c455,e*.034,.298,.288,.028,.037,.027);let t=e*.263;c(d_,t,.342,.256,.206,.231,.027);let n=(e,n)=>[s+t+e,n,.271];o.quad(n(-.083,.249),n(.083,.249),n(.083,.437),n(-.083,.437),0xffad42,0xffedaf),c(d_,t,.343,.279,.013,.204,.017),c(d_,t,.361,.279,.18,.014,.016)}for(let e=0;e<3;e++)c(e===1?0xa49e8e:0xcebe9e,0,.102-e*.038,.42+e*.083,.412+e*.05,.048,.097);m_(a,s,n);let l=e=>[.523,e,-.055];a.taper(l(.018),l(.503),.196,.224,0xbe8041,12,1,0xf4c873);for(let e of[.119,.399]){let t=.207+e*.062;a.taper(l(e),l(e+.029),t,t,d_,12)}a.taper(l(.48),l(.525),.278,.274,9655085,12),a.taper(l(.525),l(.774),.274,.05,0xe39837,12,1,0xffdb78),n&&a.taper(l(.572),l(.812),.26,.05,0xc4d9e1,12,1,l_);for(let e of[.215,.406,.596])c(d_,e-s,.124,.429,.041,.234,.049);for(let e of[.086,.176])c(0xb57b46,.582,e,.421,.448,.034,.042);t.add(r,`granary:timber`,i);let u=e.mesh(`granary:roof`,a,f_());u.castShadow=!0,u.receiveShadow=!1;let d=f_(0xffb23d);return d.emissiveIntensity=.91,r.add(u,e.mesh(`granary:windows`,o,d)),r}var g_=class{resources;ember=f_(9582161);mound;clouds=[];mote;violet;pose=new Pa;constructor(e){this.resources=e,this.mound=p_(e,this.ember),this.mote=e.keep(new El(1)),this.violet=e.keep(new Yo({color:6565208,opacity:.7,transparent:!0,depthWrite:!1}))}particles(e,t){let n=t?this.resources.keep(new Yo({color:0xfff3da,opacity:.39,transparent:!0,depthWrite:!1})):this.violet,r=new ys(this.mote,n,t?4:9);r.name=t?`granary:smoke`:`nest:miasma`,r.userData.shared=!0,r.frustumCulled=!1,r.instanceMatrix.setUsage(Zr),e.add(r),this.clouds.push(r)}entrance(e){let t=this.mound.clone();return t.rotation.y=e,t.scale.set(.887,.91,.887),this.particles(t,!1),t}granary(e,t){let n=h_(this.resources,e,t);return this.particles(n,!0),n}update(e){this.ember.emissiveIntensity=.57+.32*Math.sin(e*1.83),this.clouds.forEach((t,n)=>{let r=t.name===`granary:smoke`;for(let i=0;i<t.count;i++){let a=(e*(r?.57:.29+i%3*.059)+i/t.count+n*.27)%1,o=i*2.4+a*1.8;r?this.pose.position.set(.191+a*.152,.776+a*.34,.148+a*.057):this.pose.position.set(Math.sin(o)*.203,.083+a*.531,Math.cos(o)*.192),this.pose.scale.setScalar((r?.068:.042)*Math.sin(a*Math.PI)),this.pose.updateMatrix(),t.setMatrixAt(i,this.pose.matrix)}t.instanceMatrix.needsUpdate=!0})}},__={spring:{sky:5286343,horizon:0xffeac0,sun:0xffcc77,mist:0xf4f3dc,lake:5412769,ridge:1528419,peak:7186312,bank:0xe0cf93,crag:2653318},summer:{sky:4562397,horizon:0xfff9dc,sun:0xffedac,mist:0xeef8e5,lake:4232086,ridge:1526859,peak:9615190,bank:0xeacb84,crag:3245433},autumn:{sky:5332864,horizon:0xffbd80,sun:0xff832e,mist:0xffe4b9,lake:6654869,ridge:5522520,peak:0xd18840,bank:0xe4bd77,crag:9593163},winter:{sky:6590141,horizon:0xe1f0ff,sun:0xd0eaff,mist:0xf7fbff,lake:7511738,ridge:2704743,peak:9551574,bank:0xe5f5ff,crag:5536155}},v_=-4.4,y_=.063,b_=1.58,x_=2048,{lerp:S_,smoothstep:C_}=Li;function X(e){let t=Math.sin(e*29.31+8.71)*43758.545;return t-Math.floor(t)}function w_(e,t,n){let r=e.keep(new us(n,x_,1));r.magFilter=r.minFilter=kn,r.needsUpdate=!0;let i=new Uint8Array(16384);for(let e=0;e<i.length;e++)i[e]=X(e)*255;let a=e.keep(new us(i,128,128,Xn));a.magFilter=a.minFilter=kn,a.wrapS=a.wrapT=Cn,a.needsUpdate=!0;let o={mirror:{value:r},span:{value:b_},grain:{value:a},time:{value:0},sunAngle:{value:y_},zenith:{value:new q(t.sky)},horizon:{value:new q(t.horizon)},lake:{value:new q(t.lake)},sunlight:{value:new q(t.sun)}},s=e.keep(new Vl({side:1,depthWrite:!1,fog:!1,uniforms:o,vertexShader:`
      varying vec3 ray;
      void main() {
        ray = position;
        gl_Position = (projectionMatrix * modelViewMatrix * vec4(position, 1.)).xyww;
      }`,fragmentShader:`
      varying vec3 ray;
      uniform vec3 zenith, horizon, lake, sunlight;
      uniform sampler2D grain, mirror;
      uniform float span, time, sunAngle;
      float ink(vec2 p) { return texture2D(grain, p).r; }
      void main() {
        vec3 d = normalize(ray);
        float x = atan(d.x, -d.z) - sunAngle;
        float y = d.y;
        vec3 col;
        if (y > -.012) {
          float h = smoothstep(-.028, .095, y);
          col = mix(horizon, zenith, h);
          float r = length(vec2(x, y - .031));
          float haze = exp(-11. * r);
          col = mix(col, sunlight, .76 * haze);
          col += vec3(.50, .32, .12) * exp(-43. * r);
          col = mix(col, vec3(1., .995, .865), 1. - smoothstep(.0155, .0167, r));
          vec2 uv = vec2(x * .20, y * 1.85 + .025*sin(x*19.));
          float silk = ink(uv) * .54 + ink(uv * 2.4) * .30 + ink(uv * 4.9) * .16;
          col = mix(col, horizon, .24 * smoothstep(.42, .82, silk));
        } else {
          float depth = -y;
          vec2 uv = vec2(x * .18, depth * 2.1);
          float swell = ink(uv * .26 + vec2(.0,time*.002));
          uv.y += swell * .012;
          float ripple = ink(uv + vec2(.004*time,.0))*.62 + ink(uv*2.53 - vec2(.003*time,.0))*.38;
          float fleck = ink(uv * vec2(4.,5.) + time * .004);
          float offset = (ripple-.5)*.074 + (fleck-.5)*.014;
          float light = exp(-abs(x + offset*1.13) * 18.);
          vec4 mask = texture2D(mirror, vec2(.5 + (x+sunAngle+offset*.55)/(2.*span), .5));
          vec4 peaks = smoothstep(vec4(depth-.009),vec4(depth+.009),mask*.25+offset*.29);
          float shade = max(max(peaks.r,peaks.g*.8),max(peaks.b*.56,peaks.a*.38));
          col = mix(horizon, lake, .27 + .68*smoothstep(.042,.20,depth));
          col = mix(col, lake * .6, shade * (.95-.5*ripple));
          col *= .76 + .26*swell + .20*ripple;
          col = mix(col, horizon, (.28+.72*ripple)*light);
          col += (.34 + .92*light)*smoothstep(.71,.95,.71*ripple+.29*fleck)*horizon;
        }
        gl_FragColor = vec4(col, 1.);
        #include <colorspace_fragment>
      }`})),c=new ss(e.keep(new jl(148,48,24)),s);return c.name=`landscape:sky`,c.renderOrder=20,c}var T_=[{radius:62,veil:.025,profile:[[-.54,4],[-.43,2.1],[-.409,4.8],[-.388,4.9],[-.34,1.1],[-.307,1.7],[-.24,0],[-.17,0],[-.128,1.8],[-.095,1.1],[-.076,1.25],[-.026,0],[.134,0],[.165,2.6],[.185,1.7],[.21,4],[.233,4],[.248,2.9],[.272,3.3],[.33,.28],[.38,0],[.43,2.9],[.49,3.9],[.54,4]]},{radius:76,veil:.096,profile:[[-.54,4.2],[-.49,6.8],[-.44,3.4],[-.41,2.2],[-.37,3.1],[-.32,1.6],[-.285,3.7],[-.268,4.3],[-.249,6.7],[-.225,6.52],[-.193,6.11],[-.175,5.5],[-.159,3.1],[-.117,4.2],[-.04,1.6],[-.025,2],[.043,0],[.091,0],[.135,3.2],[.16,2.9],[.18,4.5],[.237,2.4],[.29,6.4],[.31,5.6],[.34,7.6],[.37,4.2],[.396,4.8],[.43,2],[.54,4.2]]},{radius:99,veil:.23,profile:[[-.54,5.3],[-.46,7.2],[-.38,3.4],[-.354,6.7],[-.328,7.4],[-.313,6.1],[-.289,9.5],[-.265,9.9],[-.245,9.2],[-.229,5],[-.172,3.2],[-.134,4.5],[-.113,8.7],[-.095,8.86],[-.081,6.05],[-.053,10.9],[-.041,10.85],[-.03,9.24],[-.021,5.1],[.002,5.9],[.026,3.5],[.078,1.8],[.108,3.2],[.136,6.3],[.157,5.2],[.194,9.9],[.217,7.9],[.247,8.7],[.286,3.5],[.357,4.4],[.394,8.15],[.414,7],[.46,10.7],[.54,5.3]]},{radius:123,veil:.48,profile:[[-.54,7],[-.49,11],[-.442,8.4],[-.394,9],[-.338,5.9],[-.292,6],[-.227,10.2],[-.193,7.9],[-.16,11.3],[-.124,8.9],[-.095,9.3],[-.039,5],[-.012,7.1],[.022,4.2],[.05,5.2],[.077,4.3],[.087,5.9],[.109,5.6],[.146,8.3],[.184,7.2],[.275,10.8],[.321,8.9],[.358,10.3],[.416,6.8],[.54,7]]}];function E_(e,[t,n,r],i){let a=(e,i,a=0)=>[t+e,n+i,r+a],o=3360848;e.taper(a(0,-1.15,-.03),a(-.09,-.13),.99,.67,4479328,8,.61,i?0xc8e2e9:7829594),e.taper(a(0,-.21),a(0,.04),.83,.65,o,8,.68,0xd7c692);for(let t of[-.43,-.19,.19,.43])e.taper(a(t,0),a(t,.65),.044,.042,7945770,5);for(let t of[-1,1])for(let n of[.09,.21,.54])e.taper(a(.16*t,n,.03),a(.56*t,n,.03),.027,.027,8997173,4);for(let t=0;t<2;t++){let n=.56+t*.32,r=(e,r)=>{let i=e*Math.PI/4,o=(.88-.29*t)*(e%2?.77:1);return a(Math.cos(i)*o,n+r+(e%2?0:.135),Math.sin(i)*o*.7)};for(let t=0;t<8;t++)e.quad(r(t,-.05),r(t+1,-.05),r(t+1,.01),r(t,.01),6765606,0xe4b871),e.tri(r(t,.01),r(t+1,.01),a(0,n+.49),i?0xe6f4ff:o,o,8033418)}e.taper(a(0,1.3),a(0,1.62),.076,0,0x996631,6,1,0xffdc94)}function D_(e,t,n){let r=__[t],i=t===`winter`,a=new q(r.mist),o=new q(r.horizon),s=[];for(let[t,{radius:c,profile:l,veil:u}]of T_.entries()){let d=new q(r.ridge).lerp(a,u*.87),f=new q(r.crag).lerp(a,u),p=new q(r.peak).lerp(o,u),m=264-t*22,h=0,g=[];for(let _=-m;_<=m;_++){let v=_+t*407,y=(_+X(v)*.46)*b_/m,b=y-Math.round(y/1.08)*1.08,x=l.findIndex(([e])=>e>=b),[S,C]=l[Math.max(0,x-1)],[w,T]=l[x],E=S_(C,T,C_(b,S,w)),D=Math.sin(159*y+t)+.6*Math.cos(283*y-t)+X(v+2),O=Math.max(0,E+Math.min(1,E)*D*.24),k=c+2.4*Math.sin(y*41+t)+1.5*Math.sin(y*86)+X(v)*1.65,A=(y/b_+1)*x_/2;for(;h<=A&&h<x_;)n[h*4+t]=O<.06?0:Math.round(1020*(O-v_)/k),h++;let j=(e,n,r=0)=>{let i=y+r*Math.sin(y*32+t)/c;return[Math.sin(i)*(k-e),v_+n,-Math.cos(i)*(k-e)]},M=[j(4.8,-.03),j(3.35,O*.11,.18),j(1.96+X(v-4)*.8,O*.35,.56),j(.83,O*(.56+.23*X(v-7)),.24),j(.51,O*(.8+.19*X(v+9)),.04),j(0,O),j(-1.5,-.04)];if(g.length&&(O>.02||g[5][1]>-4.380000000000001)){let n=Math.sign(y_-y),s=(g[5][1]-M[5][1])*n,c=Li.clamp(.33+.53*s+.48*(X(v+83)-.5),0,1),l=d.clone().lerp(f,c*.9).multiplyScalar(.82+.3*X(v+2)),m=l.clone().lerp(p,.16+c*.64),h=i?new q(0xbed6e5).lerp(a,.35+c*.62):m.clone().lerp(o,c*.14),_=new q(r.lake).lerp(a,.19+.22*t),b=Math.exp(-Math.abs(y-y_)*13),x=[_,l.clone().lerp(_,.33),l.clone().lerp(_,.075),l,i?h.clone().lerp(l,.23):m,h,_];for(let e of x)e.lerp(o,b*(.15+u*.72));for(let t=0;t<M.length-1;t++){let n=x[t],r=x[t+1],i=r.clone().multiplyScalar(.88+.2*X(v+t));e.tri(g[t],M[t],M[t+1],n,n,r),e.tri(g[t],M[t+1],g[t+1],n,i,r)}if(t<3&&O>.45){let n=d.clone().multiplyScalar(.64),r=X(v*3)>.48?5:3;for(let a=0;a<4;a++){let[o,s,c]=M[r].map((e,t)=>S_(g[r][t],e,a/4)),l=.03+X(v*12+a)**2*(t?.11:.16);e.tri([o-l,s-.037,c+.06],[o+l,s-.037,c+.06],[o,s+l*1.9,c+.06],n,n,i?h:m)}}}t===0&&_===37&&E_(e,M[5],i),t===1&&_===-32&&s.push(...M.slice(0,5)),g=M}}return s}function O_(e,t,n,r,i){let a=__[i],o=new q(r.meadow),s=new q(r.grassEdge).lerp(o,.38),c=i===`winter`,l=new q(a.ridge).lerp(new q(a.bank),.115),u=new q(a.bank).lerp(l,.47),d=new q(a.lake),f=d.clone().lerp(u,.36),p=c?new q(a.bank):new q(a.peak).lerp(o,.32),m=(r,i,a,s)=>{if(Math.abs(r)-a<=t&&Math.abs(i)-a<=n)return;let m=l.clone().lerp(u,.13+X(s)*.68),h=c?p:m.clone().lerp(o,.12);e.taper([r,-.4,i],[r+a*.19,-.4+a*.87,i],a,a*.63,l,5,.63,h),e.tri([r-1.5*a,-.4,i+a*.53],[r+a*.19,-.4,i+a*.81],[r+1.42*a,-.4,i+a*.59],d,f,p)},h=[];for(let r=0;r<=256;r++){let i=r%256,a=i*Math.PI/128,c=Math.cos(a),d=Math.sin(a),g=1/((c/t)**24+(d/n)**24)**(1/24),_=g+.5+.21*Math.sin(a*11)+.18*Math.cos(a*19)+.12*X(i+15),v=_+.32+X(i+47)*.38,y=(e,t)=>[e*c,t,e*d],b=[y(g-.8,-.01),y(_,-.018),y(_+.05,-.088),y(v-.27,-.36),y(v,-.4)];if(h.length){let t=l.clone().multiplyScalar(.51+.8*X(i)),n=s.clone().lerp(o,.31);if(e.tri([0,-.01,0],h[0],b[0],s),e.quad(h[0],b[0],b[1],h[1],n,o),e.quad(h[1],b[1],b[2],h[2],p,s),e.quad(h[2],b[2],b[3],h[3],t,l),e.quad(h[3],b[3],b[4],h[4],u,f),X(i+4)<.17)for(let e=0;e<4;e++){let t=v-.21+.59*X(i+e),n=(X(i+2*e)-.5)*.91;m(t*c-n*d,t*d+n*c,.07+X(13*i+e)*.29,i*13+e)}}h=b}let g=[[-t-4.1,-3.84,.9,8],[t+3.63,.5,.81,6],[-9.92,-n-1.61,.86,6],[7.8,-n-1.79,.9,7],[10.27,-n-1.25,.52,4],[-t-2.87,4.88,.6,4]];for(let[n,[r,o,s,c]]of g.entries()){let u=Math.abs(r)>t;for(let t=0;t<c;t++){let d=n*151+t*37,h=(t-(c-1)/2)*s*.74,g=(X(d+7)-.5)*s*1.36,_=s*(.29+.71*X(d+11)),v=r+(u?g:h),y=o+(u?h:g),b=s*(.58+.74*X(d+93)),x=p.clone().lerp(l,.18+.39*X(d));e.taper([v,-.39,y],[v,0,y],b*1.46,b,l,7,.7,x),e.taper([v,.016,y],[v,.007,y],_*.48,_*.7,x.clone().multiplyScalar(.57),7,.51,x),k_(e,v,y,_,i,d);for(let t=0;t<6;t++){let n=v+(X(d-t)-.5)*b*3.3,r=y+b*(.36+X(d+3*t)*1.12);m(n,r,b*(.08+X(d+t)*.27),d-t);let i=s*(.08+X(d+7*t)*.56);e.tri([n-i,-.39,r],[n,-.39,r+.042],[n+i,-.39,r],t%3?f:a.mist)}}}}function k_(e,t,n,r,i,a){let o=i===`winter`,s=o?6387332:7890763,c=(e,i,a)=>[t+e*r,i*r,n+a*r],l=(t,n,r,i,o,s,l)=>{let u=c(t,n,r),d=c(t-i*.14,n+o,r),f=e=>{let s=e*Math.PI/4+t*9,l=i*(.84+X(e%8+24*t+a)*.29);return c(t+Math.sin(s)*l,n+o*(.31+.28*X(e%8+a)),r+Math.cos(s)*l*.8)};for(let t=0;t<8;t++){let n=f(t),r=f(t+1),i=new q(s).lerp(new q(l),.17+.37*X(t+a));e.tri(u,n,r,s,i,i),e.tri(n,r,d,i,i,l)}},u=(t,n,i,a,o,s)=>{let c=[n[0]+r*a,n[1]+r*a*.37,n[2]];e.tri(t,n,c,o),e.tri(c,n,i,o,o,s)};for(let e=0;e<4;e++)l((e%2?-1:1)*(.39+X(a+e)*.59),-.02,.19-X(e+a)*.44,.13+X(e)*.22,.25+X(a+e)*.19,o?6915225:7635572,o?0xf5faf9:0xb8b69a);if(i===`summer`){for(let t=-2;t<=2;t++){let n=t*.17,i=1.17+X(a+t)*.57,o=e=>c(n*(.54+e),e*i,t%2*.12);e.taper(o(0),o(1),r*.034,r*.014,5600595,4);for(let e=0;e<4;e++){let r=.48+e*.14,a=(e+t)%2?1:-1;for(let t=-1;t<=1;t++){let s=n*(.54+r);u(o(r),c(s+a*.14,i*r+.085,t*.09),c(s+a*(.3+t*.088),i*r+.12+t*.12,t*.29),.096,e%2?4815194:6525528,0xb5c971)}}}return}let d=c((X(a+8)-.5)*.25,.57,0);if(e.taper(c(0,0,0),d,r*.086,r*.06,s),o){e.taper(d,c(0,1.47,0),r*.061,r*.02,s);for(let t=0;t<4;t++){let n=.37+t*.29,i=r*(.56-t*.104),a=c(-.035,n+.52,0);e.taper(c(-.06,n,0),a,i,0,4021865,8,.91,6719376),e.taper(c(-.06,n+.115,0),c(-.04,n+.585,0),i*.91,0,0xc5dbe5,8,.91,0xffffff)}}else for(let t=-1;t<=1;t++){let n=t*.39,o=t===0?1.25:1.04+X(t+a)*.16;if(e.taper(d,c(n,o,t*.13),r*.049,r*.021,s,5),i===`autumn`)l(n,o-.31,t*.13,.51,.6,0xa64b33,t===1?0xf2ac4e:0xeb7747),l(n+.12,o,t*.13-.13,.31,.33,0xbb5b34,0xf3ab62);else{l(n,o-.16,t*.13,.39,.48,4816732,0x9abf73);for(let e=0;e<12;e++){let r=e*Math.PI/6,i=Math.sin(r),s=Math.cos(r);u(c(n,o+.17,t*.13),c(n+i*.34,o,s*.29+t*.13),c(n+i*.41-.1,o-.37-.49*X(e+a+t*8),s*.35+t*.13),.077,e%2?6198631:7841637,0xb3cd74)}}}}function A_(e,t){if(typeof document>`u`)return null;let n=document.createElement(`canvas`);n.width=768,n.height=160;let r=n.getContext(`2d`);if(!r)return null;for(let e=0;e<155;e++){let t=X(e+81);r.save(),r.translate(138+t*490,84+Math.sin(t*11)*16+X(e)*30-15),r.scale(14+X(e+8)*118,2+X(e+3)**2*43);let n=r.createRadialGradient(0,0,0,0,0,1);n.addColorStop(0,`#ffffff68`),n.addColorStop(.55,`#ffffff26`),n.addColorStop(1,`#ffffff00`),r.fillStyle=n,r.fillRect(-1,-1,2,2),r.restore()}let i=e.keep(new qs(n));i.name=`landscape:cloud-ink`,i.colorSpace=Gr;let a=e.keep(new Yo({map:i,color:t.mist,transparent:!0,opacity:.46,depthWrite:!1,fog:!1})),o=e.keep(new ys(e.keep(new Dl),a,30));o.name=`landscape:mist`,o.instanceMatrix.setUsage(Zr),o.frustumCulled=!1;let s=new Pa,c=[111,87,67];function l(e){for(let t=0;t<o.count;t++){let n=Math.floor(t/10),r=c[n],i=(t%10-4.5)*.32+(X(t+5)-.5)*.19+.07*Math.sin(.024*e*(n+1)+t*.6);s.position.set(r*Math.sin(i),v_+(4.4-n*1.35)+(X(t+19)-.5)*1.72,-r*Math.cos(i)),s.rotation.set(0,-i,(X(47-t)-.5)*.125,`YXZ`),s.scale.set(r*(.55+X(t+23)*.35),(6.7-n)*(.71+X(t+47)*.58),1),s.updateMatrix(),o.setMatrixAt(t,s.matrix)}o.instanceMatrix.needsUpdate=!0}return{mesh:o,drift:l}}function j_(e,t,n){let r=new Dm;for(let e of[-.16,.12])for(let i=1;i<t.length;i++){let a=([t,n,r],i)=>[t+e+i*(e>0?.135:.056)-.11,n+.04,r+.52];r.quad(a(t[i-1],-1),a(t[i-1],1),a(t[i],1),a(t[i],-1),n?0xa8d6e9:0xd3e7ea,0xffffff)}let i=e.keep(new Vl({uniforms:{phase:{value:0}},side:2,fog:!1,vertexColors:!0,vertexShader:`
      varying vec3 stream;
      varying float height;
      void main() {
        stream = color; height = position.y + position.x*.31;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 stream;
      varying float height;
      uniform float phase;
      void main() {
        float ripple = .5 + .5*sin(height*6. + phase + .6*sin(height*11.+phase));
        gl_FragColor = vec4(stream * (.68 + .31*ripple), 1.);
        #include <colorspace_fragment>
      }`})),a=new ss(e.keep(r.geometry(!1)),i);return a.name=`landscape:waterfall`,a}function M_(e){let t=3360324;for(let n of[-1,1]){e.quad([0,0,.23],[n*.93,0,.18],[n*1.35,.26,0],[0,.16,.26],t,9985082),e.quad([0,.16,.26],[n*1.35,.26,0],[n*1.12,.18,-.12],[0,.13,-.22],t);for(let t=0;t<4;t++){let r=.38*t;e.tri([n*r,-.045,.18],[n*(r+.86),-.045,.43],[n*r,-.045,.58],7445400,0xb5cebf,8037792)}}let n=(e,t)=>[e,.15+.37*Math.sin(t*Math.PI/6),.26*Math.cos(t*Math.PI/6)];for(let r=0;r<6;r++)e.quad(n(-.72,r),n(.21,r),n(.21,r+1),n(-.72,r+1),t,8612170),e.tri(n(.21,r),n(.21,r+1),[.21,.14,0],t);e.taper([.68,.13,.06],[.73,.55,0],.13,.066,t),e.taper([.74,.54,0],[.76,.71,0],.19,0,9790265,8,1,0xecc485),e.quad([.53,.56,.1],[.56,.59,.1],[1.63,-.01,.2],[1.6,-.04,.2],t)}function N_(e,t){let n=new Dm,r=4740708,i=[[-4,.48,.84],[-2,.92,.7],[0,0,1],[1.53,-.77,.76],[3.24,-.51,.64]];for(let[e,t,a]of i){n.tri([e-.22*a,t,0],[e+.31*a,t+.055*a,0],[e,t-.13*a,0],r);for(let i of[-1,1]){let o=[e+i*.36*a,t+.16*a,i*.12];n.tri([e,t-.077*a,0],[e,t+.076*a,0],o,r),n.tri([e+i*.29*a,t+.045*a,i*.1],o,[e+i*.68*a,t+.16*a,i*.28],r)}}let a=e.mesh(`landscape:geese`,n,t),o=a.geometry.getAttribute(`position`);o.setUsage(Zr);let s=o.array.slice();function c(e){a.position.set(-4.2+13*Math.sin(e*.06),3.12+.44*Math.sin(e*.26),-81+2*Math.sin(e*.12));for(let t=0;t<o.count;t++){let n=Math.floor(t/15),r=Math.sin(e*4.9+n*1.9);o.setY(t,s[t*3+1]+.43*r*Math.abs(s[t*3]-i[n][0])+.09*Math.cos(e*2+n))}o.needsUpdate=!0}return{mesh:a,fly:c}}function P_(e,t,n,r){let i=new K;i.name=`landscape`,e.getCenter(i.position),i.position.y=0;let{x:a,z:o}=e.getSize(new W).multiplyScalar(.5),s=new Dm;O_(s,a,o,t,n);let c=r.mesh(`landscape:shore`,s,new Yo({vertexColors:!0,side:2})),l=new K;l.name=`landscape:panorama`;let u=__[n],d=new Yo({vertexColors:!0,side:2,fog:!1}),f=new Dm,p=new Uint8Array(x_*4),m=j_(r,D_(f,n,p),n===`winter`),h=new Dm;M_(h);let g=r.mesh(`landscape:skiff`,h,d),_=w_(r,u,p),v=N_(r,d),y=A_(r,u);l.add(_,r.mesh(`landscape:ridges`,f,d),m,g,v.mesh),y&&l.add(y.mesh),i.add(c,l);let b=new W;return{group:i,update(e,t,r){t.getWorldDirection(b);let s=Math.atan2(b.x,-b.z);l.position.copy(t.position).sub(i.position);let{x:c,y:u,z:d}=l.position,f=(a+2.3)*Math.hypot(Math.sin(s),.1)+(o+2.1)*Math.cos(s),p=Math.atan2(u+.38,Math.hypot(c,d)+f),h=Li.clamp(Math.asin(-b.y)-p+.049,.14,.5);l.scale.setScalar(Math.max(1.55,(l.position.length()+18)/50)),l.quaternion.copy(t.quaternion),l.rotateX(h),l.rotateY(s*.66);let x=_.material.uniforms;x.time.value=e,r.background instanceof q&&x.zenith.value.copy(r.background),r.fog&&x.horizon.value.copy(r.fog.color),y?.drift(e),g.position.set(3.9+2.4*Math.sin(e*.058),v_+.022*Math.sin(e*1.8),-69),g.rotation.z=.025*Math.sin(e*1.3),v.fly(e),n!==`winter`&&(m.material.uniforms.phase.value=e*9)}}}var F_=Math.PI*2,I_=128,L_=I_/2,R_=16,z_=0,B_=1,V_=2,H_=3,U_=4,W_=5,G_=6,K_=7,q_=8,J_=9,Y_=10,X_=11,Z_=12,Q_=13,$_=14,e1=15,t1=4,n1=new Ri().setFromAxisAngle(new W(1,0,0),-Math.PI/2),r1=new W(0,0,1),i1={spark(e){e.translate(L_,L_),e.scale(1,.3);let t=e.createRadialGradient(0,0,0,0,0,L_);t.addColorStop(0,`rgba(255, 255, 255, 1)`),t.addColorStop(.35,`rgba(255, 255, 255, 0.5)`),t.addColorStop(1,`rgba(255, 255, 255, 0)`),e.fillStyle=t,e.beginPath(),e.arc(0,0,L_,0,F_),e.fill()},flash(e){let t=e.createRadialGradient(L_,L_,0,L_,L_,L_);t.addColorStop(0,`rgba(255, 255, 255, 1)`),t.addColorStop(.4,`rgba(255, 255, 255, 0.42)`),t.addColorStop(1,`rgba(255, 255, 255, 0)`),e.fillStyle=t,e.fillRect(0,0,I_,I_)},star(e){e.translate(L_,L_),e.lineCap=`round`,e.strokeStyle=`#ffd978`,e.lineWidth=9,e.beginPath(),e.moveTo(-54,0),e.lineTo(54,0),e.moveTo(0,-54),e.lineTo(0,54),e.stroke(),e.strokeStyle=`#7ff0e4`,e.lineWidth=6,e.beginPath(),e.moveTo(-30,-30),e.lineTo(30,30),e.moveTo(30,-30),e.lineTo(-30,30),e.stroke();let t=e.createRadialGradient(0,0,0,0,0,26);t.addColorStop(0,`rgba(255, 255, 255, 1)`),t.addColorStop(1,`rgba(255, 255, 255, 0)`),e.fillStyle=t,e.beginPath(),e.arc(0,0,26,0,F_),e.fill()},ring(e){e.translate(L_,L_);let t=e.createRadialGradient(0,0,32,0,0,60);t.addColorStop(0,`rgba(255, 255, 255, 0)`),t.addColorStop(.55,`rgba(255, 255, 255, 0.95)`),t.addColorStop(1,`rgba(255, 255, 255, 0)`),e.strokeStyle=t,e.lineWidth=24,e.beginPath(),e.arc(0,0,46,0,F_),e.stroke()},drop(e){e.translate(L_,L_);let t=e.createRadialGradient(-8,-10,2,0,0,34);t.addColorStop(0,`rgba(255, 255, 255, 1)`),t.addColorStop(.55,`rgba(255, 255, 255, 0.7)`),t.addColorStop(1,`rgba(255, 255, 255, 0)`),e.fillStyle=t,e.beginPath(),e.arc(0,0,34,0,F_),e.fill()},slash(e){e.translate(L_,L_),e.lineCap=`round`;for(let t=0;t<5;t+=1)e.strokeStyle=`rgba(255, 255, 255, ${.2+t*.19})`,e.lineWidth=17-t*3.2,e.beginPath(),e.arc(-12,0,52,-.95,.95),e.stroke()},thorn(e){e.translate(L_,L_);let t=e.createLinearGradient(0,-54,0,52);t.addColorStop(0,`rgba(255, 255, 255, 1)`),t.addColorStop(1,`rgba(255, 255, 255, 0.6)`),e.fillStyle=t,e.beginPath(),e.moveTo(0,-54),e.lineTo(15,38),e.lineTo(0,52),e.lineTo(-15,38),e.closePath(),e.fill()},pierce(e){e.translate(L_,L_);let t=e.createLinearGradient(0,-60,0,60);t.addColorStop(0,`rgba(255, 255, 255, 0)`),t.addColorStop(.5,`rgba(255, 255, 255, 1)`),t.addColorStop(1,`rgba(255, 255, 255, 0)`),e.fillStyle=t,e.beginPath(),e.moveTo(0,-60),e.lineTo(8,0),e.lineTo(0,60),e.lineTo(-8,0),e.closePath(),e.fill()}},a1=[{kind:`spark`,cap:16,flat:!1,pop:!1,additive:!0},{kind:`flash`,cap:8,flat:!1,pop:!1,additive:!0},{kind:`star`,cap:6,flat:!1,pop:!1,additive:!0},{kind:`ring`,cap:10,flat:!0,pop:!1,additive:!0},{kind:`drop`,cap:14,flat:!1,pop:!1,additive:!0},{kind:`slash`,cap:8,flat:!1,pop:!1,additive:!0},{kind:`thorn`,cap:12,flat:!1,pop:!0,additive:!1},{kind:`pierce`,cap:6,flat:!1,pop:!1,additive:!0}],o1=class{camera;spec;transform;spin;color;mesh;data;next=0;constructor(e,t,n,r,i,a,o,s){this.camera=t,this.spec=i,this.transform=a,this.spin=o,this.color=s,this.data=new Float32Array(i.cap*R_);let c=new Yo({map:r,transparent:!0,depthWrite:!1,toneMapped:!1,blending:i.additive?2:1});this.mesh=new ys(n,c,i.cap),this.mesh.name=`hit:${i.kind}`,this.mesh.renderOrder=t1,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Zr);for(let e=0;e<i.cap;e+=1)this.transform.position.set(0,-100,0),this.transform.scale.setScalar(0),this.transform.updateMatrix(),this.mesh.setMatrixAt(e,this.transform.matrix),this.mesh.setColorAt(e,this.color.setScalar(0));e.add(this.mesh)}spawn(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m){let h=this.next;this.next=(this.next+1)%this.spec.cap;let g=h*R_;this.data[g+z_]=e,this.data[g+B_]=t,this.data[g+V_]=n,this.data[g+H_]=r,this.data[g+U_]=i,this.data[g+W_]=a,this.data[g+G_]=o,this.data[g+K_]=0,this.data[g+q_]=s,this.data[g+J_]=c,this.data[g+Y_]=l,this.data[g+X_]=u,this.data[g+Z_]=d,this.data[g+Q_]=f,this.data[g+$_]=p,this.data[g+e1]=m}update(e){let{cap:t,flat:n,pop:r}=this.spec,i=this.data;for(let a=0;a<t;a+=1){let t=a*R_;if(i[t+q_]<=0)continue;i[t+K_]+=e;let o=i[t+K_]/i[t+q_];if(o>=1){i[t+q_]=0,this.transform.position.set(0,-100,0),this.transform.scale.setScalar(0),this.transform.updateMatrix(),this.mesh.setMatrixAt(a,this.transform.matrix);continue}i[t+z_]+=i[t+H_]*e,i[t+B_]+=i[t+U_]*e,i[t+V_]+=i[t+W_]*e,i[t+U_]-=i[t+G_]*e,i[t+X_]+=i[t+Z_]*e;let s=r?i[t+Y_]*Math.sin(Math.PI*o**.6):i[t+J_]+(i[t+Y_]-i[t+J_])*o;this.transform.position.set(i[t+z_],i[t+B_],i[t+V_]),this.transform.scale.setScalar(Math.max(1e-4,s)),n?this.transform.quaternion.copy(n1):this.transform.quaternion.copy(this.camera.quaternion).multiply(this.spin.setFromAxisAngle(r1,i[t+X_])),this.transform.updateMatrix(),this.mesh.setMatrixAt(a,this.transform.matrix);let c=r?1:(1-o)**1.5;this.mesh.setColorAt(a,this.color.setRGB(i[t+Q_]*c,i[t+$_]*c,i[t+e1]*c))}this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}clear(){this.data.fill(0);for(let e=0;e<this.spec.cap;e+=1)this.transform.position.set(0,-100,0),this.transform.scale.setScalar(0),this.transform.updateMatrix(),this.mesh.setMatrixAt(e,this.transform.matrix);this.mesh.instanceMatrix.needsUpdate=!0}dispose(){this.mesh.removeFromParent(),this.mesh.dispose(),this.mesh.material.dispose()}},s1=class{root=new K;pools=new Map;geometry=new Dl(1,1);textures=new Map;transform=new Pa;spin=new Ri;color=new q;enabled;constructor(e,t){if(this.root.name=`hit-effects`,this.geometry.name=`hit:quad`,this.enabled=typeof document<`u`,this.enabled)for(let e of a1){let n=document.createElement(`canvas`);n.width=n.height=I_;let r=n.getContext(`2d`);if(!r)throw Error(`无法创建受击特效画布`);i1[e.kind](r);let i=new qs(n);i.name=`hit:${e.kind}`,i.colorSpace=Gr,this.textures.set(e.kind,i),this.pools.set(e.kind,new o1(this.root,t,this.geometry,i,e,this.transform,this.spin,this.color))}e.add(this.root)}wheat(e,t,n,r,i){if(!this.enabled)return;let a=3+Math.floor(Math.random()*3);for(let r=0;r<a;r+=1){let r=Math.random()*F_,i=1.1+Math.random()*1.5;this.spawn(`spark`,e,t,n,Math.cos(r)*i,.5+Math.random()*1.1,Math.sin(r)*i,4.6,.2+Math.random()*.06,.14,.03,r,(Math.random()-.5)*9,1,.82,.32)}this.spawn(`flash`,e,t,n,0,0,0,0,.16,.3,.72,0,0,1,.86,.45),i&&(this.spawn(`star`,e,t+.06,n,0,0,0,0,.3,.45,1.25,.5,1.4,1,1,1),this.spawn(`ring`,e,r+.05,n,0,0,0,0,.3,.25,1.05,0,0,.55,.95,.86))}water(e,t,n,r){if(!this.enabled)return;this.spawn(`ring`,e,t+.05,n,0,0,0,0,.3,.22,Math.max(.65,r*.92),0,0,.5,.9,1);let i=4+Math.floor(Math.random()*3);for(let r=0;r<i;r+=1){let r=Math.random()*F_,i=.7+Math.random()*1.1;this.spawn(`drop`,e,t+.14,n,Math.cos(r)*i,1.3+Math.random()*.9,Math.sin(r)*i,5.4,.26+Math.random()*.05,.11,.03,0,0,.55,.92,1)}}slash(e,t,n,r){this.enabled&&this.spawn(`slash`,e,t,n,0,0,0,0,.2,.42,.95,-r+.5,0,1,.95,.78)}thorn(e,t,n,r){if(!this.enabled)return;let i=2+Math.floor(Math.random()*2);for(let r=0;r<i;r+=1){let i=Math.random()*F_,a=.12+Math.random()*.2,o=r%2==1;this.spawn(`thorn`,e+Math.cos(i)*a,t+.16,n+Math.sin(i)*a,0,0,0,0,.24,.02,.24,(Math.random()-.5)*.7,0,o?.14:.6,o?.52:.13,o?.28:.1)}r&&this.spawn(`pierce`,e,t+.34,n,0,0,0,0,.2,.3,.85,0,0,1,.3,.16)}update(e){if(this.enabled)for(let t of this.pools.values())t.update(e)}clear(){for(let e of this.pools.values())e.clear()}dispose(){for(let e of this.pools.values())e.dispose();this.pools.clear(),this.root.removeFromParent(),this.geometry.dispose();for(let e of this.textures.values())e.dispose();this.textures.clear()}spawn(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.pools.get(e)?.spawn(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}},c1=new io(new W(-.63,.03,-.62),new W(.63,.61,.62)),l1=class{scene;camera;map;level;culturalEffects;board=new K;units=new K;guards=new K;flags=new K;enemies=new K;shots=new K;fx=new K;shadows=new K;boardTextures;contactShadows;modelParts=new Fh(!0);bossModels=new lh;bossEffects=new Lg;minions=new kh;hitEffects;scenery=new Om;landmarks=new g_(this.scenery);environment;enemyHitMaterial=new Yo({visible:!1});selectionRing=Og(0xee3b2d,.2);selectedEnemyId=null;targets;arrows=[];unitEntities=new Map;guardEntities=new Map;enemyEntities=new Map;shotMeshes=new Map;effects=[];constructor(e,r,i,o,s){this.scene=e,this.camera=r,this.map=i,this.level=s,this.culturalEffects=typeof document>`u`?null:new s_(e,r,i),this.boardTextures=Tm(o,s.season),this.contactShadows=Em(),this.hitEffects=new s1(e,r);let c=sg(i,o,this.boardTextures);this.board.add(...c),this.environment=P_(new io().setFromObject(this.board),o,s.season,this.scenery),e.add(this.environment.group,this.bossEffects.group),this.targets=[...c,this.units];let l=new Set(i.pathCells.map(t)),u={rock:0,pond:0};for(let e of i.cells){let r=d(i,e),o=$h(e.q,e.r,r??`high`),c=r===`decor`&&!l.has(t(e))?f(i,e):null,p=n(e,i.farmhouse),m=a(e,1),h=i.entrances.findIndex(t=>n(t,e)),g;if(h>=0){let e=a(i.paths[h][1],1);g=this.landmarks.entrance(Math.atan2(m.z-e.z,e.x-m.x))}else if(p)g=this.landmarks.granary(this.modelParts,s.season===`winter`);else if(c)g=cg(c,o,s.season,u[c]++,this.modelParts);else continue;if(g.position.set(m.x,c?0:o,m.z),this.board.add(g),p)for(let[e,t,n]of[[-.16,.06,.92],[.52,-.055,.41]]){let r=this.contactShadows.create(n);r.position.set(m.x+e,o+.015,m.z+t),this.board.add(r)}else{let e=this.contactShadows.create(c?.76:.85);e.position.set(m.x,o+.015,m.z),this.board.add(e)}}let p=new K;p.name=`path-directions`;let m=new Set;for(let e of i.paths)e.forEach((n,r)=>{let i=e[r+1];if(!i)return;let o=`${t(n)}>${t(i)}`;if(m.has(o))return;m.add(o);let s=a(n,1),c=a(i,1),l=lg(),u=new W(s.x,$h(n.q,n.r,`path`),s.z),d=new W(c.x,$h(i.q,i.r,`path`),c.z);l.name=o,l.position.copy(u).add(new W(0,.05,0)),l.rotation.y=Math.atan2(c.x-s.x,c.z-s.z),p.add(l),this.arrows.push({mesh:l,from:u,to:d,order:r})});this.board.add(p),this.enemyHitMaterial.userData.shared=!0,this.selectionRing.name=`enemy-selection-ring`,this.selectionRing.renderOrder=5,this.selectionRing.visible=!1,e.add(this.board,this.units,this.guards,this.flags,this.enemies,this.shots,this.fx,this.shadows,this.selectionRing)}pickables(){return this.targets}enemyPickables(){return Array.from(this.enemyEntities.values(),e=>e.hitbox)}setSelectedEnemy(e){this.selectedEnemyId=e,this.selectionRing.visible=!1}sync(e,t,n){this.syncUnits(e,n),this.syncGuards(e),this.syncEnemies(e,n,t),this.bossEffects.update(e,e.bossId===null?void 0:e.enemies.find(t=>t.id===e.bossId)),this.syncShots(e),this.updateEffects(t),this.hitEffects.update(t),this.environment.update(n,this.camera,this.scene),this.landmarks.update(n),this.culturalEffects?.update(e,t);for(let e of this.board.children)jg(e,n);for(let{mesh:e,from:t,to:r,order:i}of this.arrows){let a=(n*.72+1-i*.085%1)%1,o=.17+.54*a;e.position.lerpVectors(t,r,o),e.position.y=Math.max(t.y,r.y)+.045,e.material.opacity=.28+Math.sin(a*Math.PI)*.56}}syncUnits(e,t){let n=new Set;for(let r of e.units){n.add(r.id);let e=this.unitEntities.get(r.id);if(!e||e.level!==r.level){e&&(this.units.remove(e.group),Mg(e.group),this.shadows.remove(e.shadow));let t=$h(r.cell.q,r.cell.r,d(this.map,r.cell)??`high`),n=_g(r.type,t,r.level,this.modelParts),i=vg(r.level);i.position.set(0,new io().setFromObject(n).max.y+.19,0),n.add(i),n.position.set(r.x,0,r.z),n.userData.cell=r.cell,this.units.add(n);let a=this.contactShadows.create(r.type===`bush`?.98:1.14);a.position.set(r.x,t+.015,r.z),this.shadows.add(a),e={group:n,pips:i,level:r.level,flag:e?.flag??null,shadow:a},this.unitEntities.set(r.id,e)}if(jg(e.group,t),e.pips.quaternion.copy(this.camera.quaternion),r.rally){e.flag||(e.flag=mg(),this.flags.add(e.flag));let n=a(r.rally,1);e.flag.position.set(n.x-.22,$h(r.rally.q,r.rally.r,`path`),n.z-.38),jg(e.flag,t)}}for(let[e,t]of this.unitEntities)n.has(e)||(this.units.remove(t.group),Mg(t.group),this.shadows.remove(t.shadow),t.flag&&(this.flags.remove(t.flag),Mg(t.flag)),this.unitEntities.delete(e))}syncGuards(e){let t=new Set;for(let n of e.guards){if(n.hp<=0)continue;t.add(n.id);let r=this.guardEntities.get(n.id);if(!r){let e=pg(n.ownerId===null),t=Cg(.52,6536566);t.position.y=.88,e.add(t),this.guards.add(e);let i=this.contactShadows.create(.34);this.shadows.add(i),r={group:e,bar:t,shadow:i,strikeIn:n.strikeIn,targetId:n.targetId},this.guardEntities.set(n.id,r)}let i=e.enemies.find(e=>e.id===n.targetId),a=i?(i.x-n.x)*.42:0,s=i?(i.z-n.z)*.42:0,c=o(n.x+a,n.z+s,1),l=$h(c.q,c.r,d(this.map,c)??`path`),u=n.ownerId===null?Math.max(0,1-(e.time-n.spawnedAt)*4)*1.45:0,f=n.flash/.24;if(n.targetId!==null&&n.targetId===r.targetId&&n.strikeIn>r.strikeIn+.2){let e=this.enemyEntities.get(n.targetId);if(e){let t=e.group.position.x,r=e.group.position.z;this.hitEffects.slash((n.x+t)/2,l+.36,(n.z+r)/2,Math.atan2(t-n.x,r-n.z))}}r.strikeIn=n.strikeIn,r.targetId=n.targetId,r.group.position.set(n.x+a,l+u,n.z+s),r.shadow.position.set(n.x+a,l+.015,n.z+s),r.group.rotation.y=i?Math.atan2(a,s):.4,r.group.rotation.z=f*Math.sin(n.flash*36)*.15,Sg(r.group,f*.6,0xed6b43),wg(r.bar,n.hp/n.maxHp),r.bar.visible=n.hp<n.maxHp,r.bar.quaternion.copy(r.group.quaternion).invert().multiply(this.camera.quaternion)}for(let[e,n]of this.guardEntities)t.has(e)||(this.guards.remove(n.group),Mg(n.group),this.shadows.remove(n.shadow),this.guardEntities.delete(e))}syncEnemies(e,t,n){this.selectionRing.visible=!1;let r=new Set;for(let i of e.enemies){if(i.hp<=0)continue;r.add(i.id);let a=st(e,i.type),o=this.map.paths[i.lane],s=o[i.seg],c=o[i.seg+1],l=$h(s.q,s.r,`path`),u=$h(c.q,c.r,`path`),d=Li.lerp(l,u,i.t),f=this.enemyEntities.get(i.id);if(!f){let e=xg(a,this.bossModels,this.minions),t;if(a.look.shape===`boss`){let e=c1.getSize(new W).addScalar(.24);t=new ss(new Zs(e.x,e.y,e.z),this.enemyHitMaterial),c1.getCenter(t.position)}else t=this.minions.hitbox(a.look.shape,this.enemyHitMaterial);t.userData.enemyId=i.id,e.add(t),e.scale.setScalar(a.scale);let n=Cg(a.tier===`boss`?1.1:.55,0xe2402a);a.tier===`boss`&&n.scale.setScalar(.6),e.add(n);let r=Ag();r.position.y=.75,r.visible=!1,e.add(r),this.enemies.add(e);let o=this.contactShadows.create(.46*a.scale);this.shadows.add(o),f={group:e,bar:n,stun:r,hitbox:t,shadow:o,rippleTimer:0,thornTimer:i.thornTimer,wet:!1,tier:a.tier},this.enemyEntities.set(i.id,f)}let p=i.type===`grasshopper`?Math.abs(Math.sin(i.hop))*.24:Math.sin(i.hop)*.02;f.group.position.set(i.x,d+.02+p,i.z),f.shadow.position.set(i.x,d+.02,i.z),f.group.rotation.y=i.heading,jg(f.group,t,i.stunTimer<=0&&i.blocker===null&&e.speed>0,i.hop),Sg(f.group,i.flash>0?i.flash/.12:0),wg(f.bar,i.hp/i.maxHp),f.bar.quaternion.copy(f.group.quaternion).invert().multiply(this.camera.quaternion);let m=a.tier===`boss`;f.bar.position.set(0,m?.42:.51,0).applyQuaternion(f.bar.quaternion),f.bar.position.y+=m?.17:i.type===`wasp`?.29:.2,f.stun.visible=i.stunTimer>0,f.stun.rotation.y=t*4,i.id===this.selectedEnemyId&&(this.selectionRing.visible=!0,this.selectionRing.position.set(i.x,Math.max(l,u)+.065,i.z),this.selectionRing.scale.setScalar(a.tier===`boss`?.835:Math.max(.56,a.scale*.43))),dt(e,Dt(e,i))?.type===`bush`&&(f.rippleTimer+=n,f.rippleTimer>=.45&&(f.rippleTimer=0,this.spawnRing(4182184,i.x,d+.05,i.z,.55,.5),this.spawnBurst(0x9cff6a,5,1.1,.035,i.x,d+.2,i.z)),i.thornTimer<f.thornTimer-.05&&this.hitEffects.thorn(i.x,d,i.z,a.speed>=g.fastEnemySpeed)),f.thornTimer=i.thornTimer,f.wet=i.wetUntil>e.time,f.tier=a.tier}for(let[e,t]of this.enemyEntities)r.has(e)||(this.enemies.remove(t.group),Mg(t.group),this.shadows.remove(t.shadow),this.enemyEntities.delete(e))}syncShots(e){let t=new Set;for(let n of e.projectiles){t.add(n.id);let e=this.shotMeshes.get(n.id);e||(e=Tg(n.kind),this.shots.add(e),this.shotMeshes.set(n.id,e));let r=.7+Math.sin(Math.min(1,n.t)*Math.PI)*.4;e.position.set(n.x,r,n.z),e.rotation.y=Math.atan2(n.toX-n.fromX,n.toZ-n.fromZ)}for(let[e,n]of this.shotMeshes)t.has(e)||(this.shots.remove(n),Mg(n),this.shotMeshes.delete(e))}spawnRing(e,t,n,r,i,a){let o=Og(e,.16);o.position.set(t,n,r),this.fx.add(o),this.effects.push({object:o,age:0,life:a,kind:`ring`,radius:i})}spawnBurst(e,t,n,r,i,a,o){let s=kg(e,t,n,r);s.position.set(i,a,o),this.fx.add(s),this.effects.push({object:s,age:0,life:.55,kind:`burst`,radius:0})}playEffects(e){for(let t of e){if(t.kind===`impact`){let e=o(t.x,t.z,1),n=$h(e.q,e.r,d(this.map,e)??`path`);if(t.shot===`water`)this.hitEffects.water(t.x,n,t.z,t.radius);else{let e=this.nearestEnemyEntity(t.x,t.z);this.hitEffects.wheat(t.x,n+.3,t.z,n,e!==null&&(e.wet||e.tier!==`normal`))}}if(t.kind===`enemyDied`){let e=this.level.enemies[t.type];this.spawnBurst(e?.look.body??0xffffff,10,1.5,.05,t.x,.4,t.z)}if(t.kind===`heal`&&this.spawnBurst(5046138,10,1.2,.05,t.x,.8,t.z),t.kind===`skill`){let e=$e[t.skill].effect;if(e===`reinforce`){this.spawnRing(0xfec264,t.x,.48,t.z,t.radius,.7),this.spawnBurst(0xffde8b,14,1.6,.055,t.x,.45,t.z);continue}this.culturalEffects?.play(e,t)}t.kind===`summon`&&this.spawnBurst(0xff6a3c,12,1.8,.05,t.x,.5,t.z),(t.kind===`upgrade`||t.kind===`rally`)&&(this.spawnRing(t.kind===`upgrade`?0xffdf80:0xca432e,t.x,.49,t.z,1.15,.65),t.kind===`upgrade`&&this.spawnBurst(0xffe38b,14,1.5,.05,t.x,.75,t.z)),t.kind===`guardDown`&&this.spawnBurst(0xc59659,7,1.1,.042,t.x,.58,t.z)}}updateEffects(e){for(let t=this.effects.length-1;t>=0;--t){let n=this.effects[t];n.age+=e;let r=Math.min(1,n.age/n.life);if(n.kind===`ring`)n.object.scale.setScalar(Math.max(.05,n.radius*r)),n.object.material.opacity=.85*(1-r);else{for(let t of n.object.children){let n=t;n.position.x+=n.userData.vx*e,n.position.y+=n.userData.vy*e,n.position.z+=n.userData.vz*e,n.userData.vy=n.userData.vy-5*e}n.object.userData.material.opacity=.95*(1-r)}r>=1&&(this.fx.remove(n.object),Mg(n.object),this.effects.splice(t,1))}}nearestEnemyEntity(e,t){let n=null,r=.8;for(let i of this.enemyEntities.values()){let a=Math.hypot(i.group.position.x-e,i.group.position.z-t);a<r&&(n=i,r=a)}return n}worldOf(e){return a(e,1)}cellScreenPoint(e){if(typeof window>`u`)return null;let t=$h(e.q,e.r,d(this.map,e)??`high`),{x:n,z:r}=a(e,1),i=new W(n,t,r).project(this.camera);return Math.abs(i.x)>1||Math.abs(i.y)>1||i.z>1?null:{x:(i.x*.5+.5)*window.innerWidth,y:(-i.y*.5+.5)*window.innerHeight}}reset(){this.setSelectedEnemy(null),this.culturalEffects?.clear(),this.hitEffects.clear(),this.bossEffects.clear();for(let e of[this.units,this.guards,this.flags,this.enemies,this.shots,this.fx,this.shadows])for(let t of[...e.children])e.remove(t),Mg(t);this.unitEntities.clear(),this.guardEntities.clear(),this.enemyEntities.clear(),this.shotMeshes.clear(),this.effects.length=0}dispose(){this.reset(),this.culturalEffects?.dispose(),this.hitEffects.dispose(),this.scene.remove(this.environment.group),this.scene.remove(this.board,this.units,this.guards,this.flags,this.enemies,this.shots,this.fx,this.shadows,this.selectionRing),this.enemyHitMaterial.dispose(),Mg(this.selectionRing),Mg(this.board),this.boardTextures.dispose(),this.contactShadows.dispose(),this.modelParts.dispose(),this.bossModels.dispose(),this.bossEffects.dispose(),this.minions.dispose(),this.scenery.dispose()}},u1=6;function d1(e,t){return e===null||t===null?e===t:e.q===t.q&&e.r===t.r}var f1=class{camera;dom;handlers;pickables;enemyPickables;scene;map;fx=new K;overlay;raycaster=new Ju;pointer=new U;ground=new Vo(new W(0,1,0),-.35);scratch=new W;ghost=null;ghostKey=``;rangeRing=null;aimRing=null;hints=null;hovered=null;pressAt=null;constructor(e,t,n,r,i,a,o){this.scene=e,this.camera=t,this.dom=n,this.map=r,this.pickables=i,this.enemyPickables=a,this.handlers=o,this.overlay=document.createElement(`div`),this.overlay.className=`float-layer`,(n.parentElement??n).appendChild(this.overlay),e.add(this.fx),n.addEventListener(`pointermove`,this.onPointerMove),n.addEventListener(`pointerdown`,this.onPointerDown),n.addEventListener(`pointerup`,this.onPointerUp),n.addEventListener(`pointercancel`,this.onPointerLeave),n.addEventListener(`pointerleave`,this.onPointerLeave)}setGhost(e,n,r,i=0){let o=e&&n?`${e}:${t(n)}`:``;if(o!==this.ghostKey){if(this.clearGhost(),e&&n){let t=d(this.map,n)??`high`,r=yg(e,$h(n.q,n.r,t)),i=a(n,1);r.position.set(i.x,0,i.z),this.fx.add(r),this.ghost=r,this.ghostKey=o}if(this.rangeRing&&=(this.fx.remove(this.rangeRing),Mg(this.rangeRing),null),n&&i>0){let e=Eg(i*c,r?void 0:0xc0392b),t=a(n,1);e.position.set(t.x,$h(n.q,n.r,`high`)+.06,t.z),this.fx.add(e),this.rangeRing=e}}this.ghost&&bg(this.ghost,r)}clearGhost(){this.ghost&&(this.fx.remove(this.ghost),Mg(this.ghost),this.ghost=null,this.ghostKey=``)}setAimRing(e,t=6279408){this.aimRing&&=(this.fx.remove(this.aimRing),Mg(this.aimRing),null),e!==null&&(this.aimRing=Eg(e,t),this.aimRing.visible=!1,this.fx.add(this.aimRing))}setHints(e,t){if(this.hints&&=(this.fx.remove(this.hints),Mg(this.hints),null),!e.length)return;let n=Dg(t),r=new ys(n.geometry,n.material,e.length);r.renderOrder=2;let i=new sa;e.forEach((e,t)=>{let n=a(e,1),o=d(this.map,e)??`high`;i.makeTranslation(n.x,$h(e.q,e.r,o)+.03,n.z),r.setMatrixAt(t,i)}),r.computeBoundingSphere(),this.fx.add(r),this.hints=r}floatText(e,t,n,r=`gain`,i=1){let a=this.dom.getBoundingClientRect(),o=new W(e,1,t).project(this.camera);if(Math.abs(o.x)>1||Math.abs(o.y)>1||Math.abs(o.z)>1)return;let s=document.createElement(`div`);s.className=`float-text float-text--${r}`,s.textContent=n,s.style.left=`${(o.x*.5+.5)*a.width}px`,s.style.top=`${(-o.y*.5+.5)*a.height}px`,i!==1&&(s.style.fontSize=`${18*i}px`),this.overlay.appendChild(s),s.addEventListener(`animationend`,()=>s.remove())}updateRay(e){let t=this.dom.getBoundingClientRect();this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera)}pickBoard(){for(let e of this.raycaster.intersectObjects(this.pickables(),!0)){let t=e.object.userData.cells;if(t&&e.instanceId!==void 0)return{cell:t[e.instanceId],distance:e.distance};let n=e.object;for(;n&&!n.userData.cell;)n=n.parent;if(n)return{cell:n.userData.cell,distance:e.distance}}return null}pickPoint(){let e=this.raycaster.ray.intersectPlane(this.ground,this.scratch);return e?{x:e.x,z:e.z}:null}onPointerMove=e=>{if(e.buttons&6)return;this.updateRay(e);let t=this.pickBoard()?.cell??null,n=this.pickPoint();this.aimRing&&(this.aimRing.visible=t!==null&&n!==null,n&&this.aimRing.position.set(n.x,.43999999999999995,n.z)),d1(t,this.hovered)||(this.hovered=t,this.handlers.onHover(t,n))};onPointerDown=e=>{e.button===0&&(this.pressAt={x:e.clientX,y:e.clientY})};onPointerUp=e=>{if(e.button!==0||!this.pressAt)return;let t=Math.hypot(e.clientX-this.pressAt.x,e.clientY-this.pressAt.y);if(this.pressAt=null,t>u1)return;this.updateRay(e);let n=this.pickBoard(),r=this.raycaster.intersectObjects(this.enemyPickables(),!1)[0],i=r&&(!n||r.distance<n.distance)?r.object.userData.enemyId:null;this.handlers.onPick(n?.cell??null,this.pickPoint(),i)};onPointerLeave=()=>{this.pressAt=null,this.aimRing&&(this.aimRing.visible=!1),this.hovered&&(this.hovered=null,this.handlers.onHover(null,null))};dispose(){this.dom.removeEventListener(`pointermove`,this.onPointerMove),this.dom.removeEventListener(`pointerdown`,this.onPointerDown),this.dom.removeEventListener(`pointerup`,this.onPointerUp),this.dom.removeEventListener(`pointercancel`,this.onPointerLeave),this.dom.removeEventListener(`pointerleave`,this.onPointerLeave),this.clearGhost(),this.setHints([]),this.setAimRing(null),this.scene.remove(this.fx),this.overlay.remove()}},p1={type:`change`},m1={type:`start`},h1={type:`end`},g1=new Jo,_1=new Vo,v1=Math.cos(70*Li.DEG2RAD),y1=new W,b1=2*Math.PI,x1={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},S1=1e-6,C1=class extends ed{constructor(e,t=null){super(e,t),this.state=x1.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:xn.ROTATE,MIDDLE:xn.DOLLY,RIGHT:xn.PAN},this.touches={ONE:Sn.ROTATE,TWO:Sn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new Ri,this._lastTargetPosition=new W,this._quat=new Ri().setFromUnitVectors(e.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Zu,this._sphericalDelta=new Zu,this._scale=1,this._panOffset=new W,this._rotateStart=new U,this._rotateEnd=new U,this._rotateDelta=new U,this._panStart=new U,this._panEnd=new U,this._panDelta=new U,this._dollyStart=new U,this._dollyEnd=new U,this._dollyDelta=new U,this._dollyDirection=new W,this._mouse=new U,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=T1.bind(this),this._onPointerDown=w1.bind(this),this._onPointerUp=E1.bind(this),this._onContextMenu=N1.bind(this),this._onMouseWheel=k1.bind(this),this._onKeyDown=A1.bind(this),this._onTouchStart=j1.bind(this),this._onTouchMove=M1.bind(this),this._onMouseDown=D1.bind(this),this._onMouseMove=O1.bind(this),this._interceptControlDown=P1.bind(this),this._interceptControlUp=F1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=x1.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(p1),this.update(),this.state=x1.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;y1.copy(t).sub(this.target),y1.applyQuaternion(this._quat),this._spherical.setFromVector3(y1),this.autoRotate&&this.state===x1.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=b1:n>Math.PI&&(n-=b1),r<-Math.PI?r+=b1:r>Math.PI&&(r-=b1),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(y1.setFromSpherical(this._spherical),y1.applyQuaternion(this._quatInverse),t.copy(this.target).add(y1),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=y1.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new W(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new W(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=y1.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(g1.origin.copy(this.object.position),g1.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(g1.direction))<v1?this.object.lookAt(this.target):(_1.setFromNormalAndCoplanarPoint(this.object.up,this.target),g1.intersectPlane(_1,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>S1||8*(1-this._lastQuaternion.dot(this.object.quaternion))>S1||this._lastTargetPosition.distanceToSquared(this.target)>S1?(this.dispatchEvent(p1),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?b1/60/60*this.autoRotateSpeed:b1/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){y1.setFromMatrixColumn(t,0),y1.multiplyScalar(-e),this._panOffset.add(y1)}_panUp(e,t){this.screenSpacePanning===!0?y1.setFromMatrixColumn(t,1):(y1.setFromMatrixColumn(t,0),y1.crossVectors(this.object.up,y1)),y1.multiplyScalar(e),this._panOffset.add(y1)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;y1.copy(r).sub(this.target);let i=y1.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(b1*this._rotateDelta.x/t.clientHeight),this._rotateUp(b1*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(b1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-b1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(b1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-b1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(b1*this._rotateDelta.x/t.clientHeight),this._rotateUp(b1*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new U,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function w1(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function T1(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function E1(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(h1),this.state=x1.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function D1(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case xn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=x1.DOLLY;break;case xn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=x1.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=x1.ROTATE}break;case xn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=x1.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=x1.PAN}break;default:this.state=x1.NONE}this.state!==x1.NONE&&this.dispatchEvent(m1)}function O1(e){switch(this.state){case x1.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case x1.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case x1.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function k1(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===x1.NONE&&(e.preventDefault(),this.dispatchEvent(m1),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(h1))}function A1(e){this.enabled!==!1&&this._handleKeyDown(e)}function j1(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Sn.ROTATE:if(this.enableRotate===!1){this.state=x1.NONE;break}this._handleTouchStartRotate(e),this.state=x1.TOUCH_ROTATE;break;case Sn.PAN:if(this.enablePan===!1){this.state=x1.NONE;break}this._handleTouchStartPan(e),this.state=x1.TOUCH_PAN;break;default:this.state=x1.NONE}break;case 2:switch(this.touches.TWO){case Sn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=x1.TOUCH_DOLLY_PAN;break;case Sn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=x1.TOUCH_DOLLY_ROTATE;break;default:this.state=x1.NONE}break;default:this.state=x1.NONE}this.state!==x1.NONE&&this.dispatchEvent(m1)}function M1(e){switch(this._trackPointer(e),this.state){case x1.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case x1.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case x1.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case x1.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=x1.NONE}}function N1(e){this.enabled!==!1&&e.preventDefault()}function P1(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function F1(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var I1=520,L1=110,R1=90,z1=9349045,B1=0xd8b25a,V1=7314010,H1=new W(0,.88,1).normalize(),U1=new W(0,H1.z,-H1.y);function W1(){let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`);if(t){let e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,`rgba(255,255,255,1)`),e.addColorStop(.45,`rgba(255,255,255,0.55)`),e.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=e,t.fillRect(0,0,64,64)}let n=new qs(e);return n.colorSpace=Gr,n}var G1=class{count;options;points;speed;phase;constructor(e,t,n){this.count=t,this.options=n,this.speed=new Float32Array(t),this.phase=new Float32Array(t);let r=new Float32Array(t*3);for(let i=0;i<t;i+=1)r[i*3]=Li.lerp(e.min.x-1,e.max.x+1,Math.random()),r[i*3+1]=.3+Math.random()*6,r[i*3+2]=Li.lerp(e.min.z-1,e.max.z+1,Math.random()),this.speed[i]=Li.lerp(n.minSpeed,n.maxSpeed,Math.random()),this.phase[i]=Math.random()*Math.PI*2;let i=new Lo;i.setAttribute(`position`,new Co(r,3)),this.points=new Ws(i,new zs({size:n.size,color:n.color,map:W1(),transparent:!0,opacity:0,depthWrite:!1})),this.points.frustumCulled=!1}update(e,t,n){if(this.points.visible=n>.01,!this.points.visible)return;let r=this.points.geometry.getAttribute(`position`),i=r.array;for(let n=0;n<this.count;n+=1){let r=n*3;i[r]+=Math.sin(t*.8+this.phase[n])*this.options.sway*e,i[r+1]+=this.speed[n]*e*(this.options.rising?1:-1),i[r+1]>6.5&&(i[r+1]=.3),i[r+1]<.2&&(i[r+1]=6.5)}r.needsUpdate=!0,this.points.material.opacity=this.options.opacity*n}},K1=class{bounds;rain;rainSpeed=new Float32Array(I1);sparkle;sparklePhase=new Float32Array(L1);green;greenSpeed=new Float32Array(R1);greenPhase=new Float32Array(R1);dust;leaves;snow;levels={rain:0,sparkle:0,green:0,dust:0,leaves:0,snow:0};targets={rain:0,sparkle:0,green:0,dust:0,leaves:0,snow:0};baseColor=new q;constructor(e,t){this.bounds=t;let n=W1(),r=new Float32Array(I1*6);for(let e=0;e<I1;e+=1)this.rainSpeed[e]=9+Math.random()*4,this.writeDrop(r,e,this.randomX(),Math.random()*12,this.randomZ());let i=new Lo;i.setAttribute(`position`,new Co(r,3)),this.rain=new Rs(i,new Es({color:z1,transparent:!0,opacity:0,depthWrite:!1})),this.rain.frustumCulled=!1;let a=new Lo,o=new Float32Array(330),s=new Float32Array(330);for(let e=0;e<L1;e+=1)o[e*3]=this.randomX()*.7,o[e*3+1]=.6+Math.random()*2.8,o[e*3+2]=this.randomZ()*.7,this.sparklePhase[e]=Math.random()*Math.PI*2;a.setAttribute(`position`,new Co(o,3)),a.setAttribute(`color`,new Co(s,3)),this.sparkle=new Ws(a,new zs({size:.17,map:n,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1})),this.sparkle.frustumCulled=!1;let c=new Lo,l=new Float32Array(270),u=new Float32Array(270);this.baseColor.set(V1);for(let e=0;e<R1;e+=1)l[e*3]=this.randomX()*.75,l[e*3+1]=.3+Math.random()*3.6,l[e*3+2]=this.randomZ()*.75,u[e*3]=this.baseColor.r,u[e*3+1]=this.baseColor.g,u[e*3+2]=this.baseColor.b,this.greenSpeed[e]=.25+Math.random()*.35,this.greenPhase[e]=Math.random()*Math.PI*2;c.setAttribute(`position`,new Co(l,3)),c.setAttribute(`color`,new Co(u,3)),this.green=new Ws(c,new zs({size:.2,map:n,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1})),this.green.frustumCulled=!1,this.dust=new G1(this.bounds,110,{color:0xf0d48a,size:.16,minSpeed:.12,maxSpeed:.3,sway:.3,rising:!0,opacity:.6}),this.leaves=new G1(this.bounds,120,{color:0xe0a030,size:.2,minSpeed:.7,maxSpeed:1.3,sway:1.1,rising:!1,opacity:.8}),this.snow=new G1(this.bounds,190,{color:0xffffff,size:.17,minSpeed:.8,maxSpeed:1.5,sway:.45,rising:!1,opacity:.85}),e.add(this.rain,this.sparkle,this.green,this.dust.points,this.leaves.points,this.snow.points)}dispose(){let e=new Set;for(let t of[this.rain,this.sparkle,this.green,this.dust.points,this.leaves.points,this.snow.points]){t.removeFromParent(),t.geometry.dispose();let n=t.material;n.map&&e.add(n.map),n.dispose()}for(let t of e)t.dispose()}randomX(){return Li.lerp(this.bounds.min.x-1,this.bounds.max.x+1,Math.random())}randomZ(){return Li.lerp(this.bounds.min.z-1,this.bounds.max.z+1,Math.random())}writeDrop(e,t,n,r,i){let a=t*6;e[a]=n,e[a+1]=r,e[a+2]=i,e[a+3]=n+.06,e[a+4]=r+.55,e[a+5]=i}setKind(e){this.targets.rain=+(e===`rain`),this.targets.sparkle=+(e===`sparkle`),this.targets.green=+(e===`green`),this.targets.dust=+(e===`dust`),this.targets.leaves=+(e===`leaves`),this.targets.snow=+(e===`snow`)}update(e,t){let n=1-Math.exp(-e*2);for(let e of Object.keys(this.levels))this.levels[e]+=(this.targets[e]-this.levels[e])*n;this.updateRain(e),this.updateSparkle(t),this.updateGreen(e,t),this.dust.update(e,t,this.levels.dust),this.leaves.update(e,t,this.levels.leaves),this.snow.update(e,t,this.levels.snow)}updateRain(e){let t=this.levels.rain;if(this.rain.visible=t>.01,!this.rain.visible)return;let n=this.rain.geometry.getAttribute(`position`),r=n.array;for(let t=0;t<I1;t+=1){let n=t*6,i=r[n+1]-this.rainSpeed[t]*e;i<0?this.writeDrop(r,t,this.randomX(),12,this.randomZ()):this.writeDrop(r,t,r[n]-.7*e,i,r[n+2])}n.needsUpdate=!0,this.rain.material.opacity=.38*t}updateSparkle(e){let t=this.levels.sparkle;if(this.sparkle.visible=t>.01,!this.sparkle.visible)return;this.baseColor.set(B1);let n=this.sparkle.geometry.getAttribute(`color`),r=n.array;for(let t=0;t<L1;t+=1){let n=.5+.5*Math.sin(e*3.1+this.sparklePhase[t]),i=.3+.7*n*n;r[t*3]=this.baseColor.r*i,r[t*3+1]=this.baseColor.g*i,r[t*3+2]=this.baseColor.b*i}n.needsUpdate=!0,this.sparkle.material.opacity=.9*t}updateGreen(e,t){let n=this.levels.green;if(this.green.visible=n>.01,!this.green.visible)return;let r=this.green.geometry.getAttribute(`position`),i=r.array;for(let n=0;n<R1;n+=1){let r=n*3;i[r]+=Math.sin(t*.9+this.greenPhase[n])*.25*e,i[r+1]+=this.greenSpeed[n]*e,i[r+1]>4&&(i[r+1]=.3)}r.needsUpdate=!0,this.green.material.opacity=.75*n}},q1=class{scene=new Ua;camera;renderer;container;controls;sun;hemi;weather;fog;hazeDepth;observer;timer=new Nu;updaters=new Set;bounds=new io;scratch=new W;fit;zoomTarget=null;background=new q(`#eef0e6`);zenith=new q(`#bcd9d4`);target={background:new q(`#eef0e6`),zenith:new q(`#bcd9d4`),sunColor:new q(`#ffffff`),skyColor:new q(`#ffffff`),groundColor:new q(`#ffffff`),sunIntensity:2,hemiIntensity:1};shakeTime=0;shakeAmp=0;sunBase=2;flicker=0;frameId=0;constructor(e,t,n){this.container=e;let r=e.clientWidth||window.innerWidth,i=e.clientHeight||window.innerHeight;for(let e of t.cells){let{x:t,z:n}=a(e,1);this.bounds.expandByPoint(this.scratch.set(t,0,n))}this.bounds.expandByVector(new W(1,0,1)),this.bounds.max.y=2;let o=this.bounds.getCenter(new W);this.renderer=new mm({antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(r,i),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.domElement.addEventListener(`contextmenu`,e=>e.preventDefault()),e.appendChild(this.renderer.domElement),this.scene.background=this.zenith,this.camera=new Tu(32,r/i,.1,360),this.camera.position.copy(o).addScaledVector(H1,32),this.hemi=new pu(`#ffffff`,`#ffffff`,1),this.scene.add(this.hemi),this.sun=new Ou(`#ffffff`,2),this.sun.target.position.set(o.x,0,o.z),this.sun.position.set(o.x+11,22,o.z+8),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.02;let s=this.sun.shadow.camera,c=this.bounds.getSize(this.scratch).length()/2+2;s.left=-c,s.right=c,s.top=c,s.bottom=-c,s.near=1,s.far=55,this.scene.add(this.sun,this.sun.target),this.hazeDepth=.24/n.fogDensity,this.fog=new Ha(this.background.getHex(),1,1+this.hazeDepth),this.scene.fog=this.fog,this.controls=new C1(this.camera,this.renderer.domElement),this.controls.target.set(o.x,1.43,o.z+(this.bounds.max.z-this.bounds.min.z)*.045),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.enablePan=!1,this.controls.minPolarAngle=.25,this.controls.maxPolarAngle=1.15,this.controls.minAzimuthAngle=-1.25,this.controls.maxAzimuthAngle=1.25,this.controls.mouseButtons={LEFT:null,MIDDLE:xn.ROTATE,RIGHT:xn.ROTATE},this.controls.touches={ONE:null,TWO:Sn.DOLLY_ROTATE},this.controls.addEventListener(`start`,()=>{this.zoomTarget=null}),this.renderer.domElement.addEventListener(`wheel`,this.onWheel,{capture:!0,passive:!1}),this.fit=this.fitDistance(r/i),this.setZoomLimits(),this.camera.position.copy(this.controls.target).addScaledVector(H1,this.fit),this.controls.update(),this.weather=new K1(this.scene,this.bounds),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(e)}setEnvironment(e,t=!1){let{lighting:n}=e,r=__[ln[Math.floor(ge.indexOf(e.id)/6)]];this.target.background.set(e.background).lerp(new q(r.horizon),.86),this.target.zenith.set(e.sky.zenith).lerp(new q(r.sky),.92),this.target.sunColor.set(n.sunColor),this.target.skyColor.set(n.skyColor),this.target.groundColor.set(n.groundColor),this.target.sunIntensity=n.sunIntensity,this.target.hemiIntensity=n.hemiIntensity,this.flicker=e.lightFlicker??0,this.weather.setKind(e.weather),t&&(this.background.copy(this.target.background),this.zenith.copy(this.target.zenith),this.sun.color.copy(this.target.sunColor),this.hemi.color.copy(this.target.skyColor),this.hemi.groundColor.copy(this.target.groundColor),this.sunBase=this.target.sunIntensity,this.sun.intensity=this.sunBase,this.hemi.intensity=this.target.hemiIntensity,this.fog.color.copy(this.background))}project(e,t,n){let r=this.scratch.set(e,t,n).project(this.camera);return Math.abs(r.x)>1||Math.abs(r.y)>1||Math.abs(r.z)>1?null:{x:(r.x*.5+.5)*this.container.clientWidth,y:(.5-r.y*.5)*this.container.clientHeight}}shake(e,t){this.shakeAmp=e,this.shakeTime=t}onUpdate(e){return this.updaters.add(e),()=>this.updaters.delete(e)}start(){let e=()=>{this.frameId=requestAnimationFrame(e),this.timer.update(),this.step(Math.min(this.timer.getDelta(),.1))};this.frameId=requestAnimationFrame(e)}step(e){let t=this.timer.getElapsed(),n=1-Math.exp(-e*2.2);if(this.background.lerp(this.target.background,n),this.zenith.lerp(this.target.zenith,n),this.fog.color.copy(this.background),this.sun.color.lerp(this.target.sunColor,n),this.hemi.color.lerp(this.target.skyColor,n),this.hemi.groundColor.lerp(this.target.groundColor,n),this.sunBase+=(this.target.sunIntensity-this.sunBase)*n,this.hemi.intensity+=(this.target.hemiIntensity-this.hemi.intensity)*n,this.sun.intensity=this.sunBase*(1+this.flicker*Math.sin(t*9)*Math.sin(t*2.3)),this.weather.update(e,t),this.zoomTarget!==null){this.scratch.subVectors(this.camera.position,this.controls.target);let t=this.scratch.length(),n=Li.damp(t,this.zoomTarget,13,e);this.camera.position.copy(this.controls.target).add(this.scratch.setLength(n)),Math.abs(n-this.zoomTarget)<.003&&(this.zoomTarget=null)}this.controls.update(),this.camera.updateMatrixWorld();let{min:r,max:i}=this.bounds,a=this.camera.getWorldDirection(this.scratch);this.fog.near=(a.x>0?i.x:r.x)*a.x+(a.z>0?i.z:r.z)*a.z-this.camera.position.dot(a)+.3,this.fog.far=this.fog.near+this.hazeDepth;for(let t of this.updaters)t(e);if(this.shakeTime>0){this.shakeTime=Math.max(0,this.shakeTime-e);let t=(Math.random()-.5)*this.shakeAmp,n=(Math.random()-.5)*this.shakeAmp;this.camera.position.x+=t,this.camera.position.y+=n,this.renderer.render(this.scene,this.camera),this.camera.position.x-=t,this.camera.position.y-=n}else this.renderer.render(this.scene,this.camera)}fitDistance(e){let t=Math.tan(Li.degToRad(this.camera.fov/2)),n=this.controls.target,r=0;for(let i of[this.bounds.min.x,this.bounds.max.x])for(let a of[this.bounds.min.y,this.bounds.max.y])for(let o of[this.bounds.min.z,this.bounds.max.z]){let s=this.scratch.set(i,a,o).sub(n),c=s.dot(H1),l=Math.abs(s.x)/(t*e*.89),u=Math.abs(s.dot(U1))/(t*.65);r=Math.max(r,c+Math.max(l,u))}return r}setZoomLimits(){this.controls.minDistance=Math.max(7,this.fit*.38),this.controls.maxDistance=this.fit*1.5,this.camera.far=Math.max(360,(this.controls.maxDistance+20)*3),this.camera.updateProjectionMatrix()}onWheel=e=>{e.preventDefault(),e.stopImmediatePropagation();let t=this.zoomTarget??this.camera.position.distanceTo(this.controls.target),n=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?this.container.clientHeight:1);this.zoomTarget=Li.clamp(t*Math.exp(n*.0015),this.controls.minDistance,this.controls.maxDistance)};resize(){let e=this.container.clientWidth||1,t=this.container.clientHeight||1,n=e/t,r=this.camera.position.distanceTo(this.controls.target)/this.fit,i=this.zoomTarget===null?null:this.zoomTarget/this.fit;this.camera.aspect=n,this.fit=this.fitDistance(n),this.setZoomLimits(),i!==null&&(this.zoomTarget=this.fit*i),this.camera.position.sub(this.controls.target).setLength(this.fit*r).add(this.controls.target),this.renderer.setSize(e,t),this.camera.updateMatrixWorld()}dispose(){cancelAnimationFrame(this.frameId),this.observer.disconnect(),this.renderer.domElement.removeEventListener(`wheel`,this.onWheel,!0),this.controls.dispose(),this.weather.dispose(),this.sun.shadow.dispose(),this.renderer.dispose()}},J1=`suishi-fangyu.muted`,Y1=.5,X1=class{ctx=null;master=null;noise=null;muted=!1;constructor(){try{this.muted=localStorage.getItem(J1)===`1`}catch{this.muted=!1}}unlock(){if(!this.ctx){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:Y1,this.master.connect(this.ctx.destination),this.noise=this.createNoise(this.ctx)}this.ctx.state===`suspended`&&this.ctx.resume()}isMuted(){return this.muted}setMuted(e){this.muted=e;try{localStorage.setItem(J1,e?`1`:`0`)}catch{}this.ctx&&this.master&&this.master.gain.setTargetAtTime(e?0:Y1,this.ctx.currentTime,.02)}playDeploy(){let e=this.ready();if(!e)return;let t=e.currentTime;this.tone(e,587.33,t,.42,.22,`sine`),this.tone(e,880,t,.3,.08,`sine`),this.woodClick(e,t)}playSell(){let e=this.ready();if(!e)return;let t=e.currentTime;this.tone(e,783.99,t,.25,.12,`sine`),this.tone(e,523.25,t+.1,.35,.12,`sine`)}playWheat(){let e=this.ready();if(!e)return;let t=e.currentTime;this.tone(e,1318.5,t,.1,.05,`triangle`),this.woodClick(e,t)}playWater(){let e=this.ready();if(!e||!this.noise||!this.master)return;let t=e.currentTime,n=e.createBufferSource();n.buffer=this.noise;let r=e.createBiquadFilter();r.type=`bandpass`,r.Q.value=1.6,r.frequency.setValueAtTime(600,t),r.frequency.exponentialRampToValueAtTime(1600,t+.25),r.frequency.exponentialRampToValueAtTime(800,t+.5);let i=e.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.14,t+.08),i.gain.exponentialRampToValueAtTime(1e-4,t+.55),n.connect(r).connect(i).connect(this.master),n.start(t,Math.random()*.2,.6)}playBite(){let e=this.ready();if(!e)return;let t=e.currentTime;this.tone(e,196,t,.12,.1,`square`)}playKill(){let e=this.ready();if(!e)return;let t=e.currentTime;this.tone(e,880,t,.08,.09,`sine`),this.tone(e,1318.5,t+.05,.14,.07,`sine`)}playLeak(){let e=this.ready();if(!e)return;let t=e.currentTime;this.tone(e,220,t,.3,.16,`sawtooth`),this.tone(e,174.61,t+.12,.35,.16,`sawtooth`)}playWave(){let e=this.ready();if(!e)return;let t=e.currentTime;[523.25,587.33,783.99].forEach((n,r)=>{this.tone(e,n,t+r*.16,1.1,.13,`sine`)})}playWin(){let e=this.ready();if(!e)return;let t=e.currentTime;[523.25,659.25,783.99,1046.5].forEach((n,r)=>{this.tone(e,n,t+r*.14,1.4,.14,`sine`)})}playFail(){let e=this.ready();if(!e)return;let t=e.currentTime;[392,329.63].forEach((n,r)=>{this.tone(e,n,t+r*.22,1,.12,`sine`)})}playSkillRain(){let e=this.ready();if(!e||!this.noise||!this.master)return;let t=e.currentTime,n=e.createBufferSource();n.buffer=this.noise;let r=e.createBiquadFilter();r.type=`highpass`,r.frequency.setValueAtTime(900,t);let i=e.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.22,t+.15),i.gain.exponentialRampToValueAtTime(1e-4,t+1.6),n.connect(r).connect(i).connect(this.master),n.start(t,0,1.8),[659.25,783.99,987.77].forEach((n,r)=>{this.tone(e,n,t+r*.1,.9,.08,`sine`)})}playSkillSmoke(){let e=this.ready();if(!e||!this.noise||!this.master)return;let t=e.currentTime,n=e.createBufferSource();n.buffer=this.noise;let r=e.createBiquadFilter();r.type=`lowpass`,r.frequency.setValueAtTime(300,t),r.frequency.exponentialRampToValueAtTime(1800,t+.5);let i=e.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.3,t+.12),i.gain.exponentialRampToValueAtTime(1e-4,t+1.2),n.connect(r).connect(i).connect(this.master),n.start(t,.2,1.3),this.tone(e,196,t,.9,.14,`sawtooth`)}playBossWarn(){let e=this.ready();if(!e)return;let t=e.currentTime;[98,110,98,82.41].forEach((n,r)=>{this.tone(e,n,t+r*.28,.6,.22,`sawtooth`)})}playHeal(){let e=this.ready();if(!e)return;let t=e.currentTime;[523.25,659.25,880].forEach((n,r)=>{this.tone(e,n,t+r*.08,.5,.09,`sine`)})}ready(){return!this.ctx||!this.master?null:(this.ctx.state===`suspended`&&this.ctx.resume(),this.ctx)}createNoise(e){let t=e.createBuffer(1,e.sampleRate,e.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e+=1)n[e]=Math.random()*2-1;return t}tone(e,t,n,r,i,a){if(!this.master)return;let o=e.createOscillator(),s=e.createGain();o.type=a,o.frequency.value=t,s.gain.setValueAtTime(1e-4,n),s.gain.exponentialRampToValueAtTime(i,n+.008),s.gain.exponentialRampToValueAtTime(1e-4,n+r),o.connect(s).connect(this.master),o.start(n),o.stop(n+r+.05)}woodClick(e,t){if(!this.noise||!this.master)return;let n=e.createBufferSource();n.buffer=this.noise;let r=e.createBiquadFilter();r.type=`bandpass`,r.frequency.value=1400,r.Q.value=6;let i=e.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.3,t+.004),i.gain.exponentialRampToValueAtTime(1e-4,t+.06),n.connect(r).connect(i).connect(this.master),n.start(t,Math.random()*.5,.1)}},Z1=[{id:`boss-qingming`,season:`spring`,term:`清明`,proverb:`清明谷雨紧相连，早稻地区种秧田。`,source:`《广西日报》· 谷雨农事`,scenario:`清明后，桂南平地的早稻秧苗已长好，田水也够了。桂北山村还在降温，秧苗偏小。两村合用一台插秧机，怎样排班？`,options:[`先去桂北，山里回暖慢更要抢早`,`先去桂南，桂北等回暖、苗壮再插`,`两村都等到谷雨当天再插`,`先去桂南，桂北隔天照办，免得误时`],answer:1,explain:`清明到谷雨是春耕忙时，桂南和桂北回暖有早晚，插秧还要看当地气温、苗情和田里有没有水。`},{id:`boss-guyu`,season:`spring`,term:`谷雨`,proverb:`谷雨前后，种瓜种豆。`,source:`《广西林业》· 桂北农谚`,scenario:`谷雨时，桂北瓜苗才钻出土，桂南宁明的露地西瓜已经上市。学校要给两地各做一张播种日历，该怎么改？`,options:[`用上市日期倒推，两地都照宁明播种`,`把两地播种日期都定在谷雨后`,`只按南北距离，每隔一百里提前一天`,`分开查当地回暖时间和瓜的品种，再定播期`],answer:3,explain:`桂南一些地方春暖来得早，瓜能早种早熟，桂北的节令经验要结合各地温度和品种来用。`},{id:`boss-lixia`,season:`summer`,term:`立夏`,proverb:`早稻插到夏，有插也无食。`,source:`中国人民大学农发学院 · 华南农谚`,scenario:`立夏，桂南一块双季稻田的早稻因缺水迟插了。现在水源恢复，农技员说秧苗还能移栽。为什么要尽快安排？`,options:[`早稻迟收，可能挤掉晚稻的好插期`,`立夏后一插秧，稻谷就不能吃了`,`早稻种得迟，晚稻就能提早抽穗`,`早稻晚插几天，两季都能多长几天`],answer:0,explain:`谚语用重话提醒人们抢农时，双季稻前后接着种，早稻拖得太迟可能影响两季收成。`},{id:`boss-mangzhong`,season:`summer`,term:`芒种`,proverb:`芒种雨，水漫峒。`,source:`广西民族报网 · 壮族节令熟语`,scenario:`芒种前后，桂西一处山间平地（峒）今晚预计有大雨，低处稻田水位已高，排水口还堵着。雨前先做哪件事？`,options:[`加高田埂，尽量把雨水都留在田里`,`从水渠引水进田，先给稻子降温`,`趁天晴疏通排水口，给雨水留去路`,`先在低处追肥，借雨水把肥料冲开`],answer:2,explain:`这句农谚提醒人们留意低处积水，水稻需要水，长时间被深水淹没也会受害。`},{id:`boss-hanlu`,season:`autumn`,term:`寒露`,proverb:`寒露风，稻谷空。`,source:`中国天气网广西站 · 鹿寨晚稻`,scenario:`寒露前后，鹿寨预报连续低温。甲田晚稻正在开花，乙田稻谷已熟待收。哪块田更可能因为这次降温而多出空壳？`,options:[`乙田，低温会把熟米变成空壳`,`两田一样，只要有风就会吹空稻穗`,`乙田，成熟稻穗更重，更难授粉`,`甲田，花粉遇冷，授粉容易受影响`],answer:3,explain:`寒露风带来的持续低温可能让正在开花的晚稻授粉不良，结不出饱满的米粒。`},{id:`boss-shuangjiang`,season:`autumn`,term:`霜降`,proverb:`霜降快打场，抓紧入库房。`,source:`中国气象报 · 广西霜降农事`,scenario:`霜降时，广西一户稻农把成熟的晚稻收回了家。谷粒还潮，明天又要下雨。怎样才算把“抓紧”用对了？`,options:[`先装袋扎紧，等雨停再想办法晒`,`趁晴摊晒，没干透就接着烘干再入库`,`干谷湿谷混在一起，让水分摊匀`,`先堆成高堆，盖严实让谷子自己发热`],answer:1,explain:`霜降前后要抢好天气收晒，湿谷堆在一起容易发热、发霉，干到适合储存才能放心入库。`},{id:`boss-lidong`,season:`winter`,term:`立冬`,proverb:`立冬过三朝，田里无青苗。`,source:`广西民族报网 · 壮族节令熟语`,scenario:`立冬过了几天，桂南的稻田已经收完，旁边一块收过稻的田又冒出一行行菜苗。怎样给这张照片写说明？`,options:[`菜苗冒头，说明今年立冬还没到`,`冬天有绿苗，说明这一季稻还没收完`,`稻收后，温度和水分合适的田还能种冬菜`,`田里又绿了，说明入冬后就没有冷害了`],answer:2,explain:`老话描绘的是秋收后的稻田，广西部分地方冬天较暖，还能利用收过稻的田地种菜。`},{id:`boss-xiaoxue`,season:`winter`,term:`小雪`,proverb:`小雪刮北风，处处防霜冻。`,source:`广西民族报网 · 壮族节令熟语`,scenario:`小雪傍晚，桂北菜园收到夜间霜冻预警。露地嫩菜苗和棚里已盖好的菜苗一样多，手头只剩一卷保温布。该怎么用？`,options:[`入夜前先给露地嫩苗搭架覆盖`,`等叶子结了霜，再把布铺到叶子上`,`把布加在已有保护的棚上，露地等降雪`,`今晚只刮北风没报雪，先把布收起来`],answer:0,explain:`小雪是节气名，没下雪也可能有霜冻，预警后提前覆盖能减少夜间散热，保护露地嫩苗。`}],Q1=Z1.map(({id:e})=>e),$1=`suishi-shoutian.profile.v1`,e0;function t0(){if(e0)return e0;let e={};try{let t=JSON.parse(localStorage.getItem($1)??`{}`),n=Number.isSafeInteger(t.answered)?Math.max(0,t.answered):0,r=Number.isSafeInteger(t.correct)?Math.max(0,Math.min(n,t.correct)):0;for(let r of[...ge,...Q1]){let i=t.records?.[r];i&&(i.status===`review`||i.status===`mastered`)&&Number.isSafeInteger(i.last)&&i.last>0&&i.last<=n&&(e[r]=i)}return{answered:n,correct:r,records:e}}catch{return{answered:0,correct:0,records:{}}}}function n0(e,t){return e.records[t]?.status??`unanswered`}function r0(e,t=ge){return t.filter(t=>n0(e,t)===`mastered`).length}function i0(e,t){let n=t0(),r=n.answered+1,i={answered:r,correct:n.correct+ +!!t,records:{...n.records,[e]:{status:t?`mastered`:`review`,last:r}}};try{localStorage.setItem($1,JSON.stringify(i)),e0=void 0}catch{e0=i}return i}var a0={lichun:`spring`,yushui:`spring`,jingzhe:`spring`,chunfen:`spring`,qingming:`spring`,guyu:`spring`,lixia:`summer`,xiaoman:`summer`,mangzhong:`summer`,xiazhi:`summer`,xiaoshu:`summer`,dashu:`summer`,liqiu:`autumn`,chushu:`autumn`,bailu:`autumn`,qiufen:`autumn`,hanlu:`autumn`,shuangjiang:`autumn`,lidong:`winter`,xiaoxue:`winter`,daxue:`winter`,dongzhi:`winter`,xiaohan:`winter`,dahan:`winter`},o0=[{id:`lichun`,prompt:`立春在二十四节气里排第几？`,options:[`第一个`,`第三个`,`第六个`,`第十二个`],answer:0,explain:`立春排第一。节气上的春天开始了，各地天气变暖的时间却有早有晚。`},{id:`yushui`,prompt:`雨水前后，我国不少地方的天气通常怎样变化？`,options:[`天气转冷，开始下雪`,`降雨增多，气温回升`,`烈日炎炎，滴雨不下`],answer:1,explain:`许多地方气温渐渐回升，降雨开始增多。北方一些地方仍可能下雪。`},{id:`jingzhe`,prompt:`惊蛰前后，土里的蛰虫逐渐活动，主要原因是什么？`,options:[`雾气打湿了草叶`,`风吹松了表层的泥土`,`气温回升，土壤也变暖了`],answer:2,explain:`春雷是古人描写惊蛰的传统意象。随着气温回升、地温升高，许多蛰虫才慢慢活跃起来。`},{id:`chunfen`,prompt:`春分这天，在我国观察白天和黑夜，会发现它们怎样？`,options:[`白昼最长`,`几乎一样长`,`黑夜最长`],answer:1,explain:`春分时太阳直射赤道，我国各地昼夜几乎一样长。此后到夏至，白天越来越长。`},{id:`qingming`,prompt:`农谚「清明前后，种瓜点豆」说的是什么？`,options:[`清明前后要收麦子`,`清明前后会下大雪`,`当地温度、水分合适时可以种瓜豆`],answer:2,explain:`农谚提醒我们留意播种时机。要是地里还冷，瓜豆的种子就不容易发芽。`},{id:`guyu`,prompt:`「雨生百谷」说的是哪个节气？`,options:[`雨水`,`谷雨`,`芒种`,`小满`],answer:1,explain:`谷雨在春季的末尾。适量的雨水能湿润土壤，有利于谷物生长。`},{id:`lixia`,prompt:`按二十四节气，立夏是哪个季节的开头？`,options:[`春季`,`夏季`,`秋季`],answer:1,explain:`立夏是夏季的第一个节气。这时各地冷暖不一，有的地方还像春天。`},{id:`xiaoman`,prompt:`小满前后，北方正在灌浆的冬小麦，麦粒有什么变化？`,options:[`已经成熟可以收割`,`还没抽穗`,`开始饱满但还没成熟`],answer:2,explain:`灌浆时，养分不断送进麦粒，麦粒一天天鼓起来，还要再等一段时间才能收割。`},{id:`mangzhong`,prompt:`芒种前后，我国一些地方常见哪两种农活？`,options:[`收割小麦、栽插水稻`,`采摘冬枣、清扫积雪`,`收获甘蔗、挖冬笋`],answer:0,explain:`芒是稻麦穗上的细刺。芒种时，一些麦田要抢收，一些稻田要赶紧插秧。`},{id:`xiazhi`,prompt:`夏至这天，我国各地的白昼是怎样的？`,options:[`和黑夜一样长`,`一年中最短的`,`一年中最长的`],answer:2,explain:`夏至时太阳直射北回归线，我国白昼最长。白天最长的日子和天气最热的日子常常不同。`},{id:`xiaoshu`,prompt:`元代郭守敬主持开凿的哪条河，方便了粮船驶入大都？`,options:[`都江堰`,`通惠河`,`灵渠`,`郑国渠`],answer:1,explain:`郭守敬主持开凿通惠河，让粮船能从通州驶入大都。古人用水利工程帮助运粮。`},{id:`dashu`,prompt:`大暑前后，我国大部分地区通常处在怎样的时段？`,options:[`一年中最冷的时段`,`一年中白天最短的时段`,`一年中最热的时段之一`],answer:2,explain:`大暑前后许多地方常有高温。各地最热的日子会随地区、年份而变化。`},{id:`liqiu`,prompt:`按节气划分，立秋是哪个季节的第一个节气？`,options:[`夏季`,`秋季`,`冬季`],answer:1,explain:`立秋是秋季的开头。这时南方许多地方仍然炎热，要看天气来照顾庄稼。`},{id:`chushu`,prompt:`「处暑」的「处」字是什么意思？`,options:[`居住`,`终止、结束`,`处理`,`到处`],answer:1,explain:`处暑表示暑气逐渐消退。更凉爽的日子会慢慢到来，有些地方还会热上一阵。`},{id:`bailu`,prompt:`白露前后，清晨草叶上常见的露珠是怎么来的？`,options:[`地下水从叶面冒出来`,`水汽变成冰晶落下来`,`空气中的水汽遇冷凝结`],answer:2,explain:`夜里草叶变凉，附近的水汽遇冷凝结成小水滴。露珠在晨光下看起来亮晶晶的。`},{id:`qiufen`,prompt:`秋分这天，我国各地的白天和黑夜有多长？`,options:[`差不多一样长`,`白天最长`,`夜晚最长`],answer:0,explain:`秋分时太阳再次直射赤道，我国各地昼夜大致等长。之后到冬至，白天渐渐变短。`},{id:`hanlu`,prompt:`元代王祯《农书》里的《农器图谱》主要介绍什么？`,options:[`诗词`,`兵法`,`农具`,`医药`],answer:2,explain:`《农器图谱》用图画和文字介绍农具。人们可以从中了解古人怎样耕地、灌溉和收获。`},{id:`shuangjiang`,prompt:`霜降是哪个季节的最后一个节气？`,options:[`夏季`,`秋季`,`冬季`],answer:1,explain:`霜降是秋季最后一个节气，接着就是立冬。各地第一次见到霜的日子并不相同。`},{id:`lidong`,prompt:`按节气划分，立冬表示哪个季节开始？`,options:[`秋季`,`冬季`,`春季`],answer:1,explain:`立冬是冬季的第一个节气。北方一些地方准备防寒时，广西不少地方还能种冬菜。`},{id:`xiaoxue`,prompt:`适量积雪盖在越冬小麦上，有什么好处？`,options:[`帮助麦苗保温，让土壤保持湿润`,`让麦苗马上开花`,`让土里的水分快快蒸发`],answer:0,explain:`雪层里藏着空气，能减慢土壤散热。积雪慢慢融化，还能给土壤补水。`},{id:`daxue`,prompt:`冬天降温了，田里越冬的虫卵会怎样？`,options:[`各种虫卵都能平安过冬`,`有的怕冷，有的很耐寒`,`各种虫卵都会马上孵化`],answer:1,explain:`不同虫种耐寒的本领不同。持续低温会伤害一些虫卵，雪下或土里的虫卵也可能安然越冬。`},{id:`dongzhi`,prompt:`西汉天文学家落下闳参与制定了哪部历法？`,options:[`《授时历》`,`《大衍历》`,`《太初历》`],answer:2,explain:`西汉的落下闳等人一起制定了《太初历》。古人通过观察太阳、月亮等天体的变化来编制历法。`},{id:`xiaohan`,prompt:`「小寒大寒，冻成一团」说的是怎样的天气？`,options:[`天气开始转暖`,`雨水特别多`,`天气非常寒冷`],answer:2,explain:`小寒和大寒通常都在一年中最冷的时段。北方不少地方，小寒的平均气温更低。`},{id:`dahan`,prompt:`小寒和大寒，哪个更冷？`,options:[`各地都是小寒更冷`,`各地都是大寒更冷`,`要看地区和年份`],answer:2,explain:`小寒和大寒通常都在一年中最冷的时段。南北各地最冷的日子有早有晚，同一个地方每年也可能不同。`}].map(e=>({id:e.id,season:a0[e.id],term:Se(e.id).name,prompt:e.prompt,options:e.options,answer:e.answer,explain:e.explain}));function s0(e){return o0.filter(t=>t.season===e)}function c0(e,t){let n={unanswered:0,review:1,mastered:2};return e.sort((e,r)=>n[n0(t,e.id)]-n[n0(t,r.id)]||(t.records[e.id]?.last??0)-(t.records[r.id]?.last??0)),e[0]}function l0(e,t,n=t0()){let r=s0(e);return c0(r.filter(({id:e})=>!t.includes(e)),n)??r[0]}function u0(e,t=t0()){return c0(Z1.filter(t=>t.season===e),t)}var d0=e=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#3b5a4a" style="color:#3b5a4a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,f0={farmland:d0(`<path d="M12 21V8"/><path d="M12 8c-2.2-.8-3.4-2.8-3.2-5.2 2.2.2 3.4 2.2 3.2 5.2z"/><path d="M12 8c2.2-.8 3.4-2.8 3.2-5.2-2.2.2-3.4 2.2-3.2 5.2z"/><path d="M12 13.5c-2.2-.8-3.4-2.4-3.2-4.6 2.2.2 3.4 1.8 3.2 4.6z"/><path d="M12 13.5c2.2-.8 3.4-2.4 3.2-4.6-2.2.2-3.4 1.8-3.2 4.6z"/>`),paddy:d0(`<path d="M3 7.5c2.4-1.3 4.8-1.3 7.2 0s4.8 1.3 7.2 0 2.4-.7 3.6-1.2"/><path d="M3 12.5c2.4-1.3 4.8-1.3 7.2 0s4.8 1.3 7.2 0 2.4-.7 3.6-1.2"/><path d="M3 17.5c2.4-1.3 4.8-1.3 7.2 0s4.8 1.3 7.2 0 2.4-.7 3.6-1.2"/>`),scarecrow:d0(`<path d="M12 21V9"/><path d="M5 11h14"/><path d="M12 9l-3.2 6h6.4z"/><circle cx="12" cy="6.4" r="2.2"/><path d="M8.4 5.2L12 3l3.6 2.2"/>`),bush:d0(`<path d="M5 19c0-4 2.6-7 7-7s7 3 7 7z"/><path d="M8 12.6L6.4 9.6"/><path d="M12 12V8.6"/><path d="M16 12.6l1.6-3"/><path d="M4 19h16"/>`),skill_rain:d0(`<path d="M7 13a4 4 0 0 1 .6-7.9A5 5 0 0 1 17 6.6 3.6 3.6 0 0 1 17 13z"/><path d="M8.5 16.5l-1 3"/><path d="M12.5 16.5l-1 3"/><path d="M16.5 16.5l-1 3"/>`),skill_smoke:d0(`<path d="M6 20h12"/><path d="M8 20v-3h8v3"/><path d="M12 17c-2-1.6-2-3.2 0-4.8s2-3.2 0-4.8"/><path d="M8.6 15.4c-1.2-1-1.2-2 0-3"/><path d="M15.4 15.4c1.2-1 1.2-2 0-3"/>`),skill_reinforce:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <circle cx="32" cy="32" r="29" fill="#efe6ce" stroke="#b18d55"/>
    <path d="M7 48q12-7 23 1t26-3M11 53q11-6 20 0t21-2" fill="none" stroke="#bc9d63" stroke-width="1.2"/>
    <path d="M41 14l-10 8 20 1zM37 24q4 7 8 0zM40 28l-6 13 16 1-7-13zM28 28l25 4-1 3-25-4zM41 39h3v12h-3z" fill="#386458"/>
    <path d="M23 15L9 26l27-1zM18 27q5 9 10 0zM21 32L13 47l19-1-7-14zM8 33l30 3-1 3-29-3zM20 45h4v10h-4z" fill="#813f2f"/>
    <circle cx="48" cy="14" r="3" fill="#bc653e"/>
  </svg>`,skill_summer_grow:d0(`<path d="M12 21V10"/><path d="M12 14c-3.5 0-5.5-2-6-5 3.5 0 5.5 2 6 5z"/><path d="M12 12c3.5 0 5.5-2 6-5-3.5 0-5.5 2-6 5z"/><path d="M12 10c-1.5-2-1.5-4 0-6 1.5 2 1.5 4 0 6z"/><path d="M5 21h14"/>`),skill_summer_canal:d0(`<path d="M3 6h18"/><path d="M3 18h18"/><path d="M5 10c2-1.4 4-1.4 6 0s4 1.4 6 0"/><path d="M5 14c2-1.4 4-1.4 6 0s4 1.4 6 0"/>`),skill_autumn_wheel:d0(`<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2"/><path d="M12 3.5v7M12 13.5v7M3.5 12h7M13.5 12h7"/><path d="M5.5 5.5l4 4M14.5 14.5l4 4M5.5 18.5l4-4M14.5 9.5l4-4"/>`),skill_autumn_wind:d0(`<path d="M3 8c4-2 8-2 11 0s6 2 7 0"/><path d="M4 13c4-2 8-2 11 0s5 2 6 1"/><path d="M6 18c3-1.4 6-1.4 9 0"/>`),skill_winter_snow:d0(`<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M12 6.5l-2-2M12 6.5l2-2M12 17.5l-2 2M12 17.5l2 2"/><path d="M6.2 9.8l-2.8-.4M6.2 9.8L5.4 7M17.8 14.2l2.8.4M17.8 14.2l.8 2.8"/>`),skill_winter_star:d0(`<circle cx="12" cy="12" r="8.5"/><path d="M12 6.5l1.6 3.6 3.9.4-3 2.6.9 3.8L12 15l-3.4 1.9.9-3.8-3-2.6 3.9-.4z"/>`)},p0=[`jpg`,`png`,`jpeg`,`svg`,`webp`];function m0(e){return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(f0[e])}`}function h0(e){let t=`./assets/icons/${e}`,n=new Image;n.alt=``,n.className=`icon`,n.dataset.icon=e;let r=0;return n.onerror=()=>{r+=1,r<p0.length?n.src=`${t}.${p0[r]}`:(n.onerror=null,n.src=m0(e),n.classList.add(`is-fallback`))},n.src=`${t}.${p0[0]}`,n}function g0(e,t=``,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}function _0(e,t){let n=g0(`button`,e,t);return n.type=`button`,n}function v0(e){return Number.isFinite(e)?`${Math.round(e*100)}%`:`—`}function y0(e){return e>0?`${e} 灵气`:`免费`}function b0(){let e=Array.from(new Set([`rain`,`smoke`,`grow`,`canal`,`wheel`,`wind`,`snow`,`star`].map(e=>$e[e].cost))).sort((e,t)=>e-t);return e.length===0?``:e.length===1?`各耗 ${y0(e[0])}`:`分别耗 ${e.map(e=>y0(e)).join(` / `)}`}function x0(){let e=tt.bush.levels[0];return e.kind===`thorns`?v0(e.slow):`—`}function S0(){return[{stamp:`位`,title:`选位建塔`,body:`点击底部建造卡，再点地形落塔：旱田、水田只能上高台；草棚须贴路边；荆棘铺在虫道。`,chips:[`高台 · 旱田 / 水田`,`路边高台 · 草棚`,`虫道 · 荆棘`,`全场上限 ${m.maxUnits} 座`]},{stamp:`升`,title:`升级与集结`,body:`点击已建塔弹出轮盘：升级、拆除回收；点击护田草棚的「集结旗帜」，再选路径格改派守卫。`,chips:[`点击塔位开轮盘`,`拆除返还 ${v0(m.sellRefund)}`,`草棚可改派集结`]},{stamp:`水`,title:`农耕协同`,body:`水田溅射使虫湿润 ${g.wetSeconds} 秒，旱田麦芒对湿润目标提高 ${v0(g.wetWheatBonus)} 伤害；草棚守卫近身拦截；荆棘减速 ${x0()} 并额外扎伤高速虫。`,chips:[`水田湿润`,`旱田破甲爆发`,`草棚近战拦截`,`高速判定 ≥ ${g.fastEnemySpeed} 格/秒`]},{stamp:`潮`,title:`提前迎战`,body:`点击虫穴倒计时气泡可提前开波，立即赚取灵气，并缩短所有主动技能的冷却。`,chips:[`每抢 1 秒 +${p.earlyBonusPerSecond} 灵气`,`主动冷却 −${p.earlyCooldownCut} 秒`]},{stamp:`技`,title:`技能与锦囊`,body:`Q / W 为本季大招，${b0()}；E【田间援军】${y0($e.reinforce.cost)}，可在路面空降守卫应急。右上角【农书锦囊】答题赚灵气。`,chips:[`Q / W 大招救场`,`E 援军 ${y0($e.reinforce.cost)}`,`锦囊答题补给`]},{stamp:`览`,title:`视角与信息`,body:`左键点击防御塔或害虫，底栏即显示实时生命、攻速、减速与特性；右键拖动旋转，滚轮缩放。`,chips:[`左键查看实时数值`,`右键旋转 · 滚轮缩放`,`顶栏 1x / 2x / 暂停`]}]}var C0=class{root;closeButton;onClose;lastFocus=null;constructor(e={}){this.onClose=e.onClose,this.root=g0(`div`,`modal quick-guide-modal`),this.root.hidden=!0,this.root.setAttribute(`role`,`dialog`),this.root.setAttribute(`aria-modal`,`true`),this.root.setAttribute(`aria-label`,`新手指引`);let t=g0(`div`,`panel panel--quick-guide`),n=g0(`header`,`quick-guide__head`),r=g0(`div`,`quick-guide__heading`),i=g0(`span`,`quick-guide__seal`,`引`);i.setAttribute(`aria-hidden`,`true`);let a=g0(`div`);a.append(g0(`span`,`quick-guide__eyebrow`,`常驻指引 · 随时翻阅`),g0(`h2`,`quick-guide__title`,`六件事，守住一季田`),g0(`p`,`quick-guide__lead`,`从落第一座塔到提前迎战，一页看懂田间操作。`)),r.append(i,a),this.closeButton=_0(`quick-guide__close`,`×`),this.closeButton.setAttribute(`aria-label`,`关闭新手指引`),this.closeButton.addEventListener(`click`,()=>this.close()),n.append(r,this.closeButton);let o=g0(`div`,`quick-guide__grid`);S0().forEach((e,t)=>{let n=g0(`article`,`quick-guide__card`),r=g0(`span`,`quick-guide__stamp`,e.stamp);r.setAttribute(`aria-hidden`,`true`);let i=g0(`div`,`quick-guide__content`);i.append(g0(`span`,`quick-guide__index`,`其${[`一`,`二`,`三`,`四`,`五`,`六`][t]??String(t+1)}`),g0(`h3`,``,e.title),g0(`p`,``,e.body));let a=g0(`div`,`quick-guide__chips`);for(let t of e.chips)a.append(g0(`span`,`quick-guide__chip`,t));i.append(a),n.append(r,i),o.append(n)});let s=g0(`footer`,`quick-guide__foot`);s.append(g0(`span`,``,`停驻查看时，战斗会自动暂停，关闭后恢复原倍速。`),g0(`span`,``,`主界面 · 大地图 · 战斗顶栏均可打开`)),t.append(n,o,s),this.root.append(t),this.root.addEventListener(`click`,e=>{e.target===this.root&&this.close()}),this.root.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.stopPropagation(),this.close())})}open(){this.root.hidden&&(this.lastFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,this.root.hidden=!1,this.closeButton.focus())}close(){this.root.hidden||(this.root.hidden=!0,this.lastFocus?.focus(),this.lastFocus=null,this.onClose?.())}isOpen(){return!this.root.hidden}},w0=[{id:`units`,label:`防御设施`,hint:`四类农事工事`},{id:`skills`,label:`农时技能`,hint:`四季大招与援军`},{id:`pests`,label:`四季害虫`,hint:`普通 · 精英 · Boss`}],T0={farmland:`高台位`,paddy:`高台位`,scarecrow:`路边高台`,bush:`路面虫道`},E0={rain:`spring`,smoke:`spring`,grow:`summer`,canal:`summer`,wheel:`autumn`,wind:`autumn`,snow:`winter`,star:`winter`,reinforce:null},D0={spring:[`rain`,`smoke`],summer:[`grow`,`canal`],autumn:[`wheel`,`wind`],winter:[`snow`,`star`]},O0={normal:`普通虫`,elite:`精英虫`,boss:`Boss`},k0=new Intl.NumberFormat(`zh-CN`);function Z(e,t=``,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}function A0(e,t){let n=Z(`button`,e,t);return n.type=`button`,n}function j0(e,t=0){return Number.isFinite(e)?t>0?e.toFixed(t):String(Math.round(e)):`—`}function M0(e){return Number.isFinite(e)?`${Math.round(e*100)}%`:`—`}function N0(e,t=``){return Z(`span`,`almanac-chip${t?` almanac-chip--${t}`:``}`,e)}function P0(e){return e?`${cn[e]}季`:`四季通用`}function F0(e){let t=[];return e.target===`ground`?(t.push(`范围 ${j0(e.radius,1)} 格`),e.damage>0&&t.push(`伤害 ${j0(e.damage)}`),e.slow>0&&t.push(`减速 ${M0(e.slow)} · ${j0(e.slowSeconds,1)} 秒`),e.stunSeconds>0&&t.push(`定身 ${j0(e.stunSeconds,1)} 秒`),e.healFull?t.push(`范围内守卫回满生命`):e.heal>0&&t.push(`守卫回复 ${M0(e.heal)} 生命`),e.shield&&t.push(`护盾减伤 ${M0(e.shield.reduction)} · ${j0(e.shield.seconds,1)} 秒`),e.knockback&&t.push(`沿路击退 ${j0(e.knockback,1)} 格`),e.farmhouseHeal&&t.push(`农舍回复 ${j0(e.farmhouseHeal)} 点`),t):e.target===`path`?[`空降 ${m.guardsPerSquad} 名守卫`,`守卫生命 ${j0(e.guardHp)} · 近战 ${j0(e.guardDamage)}`,`驻守 ${j0(e.duration,1)} 秒`]:(e.damage>0&&t.push(`全图伤害 ${j0(e.damage)}`),e.stunSeconds>0&&t.push(`时间静止 ${j0(e.stunSeconds,1)} 秒`),e.attackSpeed&&t.push(`全场攻速 +${Math.round((e.attackSpeed.factor-1)*100)}% · ${j0(e.attackSpeed.seconds,1)} 秒`),e.energyRegen&&t.push(`灵气回复 ×${j0(e.energyRegen.factor,1)} · ${j0(e.energyRegen.seconds,1)} 秒`),t)}function I0(e){let t=tt[e].levels,n=t[0],r=[{label:`造价 / 升级`,value:e=>j0(e.cost)}];return n.kind===`tower`?(r.push({label:`攻击力`,value:e=>e.kind===`tower`?j0(e.damage):`—`},{label:`攻速`,value:e=>e.kind===`tower`?`${(1/e.interval).toFixed(2)} 次/秒`:`—`},{label:`射程`,value:e=>e.kind===`tower`?`${j0(e.range,2)} 格`:`—`}),t.some(e=>e.kind===`tower`&&e.aoe>0)&&r.push({label:`溅射`,value:e=>e.kind===`tower`&&e.aoe>0?`${j0(e.aoe,2)} 格`:`—`}),t.some(e=>e.kind===`tower`&&e.slow>0)&&r.push({label:`减速`,value:e=>e.kind===`tower`&&e.slow>0?M0(e.slow):`—`}),t.some(e=>e.kind===`tower`&&(e.eliteBonus??0)>0)&&r.push({label:`精英 / Boss 加伤`,value:e=>e.kind===`tower`&&(e.eliteBonus??0)>0?M0(e.eliteBonus??0):`—`}),r):n.kind===`barracks`?(r.push({label:`守卫生命`,value:e=>e.kind===`barracks`?j0(e.guardHp):`—`},{label:`近战伤害`,value:e=>e.kind===`barracks`?j0(e.guardDamage):`—`},{label:`啃咬减伤`,value:e=>e.kind===`barracks`?M0(e.guardReduction):`—`},{label:`守卫射程`,value:e=>e.kind===`barracks`?`${j0(e.range,2)} 格`:`—`}),r):(r.push({label:`路径减速`,value:e=>e.kind===`thorns`?M0(e.slow):`—`},{label:`周期扎伤`,value:e=>e.kind===`thorns`?j0(e.damage):`—`},{label:`扎伤间隔`,value:e=>e.kind===`thorns`?`${j0(e.interval,2)} 秒`:`—`},{label:`高速穿刺`,value:e=>e.kind===`thorns`?`+${j0(e.fastPierce)}`:`—`}),r)}function L0(e){let t=tt[e],n=t.levels[0],r=Z(`article`,`almanac-card almanac-card--unit`),i=Z(`div`,`almanac-card__head`),a=Z(`span`,`almanac-card__icon`);a.append(h0(e));let o=Z(`div`,`almanac-card__title`);o.append(Z(`span`,`almanac-card__eyebrow`,`防御设施 · ${t.slot===`high`?`高台`:`路面`}`),Z(`h3`,``,t.name)),i.append(a,o),r.append(i);let s=Z(`div`,`almanac-chips`);s.append(N0(T0[e],`jade`),N0(`建造 ${j0(n.cost)} 灵气`),N0(`最高 Lv.${t.levels.length}`,`gold`)),r.append(s);let c=Z(`p`,`almanac-card__trait`);c.append(Z(`b`,``,t.traitName),Z(`span`,``,t.traitDesc)),r.append(c);let l=Z(`div`,`almanac-table-wrap`),u=Z(`table`,`almanac-table`),d=Z(`thead`),f=Z(`tr`);f.append(Z(`th`,``,`等级`));for(let e=0;e<t.levels.length;e+=1)f.append(Z(`th`,``,`Lv.${e+1}`));d.append(f);let p=Z(`tbody`);for(let n of I0(e)){let e=Z(`tr`);e.append(Z(`th`,``,n.label));for(let r of t.levels)e.append(Z(`td`,``,n.value(r)));p.append(e)}return u.append(d,p),l.append(u),r.append(l),r.append(Z(`p`,`almanac-card__note`,`Lv.1 为建造价，Lv.2 起为该级升级价。`)),r}function R0(e,t){let n=$e[e],r=Z(`article`,`almanac-card almanac-card--skill`),i=Z(`div`,`almanac-card__head`),a=Z(`span`,`almanac-card__icon almanac-card__icon--round`);a.append(h0(n.icon));let o=Z(`div`,`almanac-card__title`);o.append(Z(`span`,`almanac-card__eyebrow`,`${P0(E0[e])} · 第 ${t+1} 式`),Z(`h3`,``,n.name)),i.append(a,o,Z(`span`,`almanac-hotkey`,n.hotkey)),r.append(i);let s=Z(`div`,`almanac-chips`);s.append(N0(P0(E0[e]),E0[e]?`jade`:`gold`),N0(n.cost>0?`消耗 ${j0(n.cost)} 灵气`:`免费`),N0(`冷却 ${j0(n.cooldown)} 秒`),N0(`快捷键 ${n.hotkey}`,`ink`)),r.append(s);let c=Z(`div`,`almanac-chips almanac-chips--effects`);for(let e of F0(n))c.append(N0(e,`effect`));r.append(c),r.append(Z(`p`,`almanac-card__desc`,n.desc));let l=Z(`div`,`almanac-source`);return l.append(Z(`span`,`almanac-source__label`,n.source?`农书出处`:`农事源流`)),l.append(Z(`b`,``,n.source??`四季通用 · 田间应急`)),n.quote&&l.append(Z(`em`,``,n.quote)),r.append(l),r}function z0(e,t){let n=e.tier===`boss`,r=Z(`article`,`pest-card${n?` pest-card--boss`:``}`),i=Z(`div`,`pest-card__head`),a=Z(`span`,`pest-card__mark`,n?`王`:e.tier===`elite`?`精`:`虫`);a.setAttribute(`aria-hidden`,`true`);let o=Z(`div`,`pest-card__title`);o.append(Z(`span`,`pest-card__eyebrow`,`${P0(t.season)}害虫`),Z(`h4`,``,e.name)),i.append(a,o),n?i.append(Z(`span`,`almanac-badge almanac-badge--boss`,`Boss`)):i.append(Z(`span`,`almanac-badge`,O0[e.tier])),r.append(i);let s=Z(`dl`,`pest-card__stats`),c=(e,t)=>{s.append(Z(`dt`,``,e),Z(`dd`,``,t))};c(`基础生命`,k0.format(e.maxHp)),c(`移速`,`${j0(e.speed,2)} 格/秒`),c(`咬伤`,j0(e.bite)),c(`进农舍扣血`,j0(e.leak)),r.append(s);let l=Z(`p`,`pest-card__trait`);return l.append(Z(`b`,``,e.traitName),Z(`span`,``,e.desc)),r.append(l),e.ability&&r.append(Z(`p`,`pest-card__mechanic`,`策略游戏演绎 · 留意战场上的蓄力预警`)),r}var B0=class{root;levels;body;tabButtons=new Map;closeButton;activeTab=`units`;lastFocus=null;constructor(e){this.levels=e,this.root=Z(`div`,`modal almanac-modal`),this.root.hidden=!0,this.root.setAttribute(`role`,`dialog`),this.root.setAttribute(`aria-modal`,`true`),this.root.setAttribute(`aria-labelledby`,`almanac-title`);let t=Z(`div`,`panel panel--almanac`),n=Z(`header`,`almanac__head`),r=Z(`div`,`almanac__heading`),i=Z(`span`,`almanac__seal`,`农`);i.setAttribute(`aria-hidden`,`true`);let a=Z(`div`);a.append(Z(`span`,`almanac__eyebrow`,`岁时农事 · 一册通览`),Z(`h2`,`almanac__title`,`农事百科`),Z(`p`,`almanac__lead`,`防御工事、农时大招与四季虫害，数值随田间调参实时更新。`)),a.querySelector(`.almanac__title`).id=`almanac-title`,r.append(i,a),this.closeButton=A0(`almanac__close`,`×`),this.closeButton.setAttribute(`aria-label`,`关闭农事百科`),this.closeButton.addEventListener(`click`,()=>this.close()),n.append(r,this.closeButton);let o=Z(`div`,`almanac__tabs`);o.setAttribute(`role`,`tablist`),o.setAttribute(`aria-label`,`农事百科分类`);for(let e of w0){let t=A0(`almanac-tab`,``);t.setAttribute(`role`,`tab`),t.append(Z(`b`,``,e.label),Z(`small`,``,e.hint)),t.addEventListener(`click`,()=>{this.activeTab=e.id,this.render()}),o.append(t),this.tabButtons.set(e.id,t)}this.body=Z(`div`,`almanac__body`),this.body.setAttribute(`role`,`tabpanel`);let s=Z(`footer`,`almanac__foot`);s.append(Z(`span`,`almanac__note`,`数值均读取自核心配置，调参后自动同步。`),Z(`span`,`almanac__note`,`全场上限 ${m.maxUnits} 座 · 农舍 ${m.farmhouseHp} 点生命`)),t.append(n,o,this.body,s),this.root.append(t),this.root.addEventListener(`click`,e=>{e.target===this.root&&this.close()}),this.root.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.stopPropagation(),this.close())})}open(e=this.activeTab){this.activeTab=e,this.render(),this.lastFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,this.root.hidden=!1,this.closeButton.focus()}close(){this.root.hidden||(this.root.hidden=!0,this.lastFocus?.focus(),this.lastFocus=null)}render(){for(let[e,t]of this.tabButtons){let n=e===this.activeTab;t.classList.toggle(`is-active`,n),t.setAttribute(`aria-selected`,String(n)),t.tabIndex=n?0:-1}this.activeTab===`units`?this.renderUnits():this.activeTab===`skills`?this.renderSkills():this.renderPests(),this.body.scrollTop=0}renderUnits(){let e=Z(`div`,`almanac-section-head`);e.append(Z(`h3`,``,`${et.length} 类防御设施`),Z(`p`,``,`每座设施占一个部署位，全场最多 ${m.maxUnits} 座；升级与拆除均在战场轮盘完成。`));let t=Z(`div`,`almanac-grid almanac-grid--units`);for(let e of et)t.append(L0(e));this.body.replaceChildren(e,t)}renderSkills(){let e=Z(`div`,`almanac-section-head`);e.append(Z(`h3`,``,`四季农时技能 · 共 ${Object.keys($e).length} 式`),Z(`p`,`Q / W 为本季两式季节大招，E【田间援军】四季通用；快捷键与消耗均随配置读取。`));let t=Z(`div`,`almanac-skills`),n=0;for(let e of ln){let r=Z(`section`,`almanac-group`),i=Z(`header`,`almanac-group__head`);i.append(Z(`span`,`almanac-group__stamp almanac-group__stamp--${e}`,cn[e]),Z(`div`,`almanac-group__title`)),i.querySelector(`.almanac-group__title`).append(Z(`h4`,``,`${cn[e]}季 · 农时大招`),Z(`small`,``,`各季 Q / W 技能`)),r.append(i);let a=Z(`div`,`almanac-grid`);for(let t of D0[e])a.append(R0(t,n)),n+=1;r.append(a),t.append(r)}let r=Z(`section`,`almanac-group`),i=Z(`header`,`almanac-group__head`),a=Z(`span`,`almanac-group__stamp almanac-group__stamp--general`,`援`),o=Z(`div`,`almanac-group__title`);o.append(Z(`h4`,``,`通用 · 田间援军`),Z(`small`,``,`四季皆可用的 E 技能`)),i.append(a,o);let s=Z(`div`,`almanac-grid`);s.append(R0(`reinforce`,n)),r.append(i,s),t.append(r),this.body.replaceChildren(e,t)}renderPests(){let e=Z(`div`,`almanac-section-head`);e.append(Z(`h3`,``,`四季害虫与关底 Boss`),Z(`p`,`按季节分节。普通虫、精英虫与带朱红 Boss 徽标的节气首领，基础数值均取自对应关卡名册。`));let t=Z(`div`,`almanac-pests`);for(let e of ln){let n=this.levels.find(t=>t.season===e);if(!n)continue;let r=Object.values(n.enemies).filter(e=>!!e),i=Z(`section`,`almanac-season`),a=Z(`header`,`almanac-season__head`),o=Z(`div`,`almanac-season__title`);o.append(Z(`span`,`almanac-season__stamp`,cn[e]),Z(`h3`,``,`${cn[e]}季 · ${r.length} 种虫害`));let s=Z(`div`,`almanac-chips`);s.append(N0(`普通 ${r.filter(e=>e.tier===`normal`).length}`),N0(`精英 ${r.filter(e=>e.tier===`elite`).length}`),N0(`Boss ${r.filter(e=>e.tier===`boss`).length}`,`cinnabar`)),a.append(o,s);let c=Z(`div`,`almanac-grid almanac-grid--pests`);for(let e of r)c.append(z0(e,n));i.append(a,c),t.append(i)}this.body.replaceChildren(e,t)}},V0=`./assets/ui/`,H0={spring:{title:`春季篇`,name:`春耕护苗`,char:`春`,flavor:`东风解冻，护住第一茬春秧。`,left:18,top:52},summer:{title:`夏季篇`,name:`盛夏抗旱`,char:`夏`,flavor:`赤日炎炎，引水抗旱保青苗。`,left:39,top:48},autumn:{title:`秋季篇`,name:`金秋保穗`,char:`秋`,flavor:`金风稻浪，守住将熟的谷穗。`,left:62,top:50},winter:{title:`冬季篇`,name:`冬藏御寒`,char:`冬`,flavor:`雪落藏粮，护仓御寒待来年。`,left:83,top:46}},U0=`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" stroke-width="1.6"/>
  <path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M12 14v2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
</svg>`,W0=`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <path d="M4 9v6h4l5 4V5L8 9H4Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M16.2 9.4a4 4 0 0 1 0 5.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
</svg>`,G0=`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <path d="M4 9v6h4l5 4V5L8 9H4Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="m16 10 4 4m0-4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
</svg>`;function Q(e,t=``,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}function K0(e,t){let n=Q(`button`,e,t);return n.type=`button`,n}function q0(e,t,n,r,i){let a=Q(`div`,`quiz`),o=Q(`div`,`quiz__head`),s=`proverb`in e;if(o.append(Q(`span`,`quiz__eyebrow`,t),Q(`h2`,`quiz__title`,s?`农谚破阵`:e.term)),a.append(o),s){let t=Q(`span`,`boss-quiz__glyph`);t.innerHTML=Wg(e.term,{size:50}),o.append(t);let n=Q(`blockquote`,`boss-quiz__quote`,e.proverb);n.append(Q(`cite`,``,`广西农谚 · ${e.source}`)),a.append(n)}let c=Q(`div`,`quiz__options`),l=e.options.map((t,o)=>{let s=K0(`quiz__option`,t);return s.addEventListener(`click`,()=>{if(s.disabled)return;let t=o===e.answer;for(let e of l)e.disabled=!0;l[e.answer].classList.add(`is-correct`),t||s.classList.add(`is-wrong`);let c=n(t,i0(e.id,t)),u=Q(`div`,t?`quiz__result is-correct`:`quiz__result is-wrong`);u.setAttribute(`role`,`status`);let d=t?e.explain:`正确答案是“${e.options[e.answer]}”。${e.explain}`;u.append(Q(`b`,``,c),Q(`p`,``,d));let f=K0(`btn btn--primary`,r);f.addEventListener(`click`,()=>i(t),{once:!0}),a.append(u,f),f.focus()}),s});return c.append(...l),a.append(Q(`p`,`quiz__prompt`,s?e.scenario:e.prompt),c),a}function J0(e){let t=Q(`span`,`stars`);for(let n=0;n<3;n+=1)t.append(Q(`i`,n<e?`is-on`:``,`★`));return t.setAttribute(`aria-label`,`${e} 星`),t}var Y0={spring:`春生`,summer:`夏长`,autumn:`秋收`,winter:`冬藏`};function X0(e,t){let n=Rg[e.id],r=Q(`article`,t?`codex__item is-seen`:`codex__item`);r.dataset.season=n.season;let i=Q(`div`,`codex__top`);if(i.append(Q(`i`,`codex__season-bar`),Q(`span`,`codex__date`,e.date)),t){let e=Q(`span`,`codex__seal`,`已历经`);e.title=`已在实战波次中遇到`,i.append(e)}let a=Q(`div`,`codex__hero`),o=Q(`span`,`codex__glyph`);o.innerHTML=Wg(e.id,{size:42}),a.append(o,Q(`h3`,`codex__name`,e.name),Q(`span`,`codex__motif`,n.motif));let s=Q(`div`,`codex__culture`);return s.append(Q(`p`,`codex__poem`,`${e.poem}——${e.poemAuthor}`),Q(`span`,`codex__proverb`,e.proverb),Q(`p`,`codex__science`,e.science)),r.append(i,a,s),r}function Z0(e){let t=K0(`tab`,``);t.dataset.season=e;let n=Q(`span`,`tab__glyph`);return n.innerHTML=Gg(e,{size:18}),t.append(n,Q(`span`,``,cn[e])),t}function Q0(e){let t=Q(`div`,`almanac-timeline`),n=ln.indexOf(e);ln.forEach((e,r)=>{let i=Q(`span`,`almanac-timeline__node${r<n?` is-done`:r===n?` is-current`:``}`);i.append(Q(`i`,``),Q(`b`,``,Y0[e])),t.append(i)});let r=Q(`aside`,`codex__local`);r.append(Q(`b`,``,`八桂农事札记 · ${cn[e]}`),Q(`p`,``,he[e]));let i=Q(`div`);return i.append(t,r),i}function $0(){let e=Q(`div`,`title__dial`);e.setAttribute(`aria-hidden`,`true`);let t=(e,t)=>{let n=t*Math.PI/180;return[500+e*Math.sin(n),500-e*Math.cos(n)]},n=(e,n,r)=>{let[i,a]=t(e,n),[o,s]=t(e,r);return`M${i.toFixed(1)} ${a.toFixed(1)}A${e} ${e} 0 0 1 ${o.toFixed(1)} ${s.toFixed(1)}`},r=e=>e.toFixed(1),i=[`<circle cx="500" cy="500" r="490" class="title__dial-line"/>`,`<circle cx="500" cy="500" r="418" class="title__dial-line"/>`,`<circle cx="500" cy="500" r="292" class="title__dial-line"/>`,`<circle cx="500" cy="500" r="150" class="title__dial-line title__dial-line--thin"/>`];return ge.forEach((e,n)=>{let a=n*15,o=Rg[e],[s,c]=t(424,a),[l,u]=t(446,a);i.push(`<path d="M${r(s)} ${r(c)}L${r(l)} ${r(u)}" class="title__dial-tick"/>`);let[d,f]=t(455,a);i.push(`<g transform="translate(${r(d)} ${r(f)})"><g class="title__dial-counter"><text class="title__dial-term" text-anchor="middle" dominant-baseline="central">${o.name}</text></g></g>`);let[p,m]=t(355,a);i.push(`<g transform="translate(${r(p)} ${r(m)})"><g class="title__dial-counter"><g transform="translate(-24 -24)" class="title__dial-motif">${o.innerSvg}</g></g></g>`)}),ln.forEach((e,a)=>{i.push(`<path d="${n(222,a*90+4,a*90+86)}" class="title__dial-arc"/>`);let[o,s]=t(188,a*90+45);i.push(`<g transform="translate(${r(o)} ${r(s)})"><g class="title__dial-counter"><text class="title__dial-season" text-anchor="middle" dominant-baseline="central">${cn[e]}</text></g></g>`)}),e.innerHTML=`<svg viewBox="0 0 1000 1000" class="title__dial-svg">${i.join(``)}</svg>`,e}var ev=class{root;handlers;audio;levels;titleView;mapView;mapNodes=new Map;mapStars;codexCount;demoSwitch;demoKnob;codexModal;codexTabs;codexTimeline;codexGrid;codexCountLabel;briefModal;profileModal;profileBody;profileCount=Q(`b`);aboutModal;almanac;quickGuide;toastEl;soundButton;soundLabel;progress=_n();codexSeason=`spring`;toastTimer=0;constructor(e,t,n,r){this.root=e,this.handlers=t,this.audio=n,this.levels=r,this.root.classList.add(`shell`),this.soundButton=K0(`shell-sound`,``),this.soundLabel=Q(`span`,`shell-sound__label`,`音效：开`),this.soundButton.append(Q(`span`,`shell-sound__icon`),this.soundLabel),this.soundButton.addEventListener(`click`,()=>{n.unlock(),n.setMuted(!n.isMuted()),this.syncSound()}),this.titleView=this.buildTitle(),this.mapView=this.buildMap(),this.mapStars=this.mapView.querySelector(`.map__total-stars`),this.codexCount=this.mapView.querySelector(`.map__codex b`),this.codexTabs=Q(`div`,`tabs`),this.codexTimeline=Q(`div`,`almanac-timeline-slot`),this.codexGrid=Q(`div`,`codex__grid`),this.codexCountLabel=Q(`span`,`panel__note`),this.codexModal=this.buildCodexModal(),this.profileBody=Q(`div`,`profile`),this.profileModal=this.buildProfileModal(),this.briefModal=this.buildBriefModal(),this.aboutModal=this.buildAboutModal(),this.almanac=new B0(r),this.quickGuide=new C0,this.toastEl=Q(`div`,`map-toast`),this.toastEl.hidden=!0,this.root.append(this.titleView,this.mapView,this.codexModal,this.profileModal,this.briefModal,this.aboutModal,this.almanac.root,this.quickGuide.root,this.toastEl),this.syncSound(),this.showTitle()}showTitle(){this.closeModals(),this.syncSound(),this.root.hidden=!1,this.titleView.hidden=!1,this.mapView.hidden=!0}showWorldMap(){this.closeModals(),this.progress=_n(),this.renderMap(),this.root.hidden=!1,this.titleView.hidden=!0,this.mapView.hidden=!1}hide(){this.closeModals(),this.root.hidden=!0}buildTitle(){let e=Q(`section`,`view view--title`);e.dataset.view=`title`;let t=Q(`img`,`title__bg`);t.src=`${V0}cover_bg.jpg`,t.alt=``;let n=Q(`div`,`title__veil`),r=Q(`div`,`title__top`);r.append(this.soundButton,Q(`span`,`title__edition`,`一卷山河 · 四时守田`));let i=Q(`div`,`title__center`),a=Q(`div`,`title__headline`),o=Q(`h1`,`title__name`);o.setAttribute(`aria-label`,`岁时守田`);for(let e of`岁时守田`)o.append(Q(`span`,``,e));let s=Q(`span`,`title__seal`,`守`);s.setAttribute(`aria-hidden`,`true`),o.append(s),a.append(Q(`p`,`title__eyebrow`,`岁时有序 · 守田有方`),o,Q(`p`,`title__sub`,`二十四节气农耕守卫战`));let c=Q(`div`,`title__actions`),l=K0(`title__cta`,``);l.append(Q(`span`,`title__cta-main`,`开始守田`)),l.addEventListener(`click`,()=>{this.audio.unlock(),this.handlers.onOpenWorldMap()});let u=K0(`title__link`,`节气图鉴`);u.addEventListener(`click`,()=>this.openCodex(`spring`));let d=K0(`title__link`,`农事百科`);d.addEventListener(`click`,()=>this.openAlmanac());let f=K0(`title__link`,`新手指引`);f.addEventListener(`click`,()=>this.openQuickGuide());let p=K0(`title__link`,`作品说明`);p.addEventListener(`click`,()=>{this.dismissToast(),this.aboutModal.hidden=!1});let m=Q(`div`,`title__links`);return m.append(u,d,f,p),c.append(l,m),i.append(a,c),e.append(t,n,$0(),r,i,Q(`p`,`title__foot`,`春生 · 夏长 · 秋收 · 冬藏`)),e}syncSound(){let e=this.audio.isMuted();this.soundLabel.textContent=e?`音效：关`:`音效：开`,this.soundButton.classList.toggle(`is-muted`,e),this.soundButton.querySelector(`.shell-sound__icon`).innerHTML=e?G0:W0}buildMap(){let e=Q(`section`,`view view--map`);e.dataset.view=`worldmap`,e.hidden=!0;let t=Q(`header`,`map__head`),n=Q(`div`,`map__heading`);n.append(Q(`span`,`map__title`,`四季山河图`),Q(`small`,`map__sub`,`春雨 · 夏耘 · 秋收 · 冬藏`));let r=Q(`div`,`map__stars`);r.append(Q(`span`,`map__stars-label`,`总星数`),Q(`b`,`map__total-stars`,`0`),Q(`span`,`map__stars-max`,`/ ${dn}`),Q(`i`,`map__star-mark`,`★`)),t.append(n,r);let i=Q(`div`,`map__frame`),a=Q(`img`,`map__scroll`);a.src=`${V0}map_scroll_bg.jpg`,a.alt=`绘有春、夏、秋、冬四景的古卷轴闯关大地图`,a.draggable=!1,i.append(a);for(let e of ln){let t=H0[e],n=K0(`map-node`,``);n.dataset.season=e,n.style.left=`${t.left}%`,n.style.top=`${t.top}%`,n.append(Q(`span`,`map-node__disc`,t.char),Q(`span`,`map-node__label`)),n.addEventListener(`click`,()=>this.onNodeClick(e)),this.mapNodes.set(e,n),i.append(n)}let o=Q(`footer`,`map__bar`),s=K0(`map__back`,`← 返回主封面`);s.addEventListener(`click`,()=>this.handlers.onReturnTitle());let c=Q(`nav`,`map__entries`);c.setAttribute(`aria-label`,`农事与学习入口`);let l=K0(`map__codex map__entry`,``);l.append(Q(`span`,``,`节气图鉴`),Q(`b`,``,`0/24`)),l.addEventListener(`click`,()=>this.openCodex(this.codexSeason));let u=K0(`map__almanac map__entry`,``);u.append(Q(`span`,``,`农事百科`),Q(`small`,``,`设施 · 技能 · 害虫`)),u.addEventListener(`click`,()=>this.openAlmanac());let d=K0(`map__profile map__entry`,``);d.append(Q(`span`,``,`学习档案`),this.profileCount),d.addEventListener(`click`,()=>this.openProfile());let f=K0(`map__guide map__entry`,``);f.append(Q(`span`,``,`新手指引`),Q(`small`,``,`六步上手`)),f.addEventListener(`click`,()=>this.openQuickGuide()),c.append(l,u,d,f);let p=Q(`div`,`map__tools`),m=K0(`demo-switch`,``);m.setAttribute(`role`,`switch`),m.setAttribute(`aria-label`,`评委演示模式：解锁全四季`);let h=Q(`span`,`demo-switch__track`),g=Q(`i`,`demo-switch__knob`);h.append(g);let _=Q(`span`,`demo-switch__text`);_.append(Q(`span`,``,`评委演示模式`),Q(`small`,``,`解锁全四季`)),m.replaceChildren(h,_),m.addEventListener(`click`,()=>{this.progress=yn(!this.progress.demo),this.renderMap(),this.toast(this.progress.demo?`已解锁全四季，便于评委演示。`:`已恢复按通关顺序解锁。`)}),this.demoSwitch=m,this.demoKnob=g;let v=K0(`map__reset`,`重置进度`);return v.addEventListener(`click`,()=>{window.confirm(`确定清空四季闯关进度与星级吗？节气图鉴不受影响。`)&&(this.progress=bn(),this.codexSeason=`spring`,this.renderMap(),this.toast(`闯关进度已重置。`))}),p.append(this.demoSwitch,v),o.append(s,c,p),e.append(t,i,o),e}onNodeClick(e){if(this.progress.seasons[e].unlocked)this.openBrief(e);else{let t=ln[ln.indexOf(e)-1];this.toast(`先完成「${H0[t].title} · ${H0[t].name}」才能解锁。`);let n=this.mapNodes.get(e);n?.classList.remove(`is-shaking`),n?.offsetWidth,n?.classList.add(`is-shaking`)}}renderMap(){this.mapStars.textContent=String(this.progress.totalStars),this.codexCount.textContent=`${Zt().length}/24`,this.profileCount.textContent=`${r0(t0())}/24`,this.demoSwitch.setAttribute(`aria-checked`,String(this.progress.demo)),this.demoSwitch.classList.toggle(`is-on`,this.progress.demo),this.demoKnob.classList.toggle(`is-on`,this.progress.demo);for(let e of ln){let t=H0[e],n=this.progress.seasons[e],r=this.mapNodes.get(e);r.classList.toggle(`is-locked`,!n.unlocked),r.classList.toggle(`is-cleared`,n.stars>0),r.setAttribute(`aria-label`,n.unlocked?`${t.title} ${t.name}，已获 ${n.stars} 星`:`${t.title} ${t.name}，尚未解锁`),r.title=n.unlocked?`进入${t.title} · ${t.name}`:`完成上一季即可解锁`;let i=r.querySelector(`.map-node__disc`),a=Q(`span`,`map-node__glyph`);if(a.innerHTML=Gg(e),n.unlocked)i.replaceChildren(a,Q(`b`,`map-node__char`,t.char));else{let e=Q(`span`,`map-node__lock`);e.innerHTML=U0,i.replaceChildren(a,e)}let o=r.querySelector(`.map-node__label`);o.replaceChildren(Q(`b`,``,t.title),Q(`em`,``,n.unlocked?t.name:`未解锁`)),n.unlocked&&o.append(J0(n.stars))}}buildBriefModal(){let e=Q(`div`,`modal`);e.hidden=!0;let t=Q(`div`,`panel panel--brief`);return e.append(t),e.addEventListener(`click`,t=>{t.target===e&&(e.hidden=!0)}),e}openBrief(e){this.dismissToast();let t=H0[e],n=this.levels.find(t=>t.season===e),r=this.progress.seasons[e].stars,i=this.briefModal.querySelector(`.panel`),a=Q(`header`,`brief__head`),o=Q(`div`,``);o.append(Q(`span`,`brief__eyebrow`,`出征简报`),Q(`h2`,`brief__title`,`${t.title} · ${t.name}`));let s=K0(`brief__close`,`×`);s.setAttribute(`aria-label`,`关闭出征简报`),s.addEventListener(`click`,()=>{this.briefModal.hidden=!0}),a.append(o,s);let c=Q(`ol`,`brief__terms`);for(let{term:e}of n?.waves??[]){let t=Q(`li`,`brief__term`);t.append(Q(`b`,``,e.name),Q(`small`,``,e.date)),c.append(t)}let l=Q(`div`,`brief__record`);l.append(Q(`span`,`brief__record-label`,r>0?`历史最高`:`尚未出征`),J0(r)),r>0&&l.append(Q(`small`,`brief__record-hint`,`本次可继续刷新星级`));let u=K0(`btn btn--primary brief__go`,`进入防守`);u.addEventListener(`click`,()=>{this.briefModal.hidden=!0,this.handlers.onStartSeason(e)});let d=K0(`btn brief__cancel`,`再想想`);d.addEventListener(`click`,()=>{this.briefModal.hidden=!0});let f=Q(`div`,`brief__actions`),p=Q(`span`,`brief__hint`,`农舍生命 ${m.farmhouseHp} 点 · 守住即入账星级`);f.append(p,d,u),i.replaceChildren(a,Q(`p`,`brief__flavor`,t.flavor),c,l,f),this.briefModal.hidden=!1,s.focus()}buildCodexModal(){let e=Q(`div`,`modal`);e.hidden=!0;let t=Q(`div`,`panel panel--wide panel--codex`),n=Q(`div`,`panel__head`);n.append(Q(`h2`,`panel__title`,`二十四节气图鉴`));let r=K0(`btn btn--quiet btn--tiny`,`关闭`);r.addEventListener(`click`,()=>{e.hidden=!0}),n.append(r);for(let e of ln){let t=Z0(e);t.addEventListener(`click`,()=>{this.codexSeason=e,this.renderCodex()}),this.codexTabs.append(t)}let i=Q(`div`,`panel__foot`);return i.append(this.codexCountLabel,Q(`span`,`panel__note`,`全部节气完整开放 · 重开新局不会重置。`)),t.append(n,this.codexTabs,this.codexTimeline,this.codexGrid,i),e.append(t),e.addEventListener(`click`,t=>{t.target===e&&(e.hidden=!0)}),e}openCodex(e){this.dismissToast(),this.codexSeason=e,this.renderCodex(),this.codexModal.hidden=!1}renderCodex(){let e=Zt();this.codexCountLabel.textContent=`已实战历经 ${e.length} / 24`,Array.from(this.codexTabs.children).forEach((e,t)=>{e.classList.toggle(`is-active`,ln[t]===this.codexSeason)}),this.codexTimeline.replaceChildren(Q0(this.codexSeason)),this.codexGrid.replaceChildren();let t=this.levels.find(e=>e.season===this.codexSeason);if(!t)this.codexGrid.append(Q(`div`,`codex__soon`,`${cn[this.codexSeason]}季篇 · 即将开放`));else for(let{term:n}of t.waves)this.codexGrid.append(X0(n,e.includes(n.id)))}buildProfileModal(){let e=Q(`div`,`modal`);e.hidden=!0;let t=Q(`div`,`panel panel--wide panel--profile`),n=Q(`div`,`panel__head`),r=K0(`btn btn--quiet btn--tiny`,`关闭`);return r.addEventListener(`click`,()=>{e.hidden=!0}),n.append(Q(`h2`,`panel__title`,`学习档案`),r),t.append(n,this.profileBody),e.append(t),e.addEventListener(`click`,t=>{t.target===e&&(e.hidden=!0)}),e}openProfile(){this.dismissToast();let e=t0(),t=_n(),n=Zt().length,r=e.answered===0?0:Math.round(e.correct/e.answered*100),i=Q(`div`,`profile__stats`),a=(e,t,n)=>{let r=Q(`div`,`profile__stat`);return r.append(Q(`span`,`profile__stat-label`,e),Q(`b`,`profile__stat-value`,t),Q(`small`,``,n)),r};i.append(a(`已掌握节气题`,`${r0(e)} / 24`,`实战已历经 ${n} 个节气`),a(`总正确率（含破阵）`,e.answered===0?`—`:`${r}%`,`共答 ${e.answered} 题，答对 ${e.correct} 题`),a(`丰收星数`,`${t.totalStars} / ${dn}`,`每季最高 3 星`));let o=o0.filter(({id:t})=>n0(e,t)===`unanswered`),s=o0.filter(({id:t})=>n0(e,t)===`review`),c=K0(`btn btn--primary`,`节气小测`);c.addEventListener(`click`,()=>{let e=[...o,...s];this.openPractice(e.length?e:o0,`节气小测`)});let l=K0(`btn`,`薄弱题复习（${s.length}）`);l.disabled=s.length===0,l.addEventListener(`click`,()=>this.openPractice(s,`薄弱题复习`));let u=Q(`div`,`profile__actions`);u.append(c,l,Q(`span`,``,`先练未答题，再复习错题。练习不消耗锦囊，也不奖励灵气。`));let d=Q(`div`,`profile__seasons`),f={unanswered:`未答`,review:`待复习`,mastered:`已掌握`};for(let n of ln){let r=Q(`div`,`profile__season`),i=Q(`div`,`profile__terms`);for(let t of s0(n)){let n=n0(e,t.id),r=Q(`span`,`profile__term is-${n}`,t.term);r.append(Q(`small`,``,f[n])),i.append(r)}r.append(Q(`span`,`profile__season-disc`,cn[n]),i,J0(t.seasons[n].stars)),d.append(r)}let p=Z1.filter(t=>n0(e,t.id)===`review`),m=Q(`div`,`profile__boss`);m.append(Q(`b`,``,`农谚破阵 · 已掌握 ${r0(e,Q1)} / ${Q1.length}`),Q(`span`,``,p.length?`待复习 · ${p.map(e=>e.term).join(`、`)}`:`每季首领登场后挑战一题`)),this.profileBody.replaceChildren(i,m,u,d),this.profileModal.hidden=!1}openPractice(e,t,n=0){let r=K0(`btn btn--quiet btn--tiny`,`返回档案`);r.addEventListener(`click`,()=>this.openProfile());let i=n+1===e.length,a=q0(e[n],`${t} · ${n+1} / ${e.length}`,(e,t)=>{let n=r0(t);return this.profileCount.textContent=`${n}/24`,`${e?`答对了！`:`已记入待复习。`}已掌握题目 ${n} / 24`},i?`完成练习`:`下一题`,()=>i?this.openProfile():this.openPractice(e,t,n+1));this.profileBody.replaceChildren(r,a)}buildAboutModal(){let e=Q(`div`,`modal`);e.hidden=!0;let t=Q(`div`,`panel panel--about`),n=Q(`div`,`panel__head`);n.append(Q(`h2`,`panel__title`,`作品说明`));let r=K0(`btn btn--quiet btn--tiny`,`关闭`);r.addEventListener(`click`,()=>{e.hidden=!0}),n.append(r);let i=Q(`div`,`about`);return i.append(Q(`p`,`about__lead`,`《岁时守田》以二十四节气为时间轴，把春耕、夏耘、秋收、冬藏的农事节律，做成一场守田人的塔防之战。`),Q(`h3`,`about__title`,`二十四节气主题`),Q(`p`,`about__text`,`春六气从立春到谷雨，夏六气从立夏到大暑，秋六气从立秋到霜降，冬六气从立冬到大寒。每一波害虫都对应一个节气：立春东风解冻、惊蛰土暖蛰动、大暑赤日炎炎、霜降草木凝霜。图鉴里收着每个节气的日期、农谚与古诗。`),Q(`h3`,`about__title`,`玩法`),Q(`p`,`about__text`,`在六边形田地上部署麦田、水田、草棚与荆棘，拦住两条虫道；积攒农时灵气，升级防御，并用先贤大招救场。每季六波，最后一波有节气 Boss。农舍守住的剩余生命决定星级：10 血三星，6–9 血两星，1–5 血一星。`),Q(`h3`,`about__title`,`操作`),Q(`p`,`about__text`,`数字键 1–4 选择防御单位，Q / W / E 释放主动技能，空格暂停或继续，Esc 取消选择。左键落子，右键或双指旋转视角，滚轮缩放。`),Q(`p`,`about__note`,`闯关星级、节气图鉴和学习档案分别保存在本机浏览器；清理站点数据会一并清空。`)),t.append(n,i),e.append(t),e.addEventListener(`click`,t=>{t.target===e&&(e.hidden=!0)}),e}openAlmanac(){this.dismissToast(),this.almanac.open()}openQuickGuide(){this.dismissToast(),this.quickGuide.open()}closeModals(){this.codexModal.hidden=!0,this.profileModal.hidden=!0,this.briefModal.hidden=!0,this.aboutModal.hidden=!0,this.almanac.close(),this.quickGuide.close(),this.dismissToast()}dismissToast(){this.toastEl.hidden=!0,window.clearTimeout(this.toastTimer)}toast(e){this.toastEl.textContent=e,this.toastEl.hidden=!1,this.toastEl.classList.remove(`is-shown`),this.toastEl.offsetWidth,this.toastEl.classList.add(`is-shown`),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.hidden=!0},2400)}},tv={high:`高台位`,path:`地面位`},nv={farmland:`高台位`,paddy:`高台位`,scarecrow:`路边高台`,bush:`地面位`},rv=Object.keys(cn),iv=[`北虫穴 A`,`南虫穴 B`],av={rain:`spring`,smoke:`spring`,grow:`summer`,canal:`summer`,wheel:`autumn`,wind:`autumn`,snow:`winter`,star:`winter`,reinforce:null},ov=e=>`${Math.round(e*100)}%`,sv=e=>`${(1/e).toFixed(2)} 次/秒`;function cv(e){if(e.kind===`tower`){let t=[[`攻击力`,String(e.damage)],[`攻速`,`${sv(e.interval)}（间隔 ${e.interval} 秒）`],[`射程`,`${e.range} 格`]];return e.aoe>0&&t.push([`溅射范围`,`${e.aoe} 格`]),t}return e.kind===`barracks`?[[`守卫生命`,`${e.guardHp} × ${m.guardsPerSquad} 名`],[`近战伤害`,String(e.guardDamage)],[`啃咬减伤`,ov(e.guardReduction)],[`阵亡重生`,`${m.guardRespawnSeconds} 秒`]]:[[`路径减速`,ov(e.slow)],[`周期扎伤`,`${e.damage} / ${e.interval} 秒`]]}function lv(e){if(e.kind===`tower`){let t=e.aoe>0?` · 溅射 ${e.aoe} 格`:``;return`攻击力 ${e.damage} · 攻速 ${sv(e.interval)} · 射程 ${e.range} 格${t}`}return e.kind===`barracks`?`守卫生命 ${e.guardHp} · 近战伤害 ${e.guardDamage} · 减伤 ${ov(e.guardReduction)}`:`减速 ${ov(e.slow)} · 扎伤 ${e.damage}`}var uv={attack:`<path d="M5 19 19 5"/><path d="M12 5h7v7"/>`,haste:`<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>`,range:`<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/>`,trait:`<path d="M12 3.6l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L12 15.9l-5 2.9 1.2-5.6L4 9.4l5.6-.6z"/>`,hp:`<path d="M12 20s-7.5-4.6-7.5-9.8A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>`,bite:`<path d="M5 5l2.5 6L10 7l2 4 2-4 2.5 4L19 5"/><path d="M6 15c2.2 3.2 9.8 3.2 12 0"/>`,move:`<path d="M3 8.5h10.5a2.8 2.8 0 1 0-2.8-2.8"/><path d="M3 12.5h14a2.8 2.8 0 1 1-2.8 2.8"/><path d="M3 16.5h6"/>`,leak:`<path d="M3.5 11.5 12 4l8.5 7.5"/><path d="M6 10v9.5h12V10"/>`,guard:`<path d="M12 3.5l7 2.8v4.9c0 4.6-3.1 7.9-7 9.3-3.9-1.4-7-4.7-7-9.3V6.3z"/>`,slow:`<path d="M12 4.5v14"/><path d="M6.5 13.5 12 19l5.5-5.5"/>`,pierce:`<path d="M3 12h13"/><path d="M12 7l5 5-5 5"/><path d="M20 5v14"/>`};function dv(e){return e>0&&e<.01?`增加不足 0.01`:`+${Number(e.toFixed(2))}`}var fv=2,pv=`suishi-shoutian.onboarding.v2`,mv=[{text:`害虫会从虫穴出发，沿着土路去啃农舍粮仓！我们要在路边建农田守住它。`,next:`知道了，下一步`},{text:`先点左下角「旱田麦穗塔」，再点棋盘上发光的高台把它种下去！`,next:`先看下一步`},{text:`再种一座「水田稻浪塔」！水田把害虫浇湿后，麦穗塔打得会更痛！`,next:`先看下一步`},{text:`危急时可放节气大招和免费援军，点「农书锦囊」答题还能赚灵气！开始守田吧！`,next:`开始守田`}],hv=`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <path d="M8 8 5 4m11 4 3-4M6 11l-3-1m15 1 3-1M6 14l-3 1m15-1 3 1M8 17l-2 3m10-3 2 3"
    stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
  <path d="M12 6c4 0 6 3 6 6.5S15.6 19 12 19s-6-3-6-6.5S8 6 12 6Z" fill="currentColor"/>
  <path d="M8.6 12h.1m6.6 0h.1" stroke="#842f26" stroke-width="2.2" stroke-linecap="round"/>
</svg>`;function $(e,t=``,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}function gv(e,t){e.textContent!==t&&(e.textContent=t)}function _v(e,t){e.hidden=t===null,t&&(e.style.left=`${t.x}px`,e.style.top=`${t.y}px`)}var vv=class{handlers;level;levels;waveLabel;waveGlyph;waveTerm;countdown;speedButtons=new Map;readyButton;farmhouseValue;muteButton;forecast=$(`aside`,`forecast`);bossStatus=$(`span`,`bossbar__status`);bossBar;bossFill;bossName;energyValue;energyBar;deployCount;cardButtons=new Map;skillButtons=new Map;dock;skills;inspectBar;inspectBody;unsubscribeInspect;inspectSnapshot=null;inspectKey=``;inspectFields=[];inspectHpFill=null;inspectPills=null;inspectPillsKey=``;state=null;unitWheel;unitName;unitInfo;upgradeButton;upgradeLabel;sellButton;sellLabel;rallyButton;aimingHint;entranceLabels=[];waveBubbles=[];granaryLabel;wheelUnitId=null;termFlash;bossWarn;codexGrid;codexTabs;codexTimeline;codexCountLabel;codexModal;endModal;endBody;nextSeasonButton;waveTermId=``;bossTimer=0;codexUnlocked=[];season;quizButton;quizCount;quizModal;quizBody;bossQuiz=$(`dialog`,`panel panel--quiz boss-quiz`);pendingBossName=null;endQuiz=$(`div`,`end__seal`);roundQuestions=[];onboarding;onboardingCard;onboardingPulses=[];boardMap;onboardingActive=!1;onboardingStep=-1;onboardingCell=null;lastAnchors=null;quickGuide;constructor(e,t,n,r){this.handlers=r,this.level=t,this.levels=n,this.season=t.season,e.classList.add(`hud`);let i=$(`div`,`topbar__left`),a=$(`button`,`btn btn--tiny btn--back`,`← 返回地图`);a.type=`button`,a.title=`返回四季大地图`,a.addEventListener(`click`,()=>this.handlers.onReturnMap());let o=$(`div`,`brand`);o.append($(`span`,`brand__title`,`岁时守田`),$(`span`,`brand__sub`,`${cn[t.season]}季篇 · v1.2`));let s=$(`div`,`wave`);this.waveLabel=$(`span`,`wave__label`,``),this.waveGlyph=$(`span`,`wave__glyph`),this.waveTerm=$(`span`,`wave__term`,``),this.countdown=$(`span`,`wave__countdown`,``),s.append(this.waveLabel,this.waveGlyph,this.waveTerm,this.countdown);let c=$(`div`,`speed`);for(let[e,t]of[[0,`暂停`],[1,`1x`],[2,`2x`]]){let n=$(`button`,`btn btn--tiny`,t);n.type=`button`,n.addEventListener(`click`,()=>this.handlers.onSpeed(e)),c.append(n),this.speedButtons.set(e,n)}this.readyButton=$(`button`,`btn btn--primary btn--tiny`,`立即迎战`),this.readyButton.type=`button`,this.readyButton.addEventListener(`click`,()=>this.handlers.onStartWave()),i.append(a,o,s,c,this.readyButton);let l=$(`div`,`topbar__right`),d=$(`div`,`farmhouse`);this.farmhouseValue=$(`b`,`farmhouse__value`,String(m.farmhouseHp)),d.append($(`span`,`farmhouse__label`,`农舍`),this.farmhouseValue,$(`span`,`farmhouse__max`,`/ ${m.farmhouseHp}`));let f=$(`button`,`btn btn--tiny btn--guide`,`新手指引`);f.type=`button`,f.title=`打开常驻新手指引（打开时自动暂停，关闭恢复原倍速）`,f.addEventListener(`click`,()=>this.openQuickGuide());let h=$(`button`,`btn btn--tiny`,`节气图鉴`);h.type=`button`,h.addEventListener(`click`,()=>this.openCodex()),this.quizButton=$(`button`,`btn btn--tiny btn--quiz`,``),this.quizButton.type=`button`,this.quizButton.title=`农书锦囊：答一道节气题，答对奖励农时灵气`,this.quizCount=$(`b`,`quiz-count`,`0`),this.quizButton.append($(`span`,``,`农书锦囊`),this.quizCount),this.quizButton.addEventListener(`click`,()=>this.openQuiz(!1)),this.muteButton=$(`button`,`btn btn--tiny`,`音效：开`),this.muteButton.type=`button`,this.muteButton.addEventListener(`click`,()=>this.handlers.onToggleMute());let g=$(`button`,`btn btn--tiny`,`重开`);g.type=`button`,g.addEventListener(`click`,()=>this.handlers.onRestart()),l.append(d,f,this.quizButton,h,this.muteButton,g);let _=$(`header`,`topbar`);this.forecast.tabIndex=0,this.forecast.setAttribute(`aria-label`,`农时物候`),_.append(i,l,this.forecast),this.bossBar=$(`div`,`bossbar`),this.bossBar.hidden=!0,this.bossName=$(`span`,`bossbar__name`);let v=$(`div`,`bossbar__track`);this.bossFill=$(`i`,`bossbar__fill`),v.append(this.bossFill),this.bossBar.append(this.bossName,v,this.bossStatus);let y=$(`section`,`dock`),b=$(`div`,`energy`);this.energyValue=$(`b`,`energy__value`,`0`);let x=$(`div`,`energy__bar`);this.energyBar=$(`i`),x.append(this.energyBar);let S=$(`div`,`deploy`);this.deployCount=$(`b`,`deploy__count`,`0`),S.append($(`span`,`deploy__label`,`部署位`),this.deployCount,$(`span`,`deploy__max`,`/ ${m.maxUnits}`)),b.append($(`span`,`energy__label`,`农时灵气`),this.energyValue,$(`span`,`energy__max`,`/ ${p.max}`),x,S);let C=$(`div`,`cards`);et.forEach((e,t)=>{let n=tt[e],r=n.levels[0],i=$(`button`,`card`);i.type=`button`,i.dataset.type=e,i.append($(`span`,`card__key`,String(t+1)),h0(e),$(`span`,`card__name`,n.name),$(`span`,`card__meta`,e===`scarecrow`?`路边高台 · ${m.guardsPerSquad} 名守卫`:e===`bush`?`地面位 · 减速 ${r.kind===`thorns`?ov(r.slow):`—`}`:`${tv[n.slot]} · 射程 ${r.range}`),$(`span`,`card__cost`,String(r.cost))),i.addEventListener(`click`,()=>this.handlers.onSelectUnit(e));let a=$(`div`,`card-slot`);a.append(i,this.buildCardTip(e,t+1)),C.append(a),this.cardButtons.set(e,i)}),y.append(b,C),this.dock=y;let w=$(`aside`,`skills`);for(let e of t.skills){let t=$e[e],n=$(`div`,`skill-slot`),r=$(`button`,`skill`);r.type=`button`,r.dataset.skill=e;let i=t.cost>0?`消耗 ${t.cost} 农时灵气`:`无灵气消耗`;r.setAttribute(`aria-label`,`${t.name} · ${t.hotkey} · ${i}`);let a=$(`span`,`skill__mask`),o=$(`span`,`skill__cd`,``),s=$(`div`,`skill__tip`);s.append($(`b`,``,t.name)),t.source&&s.append($(`span`,`skill__source`,t.source)),t.quote&&s.append($(`em`,``,t.quote)),s.append($(`p`,``,t.desc),$(`span`,`skill__meta`,i),$(`span`,`skill__meta`,`冷却 ${t.cooldown} 秒 · 快捷键 ${t.hotkey}`)),r.append($(`span`,`skill__key`,t.hotkey),h0(t.icon),a,o,$(`span`,`skill__name`,t.name));let c=av[e];if(c){let e=$(`span`,`skill__underlay`);e.innerHTML=Gg(c),r.insertBefore(e,a)}t.cost>0&&r.append($(`span`,`skill__cost`,String(t.cost))),r.addEventListener(`click`,()=>this.handlers.onSelectSkill(e)),n.append(r,s),w.append(n),this.skillButtons.set(e,{button:r,mask:a,cd:o})}this.skills=w,this.inspectBar=$(`section`,`inspect`),this.inspectBar.hidden=!0,this.inspectBar.setAttribute(`aria-label`,`选中目标信息`),this.inspectBody=$(`div`,`inspect__body`);let T=$(`button`,`inspect__close`,`×`);T.type=`button`,T.setAttribute(`aria-label`,`清除选中`),T.addEventListener(`click`,()=>this.handlers.onCloseUnit()),this.inspectBar.append(this.inspectBody,T);let E=$(`div`,`map-ui`);this.granaryLabel=$(`span`,`landmark landmark--granary`,`农舍粮仓`),E.append(this.granaryLabel),t.map.paths.forEach((e,t)=>{let n=$(`span`,`landmark landmark--entrance`,iv[t]??`虫穴 ${t+1}`);this.entranceLabels.push(n);let r=$(`button`,`wave-bubble`);r.type=`button`,r.dataset.lane=String(t),r.hidden=!0;let i=$(`span`,`wave-bubble__insect`);i.innerHTML=hv;let a=$(`b`,`wave-bubble__timer`),o=$(`span`,`wave-bubble__bonus`);r.append(i,a,o),r.addEventListener(`click`,()=>this.handlers.onStartWave(t)),this.waveBubbles.push({button:r,timer:a,bonus:o}),E.append(n,r)}),this.unitWheel=$(`section`,`unit-wheel`),this.unitWheel.hidden=!0,this.unitWheel.setAttribute(`aria-label`,`防御单位操作`),this.unitName=$(`b`,`unit-wheel__name`),this.unitInfo=$(`span`,`unit-wheel__info`);let D=$(`div`,`unit-wheel__title`);D.append(this.unitName,this.unitInfo),this.upgradeButton=$(`button`,`wheel-action wheel-action--upgrade`),this.upgradeLabel=$(`span`,`wheel-action__value`),this.upgradeButton.append($(`b`,``,`升级`),this.upgradeLabel),this.sellButton=$(`button`,`wheel-action wheel-action--sell`),this.sellLabel=$(`span`,`wheel-action__value`),this.sellButton.append($(`b`,``,`拆除回收`),this.sellLabel),this.rallyButton=$(`button`,`wheel-action wheel-action--rally`,`集结旗帜`);let O=$(`span`,`wheel-action__flag`);O.innerHTML=`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 18V2m1 1h11l-3 4 3 4H5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,this.rallyButton.prepend(O);let k=[[this.upgradeButton,r.onUpgrade],[this.sellButton,r.onSell],[this.rallyButton,r.onRally]];for(let[e,t]of k)e.type=`button`,e.addEventListener(`click`,()=>{this.wheelUnitId!==null&&t(this.wheelUnitId)});let A=$(`button`,`unit-wheel__close`,`×`);A.type=`button`,A.setAttribute(`aria-label`,`关闭轮盘`),A.addEventListener(`click`,()=>this.handlers.onCloseUnit()),this.unitWheel.append(D,this.upgradeButton,this.sellButton,this.rallyButton,A),this.aimingHint=$(`p`,`aiming-hint`),this.aimingHint.hidden=!0,E.append(this.unitWheel,this.aimingHint),this.termFlash=$(`div`,`term-flash`),this.termFlash.hidden=!0,this.termFlash.addEventListener(`animationend`,()=>{this.termFlash.hidden=!0}),this.bossWarn=$(`div`,`bosswarn`),this.bossWarn.hidden=!0,this.codexGrid=$(`div`,`codex__grid`),this.codexTabs=$(`div`,`tabs`),this.codexTimeline=$(`div`,`almanac-timeline-slot`),this.codexCountLabel=$(`span`,`panel__note`),this.codexModal=this.buildCodexModal(),this.endBody=$(`div`,`end`),this.endModal=this.buildEndModal(),this.quizBody=$(`div`),this.quizModal=this.buildQuizModal(),this.bossQuiz.setAttribute(`aria-label`,`农谚破阵`),this.bossQuiz.addEventListener(`cancel`,e=>e.preventDefault()),this.quickGuide=new C0({onClose:()=>this.handlers.onCloseGuide()}),this.boardMap=u(t.map),this.onboarding=$(`div`,`onboard`),this.onboarding.hidden=!0,this.onboardingCard=$(`div`,`onboard__card`),this.onboarding.append(this.onboardingCard);for(let e=0;e<4;e+=1){let e=$(`div`,`onboard__pulse`);e.hidden=!0,this.onboardingPulses.push(e),this.onboarding.append(e)}let j=$(`button`,`btn btn--primary btn--tiny quick-guide__replay`,`重放互动引导`);j.type=`button`,j.addEventListener(`click`,()=>{this.quickGuide.close(),this.startOnboarding()}),this.quickGuide.root.querySelector(`.quick-guide__foot`)?.append(j),e.append(_,this.bossBar,y,w,this.inspectBar,E,this.onboarding,this.termFlash,this.bossWarn,this.codexModal,this.endModal,this.quizModal,this.bossQuiz,this.quickGuide.root),this.unsubscribeInspect=on.subscribe(e=>{this.inspectSnapshot=e,this.syncInspect()}),window.addEventListener(`resize`,this.fitInspect)}buildCardTip(e,t){let n=tt[e],r=n.levels[0],i=n.levels[n.levels.length-1],a=$(`div`,`card__tip`);a.append($(`b`,``,n.name),$(`span`,`card__tip-meta`,`建造消耗 ${r.cost} 农时灵气 · ${nv[e]} · 快捷键 ${t}`),$(`span`,`card__tip-sub`,`Lv.1 基础属性`));let o=$(`div`,`card__tip-rows`);for(let[e,t]of cv(r)){let n=$(`div`,`card__tip-row`);n.append($(`span`,``,e),$(`b`,``,t)),o.append(n)}let s=$(`p`,`card__tip-trait`);return s.append($(`b`,``,n.traitName),$(`span`,``,n.traitDesc)),a.append(o,s,$(`span`,`card__tip-meta`,`升级成长 · 最高 Lv.${n.levels.length} · 满级 ${lv(i)}`)),a}buildQuizModal(){let e=$(`div`,`modal`);e.hidden=!0;let t=$(`div`,`panel panel--quiz`);return t.append(this.quizBody),e.append(t),e}buildCodexModal(){let e=$(`div`,`modal`);e.hidden=!0;let t=$(`div`,`panel panel--wide`),n=$(`div`,`panel__head`),r=$(`button`,`btn btn--quiet btn--tiny`,`关闭`);r.type=`button`,r.addEventListener(`click`,()=>{e.hidden=!0}),n.append($(`h2`,`panel__title`,`节气图鉴`),r),rv.forEach(e=>{let t=Z0(e);t.addEventListener(`click`,()=>{this.season=e,this.renderCodex()}),this.codexTabs.append(t)});let i=$(`div`,`panel__foot`),a=$(`button`,`btn btn--quiet btn--tiny`,`重置历经记录`);return a.type=`button`,a.addEventListener(`click`,()=>this.handlers.onResetCodex()),i.append(this.codexCountLabel,$(`span`,`panel__note`,`全部节气完整开放 · 重开新局不会重置。`),a),t.append(n,this.codexTabs,this.codexTimeline,this.codexGrid,i),e.append(t),e.addEventListener(`click`,t=>{t.target===e&&(e.hidden=!0)}),e}buildEndModal(){let e=$(`div`,`modal`);e.hidden=!0;let t=$(`div`,`panel panel--narrow`),n=$(`div`,`end__actions`);this.nextSeasonButton=$(`button`,`btn btn--primary`,`进入下一季`),this.nextSeasonButton.type=`button`,this.nextSeasonButton.addEventListener(`click`,()=>{let e=ln[ln.indexOf(this.level.season)+1];e&&this.handlers.onStartSeason(e)});let r=$(`button`,`btn`,`返回大地图`);r.type=`button`,r.addEventListener(`click`,()=>{e.hidden=!0,this.handlers.onReturnMap()});let i=$(`button`,`btn btn--quiet`,`再来一局`);return i.type=`button`,i.addEventListener(`click`,()=>{e.hidden=!0,this.handlers.onRestart()}),n.append(this.nextSeasonButton,r,i),t.append(this.endBody,n),e.append(t),e}showForecast(e){let{term:t}=this.level.waves[e],n=x[t.id]??[],r=n.map(e=>k[e]),i=this.level.waves[e+1]?.term,a=i&&x[i.id]?.map(e=>k[e].name).join(`、`),o=r[0]?.tip??(a?`下波${i.name} · ${a}`:`看好虫道，留灵气升级`),s=$(`span`,`forecast__glyph`);s.innerHTML=Wg(t.id,{size:23});let c=$(`span`,`forecast__detail`);c.append($(`b`,``,`${t.name} · 策略游戏演绎`)),r.length||c.append($(`span`,``,`本波没有额外的物候加成。`));for(let e of r)c.append($(`span`,``,e.detail));if(e===this.level.waves.length-1){let e=Object.values(this.level.enemies).find(e=>e.tier===`boss`);e&&c.append($(`b`,``,e.name),$(`span`,``,e.desc))}this.forecast.dataset.rule=n[0]??`normal`,this.forecast.replaceChildren(s,$(`small`,``,`农时物候`),$(`strong`,``,r.map(e=>e.name).join(`·`)||t.name),$(`span`,`forecast__tip`,o),c)}render(e,t,n){this.state=e;let r=e.level.waves,i=r[e.wave];gv(this.waveLabel,`第 ${e.wave+1} / ${r.length} 波`),gv(this.waveTerm,i.term.name),this.forecast.hidden=e.phase!==`prepare`&&e.phase!==`fight`,this.waveTermId!==i.term.id&&(this.showForecast(e.wave),this.waveTermId=i.term.id,this.waveGlyph.innerHTML=Wg(i.term.id,{size:19}));let a=e.phase===`prepare`,o=Math.ceil(e.prepareLeft);this.readyButton.hidden=!a,gv(this.countdown,a?`${o} 秒`:``);let s=xt(e),c=St(e);this.waveBubbles.forEach(({button:e,timer:t,bonus:r},i)=>{let a=s.includes(i),l=n.entrances[i];_v(this.entranceLabels[i],l),_v(e,a&&l?{x:l.x,y:l.y-24}:null),a&&(gv(t,`${o} 秒`),gv(r,`+${c}`),e.title=`提前开波 · +${c} 灵气 · 主动技能冷却 −3 秒`,e.setAttribute(`aria-label`,`${iv[i]??`虫穴`}提前开波，${o} 秒，奖励 ${c} 灵气`))}),_v(this.granaryLabel,n.farmhouse);for(let[t,n]of this.speedButtons)n.classList.toggle(`is-active`,e.speed===t);gv(this.farmhouseValue,String(e.farmhouseHp)),this.farmhouseValue.classList.toggle(`is-danger`,e.farmhouseHp<=3);let l=e.bossId===null?void 0:e.enemies.find(t=>t.id===e.bossId);if(this.bossBar.hidden=!l,l){let t=e.level.enemies[l.type];this.bossBar.title=t?.desc??``,gv(this.bossStatus,l.boss?me(e,l.boss):``),this.bossFill.style.width=`${Math.max(0,l.hp/l.maxHp*100)}%`,gv(this.bossName,`${e.level.enemies[l.type]?.name??l.type} · ${Math.max(0,Math.ceil(l.hp))} / ${l.maxHp}`)}gv(this.energyValue,String(Math.floor(e.energy)));let u=this.quizCharges(e.wave);gv(this.quizCount,String(u)),this.quizButton.disabled=u<=0,this.quizButton.classList.toggle(`is-empty`,u<=0),this.lastAnchors=n,this.updateOnboarding(e),this.pendingBossName&&!this.quizOpen&&!this.onboardingActive&&!this.quickGuide.isOpen()&&this.codexModal.hidden&&(this.openBossQuiz(this.pendingBossName),this.pendingBossName=null),this.energyBar.style.width=`${e.energy/p.max*100}%`,gv(this.deployCount,String(e.units.length)),this.deployCount.classList.toggle(`is-full`,e.units.length>=m.maxUnits);for(let[n,r]of this.cardButtons)r.classList.toggle(`is-selected`,t.kind===`deploy`&&n===t.type),r.classList.toggle(`is-disabled`,e.units.length>=m.maxUnits||e.energy<tt[n].levels[0].cost);for(let[n,r]of this.skillButtons){let i=$e[n],a=e.cooldowns[n]??0;r.button.disabled=e.energy<i.cost,r.button.classList.toggle(`is-ready`,wt(e,n)),r.button.classList.toggle(`is-aiming`,t.kind===`skill`&&t.id===n),r.mask.style.setProperty(`--cd`,String(a/i.cooldown)),gv(r.cd,a>0?String(Math.ceil(a)):``)}let d=t.kind===`unit`&&n.unit?e.units.find(e=>e.id===t.unitId):void 0;this.wheelUnitId=d?.id??null;let f=n.unit;if(_v(this.unitWheel,d&&f?{x:Math.min(window.innerWidth-104,Math.max(104,f.x)),y:Math.min(window.innerHeight-106,Math.max(114,f.y))}:null),d){let t=tt[d.type],n=nt(d),r=rt(d);if(gv(this.unitName,t.name),gv(this.unitInfo,`Lv.${d.level}`),this.unitWheel.dataset.level=String(d.level),this.upgradeButton.disabled=r===void 0||r>e.energy,this.upgradeButton.title=r===void 0?`已升至最高级`:r>e.energy?`农时灵气不足`:`升级防御单位`,gv(this.upgradeLabel,r===void 0?`已满级`:`−${r} 灵气`),gv(this.sellLabel,`50% · +${it(d)}`),this.rallyButton.hidden=n.kind!==`barracks`,n.kind===`barracks`){let t=e.guards.filter(e=>e.ownerId===d.id&&e.hp>0).length;gv(this.unitInfo,`Lv.${d.level} · 守卫 ${t}/2`)}}let h=t.kind===`rally`?`选择草棚射程内的路径格 · Esc 取消`:t.kind===`skill`&&$e[t.id].target===`path`?`选择路径格空降援军 · Esc 取消`:``;this.aimingHint.hidden=h.length===0,gv(this.aimingHint,h),this.syncInspect()}syncInspect(){let e=this.inspectSnapshot;if(!e){this.inspectBar.hidden||(this.inspectBar.hidden=!0,this.inspectKey=``);return}let t=`${e.kind}:${e.id}:${e.type}`;t===this.inspectKey?this.updateInspect(e):(this.inspectKey=t,this.buildInspect(e),this.inspectBar.hidden=!1,this.updateInspect(e),this.fitInspect())}buildInspect(e){let t=$(`div`,`inspect__head`),n=$(`div`,`inspect__stats`);if(this.inspectFields=[],this.inspectHpFill=null,this.inspectPills=null,this.inspectPillsKey=``,e.kind===`enemy`){let r=$(`span`,`inspect__icon`);r.innerHTML=hv,t.append(r,$(`b`,`inspect__name`,e.name)),e.isBoss&&t.append($(`span`,`inspect__badge inspect__badge--boss`,`Boss`)),this.appendField(n,`hp`,`血量`,!0),this.appendField(n,`bite`,`咬伤`),this.appendField(n,`move`,`移速`),this.appendField(n,`leak`,`进农舍扣血`),this.inspectPills=$(`span`,`inspect__pills`),n.append(this.inspectPills)}else{let r=h0(e.type);r.classList.add(`inspect__icon`),t.append(r,$(`b`,`inspect__name`,e.name),$(`span`,`inspect__badge`,`Lv.${e.level}`));let i=tt[e.type].levels[0].kind;i===`tower`?(this.appendField(n,`attack`,`攻击力`),this.appendField(n,`haste`,`攻速`),this.appendField(n,`range`,`射程`),this.appendField(n,`trait`,`特性`)):i===`barracks`?(this.appendField(n,`hp`,`守卫生命`),this.appendField(n,`attack`,`近战伤害`),this.appendField(n,`guard`,`减伤`),this.appendField(n,`guard`,`守卫`)):(this.appendField(n,`slow`,`减速`),this.appendField(n,`bite`,`扎伤`),this.appendField(n,`pierce`,`高速穿刺`))}t.title=e.traitDesc,this.inspectBody.replaceChildren(t,n)}appendField(e,t,n,r=!1){let i=$(`span`,`stat`),a=$(`span`,`stat__icon`);a.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${uv[t]}</svg>`;let o=$(`b`,`stat__value`);if(i.append(a,$(`span`,`stat__label`,n),o),i.title=n,r){let e=$(`span`,`stat__bar`);this.inspectHpFill=$(`i`),e.append(this.inspectHpFill),i.append(e)}e.append(i),this.inspectFields.push(o)}setField(e,t){let n=this.inspectFields[e];n&&gv(n,t)}updateInspect(e){if(e.kind===`enemy`){let t=this.level.enemies[e.type]?.speed??e.speed;this.setField(0,`${Math.max(0,Math.ceil(e.hp))} / ${e.maxHp}`),this.setField(1,String(e.bite)),this.setField(2,`${e.speed.toFixed(2)} / ${t.toFixed(2)} 格/秒`),this.setField(3,`-${e.leak}`),this.inspectHpFill&&(this.inspectHpFill.style.width=`${Math.max(0,e.hp/e.maxHp*100)}%`);let n=e.activeEffects;this.syncPills(n.length>0?n:[e.isBoss?`绝技 · ${e.traitName}`:e.traitName],n.length===0);return}let t=this.state?.units.find(t=>t.id===e.id),n=t?nt(t):tt[e.type].levels[Math.max(0,e.level-1)];if(n.kind===`tower`)this.setField(0,String(e.damage)),this.setField(1,e.attackSpeedLabel),this.setField(2,`${e.range} 格`),this.setField(3,e.activeEffects.join(` · `)||e.traitName);else if(n.kind===`barracks`){let t=this.state?.guards.filter(t=>t.ownerId===e.id&&t.hp>0).length??0;this.setField(0,String(e.guardHp)),this.setField(1,String(e.guardDamage)),this.setField(2,ov(n.guardReduction)),this.setField(3,`${t} / ${m.guardsPerSquad}`)}else this.setField(0,ov(e.slowRate)),this.setField(1,String(e.damage)),this.setField(2,String(this.state?ee(this.state,n.fastPierce):n.fastPierce))}syncPills(e,t){if(!this.inspectPills)return;let n=`${t?`trait`:`effect`}:${e.join(`|`)}`;n!==this.inspectPillsKey&&(this.inspectPillsKey=n,this.inspectPills.replaceChildren(...e.map(e=>$(`span`,t?`pill pill--trait`:`pill`,e))),this.fitInspect())}fitInspect=()=>{if(this.inspectBar.hidden)return;let e=this.dock.getBoundingClientRect(),t=this.skills.getBoundingClientRect(),n=Math.max(0,t.left-e.right-24);this.inspectBar.style.maxWidth=``,this.inspectBar.classList.remove(`is-compact`,`is-raised`),this.inspectBar.scrollWidth>n&&this.inspectBar.classList.add(`is-compact`);let r=this.inspectBar.scrollWidth<=n;this.inspectBar.classList.toggle(`is-raised`,!r),this.inspectBar.style.left=r?`${(e.right+t.left)/2}px`:``,this.inspectBar.style.maxWidth=r?`${n}px`:``};dispose(){this.bossQuiz.close(),this.unsubscribeInspect(),window.removeEventListener(`resize`,this.fitInspect)}setMuted(e){this.muteButton.textContent=e?`音效：关`:`音效：开`}flashBanner(e){let{term:t}=this.level.waves[e],n=$(`span`,`term-flash__glyph`);n.innerHTML=Wg(t.id,{size:26}),this.termFlash.replaceChildren(n,$(`b`,`term-flash__title`,`第 ${e+1} 波 · ${t.name}`),$(`span`,`term-flash__proverb`,t.proverb)),this.termFlash.hidden=!1,this.termFlash.classList.remove(`is-shown`),this.termFlash.offsetWidth,this.termFlash.classList.add(`is-shown`)}flashBossWarning(e,t){this.bossWarn.replaceChildren($(`div`,`bosswarn__title`,`${e} Boss 来袭`),$(`div`,`bosswarn__name`,t)),this.bossWarn.hidden=!1,this.bossWarn.classList.remove(`is-shown`),this.bossWarn.offsetWidth,this.bossWarn.classList.add(`is-shown`),window.clearTimeout(this.bossTimer),this.bossTimer=window.setTimeout(()=>{this.bossWarn.hidden=!0},2e3)}setCodex(e){this.codexUnlocked=e}openCodex(){this.renderCodex(),this.codexModal.hidden=!1}openQuickGuide(){this.quickGuide.isOpen()||(this.handlers.onOpenGuide(),this.quickGuide.open())}renderCodex(){this.codexCountLabel.textContent=`已实战历经 ${this.codexUnlocked.length} / 24`,Array.from(this.codexTabs.children).forEach((e,t)=>{e.classList.toggle(`is-active`,rv[t]===this.season)}),this.codexTimeline.replaceChildren(Q0(this.season)),this.codexGrid.replaceChildren();let e=this.levels.find(e=>e.season===this.season);if(!e)this.codexGrid.append($(`div`,`codex__soon`,`${cn[this.season]}季篇 · 即将开放`));else for(let{term:t}of e.waves)this.codexGrid.append(X0(t,this.codexUnlocked.includes(t.id)))}showEnd(e,t,n,r,i){if(this.endBody.replaceChildren($(`h2`,`end__title`,e?`${cn[this.level.season]}季丰收`:`粮仓失守`),$(`p`,e?`end__verdict end__verdict--won`:`end__verdict end__verdict--lost`,e?`完成 ${this.level.waves.length} 波防守，粮仓守住了`:`害虫闯入农舍，再试一次`),$(`p`,`end__score`,`剩余农舍 ${n} / ${m.farmhouseHp} · 击退害虫 ${t} 只`)),e){let e=$(`div`,`end__stars`);e.append($(`span`,`end__stars-label`,`本季星级`));for(let t=0;t<3;t+=1)e.append($(`i`,t<i?`is-on`:``,`★`));e.setAttribute(`aria-label`,`本季获得 ${i} 星`);let t=$(`div`,`end__badges`);for(let{term:e}of this.level.waves){let n=$(`span`,r.includes(e.id)?`badge-chip`:`badge-chip is-locked`,e.name);t.append(n)}this.endBody.append(e,t)}this.renderEndQuiz(t0(),this.roundQuestions.length===0),this.endBody.append(this.endQuiz);let a=ln.indexOf(this.level.season);this.nextSeasonButton.hidden=!e||ln[a+1]===void 0,this.endModal.hidden=!1}renderEndQuiz(e,t){let n=this.level.waves.map(({term:e})=>e.id),r=r0(e,n);if(this.endQuiz.replaceChildren($(`span`,r===n.length?`seal is-on`:`seal`,`司农学识`),$(`small`,``,`本季已掌握 ${r} / ${n.length} 题`)),t&&r<n.length){let e=$(`button`,`btn btn--tiny`,`补答一题 · 仅记学识`);e.type=`button`,e.addEventListener(`click`,()=>this.openQuiz(!0)),this.endQuiz.append(e)}}get quizOpen(){return!this.quizModal.hidden||this.bossQuiz.open}queueBossQuiz(e){this.handlers.onOpenQuiz(),this.pendingBossName=e}openBossQuiz(e){let t=u0(this.level.season),{correctSlowRate:n,correctSlowSeconds:r,enrageSpeedBoost:i,enrageSeconds:a,enrageSummonCount:o}=y,s=q0(t,`${cn[this.level.season]}季 · ${e}　题中节气 · ${t.term}`,e=>e?`顺天时·破敌阵！Boss ${r} 秒内移速降低 ${Math.round(n*100)}%`:`违农时·Boss 暴怒！召唤 ${o} 只害虫且 ${a} 秒内移速提高 ${Math.round(i*100)}%`,`继续守田`,e=>{this.bossQuiz.close(),this.bossQuiz.replaceChildren(),this.handlers.onBossQuizResult(e),this.handlers.onCloseQuiz()});this.bossQuiz.replaceChildren(s),this.bossQuiz.showModal()}quizCharges(e){let t=Math.min(fv,1+Math.floor(e/2));return Math.max(0,t-this.roundQuestions.length)}openQuiz(e){if(this.quizOpen||!this.state||!e&&(!this.endModal.hidden||this.quizCharges(this.state.wave)<=0))return;this.handlers.onOpenQuiz();let t=l0(this.level.season,this.roundQuestions);e||this.roundQuestions.push(t.id);let n=q0(t,e?`结算补答 · 仅记学识`:`农书锦囊 · ${cn[this.level.season]}季`,(t,n)=>{if(e)return this.renderEndQuiz(n,!1),`${t?`答对了！`:`已记入待复习。`}结算后仅记录学识成长`;if(!t)return`已记入待复习，看看正确答案吧`;let r=this.handlers.onQuizReward(25);if(r===0)return`灵气已满，本次记录学识成长`;let i=this.state?.energy===p.max?`（已达上限 ${p.max}）`:``;return`答对了！农时灵气 ${dv(r)}${i}`},e?`返回结算`:`继续守田`,()=>{this.quizModal.hidden=!0,this.quizBody.replaceChildren(),this.handlers.onCloseQuiz()});this.quizBody.replaceChildren(n),this.quizModal.hidden=!1}showOnboarding(){if(this.level.season===`spring`){try{if(localStorage.getItem(pv)===`done`)return}catch{return}this.startOnboarding()}}startOnboarding(){this.onboardingActive||(this.onboardingActive=!0,this.onboardingStep=0,this.onboardingCell=null,this.handlers.onStartOnboarding(),this.onboarding.hidden=!1,this.renderOnboardingCard())}finishOnboarding(){if(this.onboardingActive){this.onboardingActive=!1,this.onboardingStep=-1,this.onboardingCell=null,this.onboarding.hidden=!0;for(let e of this.onboardingPulses)e.hidden=!0;try{localStorage.setItem(pv,`done`)}catch{}this.handlers.onCloseGuide()}}setOnboardingStep(e){this.onboardingStep!==e&&(this.onboardingStep=e,this.onboardingCell=null,this.renderOnboardingCard())}renderOnboardingCard(){let e=mv[this.onboardingStep];if(!e)return;let t=$(`button`,`btn btn--tiny onboard__skip`,`跳过引导`);t.type=`button`,t.addEventListener(`click`,()=>this.finishOnboarding());let n=$(`button`,`btn btn--primary onboard__next`,e.next);n.type=`button`,n.addEventListener(`click`,()=>{this.onboardingStep>=mv.length-1?this.finishOnboarding():this.setOnboardingStep(this.onboardingStep+1)});let r=$(`div`,`onboard__actions`);r.append(t,n),this.onboardingCard.replaceChildren($(`span`,`onboard__progress`,`${this.onboardingStep+1}/${mv.length}`),$(`p`,`onboard__text`,e.text),r)}updateOnboarding(e){this.onboardingActive&&(this.onboardingStep===1&&e.units.some(e=>e.type===`farmland`)?this.setOnboardingStep(2):this.onboardingStep===2&&e.units.some(e=>e.type===`paddy`)&&this.setOnboardingStep(3),this.onboardingStep!==1&&this.onboardingStep!==2||this.onboardingCell||(this.onboardingCell=this.recommendCell(e,null)),this.syncOnboardingPulses())}recommendCell(e,t){let i=this.onboardingCard.getBoundingClientRect(),a=null,o=1/0;for(let s of this.boardMap.cells){if(d(this.boardMap,s)!==`high`||t&&n(s,t)||e.units.some(e=>n(e.cell,s)))continue;let c=1/0;for(let e of this.boardMap.pathCells)c=Math.min(c,r(s,e));if(c>2)continue;let l=this.handlers.cellScreenPoint(s);if(!l||l.y<i.bottom+40||l.y>window.innerHeight-190)continue;let u=c*10+Math.hypot(l.x-window.innerWidth/2,l.y-window.innerHeight/2)*.001;u<o&&(a=s,o=u)}return a}syncOnboardingPulses(){let e=[],t=(t,n)=>{e.push({x:t.x-n/2,y:t.y-n/2,w:n,h:n,round:!0})},n=(t,n)=>{if(!t)return;let r=t.getBoundingClientRect();e.push({x:r.x-n,y:r.y-n,w:r.width+n*2,h:r.height+n*2,round:!1})};if(this.onboardingStep===0){for(let e of this.lastAnchors?.entrances??[])e&&t(e,76);this.lastAnchors?.farmhouse&&t(this.lastAnchors.farmhouse,92)}else if(this.onboardingStep===1||this.onboardingStep===2){n(this.cardButtons.get(this.onboardingStep===1?`farmland`:`paddy`)??null,6);let e=this.onboardingCell?this.handlers.cellScreenPoint(this.onboardingCell):null;e&&t(e,74)}else this.onboardingStep===3&&(n(this.skills,8),n(this.quizButton,6));this.onboardingPulses.forEach((t,n)=>{let r=e[n];t.hidden=!r,r&&(t.classList.toggle(`is-round`,r.round),t.style.left=`${r.x}px`,t.style.top=`${r.y}px`,t.style.width=`${r.w}px`,t.style.height=`${r.h}px`)})}resetRound(e){this.state=e,this.roundQuestions.length=0,this.pendingBossName=null,this.bossQuiz.close(),this.bossQuiz.replaceChildren(),this.quizBody.replaceChildren(),this.endQuiz.replaceChildren(),this.endBody.replaceChildren(),this.endModal.hidden=!0,this.quizModal.hidden=!0,this.termFlash.hidden=!0,this.bossWarn.hidden=!0,this.unitWheel.hidden=!0,this.codexModal.hidden=!0,this.quickGuide.close()}},yv=document.getElementById(`stage`),bv=document.getElementById(`hud`),xv=document.getElementById(`shell`),Sv=document.getElementById(`app`);if(!yv||!bv||!xv||!Sv)throw Error(`缺少 #stage / #hud / #shell / #app 容器`);var Cv=yv,wv=bv,Tv=xv,Ev=Sv,Dv=Object.values([L,Ie,We,Qe]).sort((e,t)=>ln.indexOf(e.season)-ln.indexOf(t.season)),Ov=new X1,kv=null,Av=Zt(),jv=`岁时守田 · 二十四节气农耕守卫战`;function Mv(e){return e.name===`title`?`#/title`:e.name===`map`?`#/map`:`#/battle/${e.season}`}function Nv(e){if(!e.startsWith(`#`))return null;let t=e.slice(1).replace(/\/+$/,``);if(t===`/title`)return{name:`title`};if(t===`/map`)return{name:`map`};let n=/^\/battle\/(spring|summer|autumn|winter)$/.exec(t);return n?{name:`battle`,season:n[1]}:null}function Pv(e){return e===`spring`||_n().seasons[e].unlocked}function Fv(){let e=Nv(window.location.hash)??{name:`title`};e.name===`battle`&&!Pv(e.season)&&(e={name:`map`});let t=Mv(e);return{route:e,hash:t,normalize:window.location.hash!==t}}var Iv=new ev(Tv,{onStartSeason:e=>Rv({name:`battle`,season:e}),onOpenWorldMap:()=>Rv({name:`map`}),onReturnTitle:()=>Rv({name:`title`})},Ov,Dv),Lv=``;function Rv(e){let t=e.name===`battle`&&!Pv(e.season)?{name:`map`}:e,n=Mv(t);window.location.hash===n?Lv!==n&&zv(t):window.location.hash=n}function zv(e){if(Bv(),e.name===`battle`){let t=Dv.find(t=>t.season===e.season);if(!t){window.history.replaceState(null,``,Mv({name:`map`})),zv({name:`map`});return}Ev.classList.add(`is-battle`),Iv.hide(),document.title=`岁时守田 · ${cn[e.season]}季篇`,Av=Zt(),kv=Gv(t)}else Ev.classList.remove(`is-battle`),Tv.hidden=!1,document.title=e.name===`title`?jv:`岁时守田 · 四季山河图`,e.name===`title`?Iv.showTitle():Iv.showWorldMap();Lv=Mv(e),Vv()}function Bv(){if(!kv)return;let e=kv;kv=null,e.dispose()}function Vv(){Ev.classList.remove(`is-route-entering`),Ev.offsetWidth,Ev.classList.add(`is-route-entering`)}function Hv(){let e=Fv();e.normalize&&window.history.replaceState(null,``,e.hash),e.hash!==Lv&&zv(e.route)}window.addEventListener(`hashchange`,Hv);var Uv=Fv();Uv.normalize&&window.history.replaceState(null,``,Uv.hash),zv(Uv.route);function Wv(){if(!/^https?:$/.test(window.location.protocol)||!(`serviceWorker`in navigator))return;let e=()=>{navigator.serviceWorker.register(`./sw.js`,{scope:`./`}).catch(()=>{})};document.readyState===`complete`?e():window.addEventListener(`load`,e,{once:!0})}Wv();function Gv(e){let t=u(e.map),n=new q1(Cv,t,e.terrain),r=new l1(n.scene,n.camera,t,e.terrain,e),i=t.entrances.map(e=>r.worldOf(e)),a=r.worldOf(t.farmhouse),o=ot(e,t),s=0,l=null,f={kind:`idle`},p=null,h=0;function g(){s===0&&(l=o.speed,bt(o,0)),s+=1}function _(){s!==0&&(--s,s>0||(bt(o,l??1),l=null))}let v=new vv(wv,e,Dv,{onSelectUnit:w,onSpeed:e=>{Ov.unlock(),s||bt(o,e)},onStartWave:e=>{Ov.unlock();let t=i[e??xt(o)[0]],n=Ct(o),r=n[0];r?.kind===`waveStart`&&r.bonus>0&&t&&y.floatText(t.x,t.z,`+${r.bonus} 灵气`,`gain`,1.2),O(n)},onRestart:k,onToggleMute:()=>{Ov.unlock(),Ov.setMuted(!Ov.isMuted()),v.setMuted(Ov.isMuted())},onSell:e=>{let t=o.units.find(t=>t.id===e),n=_t(o,e);t&&n[0]?.kind===`sell`&&y.floatText(t.x,t.z,`+${n[0].refund}`,`gain`),O(n),C({kind:`idle`})},onUpgrade:e=>{O(gt(o,e))},onRally:e=>C({kind:`rally`,unitId:e}),onCloseUnit:()=>C({kind:`idle`}),onSelectSkill:T,onStartSeason:e=>Rv({name:`battle`,season:e}),onReturnMap:()=>Rv({name:`map`}),onOpenQuiz:g,onQuizReward:e=>{let t=Tt(o,e);return t>0&&(Ov.playHeal(),y.floatText(a.x,a.z,`${dv(t)} 灵气`,`gain`,1.3)),t},onBossQuizResult:e=>O(Bt(o,e)),onCloseQuiz:_,onOpenGuide:g,onCloseGuide:_,onStartOnboarding:()=>{g();let e=tt.farmland.levels[0].cost+tt.paddy.levels[0].cost-Math.floor(o.energy);e>0&&Tt(o,e)},cellScreenPoint:e=>r.cellScreenPoint(e),onResetCodex:()=>{Av=$t(),v.setCodex(Av),v.openCodex()}});v.setMuted(Ov.isMuted()),v.setCodex(Av),v.showOnboarding();let y=new f1(n.scene,n.camera,n.renderer.domElement,t,()=>r.pickables(),()=>r.enemyPickables(),{onHover:e=>{p=e,x()},onPick:E}),b={rain:6279408,smoke:0xf0b840,grow:7331978,canal:5227504,wind:0xf5c542,snow:0x9fdcff};function x(){if(f.kind!==`deploy`||!p){y.setGhost(null,null,!1);return}let{type:e}=f,t=pt(o,e,p);y.setGhost(e,p,t,tt[e].levels[0].range)}function S(){let e=f,t=e.kind===`enemy`?{kind:`enemy`,id:e.enemyId}:e.kind===`unit`||e.kind===`rally`?{kind:`unit`,id:e.unitId}:null;sn(t?tn(o,t):null)}function C(e){if(f=e,r.setSelectedEnemy(e.kind===`enemy`?e.enemyId:null),y.setAimRing(null),e.kind===`deploy`)y.setHints(mt(o,e.type));else if(e.kind===`rally`){let n=o.units.find(t=>t.id===e.unitId);y.setHints(n?t.pathCells.filter(e=>vt(o,n,e)):[],0xdf8054)}else if(e.kind===`skill`&&$e[e.id].target===`path`)y.setHints(t.pathCells,0xf7d98b);else if(y.setHints([]),e.kind===`skill`){let t=$e[e.id];t.target===`ground`&&y.setAimRing(t.radius*c,b[t.effect])}x(),S()}function w(e){Ov.unlock(),C(f.kind===`deploy`&&f.type===e?{kind:`idle`}:{kind:`deploy`,type:e})}function T(e){Ov.unlock(),wt(o,e)&&($e[e].target===`global`?(O(Lt(o,e,{x:0,z:0})),C({kind:`idle`})):C(f.kind===`skill`&&f.id===e?{kind:`idle`}:{kind:`skill`,id:e}))}function E(e,t,n){if(Ov.unlock(),f.kind===`skill`){if(!e)return;let n=$e[f.id],i=n.target===`path`?e:t;if(!i)return;let a=Lt(o,f.id,i);if(!a.length){let{x:t,z:i}=r.worldOf(e),a=o.energy<n.cost?`农时灵气不足`:n.target===`path`?`请选择路径格`:`技能尚未就绪`;y.floatText(t,i,a,`pest`);return}O(a),C({kind:`idle`});return}if(f.kind===`rally`){if(!e)return;let{unitId:t}=f,n=o.units.find(e=>e.id===t);if(n&&vt(o,n,e))O(yt(o,n.id,e)),C({kind:`idle`});else{let{x:t,z:n}=r.worldOf(e);y.floatText(t,n,`请选择草棚射程内的路径格`,`pest`)}return}if(f.kind!==`deploy`&&n!==null&&o.enemies.some(e=>e.id===n&&e.hp>0)){C({kind:`enemy`,enemyId:n});return}if(!e){(f.kind===`unit`||f.kind===`enemy`)&&C({kind:`idle`});return}let i=dt(o,e);if(i){C(f.kind===`unit`&&f.unitId===i.id?{kind:`idle`}:{kind:`unit`,unitId:i.id});return}if(f.kind!==`deploy`){C({kind:`idle`});return}let{type:a}=f;if(pt(o,a,e))O(ht(o,a,e)),C({kind:`deploy`,type:a});else{let{x:t,z:n}=r.worldOf(e),i=o.units.length>=m.maxUnits?`部署位已满 ${m.maxUnits}/${m.maxUnits}`:o.energy<tt[a].levels[0].cost?`农时灵气不足`:`此处不可部署`;y.floatText(t,n,i,`pest`)}}function D(e){let t=en(Av,e);t&&(Av=t,Qt(Av),v.setCodex(Av))}function O(t){r.playEffects(t);for(let r of t)switch(r.kind){case`deploy`:case`rally`:Ov.playDeploy();break;case`upgrade`:Ov.playHeal(),y.floatText(r.x,r.z,`Lv.${r.level}`,`gain`,1.2);break;case`sell`:Ov.playSell();break;case`shot`:r.shot===`wheat`?Ov.playWheat():Ov.playWater();break;case`enemyDied`:f.kind===`enemy`&&f.enemyId===r.enemyId&&C({kind:`idle`}),Ov.playKill(),y.floatText(r.x,r.z,`+${r.bounty} 灵气`,`gain`);break;case`enemyLeaked`:{f.kind===`enemy`&&f.enemyId===r.enemyId&&C({kind:`idle`}),Ov.playLeak();let t=e.enemies[r.type]?.tier===`boss`;y.floatText(a.x,a.z,t?`Boss 破防！农舍 -${r.damage}`:`农舍 -${r.damage}`,`pest`,t?1.55:1.05),t&&n.shake(.3,.6);break}case`guardHurt`:Ov.playBite();break;case`heal`:Ov.playHeal(),y.floatText(r.x,r.z,`+${r.amount} 生命`,`gain`,1.15);break;case`skill`:{let{effect:e}=$e[r.skill];e===`rain`||e===`canal`||e===`snow`?Ov.playSkillRain():e===`smoke`||e===`wind`?Ov.playSkillSmoke():e===`grow`||e===`wheel`||e===`star`?Ov.playHeal():Ov.playDeploy();break}case`armorBreak`:y.floatText(r.x,r.z,`碎盾 · 弱点暴露`,`gain`,1.2);break;case`bossAction`:y.floatText(r.x,r.z,r.ability===`freeze`?`冰封`:r.ability===`drought`?`暑旱`:`寒霜护甲`,`pest`);break;case`bossQuizReady`:v.queueBossQuiz(e.enemies[r.type]?.name??r.type);break;case`bossQuizResolved`:r.correct?Ov.playHeal():Ov.playBossWarn(),y.floatText(r.x,r.z,r.correct?`破阵减速`:`暴怒疾行`,r.correct?`gain`:`pest`,1.25);break;case`bossSpawn`:v.flashBossWarning(e.waves[o.wave].term.name,e.enemies[r.type]?.name??r.type),n.shake(.35,.9),Ov.playBossWarn();break;case`waveStart`:{let{term:t}=e.waves[r.index];n.setEnvironment(t),v.flashBanner(r.index),Ov.playWave(),D(t.id);break}case`victory`:vn(e.season,o.farmhouseHp),C({kind:`idle`}),v.setCodex(Av),v.showEnd(!0,o.kills,o.farmhouseHp,Av,gn(o.farmhouseHp)),Ov.playWin();break;case`defeat`:C({kind:`idle`}),v.showEnd(!1,o.kills,o.farmhouseHp,Av,0),Ov.playFail()}}function k(){o=ot(e,t),r.reset(),s=0,l=null,v.resetRound(o),n.setEnvironment(e.waves[0].term,!0),C({kind:`idle`})}function A(t){if(t.repeat||v.quizOpen)return;let n=t.key.toUpperCase();if(n===`ESCAPE`){C({kind:`idle`});return}if(n===` `){if(s)return;t.preventDefault(),bt(o,+(o.speed===0));return}let r=e.skills.find(e=>$e[e].hotkey===n);if(r){T(r);return}let i=et[Number(t.key)-1];i&&w(i)}return window.addEventListener(`keydown`,A),n.setEnvironment(e.waves[0].term,!0),n.onUpdate(e=>{h+=e,O(Yt(o,e)),r.sync(o,e,h),S();let s=f,c=s.kind===`unit`?o.units.find(e=>e.id===s.unitId):void 0;v.render(o,s,{unit:c?n.project(c.x,$h(c.cell.q,c.cell.r,d(t,c.cell)??`high`)+.76,c.z):null,entrances:i.map(({x:e,z:t})=>n.project(e,1.45,t)),farmhouse:n.project(a.x,1.65,a.z)})}),n.start(),{dispose(){window.removeEventListener(`keydown`,A),v.dispose(),sn(null),y.dispose(),r.dispose(),n.dispose(),n.renderer.forceContextLoss(),Cv.replaceChildren(),wv.replaceChildren()}}}