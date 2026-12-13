/* A cut-jade rhinoceros. Sections run along the spine (X) or up a limb (Y).
   Coordinates use the same ground plane and orthographic camera as the dial. */
(() => {
  'use strict';
  const TAU = Math.PI * 2, faces = [];
  const sub = (a,b) => a.map((v,i)=>v-b[i]);
  const unit = v => v.map(x=>x/(Math.hypot(...v)||1));
  const cross = ([a,b,c],[d,e,f]) => [b*f-c*e,c*d-a*f,a*e-b*d];
  function mesh(axis, rows, n, mat=0) {
    let last;
    for (const [x,y,z,r,w,twist=0,band=mat] of rows) {
      const ring = Array.from({length:n},(_,i)=>{
        const t=(i+twist)*TAU/n, a=r*Math.cos(t), b=w*Math.sin(t);
        return axis==='x' ? [x,y+a,z+b] : [x+a,y,z+b];
      });
      if (last) for(let i=0;i<n;i++) {
        const j=(i+1)%n;
        const quad=[last[i],last[j],ring[j],ring[i]];
        if(twist<0)quad.push(quad.shift());
        for (const [a,b,c] of [[quad[0],quad[1],quad[2]],[quad[0],quad[2],quad[3]]]) {
          let normal = cross(sub(b,a),sub(c,a));
          if(Math.hypot(...normal)<1e-7) continue;
          // Always wind from smaller to larger axial coordinates.
          if(axis==='y')normal=normal.map(v=>-v);
          faces.push({a,b,c,n:unit(normal),m:band});
        }
      }
      last=ring;
    }
  }
  // Haunches, flank and the characteristic high shoulder ridge.
  mesh('x',[
    [-1.57,1.66,0,0,0],[-1.41,1.66,0,.68,.64],[-1.06,1.68,0,.98,.86,-.15],
    [-.75,1.73,0,1.03,.89,.12],[-.4,1.61,0,1.01,.94,-.17],
    [.28,1.48,0,.94,.93,.15],[.98,1.52,0,.89,.84,-.2],
    [1.43,1.56,0,.97,.86,.07],[1.88,1.56,0,.8,.71,-.14],[2.13,1.52,0,.51,.45],[2.23,1.5,0,0,0]
  ],12);
  // Head, square lip, cheek and jaw.
  mesh('x',[
    [-2.99,1.07,0,0,0],[-2.94,1.12,0,.265,.36],[-2.74,1.18,0,.42,.5,.1],
    [-2.46,1.29,0,.47,.48,-.12],[-2.16,1.53,0,.51,.48],
    [-1.88,1.64,0,.68,.65,-.14],[-1.57,1.74,0,.72,.67,.16],
    [-1.22,1.75,0,.55,.56],[-1.08,1.76,0,0,0]
  ],10);
  mesh('x',[[-2.97,.99,0,0,0],[-2.85,.93,0,.13,.43],[-2.43,.95,0,.17,.46],[-1.87,1.24,0,.23,.5],[-1.57,1.34,0,0,0]],8,2);
  // Ivory-gold horns.
  mesh('y',[[-2.6,1.42,0,.33,.34],[-2.63,1.69,0,.272,.273,.14],[-2.7,1.99,0,.18,.19,-.1],[-2.84,2.33,0,.09,.096],[-3.08,2.74,0,0,0]],9,1);
  mesh('y',[[-2.15,1.91,0,.24,.23],[-2.16,2.16,0,.15,.13],[-2.29,2.53,0,0,0]],8,1);
  for(const s of [-1,1]){
    const near=s>0;
    // Ears and their dark recesses.
    mesh('y',[[-1.64,2.07,.36*s,.13,.11],[-1.54,2.44,.5*s,.14,.15],[-1.39,2.65,.61*s,.15,.129],[-1.31,2.85,.71*s,0,0]],6);
    mesh('y',[[-1.65,2.36,.5*s,0,0],[-1.52,2.62,.61*s,.067,.097],[-1.33,2.81,.69*s,0,0]],6,2);
    function gem(x,y,z,r,h,d,m){
      mesh('x',[[x-r,y,z*s,0,0],[x,y,z*s,h,d],[x+r,y,z*s,0,0]],6,m);
    }
    gem(-1.98,1.78,.557,.165,.115,.096,2);
    gem(-2.017,1.795,.627,.072,.050,.049,1);
    gem(-2.83,1.22,.408,.098,.085,.061,2);
    // A folded shoulder plate, then foreleg and hindleg in a walking stance.
    const f=near?-1.04:-.76, h=near?1.55:1.12;
    mesh('y',[[f-.12,.12,.58*s,.29,.285],[f-.13,.32,.58*s,.246,.235],
      [f-.02,.52,.59*s,.25,.253,-.15],[f,.81,.62*s,.333,.293,.08],
      [f+.12,1.19,.6*s,.402,.35,-.17],[f+.05,1.63,.56*s,.52,.42],
      [f+.09,2.08,.53*s,.483,.381,-.12],[f+.13,2.57,.31*s,0,0]],9);
    mesh('y',[[h+.07,.12,.55*s,.29,.26],[h+.07,.38,.55*s,.23,.21,.1],
      [h+.19,.66,.55*s,.25,.256,-.12],[h+.05,.96,.55*s,.33,.3],
      [h-.12,1.26,.52*s,.47,.394,-.1],[h-.05,1.67,.49*s,.56,.41,.18],
      [h-.04,2.09,.43*s,.376,.3],[h-.06,2.36,.3*s,0,0]],9);
    for(const [x,z] of [[f-.13,.58],[h+.06,.55]]){
      mesh('y',[[x-.06,0,z*s,0,0],[x-.06,.015,z*s,.37,.32],[x-.06,.135,z*s,.35,.31],[x,.245,z*s,.263,.254]],9,2);
      for (let i=-1;i<=1;i++) gem(x-.32+.065*Math.abs(i),.084,z+i*.17,.101,.073,.108,3);
    }
  }
  mesh('y',[[2.22,.66,0,0,0],[2.27,.85,0,.088,.078],[2.24,1.07,0,.046,.048],[2.18,1.66,0,.07,.067],[2,1.86,0,.067,.063]],6,2);
  const initial=-.61, pitch=.20;
  // Rotate the model before applying the camera's elevation.
  function frame(angle,tilt) {
    const ca=Math.cos(angle),sa=Math.sin(angle),ct=Math.cos(tilt),st=Math.sin(tilt);
    function rot([x,y,z]){
      const d=x*sa+z*ca;
      return [x*ca-z*sa,y*ct-d*st,d*ct+y*st];
    }
    function project([x,y,z]){
      const p=rot([x+.32,y,z]);
      return [p[0]/3.37,(p[1]-1.22)/2.5,-p[2]/6];
    }
    const data=new Float32Array(faces.length*18);
    let pos=0;
    for(const {a,b,c,n,m} of faces){
      const [u,v,w]=rot(n);
      const key=Math.max(0,-u*.54+v*.78+w*.32);
      const spec=Math.pow(Math.max(0,-u*.34+v*.49+w*.8),18);
      const rim=Math.pow(1-Math.abs(w),3);
      const sky=Math.pow(Math.max(0,v),3);
      const edge=Math.max(0,u*.7+v*.56-w*.44);
      const bounce=Math.max(0,-v*.84+w*.36);
      const l=.09+.78*key+sky*.25+rim*.16+edge*.49+bounce*.24+Math.max(0,u*.55+w*.35)*.21;
      const g=spec*.72+rim*.24+sky*.19;
      let rgb=[.022+l*.38+g,.079+l*.649+g*.87,.082+l*.553+g*.93];
      if(m===1 || m===3)rgb=[.52+.79*l+g,.29+.76*l+g,.106+.56*l+g];
      if(m===2||m===3)rgb=rgb.map(x=>x*.41);
      for(const p of [a,b,c]){
        data.set(project(p),pos);data.set(rgb,pos+3);pos+=6;
      }
    }
    return data;
  }
  if(typeof document==='undefined'){module.exports={frame,initial,pitch};return;}
  const stage=document.querySelector('.rc-stage');
  if(!stage)return;
  const video=stage.querySelector('video'), canvas=stage.querySelector('canvas');
  const controls=stage.querySelector('.rc-turn'), mode=stage.querySelector('.rc-mode');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let portrait=false, inView=false, angle=initial, elevation=pitch, pending=0, draw;
  const sync=()=>{
    const active=inView&&!document.hidden;
    if(active&&portrait&&!reduce.matches) video.play().catch(()=>{});
    else video.pause();
    if(active&&!portrait&&draw) invalidate();
  };
  const invalidate=()=>{
    if(pending||!inView||portrait||document.hidden||!draw)return;
    pending=requestAnimationFrame(()=>{
      pending=0;
      if(!draw||!inView||portrait)return;
      draw(frame(angle,elevation));
      const value=(Math.round((angle-initial)*360/TAU)%360+360)%360;
      canvas.setAttribute('aria-valuenow',value);
      stage.style.setProperty('--bearing',value+'deg');
      stage.classList.add('rendered');
    });
  };
  mode.hidden=false;
  mode.onclick=()=>{
    portrait=!portrait;
    mode.querySelector('span').textContent=portrait?'查看立体犀牛':'查看数字分身';
    stage.classList.toggle('portrait',portrait);
    stage.querySelector('.rc-avatar').hidden=!portrait;
    stage.querySelector('.rc-sculpture').hidden=portrait;
    sync();
  };
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync()}).observe(stage);
  }else inView=true;
  document.addEventListener('visibilitychange',sync);
  reduce.addEventListener('change',sync);
  function setup(){
    const gl=canvas.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'});
    if(!gl)return;
    const program=gl.createProgram();
    function attach(type,src){
      const shader=gl.createShader(type);
      gl.shaderSource(shader,src); gl.compileShader(shader);
      gl.attachShader(program,shader); gl.deleteShader(shader);
    }
    attach(gl.VERTEX_SHADER,'attribute vec3 p,c; varying lowp vec3 color; void main(){gl_Position=vec4(p,1.);color=c;}');
    attach(gl.FRAGMENT_SHADER,'varying lowp vec3 color; void main(){gl_FragColor=vec4(color,1.);}');
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;
    gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    for(const [i,name] of ['p','c'].entries()){
      const id=gl.getAttribLocation(program,name);
      gl.enableVertexAttribArray(id);
      gl.vertexAttribPointer(id,3,gl.FLOAT,false,24,i*12);
    }
    draw=data=>{
      const w=Math.min(1500,Math.ceil(canvas.clientWidth*Math.min(2,devicePixelRatio)));
      if(canvas.width!==w){canvas.width=w;canvas.height=Math.round(w*5/6.74);}
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.TRIANGLES,0,data.length/6);
    };
    controls.hidden=false;canvas.hidden=false;
    sync();
  }
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();draw=null;controls.hidden=true;canvas.hidden=true;stage.classList.remove('rendered');
  });
  canvas.addEventListener('webglcontextrestored',setup);
  setup();
  if(window.ResizeObserver)new ResizeObserver(invalidate).observe(stage);
  else window.addEventListener('resize',invalidate);
  let grab;
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);
    grab={x:e.clientX,y:e.clientY,a:angle,t:elevation};
  };
  canvas.onlostpointercapture=()=>{grab=null};
  canvas.onpointermove=e=>{
    if(!grab||!canvas.hasPointerCapture(e.pointerId))return;
    angle=grab.a+(e.clientX-grab.x)*TAU/canvas.clientWidth;
    if(e.pointerType==='mouse')elevation=Math.max(.06,Math.min(.43,grab.t+(e.clientY-grab.y)*.002));
    invalidate();
  };
  function turn(dir){
    if(dir===0){angle=initial;elevation=pitch;}
    else angle+=dir*TAU/12;
    invalidate();
  }
  controls.querySelectorAll('button').forEach(b=>b.onclick=()=>turn(Number(b.dataset.turn)));
  canvas.onkeydown=e=>{
    const keys={ArrowLeft:-1,ArrowRight:1,Home:0,ArrowUp:1,ArrowDown:-1,End:0};
    if(!Object.hasOwn(keys,e.key))return;
    e.preventDefault();turn(keys[e.key]);
  };
})();
