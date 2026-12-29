/* One scroll listener for the whole page. No libraries, no loops, works in every browser. */
{
  window.ready=1;
  /* one steady screen height: the screen with the address bar hidden. the live height jumps while you scroll on a phone */
  const touch9=matchMedia('(pointer:coarse)').matches,rod=document.createElement('i');rod.style.cssText='position:fixed;left:0;top:0;width:0;height:100vh;height:100lvh;visibility:hidden;pointer-events:none';document.body.append(rod);let VH=0,LC=null;const vh9=window.vh9=()=>VH||(VH=rod.offsetHeight||innerHeight);
  /* every visit starts at the top. the browser would otherwise put people back where they last were */
  const toTop=()=>{if(scrollY)scrollTo({top:0,behavior:'instant'})};let begun=0;
  try{history.scrollRestoration='manual';if(location.hash&&location.hash!=='#privacy')history.replaceState(null,'',location.pathname+location.search)}catch(x){}
  toTop();addEventListener('load',()=>{if(!begun)toTop()});
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],R=document.documentElement,js=R.classList.contains('js'),nav=$('.nav'),menu=$('.menu'),op=$('[data-menu]');
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),part=(p,a,b)=>ease(clamp((p-a)/(b-a)));
  const setMenu=on=>{menu.classList.toggle('on',on);menu.inert=!on;op.setAttribute('aria-expanded',on);(on?menu.querySelector('button'):op).focus({preventScroll:true})};
  menu.inert=true;op.onclick=()=>setMenu(true);menu.querySelector('button').onclick=()=>setMenu(false);menu.addEventListener('click',e=>e.target.closest('a')&&setMenu(false));
  /* opening: one word, typed on white, that becomes the big name in the photo.
     waits for the photo and fonts, so it never plays behind a loading screen. any scroll or tap hurries it along.
     plays again whenever the page is closed and opened again, even if the browser or app kept it alive */
  if(js){const wait=t=>new Promise(r=>setTimeout(r,t)),hero=$$('.lay img'),eye=$('.eye'),hurry=['wheel','touchmove','keydown','pointerdown'];let run=0,last=0,away=0,seenEye=0;
    const quick=()=>document.getAnimations().forEach(a=>a.playbackRate=5),still=()=>hurry.forEach(k=>removeEventListener(k,quick));
    const mv=$('.word .mv'),ink=[...$('.word .ink').children],lit=[...$('.word .lit').children],caret=$('.word u'),landP=$('.land picture'),skyP=$('.sky picture'),acts=[$('.veil'),mv,...ink,...lit,caret,landP,skyP,$('.dusk'),$('.low'),$('.glow'),nav,$('.hi h1'),$('.hi .r'),$('.now')];
    const play=()=>{begun=1;toTop();sy=window.softY=0;fitTop();const W=innerWidth,H=top0.clientHeight,b=ink[0].parentNode,f=parseFloat(getComputedStyle(b).fontSize),k=clamp(clamp(W*.13,84,200)/f,.3,.9),bx=b.offsetLeft,by=b.offsetTop,n=ink.length,off=[0,...ink.map(c=>c.offsetLeft+c.offsetWidth)],all=[],go=(e,kf,o)=>{const a=e.animate(kf,{fill:'both',...o});if(W<=820)a.playbackRate=1.7;all.push(a);return a};
      R.classList.remove('done');R.classList.add('go');hurry.forEach(k=>addEventListener(k,quick,{passive:true,once:true}));
      const at=[420,550,635,725,830,925,1010,1095,1195],M=1650,D=1750,O='cubic-bezier(.2,.75,.25,1)',E='cubic-bezier(.6,.02,.12,1)';
      /* typing: the cursor waits, letters land in a natural rhythm, and the word stays centred as it grows */
      const mid=i=>`translate3d(${(W/2-(bx+off[i]/2)*k).toFixed(2)}px,${(H*.485-(by+f*.53)*k).toFixed(2)}px,0) scale(${k.toFixed(5)})`,cx=i=>`translate3d(${(bx+off[i]+(i?f*.075:-f*.009)).toFixed(2)}px,${(f*.09).toFixed(2)}px,0)`;
      const line=g=>{const q=[{transform:g(0),offset:0}];at.forEach((t,i)=>{q.push({transform:g(i),offset:t/M,easing:O});q.push({transform:g(i+1),offset:Math.min(i<n-1?at[i+1]-8:t+240,t+170)/M})});q.push({transform:g(n),offset:1});return q};
      ink.forEach((c,i)=>go(c,[{opacity:0,transform:'translate3d(0,.09em,0)'},{opacity:1,offset:.4},{opacity:1,transform:'none'}],{delay:at[i],duration:320,easing:O}));
      go(caret,line(cx),{duration:M});go(caret,[[0,0],[80,1],[M-330,1],[M-150,0],[M,0]].map(([t,o])=>({opacity:o,offset:t/M})),{duration:M});
      go(mv,line(mid),{duration:M,fill:'backwards'});
      /* one move: the same word grows into the sky */
      go(mv,[{transform:mid(n)},{transform:'translate3d(0,0,0) scale(1)'}],{delay:M,duration:D,easing:E,fill:'forwards'});
      go(acts[0],[{opacity:1},{opacity:0}],{delay:M+260,duration:1050,easing:'cubic-bezier(.45,0,.4,1)'});
      go(skyP,[{transform:'scale(1.1)'},{transform:'none'}],{delay:M,duration:D+500,easing:E});
      go(landP,[{transform:'scale(1.17)'},{transform:'none'}],{delay:M,duration:D+500,easing:E});go(landP,[{opacity:0},{opacity:1}],{delay:M+260,duration:1050,easing:'cubic-bezier(.45,0,.4,1)'});
      /* daylight reaches the letters one after another: dark against the sunrise, then white */
      lit.forEach((c,i)=>go(c,[{opacity:0},{opacity:1}],{delay:M+700+i*42,duration:620,easing:'ease-in-out'}));
      const show=(sel,d,t,y)=>go(sel,[{opacity:0,...(y?{transform:`translate3d(0,${y}px,0)`}:{})},{opacity:1,...(y?{transform:'none'}:{})}],{delay:M+d,duration:t,easing:O});
      show($('.dusk'),700,900);show($('.low'),1100,900);show(nav,1250,900,-18);show($('.glow'),1350,1300);show(acts.at(-3),1300,1000,34);show(acts.at(-2),1420,1000,34);show(acts.at(-1),1540,1000,20);
      const t=document.timeline.currentTime;if(t!==null)all.forEach(k=>k.startTime=t);
      Promise.all(all.map(a=>a.finished)).then(()=>{R.classList.add('landed');still();acts.forEach(e=>e.getAnimations().forEach(a=>all.includes(a)&&a.cancel()));R.classList.add('done')},()=>{})};
    const start=(t,id=++run)=>wait(t).then(()=>requestAnimationFrame(()=>{if(id===run)play()}));
    const typing=()=>['place','town','reply'].some(k=>$('.ask').elements[k].value.trim());
    const again=()=>{const n=performance.now();if(n-last<1200||typing())return;if(R.classList.contains('paged'))leave(1);last=n;still();if(v.open)v.close();if(menu.classList.contains('on'))setMenu(false);
      acts.forEach(e=>e.getAnimations().forEach(a=>a.cancel()));R.classList.remove('go','landed','done');scrollTo({top:0,behavior:'instant'});G=null;step=-1;live3&&live3.wake();show3&&show3.reset();fitTop();ask();start(350)};
    Promise.race([Promise.all([...hero.map(i=>i.decode().catch(()=>{})),document.fonts?document.fonts.ready:0]),wait(2500)]).then(()=>{last=performance.now();start(innerWidth<=820?120:500)});
    /* closed and opened again: the browser brought the page back, the app showed it again, or it slid back into view */
    addEventListener('pageshow',e=>e.persisted&&again());
    eye.addEventListener('animationstart',()=>seenEye?again():seenEye=1);eye.classList.add('on');
    new IntersectionObserver(e=>{if(!e[e.length-1].isIntersecting)away=1;else if(away){away=0;again()}}).observe(eye);
    /* back from another tab or app: a quick look away keeps your place, longer starts again. never while the form has words in it */
    let left=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)left=Date.now();else if(left&&!R.classList.contains('paged')&&Date.now()-left>(scrollY<vh9()*.6?2500:15000))again()})}
  $$('.words').forEach(t=>{const w=t.textContent.trim().split(/\s+/);t.innerHTML=w.map(x=>`<span>${x.replace(/&/g,'&amp;')}</span>`).join(' ')});

  /* middle scene: you move through the photo, it shrinks into a guest's phone, the listing is put right, then it becomes the website */
  const st=$('.stage'),pin=$('.pin'),view=$('.view0'),pic=$('.view0 img'),bars=$$('.ch button');let G=null,step=-1,cap=0,live3=null,show3=null,warm9=null;const phs=$$('.stage .phone'),mlt=document.createElement('i');mlt.className='mlt';pin.append(mlt);
  const FX=.46,at=[.13,.5,.68,.86],cut=[0,.41,.59,.79,1],E9=14,BIG=2.5,vin=$('.vin'),own=$('.own'),txt=$('.stage .tx'),no9=$('.stage .no'),chs=$('.stage .ch'),inky=$('.inky'),slotC=$('.slot canvas'),ownC=$('.own canvas'),grw=$('.grw'),owt=$$('.own>:not(.grw)');
  const measure=()=>{phs.forEach(e=>{e.style.transform=''});const o=pin.getBoundingClientRect(),r=e=>{const b=e.getBoundingClientRect();return[b.left-o.left,b.top-o.top,b.width,b.height]};G={ph:r(phs[0]),W:o.width,H:o.height,len:st.offsetHeight-vh9()*1.35,slot:r($('.slot')),scr:r($('.scr'))};G.base=getComputedStyle(phs[0]).transform;view.style.width=G.W+2*E9+'px';view.style.height=G.H+2*E9+'px';vin.style.width=G.W+'px';vin.style.height=G.H+'px';G.snap=0};
  /* which part of the full photo ends up in the phone */
  const crop=(x,y,w,h)=>{const s=Math.max(w/G.W,h/G.H);return[s,clamp(x+w/2-FX*G.W*s,x+w-G.W*s,x),clamp(y+h/2-.5*G.H*s,y+h-G.H*s,y)]};
  /* the two pictures inside the phone are taken once. after that nothing is redrawn, things only move */
  const snap=()=>{snap9();if(G.snap&&show3)show3.own()},snap9=()=>{const src=live3&&live3.ready?view.querySelector('canvas'):pic;if(src===pic&&!(pic.complete&&pic.naturalWidth))return;G.snap=1;const d2=Math.min(2,devicePixelRatio||1);
    const put=(c,w,h,f)=>{c.width=Math.round(w*d2);c.height=Math.round(h*d2);f(c.getContext('2d'),c.width,c.height)},[x,y,w,h]=G.slot,[s,tx,ty]=crop(x,y,w,h),S=G.scr;
    if(src===pic){const iw=pic.naturalWidth,ih=pic.naturalHeight,cov=(c,W,H,ax,ay)=>{const k=Math.max(W/iw,H/ih);c.drawImage(pic,(W-iw*k)*ax,(H-ih*k)*ay,iw*k,ih*k)};put(slotC,w,h,(c,W,H)=>cov(c,W,H,.46,.4));put(ownC,S[2],S[3],(c,W,H)=>cov(c,W,H,.46,.4));return}
    live3.wake();live3.draw(G.W,G.H,[0,0,G.W,G.H],1.2,1);const k=src.width/G.W;put(slotC,w,h,(c,W,H)=>{c.imageSmoothingQuality='high';c.drawImage(src,(x-tx)/s*k,(y-ty)/s*k,w/s*k,h/s*k,0,0,W,H)});
    live3.draw(G.W,G.H,[0,0,S[2],S[3]],1.36,1);put(ownC,S[2],S[3],(c,W,H)=>c.drawImage(src,0,0,S[2]*k,S[3]*k,0,0,W,H));live3.wake()};
  const scene=()=>{const Y=window.softY??scrollY,p=clamp((Y-st.offsetTop)/G.len),away=part((Y-st.offsetTop-G.len)/vh9(),.05,.078),a=part(p,.27,.44),b=part(p,.7,.81),en=(Y+vh9()-st.offsetTop)/vh9(),[sx,sy9,sw,sh]=G.slot;
    if(!G.snap)snap();
    /* the photo moves away from you. once it is close to size the phone comes in round it, and from there the two move as one */
    const s0=Math.max(G.W/sw,G.H/sh)*1.02,s=Math.exp(Math.log(s0)*(1-a)),mv=(s-1)/(s0-1),cx=mix(sx+sw/2,G.W/2,mv),cy=mix(sy9+sh/2,G.H/2,mv),L=Math.max(0,cx-sw*s/2),T=Math.max(0,cy-sh*s/2),w=Math.min(G.W,cx+sw*s/2)-L,h=Math.min(G.H,cy+sh*s/2)-T,on=a<1;
    const po=a>=1?1:part(s,BIG,1.5),P=G.ph,k=Math.min(s,BIG);
    phs.forEach(e=>{e.style.visibility=po>0?'visible':'hidden';e.style.opacity=po.toFixed(3);e.style.transform=a>=1?'':`translate(${(cx-(sx+sw/2)*k+(P[0]+P[2]/2)*(k-1)).toFixed(2)}px,${(cy-(sy9+sh/2)*k+(P[1]+P[3]/2)*(k-1)).toFixed(2)}px) ${G.base==='none'?'':G.base} scale(${k.toFixed(5)})`});
    view.style.visibility=on?'visible':'hidden';view.style.opacity=part(en,.3,.92).toFixed(3);mlt.style.opacity=(1-part(en,.8,1.08)).toFixed(3);mlt.style.visibility=en<1.09?'visible':'hidden';
    pin.style.opacity=(1-away).toFixed(3);pin.style.visibility=away<1?'visible':'hidden';const P0=G.ph,ix=P0[0]+P0[2]/2,iy=P0[1]+P0[3]/2,ik=clamp((p-.915)/.08),gone=(1-part(p,.885,.93)).toFixed(3);inky.style.visibility=ik>0?'visible':'hidden';inky.style.transform=`translate3d(${ix.toFixed(1)}px,${iy.toFixed(1)}px,0) scale(${(mix(P0[2]*.4,Math.hypot(Math.max(ix,G.W-ix),Math.max(iy,G.H-iy))*1.03,ik*ik*(1.6-.6*ik))/450).toFixed(4)})`;txt.style.opacity=no9.style.opacity=chs.style.opacity=gone;chs.style.visibility=p>.93?'hidden':'';
    own.style.visibility=b>0?'visible':'hidden';own.style.opacity=part(b,0,.12).toFixed(3);
    if(b>0){const S=G.scr,f=part(b,.06,.74),l=mix(sx-S[0],0,f),t=mix(sy9-S[1],0,f),X=mix(sw,S[2],f)/S[2],Z=mix(sh,S[3],f)/S[3],c=Math.max(X,Z),dx=mix(.46,.5,f)*S[2]*(X-c),dy=mix(.62,.5,f)*S[3]*(Z-c);grw.style.transform=`translate(${l.toFixed(2)}px,${t.toFixed(2)}px) scale(${X.toFixed(5)},${Z.toFixed(5)})`;ownC.style.transform=`scale(${(1/X).toFixed(5)},${(1/Z).toFixed(5)}) translate(${dx.toFixed(2)}px,${dy.toFixed(2)}px) scale(${c.toFixed(5)})`;const o=part(b,.66,1).toFixed(3);owt.forEach(e=>e.style.opacity=o)}
    if(on){const e=E9*(1-Math.min(1,a*14)),x=L-e,y=T-e,bw=w+2*e,bh=h+2*e,X=bw/(G.W+2*E9),Z=bh/(G.H+2*E9),[c,tx,ty]=crop(L,T,w,h);
      view.style.transform=`translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${X.toFixed(5)},${Z.toFixed(5)})`;vin.style.transform=`scale(${(1/X).toFixed(5)},${(1/Z).toFixed(5)}) translate(${(tx-x).toFixed(2)}px,${(ty-y).toFixed(2)}px) scale(${c.toFixed(5)})`;
      if(live3&&live3.ready)live3.draw(G.W,G.H,[0,0,G.W,G.H],1.2*part(p,-.06,.27),part(p,.05,.27));else pic.style.transform=`scale(${(1+.1*part(p,0,.27)).toFixed(4)})`}
    const n=p<cut[1]?0:p<cut[2]?1:p<cut[3]?2:3,c=p<.115?1:p<.262?2:p<.32?3:p<.95?4:5;if(c!==cap){cap=c;st.dataset.c=c}
    if(n!==step){step=n;st.dataset.step=n;bars.forEach((x,i)=>i===n?x.setAttribute('aria-current','step'):x.removeAttribute('aria-current'))}
    bars.forEach((x,i)=>x.firstChild.style.transform=`scaleX(${clamp((p-cut[i])/(cut[i+1]-cut[i])).toFixed(3)})`)};
  bars.forEach((x,i)=>x.onclick=()=>scrollTo({top:st.offsetTop+at[i]*G.len}));
  let photo9=()=>{};if(js&&window.livingPhoto){let on9=0;photo9=()=>{if(on9)return;on9=1;try{const sm=innerWidth<=820;live3=livingPhoto(view.querySelector('canvas'),['img/n-photo'+(sm?'-s':'')+'.webp','img/n-sky.webp','img/n-mask.webp'])}catch(x){live3=null}if(live3)live3.load().then(()=>{if(live3.ready){view.classList.add('gl');if(G)G.snap=0;ask()}}).catch(()=>{live3=null})};new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();photo9()}},{rootMargin:'400% 0px'}).observe(st)}
  /* the heavy parts are fetched and warmed up while the page is still, so nothing has to start in the middle of a scroll */
  if(js){let at=0,n9=0;addEventListener('scroll',()=>{at=performance.now()},{passive:true});const t9=setInterval(()=>{if(++n9>240)return clearInterval(t9);if(n9===4||n9===1)rise&&rise.prep&&rise.prep(land.querySelector('img'));if(!R.classList.contains('done')||performance.now()-at<450||document.hidden)return;photo9();if(!show3.asked()){show3.load();return}if(live3&&live3.ready){if(!G)measure();if(!G.snap&&!live.has(st)){snap();return}}if(show3.ready()&&!live.has(wk)){show3.draw();warm9=true;clearInterval(t9)}},250)}

  /* top: fit the name to the horizon in the photo, then move the layers at different speeds */
  const top0=$('.hero'),sky=$('.lay.sky'),land=$('.lay.land'),big=$('.word'),tall=matchMedia('(max-width:820px) and (orientation:portrait)');let mx=0,my=0,tx=0,ty=0,mq=0;
  const fitTop=()=>{LC=null;const I=tall.matches?{w:900,h:1530,hz:.5245,edge:.212,sun:[.513,.507]}:{w:1920,h:1200,hz:.4712,edge:.263,sun:[.4905,.4385]},w=land.offsetWidth,h=land.offsetHeight,s=Math.max(w/I.w,h/I.h),ox=land.offsetLeft+(w-I.w*s)*.4,oy=land.offsetTop+(h-I.h*s)*.55,hz=oy+I.hz*I.h*s,l=ox+I.edge*I.w*s,bar=nav.offsetTop+nav.offsetHeight+16;
    const f=Math.min((top0.clientWidth-nav.offsetLeft-l)/4.42,(hz-bar)/.94);for(const[k,v]of[['f',f],['wx',l-.03*f],['wy',hz-.949*f],['sx',ox+I.sun[0]*I.w*s],['sy',oy+I.sun[1]*I.h*s]])top0.style.setProperty('--'+k,v.toFixed(1)+'px')};
  const dawn=$('.dawn'),nite=document.createElement('i'),sayW=$('.say .wrap');nite.className='nite';if(js)$('.hero').append(nite);const seaC=$('.sea'),front=$('.hi');let far=0,rise=null;if(js){try{rise=window.sunBeams&&sunBeams(seaC)}catch(x){rise=null}if(!rise)seaC.classList.add('no')}
  /* the full stop at the end of the statement grows until it is the next page */
  const fst=document.createElement('i');fst.className='fstop';if(js)$('.say').append(fst);let FS=null;
  const findStop=()=>{const w=$('.say .words'),l=w.lastElementChild,o=sayW.getBoundingClientRect(),m=document.createElement('i'),c=document.createElement('canvas').getContext('2d'),f=getComputedStyle(w);m.style.cssText='display:inline-block;width:0;height:0';l.append(m);const b=m.getBoundingClientRect();m.remove();c.font=`${f.fontWeight} ${f.fontSize} ${f.fontFamily}`;const t=c.measureText('.'),x=b.left-o.left-t.width+(t.actualBoundingBoxRight-t.actualBoundingBoxLeft)/2,r=(t.actualBoundingBoxRight+t.actualBoundingBoxLeft)/2,y=b.bottom-o.top-t.actualBoundingBoxAscent/2,W=innerWidth,H=vh9();return{x:x+o.left,y,r,R:Math.hypot(Math.max(x,W-x),Math.max(y,H-y))*1.02}};
  const layers=()=>{const y=Math.max(0,window.softY??scrollY),n=Math.min(1,innerWidth/760),v=js?y/Math.max(1,(dawn.offsetHeight-vh9())/3.15):0,t=clamp(v/1.4),dn=clamp((v-.94)/.86),gk=part(v,1.25,1.62)*(1-part(v,1.9,2.7)),g=t*t*(3-2*t),z=t*t;far=t;if(js){/* the white goes dark in place, once the words have been read */const k=clamp((v-2.46)/.46),full=k>=1;nite.style.opacity=full?1:0;nite.style.visibility=full?'visible':'hidden';sayW.style.visibility=full?'hidden':'';fst.style.visibility=k>0&&!full?'visible':'hidden';if(k>0&&!full){if(!FS)FS=findStop();fst.style.transform=`translate3d(${FS.x.toFixed(1)}px,${FS.y.toFixed(1)}px,0) scale(${(Math.exp(mix(Math.log(FS.r),Math.log(FS.R),Math.pow(k,.82)))/450).toFixed(5)})`}}
    /* you fly at the sun. the cliff and the name go past you on either side */
    const go=ease(t);
    sky.style.transform=`translate3d(${(mx*8*n).toFixed(2)}px,${(my*5).toFixed(2)}px,0) scale(${(1+go*.42).toFixed(4)})`;
    big.style.transform=`translate3d(${(mx*-6*n).toFixed(2)}px,${(my*-3).toFixed(2)}px,0) scale(${(1+z*2.3+t*.12).toFixed(4)})`;
    land.style.transform=`translate3d(${(mx*-22*n).toFixed(2)}px,${(my*-9).toFixed(2)}px,0) scale(${(1+z*1.35+t*.06).toFixed(4)})`;
    if(js){front.style.transform=`translate3d(0,${(-t*vh9()*.42).toFixed(1)}px,0)`;front.style.opacity=(1-part(t,.05,.3)).toFixed(3);front.style.visibility=t>.31?'hidden':'visible';
      if(rise){const W=top0.clientWidth,H=top0.clientHeight,sx=parseFloat(top0.style.getPropertyValue('--sx'))||W*.49,sy=parseFloat(top0.style.getPropertyValue('--sy'))||H*.43;if(t<=.015){rise.draw(W,H,t,sx,sy,{});return}
        /* places are read once, at rest, and worked out from there. reading them on every frame made the browser lay the page out each time */
        const im=land.querySelector('img');if(!LC||LC.W!==W){const a=land.style.transform,c=big.style.transform;land.style.transform=big.style.transform='none';const o=top0.getBoundingClientRect(),r=im.getBoundingClientRect(),li=[...big.querySelectorAll('.lit i')];LC={W,r:[r.left-o.left,r.top-o.top,r.width,r.height],f:parseFloat(getComputedStyle(li[0]).fontSize),li:li.map(l=>{const v=l.getBoundingClientRect();return[l.textContent,v.left-o.left,v.top-o.top+v.height*.5]})};land.style.transform=a;big.style.transform=c}
        const sw=1+z*2.3+t*.12,sl=1+z*1.35+t*.06,b={left:sx+(LC.r[0]-sx)*sl+mx*-22*n,top:sy+(LC.r[1]-sy)*sl+my*-9,width:LC.r[2]*sl,height:LC.r[3]*sl},q=Math.max(b.width/im.naturalWidth,b.height/im.naturalHeight)||1,iw=im.naturalWidth*q,ih=im.naturalHeight*q,f=LC.f*sw;
        rise.draw(W,H,t,sx,sy,{n:ease(dn),k:gk,key:mx.toFixed(3)+my.toFixed(3),word:1-part(t,.6,.85),f,letters:LC.li.map(([c,x,y])=>[c,sx+(x-sx)*sw+mx*-6*n,sy+(y-sy)*sw+my*-3+f*.255]),img:im,ix:b.left+(b.width-iw)*.4,iy:b.top+(b.height-ih)*.55,iw,ih})}
      else{seaC.style.opacity=part(t,.35,.9).toFixed(3)}}};
  fitTop();
  if(js){const glide=()=>{mx+=(tx-mx)*.075;my+=(ty-my)*.075;layers();mq=Math.abs(tx-mx)+Math.abs(ty-my)>.0015?requestAnimationFrame(glide):0};
    top0.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;tx=e.clientX/innerWidth-.5;ty=e.clientY/vh9()-.5;if(!mq)mq=requestAnimationFrame(glide)},{passive:true})}

  /* today's sunrise and sunset in Shaldon, worked out from the date (NOAA method), and the time there */
  {const rad=Math.PI/180,LA=50.54,LO=-3.505,hm=d=>new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',hour:'numeric',minute:'2-digit',hour12:true}).format(d).replace(/\s/g,'').replace(':','.');
    const sun=d=>{const J=Math.floor(d/864e5+2440587.5-.5)+.5,n=Math.round(J-2451545+.0008+.5-.5),Js=n-LO/360,M=(357.5291+.98560028*Js)%360,C=1.9148*Math.sin(M*rad)+.02*Math.sin(2*M*rad)+.0003*Math.sin(3*M*rad),L=(M+C+282.9372)%360,T=2451545+Js+.0053*Math.sin(M*rad)-.0069*Math.sin(2*L*rad),D=Math.asin(Math.sin(L*rad)*Math.sin(23.44*rad)),w=Math.acos((Math.sin(-.833*rad)-Math.sin(LA*rad)*Math.sin(D))/(Math.cos(LA*rad)*Math.cos(D)))/rad;return[T-w/360,T+w/360].map(j=>new Date((j-2440587.5)*864e5))};
    const s=$('[data-sun]'),t=$('[data-time]'),tick=()=>{const d=new Date(),[a,b]=sun(d),n=sun(new Date(+d+864e5))[0];s.textContent=d<a?'Sunrise today at '+hm(a):d<b?'Sunset today at '+hm(b):'Sunrise tomorrow at '+hm(n);t.textContent="It's "+hm(d)+' here'};tick();setInterval(tick,3e4)}

  const pp=$('.pp'),ppb=$('.ppb');
  /* the websites scene, and the line of typing in the search bar */
  const wk=$('#work');if(js)show3=websiteShow(wk,()=>ask());

  const pq=$('.p2 q');pq.innerHTML=pq.textContent.trim().split(/\s+/).map(x=>`<span>${x}</span>`).join(' ');
  const hph=$('.hph'),hpi=hph.querySelector('picture'),ha=$('.ha'),hb=$('.hb'),hbp=hb.querySelector('p');let cmap=null,hgl=null,HM=null;if(js)try{hgl=window.homeGL&&homeGL($('.map'))}catch(e){hgl=null}if(js&&!hgl&&window.coastMap)cmap=coastMap($('.map'));
  /* the names on the map are real text, so they stay sharp and cost nothing to move */
  const twn=hgl?document.createElement('div'):null,tag9=[];if(hgl){hph.classList.add('gl');twn.className='twn';twn.setAttribute('aria-hidden','true');hgl.towns.forEach(t=>{const e=document.createElement('span');e.textContent=t[0];if(!t[3])e.className='xs';twn.append(e);tag9.push([e,t[1],t[2]])});const e=document.createElement('b');e.textContent='Shaldon';twn.append(e);$('.map').after(twn);
    new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();hgl.load()}},{rootMargin:'350% 0px'}).observe($('.home'));
    /* fetched while you are still reading the first screen, so nothing is unpacked mid scroll */
    const early=setInterval(()=>{if(R.classList.contains('done')){clearInterval(early);(window.requestIdleCallback||setTimeout)(()=>hgl&&hgl.load())}},700)}
  const tiles=$$('.wall figure');
  let lt9='',lw9='',HL=3;
  const homeDraw=(p,w,h)=>{if(hgl&&!hgl.ok){hgl=null;twn.remove();hph.classList.remove('gl')}
    /* sizes are measured once, not on every frame */
    if(!HM){const g=$('.hp2').getBoundingClientRect(),v=$('.wall .me0').getBoundingClientRect();HM=[v.left-g.left,v.top-g.top,v.width,v.height,parseFloat(getComputedStyle($('.wall .me0')).borderTopLeftRadius)||20]}
    const o=part(p,.43,.63),k=part(p,.7,.92);
    if(hgl){const on=hgl.draw(w,h,p,k,HM,HL),c=hgl.at(w,h,p),la=on?part(p,.06,.14)*(1-part(p,.22,.33)):0,sl=on?part(p,.12,.19)*(1-part(p,.37,.43)):0,key=la.toFixed(3)+sl.toFixed(3)+(la||sl?p.toFixed(5):'');
      if(key!==lt9){lt9=key;twn.style.visibility=la||sl?'visible':'hidden';if(la||sl){tag9.forEach(([e,x,y],i)=>{e.style.opacity=clamp(la*2-i*.07).toFixed(2);e.style.transform=`translate3d(${(c.X+x*c.S).toFixed(1)}px,${(c.Y+y*c.S).toFixed(1)}px,0)`});const b=twn.lastChild;b.style.opacity=sl.toFixed(2);b.style.transform=`translate3d(${c.X.toFixed(1)}px,${c.Y.toFixed(1)}px,0)`}}}
    else{if(cmap&&o<1)cmap.draw(w,h,p*1.2);const R=Math.hypot(w,h)/2,[x,y,vw,vh]=HM;hph.style.visibility=o>0?'visible':'hidden';hph.style.clipPath=o<1?`circle(${(R*Math.pow(o,1.7)).toFixed(1)}px at 50% 50%)`:k>0?`inset(${(y*k).toFixed(1)}px ${((w-x-vw)*k).toFixed(1)}px ${((h-y-vh)*k).toFixed(1)}px ${(x*k).toFixed(1)}px round ${(k*HM[4]).toFixed(1)}px)`:'none';
      const sc=mix(1.32-.3*part(p,.42,.7),Math.max(vw/w,vh/h)*1.04,k);hpi.style.transform=`translate3d(${((x+vw/2-w/2)*k).toFixed(1)}px,${((y+vh/2-h/2)*k).toFixed(1)}px,0) scale(${sc.toFixed(4)})`;wallB.style.opacity=o>=1?1:0}
    /* only touch what is moving */
    const wk9=p<.32?'a'+p.toFixed(4):p>.68?'b'+p.toFixed(4):'m';if(wk9===lw9)return;lw9=wk9;
    const a=part(p,-.1,-.02)*(1-part(p,.17,.25));ha.style.opacity=a.toFixed(3);ha.style.visibility=a>0?'visible':'hidden';ha.style.transform=`translate3d(0,${((1-part(p,-.1,-.01))*50-part(p,.17,.26)*60).toFixed(1)}px,0)`;
    tiles.forEach((f,i)=>{const e=part(p,.72+i*.035,.92+i*.025),d=w<=820?[0,7]:[[0,34],[0,46],[26,0]][i%3];f.style.visibility=e>0?'visible':'hidden';if(e>0){f.style.opacity=clamp(e*1.6).toFixed(3);f.style.transform=`translate3d(${((1-e)*d[0]).toFixed(2)}vw,${((1-e)*d[1]).toFixed(2)}vh,0) scale(${(.94+.06*e).toFixed(3)})`}});
    const b=part(p,.8,.93);hb.style.visibility=b>0?'visible':'hidden';hb.firstElementChild.style.transform=`translate3d(0,${((1-b)*60).toFixed(1)}px,0)`;hb.firstElementChild.style.opacity=b.toFixed(3);const c=part(p,.86,.98);hbp.style.opacity=c.toFixed(3);hbp.style.transform=`translate3d(0,${((1-c)*40).toFixed(1)}px,0)`};
  const wallB=$('.wallb');
  if(js)$$('h2[data-up]:not([data-rise])').forEach(e=>{let n=0;const walk=k=>{[...k.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return}const o=document.createElement('span'),i=document.createElement('span');o.className='mw';i.textContent=w;i.style.setProperty('--n',n++);o.append(i);f.append(o)});c.replaceWith(f)}else walk(c)})};walk(e);e.classList.add('spl')});
  /* prices: reels for the numbers, and a deck that is dealt and turned over as you scroll */
  const deal=$('.deal'),cards=$$('.pc'),big3=matchMedia('(min-width:901px) and (min-height:700px)'),wide=matchMedia('(min-width:901px)');let D=null,tilt=cards.map(()=>[0,0]);
  if(js){$$('.am>i').forEach(c=>{const v=c.textContent;if(!/\d/.test(v))return;const n=+v,t=n+10;c.className='rl';c.innerHTML=`<u>${v}</u><s style="right:0">${Array.from({length:t+1},(_,k)=>`<em>${k%10}</em>`).join('')}</s>`;c.dataset.t=t});
    cards.forEach((c,i)=>{c.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const b=c.getBoundingClientRect();tilt[i]=[(e.clientX-b.left)/b.width-.5,(e.clientY-b.top)/b.height-.5];ask()},{passive:true});c.addEventListener('pointerleave',()=>{tilt[i]=[0,0];ask()})})}
  const reel=(c,on)=>{if(c.on===on)return;c.on=on;c.querySelectorAll('.rl').forEach(x=>x.querySelector('s').style.transform=on?`translate3d(0,${-x.dataset.t*1.06}em,0)`:'none')};
  const flipOut=t=>1-Math.pow(1-t,3);
  const dealing=(top,h)=>{if(!D){const q=$('.pcs').getBoundingClientRect(),m=q.left+q.width/2;D={len:deal.offsetHeight-h,dx:cards.map(c=>{let x=c.offsetLeft+c.offsetWidth/2,o=c.offsetParent;const l=o.getBoundingClientRect().left;return m-(l+x)}),pad:nav.offsetLeft+4}}
    if(!big3.matches){pp.style.visibility='';$('.ph2').style.opacity='';$('.ph2').style.transform='';cards.forEach((c,i)=>{const b=c.getBoundingClientRect(),f=c.firstElementChild,w=wide.matches,a=part((h-b.top)/h,.02+(w?i*.08:0),.5+(w?i*.08:0));if(w){c.style.transform=`translate3d(0,${((1-a)*90).toFixed(1)}px,0) rotateY(${(-180*(1-a)).toFixed(2)}deg)`;f.style.transform=''}else{c.style.transform=f.style.transform=''}c.style.setProperty('--s',a.toFixed(3));reel(c,a>.45)});return}
    const p=clamp(-top/D.len);{const hid=top>h*.42;pp.style.visibility=hid?'hidden':'visible';ppb.style.opacity=(1-clamp(top/(h*.12))).toFixed(3)}
    const nd=part(p,0,.09);$('.ph2').style.opacity=nd.toFixed(3);const hd=part(p,.06,.3);$('.ph2').style.transform=`translate3d(0,${((1-hd)*h*.27).toFixed(1)}px,0)`;
    cards.forEach((c,i)=>{const o=[1,0,2][i],up=part(p,.1,.34),d=part(p,.36+o*.07,.6+o*.07),arc=Math.sin(d*Math.PI),j=i-1,[tx,ty]=tilt[i];
      const x=(1-d)*(D.dx[i]+j*7),y=(1-up)*h*.86+(1-d)*(-j*5-6)-arc*46,z=(1-d)*(i===1?26:12-Math.abs(j)*9)+arc*190,ry=180*(1-d)*(i===2?-1:1)+tx*9*d,rz=(1-d)*j*4+(1-up)*(j*10-8);
      c.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateX(${((1-up)*28-ty*7*d).toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;c.style.setProperty('--s',part(p,.62+i*.05,.92+i*.03).toFixed(3));reel(c,d>.55)})};

  /* the last page: the name is cut out of the page, and you travel through the first letter of it */
  const gate=$('.gate'),endS=$('.end');let gx=null,gT=-1;
  const gateDraw=(top,h)=>{const t=clamp((h*.09-top)/(innerWidth>820?h*1.22:h*.98));const gv=part((h*.32-top)/h,0,.24),gk=t+gv*9;if(gk===gT&&gx)return;gT=gk;gate.style.visibility=t>=1?'hidden':'visible';if(t>=1)return;
    const w=gate.clientWidth,H=gate.clientHeight,d=Math.min(devicePixelRatio||1,1.5),pw=Math.round(w*d),ph=Math.round(H*d),c=gate.getContext('2d'),TX='Ringgaard',FN='Newsreader, Georgia, serif';if(gate.width!==pw||gate.height!==ph){gate.width=pw;gate.height=ph;gx=null}
    if(!gx){c.setTransform(1,0,0,1,0,0);c.font=`500 100px ${FN}`;const F=Math.min(w*.87/(c.measureText(TX).width/100-.045*8),H*.6);c.font=`500 ${F}px ${FN}`;let x=0;const at=[...TX].map(l=>{const v=x;x+=c.measureText(l).width-F*.045;return v}),W=x+F*.045;
      /* find the left upright of the R, so the way through is always inside the letter */
      const m=document.createElement('canvas');m.width=300;m.height=300;const q=m.getContext('2d',{willReadFrequently:true});q.font=`500 300px ${FN}`;q.fillText('R',0,250);const row=q.getImageData(0,250-150,300,1).data;let a=-1,b=-1;for(let i=0;i<300;i++){if(row[i*4+3]>128){if(a<0)a=i}else if(a>=0){b=i;break}}
      gx={F,at,W,fx:(a+b)/600*F,fy:-.5*F*.33*2+F*.0,sw:(b-a)/300*F}}
    const {F,at,W,fx,sw}=gx,fy=-F*.17,S=Math.max(w/sw,H/(F*.2))*1.5,e=Math.pow(t,1.35),s=Math.exp(Math.log(S)*e),m=part(t,.04,.62),bx=(w-W)/2+fx,by=vh9()*.5+F*.2+fy,X=mix(bx,w/2,m),Y=mix(by,vh9()/2,m);
    c.setTransform(d,0,0,d,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,w,H);c.fillStyle='#d5e4e7';c.fillRect(0,0,w,H);c.globalCompositeOperation='destination-out';c.globalAlpha=gv;c.setTransform(d*s,0,0,d*s,X*d,Y*d);c.font=`500 ${F}px ${FN}`;[...TX].forEach((l,i)=>{const lx=X+(at[i]-fx)*s;if(lx<w&&lx+F*s*.9>0)c.fillText(l,at[i]-fx,-fy)});c.globalAlpha=1;
    gate.style.opacity=(1-part(t,.3,.58)).toFixed(3)};
  let pgNow='';
  const hex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),soaks=js?[['.chk','#prices','#ffffff','#0c1213'],['.abs','#questions','#0d323c','#d5e4e7']].map(([a,b,x,y])=>{const A=$(a),B=$(b);return{A,B,aw:A.querySelector('.wrap'),nb:a==='.chk',bw:[...B.children].slice(0,b==='.sv'?2:9),x:hex(x),y:hex(y),l:-1}}):[];
  soaks.forEach((o,i)=>{const s=document.createElement('i');s.className=i?'fsun':'fsun dk';o.B.prepend(s);o.sun=s;o.hx=`rgb(${o.x})`;o.hy=`rgb(${o.y})`});
  const soak=(h,dy)=>soaks.forEach(o=>{const t=clamp((h*.8-(o.tp+dy))/(h*.46));if(t===o.l)return;o.l=t;
    if(o.sun){/* a pale sun comes up from below and becomes the next page */const W=innerWidth,H=h,e=t*t*(1.7-.7*t),cy=mix(H*1.16,H*1.02,e),r=Math.hypot(W/2,cy)*1.03*e;o.sun.style.visibility=t>0&&t<1?'visible':'hidden';o.sun.style.transform=`translate3d(${W/2}px,${cy.toFixed(1)}px,0) scale(${(r/450).toFixed(4)})`;o.B.style.backgroundColor=t<1?o.hx:o.hy;o.A.style.backgroundColor=t<1?'':o.hy;o.aw.style.opacity=(1-part(t,.1,.5)).toFixed(3);o.bw.forEach(e=>e.style.opacity=part(t,.62,.95).toFixed(3));return}
    const m=ease(t),c=`rgb(${o.x.map((v,i)=>Math.round(mix(v,o.y[i],m))).join()})`;o.B.style.backgroundColor=c;o.A.style.backgroundColor=o.nb&&t<=0?'':c;o.aw.style.opacity=(1-part(t,0,.5)).toFixed(3);if(!o.nb)o.bw.forEach(e=>e.style.opacity=part(t,.45,1).toFixed(3))});
  const secs=$$('main>[id]'),links=$$('.nav li a'),live=new Set(),fx=$$('[data-p]');let q=0,sy=scrollY,lt0=0;window.softY=sy;
  /* if this machine can't keep up, everything is drawn a little less finely. it is worked out from real frames while you scroll */
  window.Q9=1;let fr=[],tick9=0,ly9=0,wl='';const rate=ms=>{if(ms>110){fr=[];return}fr.push(ms);if(fr.length<20)return;const m=fr.sort((a,b)=>a-b)[12];fr=[];if(m>21&&window.Q9>.5){window.Q9=Math.max(.5,window.Q9*.78);live3&&live3.wake();rise&&rise.wake()}};
  const draw=now=>{q=0;const y=scrollY,h=vh9(),gap=y-sy;now=now||performance.now();if(y!==ly9){ly9=y;rate(now-lt0)}
    /* look first, then move. mixing the two makes the browser lay the page out again and again */
    const RC=new Map();if(js){live.forEach(e=>RC.set(e,e.getBoundingClientRect()));soaks.forEach(o=>o.tp=o.B.getBoundingClientRect().top)}const dtop=js&&live.has(pp)?deal.getBoundingClientRect().top:0;const dt=Math.min(50,Math.max(8,now-lt0));lt0=now;
    if(!js||touch9||Math.abs(gap)<.4||Math.abs(gap)>h*2.5)sy=y;else{sy+=gap*(1-Math.exp(-dt/20));ask()}window.softY=sy;const dy=y-sy;
    if(js){if(!G)measure();if(live.has(st)||step<0)scene();if(live.has(top0))layers();if(live.has(wk)&&(y>st.offsetTop+G.len-h*.12||warm9!==show3.ready())){warm9=show3.ready();show3.draw()}if(live.has(pp))dealing(dtop+dy,h);soak(h,dy)}
    nav.classList.toggle('solid',R.classList.contains('paged')||(js?y>(dawn.offsetHeight-h)*.29:y>h*.22));
    if(!(tick9++%6)||Math.abs(gap)<1){let cur='';for(const s of secs)if(s.getBoundingClientRect().top<h*.45)cur=s.id;if(R.classList.contains('paged'))cur=pgNow;links.forEach(x=>x.hash==='#'+cur?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current'))}
    if(!js)return;
    for(const e of live){const k=e.dataset.p;if(!k)continue;const r0=RC.get(e)||e.getBoundingClientRect(),r={top:r0.top+dy,height:r0.height,width:r0.width};
      if(k==='words'){/* each word comes out of the last of the light, gold first, then ink */const n=clamp((sy/Math.max(1,(dawn.offsetHeight-h)/3.15)-1.44)/.94)*(e.children.length+5);if(n.toFixed(3)===wl)continue;wl=n.toFixed(3);[...e.children].forEach((s,i)=>{const a=clamp((n-i)/1.6),b=clamp((n-i-1)/5);s.style.opacity=a.toFixed(2);s.style.color=`rgb(${Math.round(mix(226,12,b))},${Math.round(mix(142,18,b))},${Math.round(mix(44,19,b))})`;s.style.transform=a<1?`translateY(${((1-a)*.22).toFixed(3)}em)`:''})}
      else if(k==='wave'){}
      else if(k==='gap'){const o=part(h-r.top,h*.12,h*.56),t=clamp((h-r.top)/(h+r.height));e.style.setProperty('--o',o.toFixed(3));e.style.setProperty('--p',t.toFixed(3));e.classList.toggle('full',t>.5);if(e.contains(pq)){const n=clamp((t-.28)/.3)*pq.children.length;[...pq.children].forEach((s,i)=>s.style.opacity=clamp(n-i,.2,1).toFixed(2))}}
      else if(k==='gate')gateDraw(r.top,h);
      else if(k==='home'){HL=(r.height-h)/h;homeDraw(clamp(-r.top/(r.height-h),-.3,1),r.width,h)}
      else{const g=k==='par'&&e.closest('.end'),q=g?g.getBoundingClientRect():r0;e.style.setProperty('--p',clamp((h-q.top-dy)/(h+q.height)).toFixed(3))}}};
  const ask=()=>{if(!q)q=requestAnimationFrame(draw)};window.askDraw=ask;
  const seen=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?live.add(e.target):live.delete(e.target));ask()},{rootMargin:'12% 0px'});[...fx,st,top0,wk].forEach(e=>seen.observe(e));
  addEventListener('visibilitychange',()=>{if(document.hidden)return;live3&&live3.wake();rise&&rise.wake();cmap&&cmap.wake();hgl&&hgl.wake();ask()});addEventListener('scroll',ask,{passive:true});let rw=innerWidth,rh=innerHeight;addEventListener('resize',()=>{/* a phone's address bar sliding away is not a new size */if(touch9&&innerWidth===rw&&Math.abs(innerHeight-rh)<180){ask();return}rw=innerWidth;rh=innerHeight;VH=0;LC=null;HM=null;lw9=lt9='';hgl&&hgl.wake();G=null;FS=null;step=-1;show3&&show3.reset();D=null;gx=null;gT=-1;fitTop();ask()});document.fonts&&document.fonts.ready.then(()=>{G=null;FS=null;step=-1;D=null;gx=null;gT=-1;ask()});draw();
  if(js){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.classList.add('in')}}),{rootMargin:'0px 0px -9%'});$$('[data-up],.qs details').forEach(e=>io.observe(e));
    const wi=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){wi.unobserve(e.target);e.target.classList.add('in');const w=e.target.closest('.wk');if(w)w.classList.add('in')}}),{rootMargin:'0px 0px -16%'});$$('.wipe').forEach(e=>wi.observe(e))}

  /* demo sites open over the page, at laptop or phone width */
  const v=$('.view'),f=v.querySelector('iframe'),t=v.querySelector('b');let from,wasAt=0;
  /* swapped in place, so opening a demo never adds a step to the Back button */
  const put9=x=>{try{f.contentWindow.location.replace(x==='about:blank'?x:new URL(x,document.baseURI).href)}catch(e){x==='about:blank'?f.removeAttribute('src'):f.src=x}};
  const open=b=>{from=b;wasAt=scrollY;put9(b.dataset.demo);f.title=t.textContent=b.dataset.name;v.classList.remove('slim');v.showModal();R.style.overflow='hidden'};
  $$('[data-demo]').forEach(b=>b.addEventListener('click',()=>open(b)));
  v.querySelector('[data-close]').onclick=()=>v.close();v.addEventListener('close',()=>{put9('about:blank');R.style.overflow=R.classList.contains('paged')?'hidden':'';from&&from.focus({preventScroll:true});/* stay where they were: some browsers jump to the top here */const back=()=>{if(R.classList.contains('landed')&&Math.abs(scrollY-wasAt)>2)scrollTo({top:wasAt,behavior:'instant'})};back();requestAnimationFrame(back);setTimeout(back,80)});
  v.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{v.classList.toggle('slim',b.dataset.w==='phone');v.querySelectorAll('[data-w]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  addEventListener('keydown',e=>e.key==='Escape'&&menu.classList.contains('on')&&setMenu(false));

  /* one minute check */
  const box=$('.quiz'),Q=[...box.querySelectorAll('li')].map(l=>({q:l.querySelector('b').textContent,h:l.dataset.t,f:l.querySelector('p').textContent}));let i=0,no=[];
  const el=(k,c,x)=>{const e=document.createElement(k);if(c)e.className=c;if(x)e.textContent=x;return e},btn=(x,c,fn)=>{const b=el('button',c,x);b.type='button';b.onclick=fn;return b};
  const show=focus=>{const n=el('div','qz');
    if(i<Q.length){const g=el('div','qp');Q.forEach((_,k)=>g.append(el('span',k<i?'d':k===i?'c':'')));const h=el('p','ser qq',Q[i].q);h.tabIndex=-1;
      const a=el('div','bs');[['Yes',0],['No',1],['Not sure',1]].forEach(([x,bad])=>a.append(btn(x,'btn l',()=>{if(bad)no.push(i);i++;show(1)})));
      n.append(g,el('p','qn','Question '+(i+1)+' of '+Q.length),h,a);if(i)n.append(btn('Go back','bk',()=>{i--;no=no.filter(k=>k!==i);show(1)}))}
    else{const h=el('p','ser qq',no.length?(no.length===1?'One thing to look at':no.length+' things to look at'):"You're in good shape");h.tabIndex=-1;n.append(h);
      if(no.length){const o=el('ol','fx2');no.forEach(k=>{const l=el('li');l.append(el('b','',Q[k].h),el('p','',Q[k].f));o.append(l)});n.append(o)}else n.append(el('p','qn',"Everything you checked is right. If you'd like a second pair of eyes on the rest, ask for the free check."));
      const a=el('div','bs'),m=el('a','btn',no.length?'Ask us to look':'Get a free check');m.href='#contact';m.onclick=()=>{setAsk('');note.value=no.length?'I did the five questions. To look at: '+no.map(k=>Q[k].h.toLowerCase()).join(', ')+'.':''};a.append(m,btn('Start again','btn l',()=>{i=0;no=[];show(1)}));n.append(a)}
    box.replaceChildren(n);if(focus)n.querySelector('.qq').focus({preventScroll:true})};

  /* contact: writes the email for them, sends nothing */
  const form=$('.ask'),note=form.elements.note,re=form.querySelector('.re');let about='';
  const setAsk=x=>{about=x;re.hidden=!x;re.textContent=x?"You're asking about "+x+'.':'';if(x)note.value=''};
  const msg=()=>{const d=form.elements,who=(d.place.value.trim()||'my business')+(d.town.value.trim()?' in '+d.town.value.trim():'');return 'Hi Oliver,\n\n'+(about?"I'd like to ask about "+about+', for '+who+'.':'Please could you do a free check for '+who+'?')+'\n'+(note.value.trim()?'\n'+note.value.trim()+'\n':'')+(form.elements.reply.value.trim()?'\nYou can reach me on '+form.elements.reply.value.trim()+'\n':'')+'\nThanks'};
  $$('a[href="#contact"]').forEach(a=>a.addEventListener('click',()=>setAsk(a.dataset.ask||'')));
  show();
  /* on the live site the form sends itself: an email to Oliver, and a buzz on his phone with no personal details in it.
     in the preview there is nowhere to send it from, so it opens the visitor's own email instead */
  const LIVE=document.querySelector('meta[name="ringgaard-form"]')?.content?.split('|'),sendB=form.querySelector('[data-send]'),how=form.querySelector('[data-how]'),nt=form.querySelector('.nt'),mail=()=>{nt.hidden=false;location.href='mailto:oliverrowbury@gmail.com?subject='+encodeURIComponent((about?'A question from ':'Free check: ')+(form.elements.place.value.trim()||'my business'))+'&body='+encodeURIComponent(msg())};
  if(LIVE){sendB.textContent='Send to Oliver';how.textContent='This goes straight to Oliver. He only uses it to reply to you.'}
  const er9=form.querySelector('.err'),bad9=(x,f)=>{er9.textContent=x;er9.hidden=!x;[form.elements.place,form.elements.reply].forEach(i=>i.toggleAttribute('aria-invalid',i===f));if(f)f.focus()};form.noValidate=true;form.addEventListener('input',()=>er9.hidden||bad9(''));
  form.addEventListener('submit',async e=>{e.preventDefault();if(sendB.getAttribute('aria-busy'))return;const d=form.elements,r9=d.reply.value.trim();
    if(!d.place.value.trim())return bad9('Please add the name of your place.',d.place);if(!(/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(r9)||(r9.replace(/\D/g,'').length>=10&&/^[\d\s()+-]+$/.test(r9))))return bad9('Please add an email address or a full phone number, so Oliver can reply.',d.reply);
    bad9('');if(!LIVE)return mail();if(d.web.value)return;sendB.setAttribute('aria-busy','true');sendB.textContent='Sending';nt.hidden=true;
    const who=d.reply.value.trim(),body={_subject:(about?'Question from ':'Free check: ')+d.place.value.trim(),_template:'table',_captcha:'false',Business:d.place.value.trim(),Town:d.town.value.trim(),'Reply to':who,About:about||'Free check',Notes:note.value.trim()||'None'};if(who.includes('@'))body._replyto=who;
    /* Netlify takes its data-netlify mark off the form once it is really listening, so only trust it then. FormSubmit is the backup */
    const viaN=async()=>{if(form.hasAttribute('data-netlify')||!d['form-name'])return false;try{d.subject.value=body._subject;d.email.value=who.includes('@')?who:'';d.about.value=body.About;const q=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)).toString(),signal:AbortSignal.timeout?.(12000)});return q.ok}catch(x){return false}};
    try{if(!await viaN()){const c=new AbortController(),k=setTimeout(()=>c.abort(),9000),q=await fetch('https://formsubmit.co/ajax/'+LIVE[0],{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body),signal:c.signal});clearTimeout(k);const a=await q.json();if(!q.ok||String(a.success)!=='true')throw 0}
      LIVE[1]&&fetch('https://ntfy.sh/'+LIVE[1],{method:'POST',body:'Someone filled in the form on the Ringgaard website. The details are in your email.',headers:{Title:'New enquiry',Priority:'high',Tags:'wave'},keepalive:true}).catch(()=>{});
      const o=form.querySelector('.done2');o.hidden=false;o.focus({preventScroll:true});['place','town','reply','note'].forEach(k=>d[k].value='')}
    catch(x){nt.textContent="That didn't send. Your email will open instead, or copy the message and send it to oliverrowbury@gmail.com.";mail()}
    sendB.removeAttribute('aria-busy');sendB.textContent='Send to Oliver'});
  $$('[data-copy]').forEach(b=>b.onclick=()=>{const was=b.textContent,d=x=>{b.textContent=x;setTimeout(()=>b.textContent=was,1800)},tx=b.dataset.copy==='msg'?msg():b.dataset.copy;navigator.clipboard?navigator.clipboard.writeText(tx).then(()=>d('Copied'),()=>d('Could not copy')):d('Could not copy')});

  /* the menu and buttons open a simple page of their own. the scrolling story underneath stays exactly where it was */
  const pgs=$('.pgs'),pgA=$$('.page9'),home9=form.parentNode,after9=form.nextSibling,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fade=(e,k,ms)=>calm||!e.animate?Promise.resolve():e.animate(k,{duration:ms,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'}).finished.catch(()=>{});let gone=0,back9=null;
  const enter=id=>{const a=pgA.find(x=>x.dataset.pg===id);if(!a)return;gone++;const was=R.classList.contains('paged');if(!was)back9=document.activeElement;pgNow=id;pgA.forEach(x=>x.hidden=x!==a);pgs.getAnimations().forEach(x=>x.cancel());pgs.hidden=false;pgs.scrollTop=0;R.classList.add('paged');R.style.overflow='hidden';
    if(id==='contact'){form.classList.add('in');$('.slot9').append(form)}else if(form.parentNode!==home9)home9.insertBefore(form,after9);
    ask();draw();if(!was)fade(pgs,[{opacity:0},{opacity:1}],320);fade(a,[{opacity:0,transform:'translate3d(0,22px,0)'},{opacity:1,transform:'none'}],560).then(()=>a.getAnimations().forEach(x=>x.cancel()));a.querySelector('h1').focus({preventScroll:true})};
  const leave=now=>{if(!R.classList.contains('paged'))return;const g=++gone;R.classList.remove('paged');R.style.overflow='';pgNow='';if(form.parentNode!==home9)home9.insertBefore(form,after9);const end=()=>{if(g===gone){pgs.hidden=true;pgs.getAnimations().forEach(x=>x.cancel())}};ask();if(now)end();else fade(pgs,[{opacity:1},{opacity:0}],260).then(end);if(back9&&back9.isConnected&&back9.offsetParent)back9.focus({preventScroll:true})};
  const top9=()=>{leave();scrollTo({top:0,behavior:'instant'})};
  document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(e.target.closest('[data-home]')||(a&&a.hash==='#top')){e.preventDefault();if(R.classList.contains('paged'))try{history.pushState({},'',location.pathname+location.search)}catch(x){}top9();return}
    if(!a||a.hash==='#privacy')return;const id=a.hash.slice(1);if(!pgA.some(x=>x.dataset.pg===id))return;e.preventDefault();if(id===pgNow){pgs.scrollTo({top:0,behavior:'smooth'});return}try{history.pushState({pg:id},'','#'+id)}catch(x){}enter(id)});
  addEventListener('popstate',e=>{const id=e.state&&e.state.pg;id?enter(id):leave()});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&R.classList.contains('paged')&&!v.open&&!$('.pv').open&&!menu.classList.contains('on')){try{history.pushState({},'',location.pathname+location.search)}catch(x){}leave()}});
}
