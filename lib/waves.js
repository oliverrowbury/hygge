/* Light on dark water, behind the prices. The crests move with the scroll and the light follows the mouse.
   Draws only when something changes. The same picture is saved as img/waves.webp for browsers without WebGL. */
window.lightWaves=canvas=>{
  const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power',failIfMajorPerformanceCaveat:!window.anyGL});if(!gl)return null;
  const V=`attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`,F=`precision highp float;uniform vec2 R;uniform float s,t,l,k,o;
float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/s;vec2 W=R/s;float x=f.x/1000.;vec3 c=vec3(.050,.071,.078);
  c+=vec3(.035,.05,.058)*exp(-length((f-vec2(W.x*l,W.y*.02))/vec2(620.,300.)));
  for(int i=0;i<5;i++){float j=float(i);
    float A=k*(74.-j*7.),B=k*(30.+j*3.),w1=2.35+.42*j,w2=4.6-.5*j,p1=j*1.55+t*(1.5+.5*j)+.4,p2=j*2.6-t*(1.1+.25*j);
    float y=o+k*(150.+j*112.)-k*150.*smoothstep(.15,1.5,x)*(1.-j*.13)+A*sin(x*w1+p1)+B*sin(x*w2+p2);
    float g=(A*w1*cos(x*w1+p1)+B*w2*cos(x*w2+p2))/1000.,d=(f.y-y)/sqrt(1.+g*g);
    float h=(f.x-W.x*(l+.11*sin(j*2.1)))/(330.+60.*j),e=exp(-h*h),up=.5+.5*tanh_(-g*2.4+.2);
    float L=e*(.42+.58*up)+.10*up;
    float r=exp(-max(d,0.)/1.6),b=exp(-max(d,0.)/(24.+30.*up)),q=exp(-max(d,0.)/(120.+70.*up));
    vec3 warm=vec3(1.,.68,.34),cool=vec3(.55,.69,.78),o=mix(cool,warm,clamp(e*1.15-.12,0.,1.));
    vec3 v=vec3(.047,.067,.074)*(1.-.05*j)+o*L*(.74*r+.34*b+.17*q);
    c=mix(c,v,smoothstep(-.75/s,.75/s,d));
  }
  c+=(n(gl_FragCoord.xy)-.5)/170.;gl_FragColor=vec4(c,1.);}`.replace('void main(){\n  vec2 f','float tanh_(float x){float e=exp(clamp(x,-6.,6.)*2.);return (e-1.)/(e+1.);}\nvoid main(){\n  vec2 f');
  const sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
  const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,V));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(p);gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  const u={};['R','s','t','l','k','o'].forEach(n=>u[n]=gl.getUniformLocation(p,n));let last='';
  const api={ok:true,wake:()=>{last=''},draw:(W,H,t,l)=>{if(!api.ok)return;const d=Math.min(devicePixelRatio||1,1.15)*(window.Q9||1),w=Math.round(W*d),h=Math.round(H*d),key=[w,h,t.toFixed(4),l.toFixed(4)].join();if(key===last)return;last=key;
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h);gl.uniform2f(u.R,w,h);gl.uniform1f(u.s,d);gl.uniform1f(u.t,t);gl.uniform1f(u.l,l);gl.uniform1f(u.k,W<700?.62:Math.min(1.25,Math.max(.8,W/1300)));gl.uniform1f(u.o,W<700?150:0);gl.drawArrays(gl.TRIANGLES,0,3)}};
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();api.ok=false;canvas.style.display='none'});
  return api};
