/* The living photo. One real picture of the Ness, moved with depth: the sky stays put, the headland grows,
   the sea flows towards you as a flat plane, and the light turns golden. Draws only when asked, never on a loop. */
window.livingPhoto=(canvas,src)=>{
  const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power',failIfMajorPerformanceCaveat:!window.anyGL});if(!gl)return null;
  const V=`attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`,F=`precision highp float;uniform vec2 R;uniform vec4 B,C;uniform float t,g;uniform sampler2D P,S,K;
const vec2 D=vec2(1512.,2016.);
float land(vec2 q){float y=(q.y/D.y-.5)/.2;return y<0.||y>1.?0.:texture2D(K,vec2(q.x/D.x,y)).r;}
void main(){
  vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),q=C.xy+(f-B.xy)/B.zw*C.zw;
  float hz=1284.2-4.9*q.x/D.x;vec2 V=vec2(642.,1283.),d=q-V;float k=max(C.y+C.w-V.y,60.);
  vec2 qs=V+d/(1.+.03*t);
  float b=max(max(land(qs),land(qs+vec2(14.,4.))),max(land(qs+vec2(5.,14.)),land(qs-vec2(8.,0.))));
  vec3 c=mix(texture2D(P,qs/D).rgb,texture2D(S,qs/D).rgb,smoothstep(0.,.35,b));
  float sea=smoothstep(-1.,1.2,q.y-hz);vec2 w=V+d*(k/(k+t*max(d.y,0.)));float z=clamp((w.y-V.y)/k,0.,1.),h=t*6.;
  w+=vec2(5.5*sin(w.y*.07+h)+3.5*sin(w.y*.03+w.x*.011-h*.8),2.6*sin(w.x*.019+w.y*.05+h*1.2))*smoothstep(0.,.55,z)*min(t*2.,1.);
  c=mix(c,texture2D(P,w/D).rgb,sea);
  vec2 l=V+d/(1.+.17*t);float a=land(l);c=mix(c,texture2D(P,l/D).rgb,a);
  vec2 s=V+(vec2(664.,926.)-V)*(1.+.03*t)-q;float r=dot(s,s)/2286144.,e=exp(-max(hz-q.y,0.)/330.);
  c=pow(c,vec3(.9))*1.05;float m=dot(c,vec3(.3,.59,.11));
  vec3 up=mix(vec3(.60,.75,1.15),vec3(1.34,.86,.60),pow(e,.8)),low=mix(vec3(.62,.66,.96),vec3(1.16,.83,.56),smoothstep(.12,.7,m));
  up=mix(up,vec3(1.2,.97,.68),.8*exp(-r*12.));vec3 y=mix(m*up*1.08,m*low*1.04,sea);y=mix(y,c*vec3(1.05,.92,.86),a);y=mix(y,vec3(1.),smoothstep(.93,1.,m)*.8);
  y+=vec3(1.,.47,.16)*(.34*exp(-r*34.)+.16*exp(-r*7.))*(1.-a*.86)*(1.-sea*.72);
  c=mix(c,y,g*.86);
  gl_FragColor=vec4(c,1.);}`;
  const sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
  const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,V));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(p);gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);
  const u={};['R','B','C','t','g','P','S','K'].forEach(n=>u[n]=gl.getUniformLocation(p,n));let last=null,dead=false;
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();dead=true;api.ready=false;canvas.parentNode.classList.remove('gl')});
  const api={ready:false,wake:()=>{last=null},load:()=>Promise.all(src.map((s,i)=>new Promise((ok,no)=>{const m=new Image();let n9=0;m.onload=()=>(m.decode?m.decode().catch(()=>{}):Promise.resolve()).then(()=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);ok()});m.onerror=()=>++n9>3?no():setTimeout(()=>{m.src=s+'?'+n9},700*n9);m.src=s}))).then(()=>{gl.uniform1i(u.P,0);gl.uniform1i(u.S,1);gl.uniform1i(u.K,2);if(!dead)api.ready=true}),
    /* box: where the picture sits, in page pixels. hr: how far down the box the horizon is */
    draw:(W,H,box,t,g)=>{if(!api.ready)return;const dpr=Math.min(devicePixelRatio||1,W>900?1.15:1.5)*(window.Q9||1),w=Math.round(W*dpr),h=Math.round(H*dpr);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
      const[x,y,bw,bh]=box,A=bw/bh,cw=Math.min(1500,1760*A),ch=cw/A,hr=A>1?.57:.57+.05*(1-A),cx=Math.min(1512-cw,Math.max(0,.462*1512-cw*.5)),cy=Math.min(2016-ch,Math.max(0,1283-hr*ch)),key=[w,h,...box.map(v=>v.toFixed(1)),t.toFixed(4),g.toFixed(3)].join();if(key===last)return;last=key;
      const X=Math.max(0,Math.floor(x*dpr)-1),Y=Math.max(0,Math.floor(y*dpr)-1),Z=Math.min(w-X,Math.ceil(bw*dpr)+2),Q=Math.min(h-Y,Math.ceil(bh*dpr)+2);gl.viewport(0,0,w,h);gl.enable(gl.SCISSOR_TEST);gl.scissor(X,h-Y-Q,Z,Q);
      gl.uniform2f(u.R,w,h);gl.uniform4f(u.B,x*dpr,y*dpr,bw*dpr,bh*dpr);gl.uniform4f(u.C,cx,cy,cw,ch);gl.uniform1f(u.t,t);gl.uniform1f(u.g,g);gl.drawArrays(gl.TRIANGLES,0,3)}};
  return api};
