/* the websites scene. it is driven by motion.js and does nothing when the page is still */
{
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),part=(p,a,b)=>ease(clamp((p-a)/(b-a))),PI=Math.PI;
  window.websiteShow=(sec,ask)=>{
    const $=s=>sec.querySelector(s),cv=$('canvas'),fake=$('.fake'),fi=fake.firstChild,wd=[...sec.querySelectorAll('.wd')],fg=[...sec.querySelectorAll('.fg')],nm=wd.map(w=>w.querySelector('.nm')),in0=$('.in0'),shots=[innerWidth<=900?'own-m':'own','marram','lintel','nightboat','search'].map(k=>`img/s-${k}.webp`),dv=[$('.dvm'),$('.dvf'),$('.dvs')],sk=$('.seek'),isl=$('.isl'),sh=dv.map(e=>{const i=document.createElement('i');i.className='sht';e.prepend(i);return i}),kc=[...sk.querySelectorAll('i')],kb=sk.querySelector('em');let kn=-1,db='';
    /* each site sits inside a round window that opens from behind the phone. the window grows, the picture stays still */
    const wo=wd.map(w=>{const o=document.createElement('div'),v=document.createElement('div');o.className='wo';v.className='wv';w.before(o);o.append(v);v.append(w);return o});
    let ph=null,G=null,k=-1,mx=0,my=0,tx=0,ty=0,mq=0,fs=-1;sec.classList.add('on','flat');
    /* each site arrives while the phone is turning */
    const IN=[[.155,.265],[.45,.565],[.75,.865]],T=[0,.115,.235,.395,.545,.695,.845,1],TINT=[[1,.82,.62],[.78,.84,1],[1,.62,.4]];
    const turn=[-1.05,-.62,.34,-.32,-2*PI+.34,-2*PI-.32,-4*PI+.34,-4*PI-.16];
    const at=(p,v)=>{let i=0;while(i<T.length-2&&p>T[i+1])i++;const t=clamp((p-T[i])/(T[i+1]-T[i]));return mix(v[i],v[i+1],i===2||i===4||i===6?t:ease(t))};
    const measure=()=>{const o=$('.spin');G={W:o.clientWidth,H:o.clientHeight,len:sec.offsetHeight-o.clientHeight};G.sm=G.W<=820;G.cw=Math.min(G.W,Math.round(G.H*1.25));cv.style.width=G.cw+'px';G.u=G.len/5.95;
      /* where the phone in the scene before stands, so this one can take over from the same spot */
      const a=document.querySelector('.stage .phone:not(.top)').getBoundingClientRect(),b=document.querySelector('.stage .pin').getBoundingClientRect();G.p0={x:(a.left+a.width/2-b.left-G.W/2)/G.H*4,y:(G.H/2-(a.top+a.height/2-b.top))/G.H*4-.028,z:a.height/G.H*4/3.38*1.018};G.sk=sk.offsetHeight;wo.forEach(o=>{o.firstChild.style.width=G.W+'px';o.firstChild.style.height=G.H+'px'})};
    const draw=()=>{if(!G)measure();const {W,H,sm}=G,Y=window.softY??scrollY,P=(Y-sec.offsetTop)/G.u,t0=part(P,.35,1.2),p=P<1.2?.115*t0:clamp(.115+(P-1.2)/4.2),d=clamp((P-4.93)/1.02);
      const a=IN.map(([x,y])=>part(p,x,y));
      const hp=H-92-H*.15,big=sm?(H<600?.6:.64):hp/H*1.183,move=part(p,sm?.145:.09,.235),x=mix(mix(G.p0.x,sm?0:1.12*Math.min(1,W/H/1.6),t0),0,move),lift=sm?.3:(H*.5-92-hp/2)/H*4,y=mix(mix(G.p0.y,sm?-1.72:-.42,t0),lift,move),Z=mix(mix(G.p0.z,sm?.8:.95,t0),big,move);
      const hx=x,hy=y;
      wd.forEach((w,i)=>{const on=a[i]>0&&!(i<2&&a[i+1]>=1);wo[i].style.visibility=w.style.visibility=on?'visible':'hidden';if(!on)return;const cx=W/2+hx*H/4,cy=H/2-hy*H/4,r=mix(1,Math.hypot(Math.max(cx,W-cx),Math.max(cy,H-cy))*1.03,a[i]),k=r/500;wo[i].style.transform=`translate(${(cx-r).toFixed(2)}px,${(cy-r).toFixed(2)}px) scale(${k.toFixed(5)})`;wo[i].firstChild.style.transform=`scale(${(1/k).toFixed(5)}) translate(${(r-cx).toFixed(2)}px,${(r-cy).toFixed(2)}px)`;w.style.transform=`scale(${(1.12-.12*a[i]).toFixed(4)})`;nm[i].style.transform=`translate3d(${(mx*-W*.012).toFixed(1)}px,${((1-a[i])*H*.1).toFixed(1)}px,0)`});
      fg.forEach((f,i)=>{const s=part(p,IN[i][0]+.03,IN[i][1]+.035),o=i<2?part(p,IN[i+1][0]-.02,IN[i+1][0]+.085):0,on=s>0&&o<1;f.style.visibility=on?'visible':'hidden';if(!on)return;f.style.opacity=clamp((1-o)*1.6).toFixed(3);
        [...f.querySelectorAll('img')].forEach((g,n)=>{const d=n?-1:1,m=mx*W*.03*(n?1.4:1);
          g.style.transform=i===0?`translate3d(${((1-s)*30+o*26).toFixed(2)}%,${((1-s)*70+o*50).toFixed(2)}%,0) translateX(${(-m).toFixed(1)}px)`:i===1?`translate3d(${(-d*((1-s)*70+o*60)).toFixed(2)}%,${((1-s)*34).toFixed(2)}%,0) translateX(${(-m).toFixed(1)}px) rotate(${(d*(mix(-26,0,s)+(p-.62)*30)).toFixed(2)}deg)`:`translate3d(0,${((1-s)*90-(p-.9)*26).toFixed(2)}%,0) translateX(${(-m).toFixed(1)}px) scale(-1)`})});
      const c=d>.03?4:p<.2?0:p<.4?1:p<.505?4:p<.7?2:p<.815?4:3;if(c!==k){k=c;sec.dataset.k=c}
      const up=part(p,.142,.19);ui=part(P,.62,1.15);in0.style.opacity=((1-up)*ui).toFixed(3);in0.style.transform=`translate3d(0,${((1-ui)*H*.09-up*H*.16).toFixed(1)}px,0)`;in0.style.visibility=up<1&&ui>0?'visible':'hidden';
      const td=part(d,0,.36),r=P<1.2?mix(2*PI,-.62,t0):mix(at(p,turn),-6*PI,td),n=r>PI?0:r>-PI?1:r>-3*PI?2:r>-5*PI?3:4,s=clamp([0,(p-.225)/.17,(p-.54)/.16,(p-.84)/.16,0][n]),calm=t0*(1-td);
      /* into the screen: the glass grows until it is the next page */
      dive(d,x,y,Z);
      if(ph&&ph.ready){cv.style.visibility=d>.47?'hidden':'visible';const w=a[1]>0?(a[2]>0?[1,2,a[2]]:[0,1,a[1]]):[0,0,0],t=TINT[w[0]].map((v,j)=>mix(v,TINT[w[1]][j],w[2]));ph.draw(G.cw,H,{i:n,s:s*(n>2?.49:.52),turn:r+mx*.3*calm,tilt:(.05+my*.14+.05*Math.sin(p*9))*calm,roll:.1*t0*(1-move),x,y,size:Z,tint:t,tint2:t})}
      else{const h=H*Z*.845;fake.style.visibility=d>.47?'hidden':'visible';if(fs!==n){fs=n;fi.src=shots[n]}fi.style.transform=n===0||n===4?'none':`translate3d(0,${(-s*22).toFixed(2)}%,0)`;const f=Math.cos(r);fake.style.height=h.toFixed(0)+'px';fake.style.transform=`translate3d(${(x*H/4).toFixed(1)}px,${(-y*H/4).toFixed(1)}px,0) scaleX(${Math.max(.04,Math.abs(f)).toFixed(3)})`}};
    /* three solid sheets, made once at full size and only ever scaled */const sheet=(i,w,W,H,cx,cy,fw,ar,rr)=>{const e=sh[i];if(e.w!==fw){e.w=fw;const s=e.style;s.width=fw+'px';s.height=fw*ar+'px';s.borderRadius=fw*rr+'px';s.margin=`${-fw*ar/2}px 0 0 ${-fw/2}px`}e.style.transform=`translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0) scale(${(w/fw).toFixed(5)})`};
    const dive=(d,x,y,Z)=>{const key=d.toFixed(4)+G.W;if(key===db)return;db=key;const on=d>.35;dv.forEach(e=>e.style.visibility=on?'visible':'hidden');if(!on)return;const {W,H}=G,e=part(d,.4,.9),k=9.4/(9.4-.088*Z),w0=1.504*Z/4*H*k,w1=Math.max(W*1.06,H*1.06*.461),w=w0*Math.pow(w1/w0,e),h=w/.4608,cx=W/2+x/4*H*k*(1-e),cy=mix(H/2-y/4*H*k,H/2,e),o=part(d,.35,.42);
      dv.forEach(e=>e.style.opacity=o.toFixed(3));const A=1/.4608,q=Math.ceil(w1);sheet(2,w,W,H,cx,cy,q,A,.138);sheet(1,w*1.077,W,H,cx,cy,q,A*1.0355/1.077,.179/1.077);sheet(0,w*1.098,W,H,cx,cy,q,A*1.046/1.098,.19/1.098);
      const f=w/w1;sk.style.transform=`translate3d(${(cx-W/2).toFixed(1)}px,${(cy-H/2-e*H*(G.sm?.1:.06)).toFixed(1)}px,0) scale(${mix(w0/W,1,(w-w0)/(w1-w0)).toFixed(4)})`;isl.style.transform=`translate3d(${(cx-W/2).toFixed(1)}px,${(cy-H/2-h/2+w*.095).toFixed(1)}px,0) scale(${(w/390).toFixed(4)})`;
      const m=Math.round(clamp((d-.56)/.36)*kc.length);if(m!==kn){kn=m;kc.forEach((c,i)=>c.classList.toggle('on',i<m));kb.style.transform=`translate3d(${m<kc.length?kc[m].offsetLeft-kb.offsetLeft:0}px,0,0)`;sk.classList.toggle('full',m===kc.length)}};
    const glide=()=>{mx+=(tx-mx)*.08;my+=(ty-my)*.08;ask();mq=Math.abs(tx-mx)+Math.abs(ty-my)>.002?requestAnimationFrame(glide):0};
    sec.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;if(!mq)mq=requestAnimationFrame(glide)},{passive:true});
    /* the 3d phone loads as you get near it. until then, and on machines without it, the flat one stands in */
    let asked=0,tries=0;const again=f=>{if(tries++<4)setTimeout(f,700*tries)};
    /* a machine drawing without its graphics chip gets a fair go: a few frames are timed, and the 3d phone stays if they are quick enough */
    const quick=()=>{const g=cv.getContext('webgl2'),px=new Uint8Array(4),q9=window.Q9||1,T0=[];window.Q9=.5;if(!G)measure();for(let i=0;i<5;i++){const t=performance.now();ph.draw(G.cw,G.H,{i:1,s:i*.01,turn:-.4+i*.05,tilt:0,x:0,y:0,size:1,tint:TINT[0],tint2:TINT[0]});g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);T0.push(performance.now()-t)}const ok=T0.slice(2).sort((a,b)=>a-b)[1]<30;if(!ok)window.Q9=q9;return ok};
    const fetchAll=soft=>ph&&ph.load().then(()=>{if(soft&&!window.anyGL&&!quick()){cv.style.visibility='hidden';ph=null;ask();return}sec.classList.remove('flat');ask()}).catch(()=>again(()=>fetchAll(soft)));
    const start=()=>{try{const t=document.createElement('canvas').getContext('webgl2');if(!t)return;const i=t.getExtension('WEBGL_debug_renderer_info'),soft=/swiftshader|llvmpipe|software/i.test(i?t.getParameter(i.UNMASKED_RENDERER_WEBGL):'');t.getExtension('WEBGL_lose_context')?.loseContext();ph=realPhone(cv,shots);ph.onwake=ask;fetchAll(soft)}catch(x){ph=null}};
    const get=()=>{const s=document.createElement('script');s.src='lib/phone.js';s.onload=()=>Promise.resolve(document.fonts&&document.fonts.load('500 40px Newsreader')).catch(()=>{}).then(start);s.onerror=()=>{s.remove();again(get)};document.head.append(s)};
    const load=()=>{if(asked)return;asked=1;get()};new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();load()},{rootMargin:'180% 0px'}).observe(sec);
    return {draw,reset(){G=null;db='';kn=-1},wake:ask,ready:()=>!!(ph&&ph.ready),load,asked:()=>asked}};
}
