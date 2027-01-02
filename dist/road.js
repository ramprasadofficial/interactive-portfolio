/* An instanced boulevard and a separately animated rider. Forward is -Z. */
window.makeRoad = function makeRoad(host) {
  const T = window.THREE, scene = new T.Scene(), camera = new T.PerspectiveCamera(50,1,.046,385);
  const renderer = new T.WebGLRenderer({alpha:true,antialias:devicePixelRatio<1.7,powerPreference:'high-performance'});
  renderer.setClearColor(0x000000,0);
  host.append(renderer.domElement);
  scene.fog = new T.FogExp2(0xffbaa1,.007);
  const sun = new T.DirectionalLight(0xffc680,2.7);
  sun.position.set(-13,9,-8);
  const fill = new T.HemisphereLight(0xffecff,0xc77879,1.65);
  const rim = new T.DirectionalLight(0xabb3ff,1.05);
  rim.position.set(4,8,4);
  scene.add(sun,fill,rim);
  const V=T.Vector3, up=new V(0,1,0);
  const lamps=[];
  let seed=564;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const choose=a=>a[Math.floor(rand()*a.length)];
  const geometries={box:new T.BoxGeometry(),ball:new T.SphereGeometry(1,18,12),leaf:new T.DodecahedronGeometry(1),pipe:new T.CylinderGeometry(1,1,1,10),taper:new T.CylinderGeometry(.67,1,1,8),cone:new T.CylinderGeometry(.04,1,1,8),ring:new T.TorusGeometry(1,.036,6,54),tire:new T.TorusGeometry(1,.29,10,32)};
  const material=new T.MeshLambertMaterial(), glow=new T.MeshBasicMaterial(), enamel=new T.MeshStandardMaterial({metalness:.34,roughness:.25});
  const dummy=new T.Object3D(), colored=new T.Color();
  let batch=new Map();
  function piece(kind,c,x,y,z,sx,sy,sz,orientation=null,mat='') {
    dummy.position.set(x,y,z);
    dummy.scale.set(sx,sy,sz);
    if(orientation?.isQuaternion) dummy.quaternion.copy(orientation);
    else dummy.rotation.set(...(orientation||[0,0,0]));
    dummy.updateMatrix();
    const id=kind+mat;
    if(!batch.has(id))batch.set(id,{geo:geometries[kind],mat:mat==='lit'?glow:mat==='metal'?enamel:material,list:[]});
    batch.get(id).list.push([dummy.matrix.clone(),c]);
  }
  function bake(group){
    for(const {geo,mat,list} of batch.values()){
      const mesh=new T.InstancedMesh(geo,mat,list.length);
      list.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,colored.set(c))});
      group.add(mesh);
    }
    batch.clear();
  }
  const box=(...a)=>piece('box',...a), ball=(...a)=>piece('ball',...a),pipe=(...a)=>piece('pipe',...a);
  function rod(c,a,b,r,mat='',form='pipe'){
    const start=new V(...a),end=new V(...b),center=start.clone().lerp(end,.5),dir=end.clone().sub(start);
    piece(form,c,center.x,center.y,center.z,r,dir.length(),r,new T.Quaternion().setFromUnitVectors(up,dir.normalize()),mat);
  }
  const warm=0xffdc91,cream=0xffebcc,dark=0x261f36,bronze=0x593547,iron=0x413046;
  function light(x,z){
    lamps.push([x,3.86,z,1.6]);
    pipe(iron,x,2,z,.055,4,.055);pipe(iron,x,.33,z,.13,.66,.13);
    for(const y of [.65,3.34,3.53,4.18])pipe(bronze,x,y,z,.16,.08,.16);
    piece('taper',warm,x,3.84,z,.235,.6,.235,[Math.PI,0,0],'lit');
    piece('cone',iron,x,4.26,z,.36,.29,.36);
    pipe(bronze,x,4.44,z,.044,.21,.044);
    for(const i of [-1,1])rod(iron,[x+i*.12,3.5,z+.1],[x+i*.18,4.14,z+.16],.018);
    ball(0xf49e50,x,3.88,z,.08,.08,.08,null,'lit');
  }
  function building(side,z,width,h){
    const base=choose([0xd59386,0xc98780,0xdeaf98,0xc5a4a4,0xe2b9a5,0xc69b9b]),roof=choose([0x514762,0x514359,0x69546c]);
    const x=path(-z)+side*(12+rand()*2);
    box(base,x+side*3,h/2,z,6,h,width);
    box(roof,x+side*3,h+1,z,5.85,2,width-.05);
    for(let y=2;y<h;y+=3){
      box(0xd9ad95,x,y-1.42,z,.34,.16,width);
      for(let j=z-width/2+1.2;j<z+width/2-.5;j+=2.15){
        box(0x67516a,x,y,j,.16,1.9,1.17);
        const lit=rand()<.45;
        box(lit?choose([0xfac586,0xffdfad,0xffb572]):0x443952,x-side*.09,y,z+(j-z),.12,1.66,.92,null,lit?'lit':'');
        box(bronze,x-side*.18,y,j,.03,1.7,.06);
        box(0xf4c2a2,x-side*.1,y-.95,j,.4,.14,1.35);
        if(y<6)box(bronze,x-side*.19,y-.54,j,.28,.38,1.3);
      }
    }
    box(cream,x,h,z,.54,.26,width);
    for(let j=z-width/2+1.1;j<z+width/2;j+=2.5){
      box(0xffcaaa,x,h+1,j,.45,1.1,1.07);box(roof,x-side*.3,h+1,j,.2,.87,.74);
    }
    box(base,x+side*2,h+2.7,z+2,1,1.6,.6);
    box(0x8d5158,x+side*2,h+3.55,z+2,1.1,.18,.75);
    box(choose([0x8b403c,0x415564,0xc3744d]),x-side*.48,2.86,z,1.35,.25,width*.97,[0,0,side*.22]);
  }
  function tree(x,z){
    shadeAt(x,z,6,4);
    const c=z<-110&&z>-174?[0xe490aa,0xffcfaf,0xff9795]:choose([[0xde7754,0xb35045,0xeea453],[0xd87a99,0xffbda2,0xe295ae],[0xab6451,0xe79147,0xfabb49],[0x875669,0xe07865,0xda5363]]);
    const h=3+rand()*2;
    piece('taper',0x57333b,x,h*.5,z,.19,h,.19);
    for(let i=0;i<6;i++){
      let a=i*2.4,dx=1.3*Math.sin(a),dz=1.3*Math.cos(a),y=h+1.5*rand();
      rod(bronze,[x,h*.63,z],[x+dx,y,z+dz],.095);
      piece('leaf',choose(c),x+dx,y,z+dz,1.5,1.45+rand(),1.46,[a,a/2,0]);
    }
    piece('leaf',c[1],x,h+1.5,z,1.7,1.9,1.7);
    for(let i=0;i<10;i++)piece('leaf',choose(c),x+(rand()-.5)*4,h+rand()*2,z+(rand()-.5)*4,.62,.9,.55);
  }

  const clamp=v=>Math.max(0,Math.min(1,v)),mix=(a,b,k)=>a+(b-a)*k;
  function smooth(a,b,x){const k=clamp((x-a)/(b-a));return k*k*(3-2*k)}
  function path(d) {
    return 23*smooth(44,104,d)-36*smooth(111,190,d)+27*smooth(232,298,d)-36*smooth(300,382,d)+44*smooth(380,458,d)-17*smooth(508,583,d)+23*smooth(596,649,d)-52*smooth(655,740,d)+41*smooth(733,814,d)-17*smooth(846,898,d);
  }
  function yaw(d){return -Math.atan((path(d+1)-path(d-1))/2)}
  const shadows=[];
  function shadeAt(x,z,w,h){shadows.push([x,.19,z,w,h])}
  function pine(x,z,h){
    pipe(bronze,x,h*.27,z,.16,h*.54,.16);
    for(let i=0;i<4;i++){
      const size=(.21-.031*i)*h;
      piece('cone',[0x25364e,0x304057,0x37505b,0x47675f][i],x,(.38+i*.16)*h,z,size,.46*h,size);
    }
    shadeAt(x,z,h*.6,h*.49);
  }
  // Swept strips meet at the same vertices even on a tight bend.
  function strip(L,R,y,color,dy=0){
    const v=[],idx=[];
    for(let i=0;i<=940;i++){
      const x=path(i);
      v.push(x+L,y,-i,x+R,y+dy,-i);
      const n=i*2;
      if(i && (i<=696||i>=878))idx.push(n-2,n-1,n,n-1,n+1,n);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals();
    scene.add(new T.Mesh(g,new T.MeshLambertMaterial({color,side:T.DoubleSide})));
  }
  strip(-5,5,0,0x63506a);
  for(const s of [-1,1]){
    strip(s*5,s*5.05,0,0x8d6a74,.18);strip(s*5.05,s*15,.18,0xd5a18b);
    strip(s*5.05,s*5.3,.182,0xffd2a4);strip(4.53*s,4.62*s,.008,0xffd8a9);
  }
  const districts=[];
  for(let j=0;j<29;j++){
    const d=32*j;
    const chunk=new T.Group();districts.push(chunk);scene.add(chunk);
    for(let k=d+2;k<d+32;k+=4){
      if(k>696&&k<878)continue;
      const a=yaw(k);
      box(0xffe2bd,path(k),.009,-k,.115,.01,2.1/Math.cos(a),[0,a,0]);
      for(const s of [-1,1]){
        if(k>=162&&k<234){
          // River viaduct. Suspension cables and a run of gold rail lights.
          const head=p=>[path(p)+s*5.7,2+11*Math.pow(Math.cos((p-166)*Math.PI/64),2),-p];
          const top=head(k);
          rod(iron,[top[0],0,-k],top,k===166||k===230?.31:.053);
          if(k<230)rod(0xfc8754,top,head(k+4),.13);
          for(const h of [.48,1.1])rod(h>1?warm:bronze,[path(k-2)+s*5.6,h,2-k],[path(k+2)+s*5.6,h,-k-2],.068,h>1?'lit':'');
          if(k===166||k===230)rod(iron,top,[path(k),14,-k],.24);
          continue;
        }
        if(k>=250&&k<=310){
          // Covered pass with receding brass arches.
          const angle=yaw(k);
          box(0x453855,path(k)+s*8,4,-k,.7,8,5.4,[0,angle,0]);
          box(0x3e324d,path(k)+s*3.52,8.3,-k,9,.7,5.6,[0,angle,0]);
          const point=m=>[path(k)+s*6.72*Math.cos(m),1.6+6*Math.sin(m),-k];
          for(let i=0;i<10;i++){
            const p=point(i*Math.PI/20),q=point((i+1)*Math.PI/20);
            rod(0x986779,p,q,.27);
            rod(k%8===2?0xffc061:0xff9696,[p[0],p[1],1-k],[q[0],q[1],1-k],.073,'lit');
          }
          pipe(bronze,path(k)+s*6.72,.8,-k,.28,1.6,.28);
          ball(warm,path(k)+s*5.6,.4,-k,.12,.12,.12,null,'lit'); continue;
        }
        if(k%8!==2)continue;
        const edge=path(k)+s*(7.9+rand());
        if(k>425&&k<879){
          if((k<513&&(k<449||s>0))||k>=693&&k<737)tree(edge,-k);
          if(k%16===2&&k<782)light(path(k)+s*5.66,-k);
          if(k%16===2&&k>782)ball(warm,path(k)+s*5.86,1.42,-k,.17,.21,.17,null,'lit');
          continue;
        }
        if(k<161||k>430){
          if(k>=42&&k<158&&!(s<0&&k<76))building(s,-k,8.1,choose([9.4,12.4,15.4]));
          if(k<10||k>35)tree(edge,-k);
          if(k>879)building(s,-k,8.1,choose([6.5,9.5,12.5]));
        }else{
          pine(edge,-k,5+rand()*7);
          pine(edge+s*5,-k+4,10+rand()*8);
          for(let b=0;b<3;b++)piece('leaf',choose([0x7a495a,0xa85f56,0xe97961,0x754f69]),edge+s*(rand()-.5)*3,.6,-k+b*2,1.6,.63+rand(),1.3);
          if(k%16===2)piece('leaf',choose([0x735375,0x855e74,0x83637f]),edge+s*34,-2,-k,24,16+rand()*30,19);
        }
        if(k%16===2)light(path(k+2)+s*5.68,-k-2);
        if(k<160||k>879)for(let a=0;a<9;a++)box(choose([0xffb67c,0xec9191,0xffce96]),path(k+a)+s*(2.55+rand()*2.4),.017,-k-a,.047,.012,.12,[0,a,0]);
      }
    }
    if([2,4,14,28].includes(j))for(let i=-5;i<=5;i++)box(0xd5aba0,path(d)+i*.82,.014,-d,.42,.011,2,[0,yaw(d),0]);
    bake(chunk);
  }
  box(0xa96869,0,-.75,-70,350,1.4,140);
  box(0x74475b,0,-.81,-326,370,1.5,174);
  box(0xb78278,0,-1,-918,320,1.93,88);
  // The Seine, with the city lights broken into ripples.
  const water=new T.Mesh(new T.PlaneGeometry(550,1500),new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{time:{value:0}},
    vertexShader:`varying vec3 pos;
      void main(){vec4 p=modelMatrix*vec4(position,1.);pos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader:`varying vec3 pos;uniform float time;
      float hash(vec2 p){return fract(sin(dot(p,vec2(24.53,31.51)))*4523.27);}
      float noise(vec2 p){vec2 u=floor(p),v=fract(p);v=v*v*(3.-2.*v);
        return mix(mix(hash(u),hash(u+vec2(1.,0.)),v.x),mix(hash(u+vec2(0.,1.)),hash(u+1.),v.x),v.y);}
      void main(){
        vec3 dir=normalize(pos-cameraPosition);
        float river=smoothstep(688.,702.,-pos.z)*(1.-smoothstep(878.,895.,-pos.z));
        if(river>.02){
          float distanceToEye=length(pos-cameraPosition);
          vec2 uv=vec2(.32*pos.x,.87*pos.z);
          float swell=noise(uv*.43+vec2(time*.11,-time*.18));
          float rip=noise(uv+vec2(-time*.22,time*.17)+swell*1.35);
          float glint=noise(uv*vec2(1.74,3.6)+vec2(time*.47,-time*.83));
          float bank=smoothstep(5.,40.,abs(pos.x)+6.*swell+5.*sin(.078*pos.z));
          float shine=1.-smoothstep(.01,.29,abs(dir.x+.18+(rip-.5)*.21));
          vec3 col=mix(vec3(.115,.33,.39),vec3(.26,.5,.57),swell*.64+rip*.36);
          col=mix(col,vec3(.76,.49,.54),.68*pow(1.-abs(dir.y),3.));
          col=mix(col,vec3(.16,.18,.31),bank*.79);
          col+=vec3(.58,.31,.14)*shine*(.28+.79*smoothstep(.4,.77,glint+.19*(swell-.5)));
          col+=vec3(.42,.27,.22)*smoothstep(.68,.87,glint*.56+rip*.44);
          col*=.76+.24*smoothstep(0.,5.,abs(pos.z+813.));
          gl_FragColor=vec4(mix(col,vec3(.82,.52,.57),smoothstep(60.,196.,distanceToEye)),1.-smoothstep(135.,296.,distanceToEye));return;
        }
        vec2 p=vec2(pos.x*.9,pos.z*5.);
        float n=noise(p+vec2(.25,-.5)*time)*.66+noise(p*1.9+vec2(time*.42,0.))*.34;
        float beam=pow(max(0.,1.-abs(dir.x+.067+(n-.5)*.56)),8.);
        vec3 c=mix(vec3(.285,.218,.402),vec3(.956,.56,.53),clamp(n*1.5-abs(dir.y)*1.5,0.,1.));
        c+=vec3(1.,.62,.31)*beam*(.18+smoothstep(.47,.69,n));
        c+=vec3(.32,.18,.11)*smoothstep(.73,.85,n);
        float distanceToEye=length(pos-cameraPosition); gl_FragColor=vec4(mix(c,vec3(.91,.62,.61),smoothstep(75.,230.,distanceToEye)),1.-smoothstep(135.,309.,distanceToEye));
      }`
  }));
  water.renderOrder=-1;water.rotation.x=-Math.PI/2;water.position.set(0,-2.2,-626);scene.add(water);

  // Riverfront promenade, moored boats and the limestone arches of the bridge.
  box(0x8c646a,0,-1.47,87,260,2.93,20);
  for(let i=-22;i<=22;i++){
    box(0xd69a80,i*2,.36,77.24,1.992,.72,.51);box(0xf7c097,i*2,.76,77.24,1.998,.1,.67);
    box(0x775167,i*2,-.003,80,.02,.008,6);
    if(i%6===0)light(2.62+i*2,77.3);
  }
  for(let i=1;i<13;i++)box(0x664859,0,-.003,77+i*.61,90,.008,.013);
  for(let i=-8;i<=8;i++){
    const x=i*14;
    box(0xc18c7d,x,1.16,27,14,.62,5.1);
    box(0xeab898,x,1.47,27,14,.11,5.34);
    for(const s of [-1,1]){
      const z=27+s*2.4;
      box(0x734957,x,1.99,z,14,.093,.13);
      for(let k=0;k<24;k++)box(0x654054,x-7+k*.583,1.73,z,.035,.55,.04);
      for(let k=0;k<17;k++){
        const a=Math.PI*(k+.5)/17;
        box(k%2?0xb17c72:0xca9481,x+6.88*Math.cos(a),-2.23+3.13*Math.sin(a),z,.86,1.35,.38,[0,0,a-Math.PI/2]);
      }
    }
    box(0x995f66,x-7,-.57,27,2.7,3.2,5.2);
    box(0xf5b288,x-7,1.47,27,2.9,.35,5.42);
    if(i%2===0)light(x-7,28.3);
  }
  for(let i=-16;i<=16;i++){
    const x=i*7.6,h=5+rand()*8,z=-8-rand()*5;
    if(Math.abs(x)<12)continue;
    box(choose([0xaa7279,0xd29b89,0xd4a69a]),x,h/2,z,7.6,h,7);
    box(0x674b61,x,h+.8,z,7.53,1.7,6.72);
    box(0xffc795,x,h,z,7.63,.17,7.31);
    for(let a=-2;a<=2;a++)for(let b=0;b<h/2.37;b++){
      const lit=rand()>.57;
      box(lit?warm:0x53405a,x+a*1.29,b*2.37+1.04,z+3.5,.69,1.46,.16,null,lit?'lit':'');
    }
    if(i%2)tree(x,-1.2);
    if(i%3===1)light(x,-.1);
  }
  box(0x855768,0,-1.3,-.5,270,2.6,1);
  for(let i=-4;i<=4;i++){
    const x=i*19-6,z=10+rand()*9;
    box(0x5b3753,x,-2,z,8,.6,1.96);
    box(cream,x,-1.45,z,6,.64,1.72);
    for(let b=-2;b<=2;b++)box(warm,x+b,-1.42,z+.88,.69,.42,.08,null,'lit');
    pipe(iron,x+1,.03,z,.048,3.8,.048);
    rod(dark,[x+1,1.93,z],[x-2,-1.17,z],.014);
  }
  bake(scene);
  const traveler=new T.Group();
  const coat=0x32253f,denim=0x222137;
  for(const s of [-1,1]){
    const ankle=[s*.155,.131,.19+s*.12],hip=[s*.09,.89,.028];
    rod(denim,ankle,hip,.101);ball(0xe5b496,ankle[0],.067,ankle[2]-.082,.103,.07,.19);
    rod(coat,[s*.2,1.471,-.066],[s*.31,1.21,-.239],.101);
    rod(coat,[s*.31,1.21,-.239],[s*.309,.921,-.366],.089);
    ball(0xb06849,s*.309,.861,-.387,.083,.052,.094);
    rod(0x9b6343,[s*.151,1.464,-.03],[s*.218,1.12,.139],.043);
  }
  ball(coat,0,1.21,-.031,.269,.463,.222,[-.15,0,0]);
  ball(0x4d3455,0,1.465,-.044,.297,.118,.255);
  ball(0x8c472e,0,1.21,.212,.22,.258,.115);box(0xcc6b32,0,1.225,.24,.35,.36,.14);
  box(0x713d31,0,1.29,.319,.33,.052,.033);box(warm,0,1.27,.348,.056,.062,.01);
  ball(0x995340,0,1.682,-.099,.161,.217,.158);ball(0x251a31,0,1.773,-.078,.18,.168,.183);
  for(let i=0;i<32;i++)piece('leaf',0x281d31,(rand()-.5)*.296,1.82+.08*rand(),-.069+.23*(rand()-.5),.072,.074,.086);
  bake(traveler);scene.add(traveler);
  const paris=new T.Group();bake(paris);scene.add(paris);
  function tower(z){
    const levels=[[0,10.2,1.7],[4,8.2,1.5],[8,6.6,1.3],[12,5.1,1.1],[16,4.1,.9],[20,3.2,.8],[24,2.5,.65],[29,1.87,.52],[34,1.43,.42],[39,1.06,.3],[44,.85,.22],[49,.62,.18]];
    for(const sx of [-1,1])for(const sz of [-1,1]){
      for(let i=0;i<levels.length-1;i++){
        const [h,w,d]=levels[i],[h2,w2,d2]=levels[i+1];
        for(const a of [-1,1])for(const b of [-1,1]){
          const p=[sx*(w+a*d),h,z+sz*(w+b*d)],q=[sx*(w2+a*d2),h2,z+sz*(w2+b*d2)];
          rod(iron,p,q,.14);
          rod(0x9c5c47,p,[sx*(w2-a*d2),h2,q[2]],.073);
          rod(bronze,p,[q[0],h2,z+sz*(w2-b*d2)],.08);
          rod(warm,p,[sx*(w-a*d),h,p[2]],.04,'lit');
        }
      }
      box(0xaa786d,sx*10.2,.6,z+sz*10.2,4.3,1.2,4.3);
    }
    for(const [h,w] of [[9.4,16],[19,9.6],[47,3.4],[50,2.7]]){
      box(iron,0,h,z,w,.95,w);
      box(warm,0,h-.41,z,w+.24,.09,w+.24,null,'lit');
      box(bronze,0,h+.53,z,w+.44,.23,w+.44);
      for(let x=-w/2;x<w/2;x+=.64)box(warm,x,h,z+w/2,.11,.52,.05,null,'lit');
    }
    for(const s of [-1,1])for(let n=0;n<22;n++){
      let a=n*Math.PI/22, b=(n+1)*Math.PI/22;
      const p=[8.4*Math.cos(a),1+7.9*Math.sin(a),z+s*(10-4.5*Math.sin(a))];
      rod(iron,p,[8.4*Math.cos(b),1+7.9*Math.sin(b),z+s*(10-4.5*Math.sin(b))],.23);
      rod(bronze,p,[p[0]*.78,9.25,z+s*6.1],.078);
    }
    pipe(iron,0,52,z,.14,5,.14);ball(0xff4639,0,54.55,z,.28,.28,.28,null,'lit');
    bake(paris);
  }
  tower(-23);
  const wheel=new T.Group();wheel.position.set(-14,12,-56);paris.add(wheel);
  for(const r of [9.9,9.3])piece('ring',0x713854,0,0,0,r,r,4);
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12,c=Math.cos(a),s=Math.sin(a);
    rod(0xd39a82,[0,0,0],[c*10,s*10,0],.064);
    ball(0xffbd68,c*10,s*10,0,.45,.57,.51,null,'lit');
  }


  for(let i=0;i<24;i++){
    const a=i*Math.PI/12,c=Math.cos(a),s=Math.sin(a);
    box(0xb74850,c*10,s*10-.42,0,1,.53,.92);ball(warm,c*10,s*10,0,.29,.32,.63,null,'lit');
  }
  bake(wheel);
  for(const s of [-1,1])rod(iron,[-14,12,-56],[-14+s*4,0,-53],.31);
  const farwheel=wheel.clone();farwheel.position.set(33,13,-33);paris.add(farwheel);
  for(const s of [-1,1])rod(iron,[33,11,-33],[33+s*4,0,-30],.32);
  bake(paris);
  // Gëlle Fra. A fluted sandstone column and a gilded figure lifting a laurel.
  const plaza=new T.Group(),gold=0xffb12a,ochre=0xcb6921;
  plaza.position.z=-927;scene.add(plaza);
  for(let k=0;k<5;k++)box(k%2?0xce8e72:0xe1b092,0,k*.28+.146,0,10-k*.96,.29,10-k*.96);
  box(0xbc7561,0,2.55,0,4,2.4,4);
  for(const [y,r] of [[3.8,4.6],[4.2,3.6],[18,2.6],[18.5,2.25]]){
    box(0xffcc98,0,y,0,r,.48,r);box(0x97555a,0,y-.17,0,r+.03,.11,r+.03);
  }
  geometries.stone=new T.CylinderGeometry(1.3,1.96,1,4);
  piece('stone',0xf7c48c,0,11,0,1,13.42,1,[0,Math.PI/4,0]);
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12;
    rod(i%2?ochre:gold,[1.05*Math.sin(a),18.78,.72*Math.cos(a)],[.45*Math.sin(a),21.81,.32*Math.cos(a)],.137,'metal');
  }
  piece('taper',gold,0,20.2,0,.895,3,.62,null,'metal');
  ball(gold,0,22.32,0,.578,1,.413,null,'metal');
  ball(gold,0,23.67,0,.386,.506,.4,null,'metal');
  ball(ochre,0,23.85,-.144,.426,.407,.45,null,'metal');
  ball(ochre,0,23.7,-.548,.221,.276,.26,null,'metal');
  ball(gold,0,23.28,.02,.218,.38,.246,null,'metal');
  const ringY=26.54,ringR=1.78;
  for(const s of [-1,1]){
    const shoulder=[s*.47,22.88,0],elbow=[s*1.27,23.99,0],wrist=[s*1.17,25.23,0];
    rod(gold,shoulder,elbow,.201,'metal');rod(gold,elbow,wrist,.154,'metal');
    ball(gold,...shoulder,.266,.253,.285,null,'metal');ball(gold,...wrist,.174,.213,.186,null,'metal');
  }
  piece('ring',gold,0,ringY,0,ringR,ringR,4,null,'metal');
  piece('ring',0xffea8d,0,ringY,.078,ringR-.055,ringR-.055,1,null,'lit');
  for(let i=0;i<68;i++){
    const a=i*Math.PI/34,r=i%2?1.91:1.68;
    ball(gold,Math.sin(a)*r,ringY+Math.cos(a)*r,.04,.086,.224,.082,[0,0,-a+(i%2?.88:-.88)],'metal');
  }
  for(const s of [-1,1]){
    for(let j=0;j<7;j++){
      const x=s*(8+j*4);
      tree(x,-9);shadows.at(-1)[2]-=927;light(x,6);lamps.at(-1)[2]-=927;box(0xb37975,x,2.2,-14,4.04,4.4,5);
      const h=j===2?15:6+rand()*5;
      box(0xc1827a,x,h/2,-14,4.08,h,6);
      piece('cone',0x483959,x,h+2,-14,3,5,3);
    }
  }
  bake(plaza);


  // Work and education corridor, built along the same swept road.
  const chapters=[],rotors=[];
  function district(from,to){
    const g=new T.Group();bake(g);chapters.push({g,from,to});scene.add(g);return g;
  }
  function lawn(from,to,col){
    box(col,0,-1.36,-(from+to)/2,280,2.62,to-from);
  }
  function cottage(x,z,width,h){
    box(0xb46a55,x,h/2,z,width,h,13);
    box(0x4a3a54,x,h+.3,z,width+.6,.82,14);
    for(let y=1.8;y<h;y+=2.9){
      box(0xf6c495,x,y-1.26,z,width+.15,.13,13.21);
      for(let i=0;i<width-1;i+=2.03){
        const a=x-width/2+i+1;
        box(0x533953,a,y,z+6.51,1.33,2,.13);
        box(i%3<2?0xffb065:0xffdf9e,a,y,z+6.62,.91,1.72,.04,null,'lit');
        box(0x764353,a,y,z+6.7,.046,1.78,.04);
      }
    }
  }
  lawn(405,518,0x75634c);
  const cx=-8,cz=-543;
  cottage(cx-10,cz,15,9.5);cottage(cx+10,cz,15,9.5);
  box(0xa0584a,cx,9.8,cz,6.4,19.6,7.4);
  for(const s of [-1,1]){
    box(0xffc790,cx+s*2.86,9.8,cz+3.65,.41,19.6,.47);
    for(let a=0;a<6;a++)pipe(0xffdfb1,cx+s*(4+a*2.3),3.2,cz+8,.33,6.4,.33);
  }
  for(const y of [5.9,6.5,13,18.9,19.6])box(0xf3c493,cx,y,cz,7.5,.32,8.25);
  box(0xffd79e,cx,6.72,cz+8,34,.58,2.5);
  piece('stone',0x57405b,cx,20.8,cz,2.86,2,2.86,[0,Math.PI/4,0]);
  piece('cone',0x473249,cx,24.47,cz,2.94,6.3,2.94);
  pipe(warm,cx,28.16,cz,.07,3,.07);
  ball(0xffcb6c,cx,29.7,cz,.23,.23,.23,null,'lit');
  pipe(0xffeca8,cx,16,cz+3.89,2.31,.14,2.31,[Math.PI/2,0,0],'lit');
  piece('ring',bronze,cx,16,cz+4,2.38,2.38,2);
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    box(0x713346,cx+1.93*Math.sin(a),16+1.93*Math.cos(a),cz+4,.119,.36,.09,[0,0,-a]);
  }
  for(const a of [-1,.79])rod(bronze,[cx,16,cz+4.15],[cx+1.62*Math.sin(a),16+1.62*Math.cos(a),cz+4.15],.098);
  for(let i=0;i<9;i++){tree(-39,-422-i*8);tree(43,-452-i*8)}
  district(408,554);
  // Regional train on the low viaduct. Train position is determined by travel.
  lawn(518,592,0xb8875c);
  box(0x734c5a,0,8.85,-587,330,.72,5);
  for(const s of [-1,1])box(iron,0,9.34,-587+s*1.46,330,.18,.14);
  for(let i=-11;i<=11;i++){
    const x=i*14;
    if(Math.abs(x-path(587))<7.8)continue;
    box(0xa37164,x,4.17,-587,1.91,9.1,4.51);
    box(0xecad83,x,8.14,-587,4.3,.8,4.84);
    for(const s of [-1,1])rod(0xa37164,[x,4,-585],[x+3.8*s,8.5,-585],.47);
  }
  for(let i=0;i<40;i++){
    const z=-519-rand()*67;
    pine(path(-z)+(i%2?1:-1)*(14+rand()*42),z,3+rand()*4);
  }
  district(507,594);
  const train=new T.Group();scene.add(train);
  for(let j=0;j<6;j++){
    const x=12.7*j;
    box(0xffce92,x,11.46,0,12.31,3.27,3.66);
    box(0xac4246,x,10.54,0,12.4,.65,3.74);
    box(0x553a4c,x,13.21,0,12.35,.38,3.68);
    for(let i=0;i<7;i++)box(warm,x+i*1.6-4.8,12.01,1.86,1.21,1.27,.09,null,'lit');
    for(const s of [-1,1]){
      pipe(dark,x+s*4.47,9.83,0,.61,3.46,.61,[Math.PI/2,0,0]);
      box(0x84434c,x+s*6,11,0,.89,2.25,2.52);
    }
  }
  bake(train);
  // Beyond the tracks, a meadow of turbines with rotating blades.
  lawn(592,696,0x947944);
  for(let i=0;i<15;i++){
    const z=-603-i*6.5,x=path(-z)+(i%2?1:-1)*(15+rand()*39),h=14+rand()*14;
    piece('taper',0xffdfc1,x,h*.5,z,.68,h,.68);
    ball(warm,x,h,z+.28,.95,.95,1.18,null,'lit');
    district(-z-3,-z+4);
    const blades=new T.Group();scene.add(blades);blades.position.set(x,h,z+.72);
    for(let j=0;j<3;j++){
      const a=j*Math.PI*2/3;
      rod(0xffddb0,[0,0,0],[Math.sin(a)*h*.42,Math.cos(a)*h*.42,0],.49,'','cone');
    }
    bake(blades);rotors.push(blades);
  }
  for(let i=0;i<330;i++){
    const z=-592-rand()*103,x=path(-z)+(i%2?1:-1)*(6.57+rand()*26);
    pipe(0x576041,x,.58,z,.052,1.18,.052);
    piece('leaf',i%3?0xffae19:0xffcf55,x,1.22,z,.39,.38,.151);
    ball(bronze,x,1.22,z+.126,.15,.15,.13);
  }
  district(592,700);
  // Observatory domes and a tracking telescope on the high ridge.
  // Ridge observatory. The camera drops between these rock walls and passes
  // under a single wide span, then follows the boats into the lighthouse bay.
  const inlet=new T.Group();scene.add(inlet);
  const tidefalls=[],vessels=[];
  function island(u,d,r,height){
    pipe(0x58465a,u,height/2-3,-d,r,height+2,r);
    pipe(0x526b54,u,height-2,-d,r*1.02,.48,r*1.02);
    for(let j=0;j<20;j++){
      const a=Math.PI*j/10;
      piece('leaf',choose([0x523651,0x7c5561,0x644353,0x9b695f]),u+r*Math.sin(a),-2,-d+r*Math.cos(a),r*.23,height*(.54+rand()*.45),r*.24,[0,a,.08]);
    }
  }
  function fir(u,y,z,h){
    pipe(0x392f3c,u,y+.24*h,z,h*.038,h*.51,h*.038);
    for(let i=0;i<3;i++)piece('cone',[0x173743,0x1d4750,0x386052][i],u,y+h*(.385+i*.239),z,h*(.246-i*.051),h*.557,h*(.246-i*.051));
  }
  for(const s of [-1,1]){
    for(let i=0;i<32;i++){
      const d=666+i*8.1,offset=7*Math.sin(d*.043+1);
      const x=offset+s*(48+Math.sin(d*.069)*9+rand()*5);
      const alt=6+rand()*16+(i>4&&i<15?5:0);
      piece('leaf',choose([0x674762,0x594764,0x594259,0x714f67]),x,-3,-d,14,alt,14,[.04,0,.15*s]);
      piece('leaf',choose([0x564267,0x464064,0x745275]),x+s*33,-10,-d,33,alt*2.22,29,[0,rand(),.08*s]);
      piece('cone',choose([0x4e4167,0x684b70,0x544970]),x+s*73,6,-d,48,65+rand()*58,39);
      for(let j=0;j<10;j++){
        const a=rand()*8.3-3.6;
        fir(x+a,alt*.83-4,-d+rand()*6-3,3+rand()*7);
      }
      for(let j=0;j<4;j++)piece('leaf',choose([0x934f45,0x9d5756,0x8e6659,0x553248]),x-s*(11+rand()*3),-1.83,-d+j*3,3+rand()*5,1+rand()*5,4.6,[0,rand(),.13]);
    }
    for(let i=0;i<16;i++){
      const d=685+i*11.7,x=(s>0?39:-46)+Math.sin(i*.86)*8;
      if(d>748&&d<804&&s<0||Math.abs(d-813)<7)continue;
      const h=4+rand()*3;
      box(0x735064,x,-1.1,-d,17,4,10.3);
      box(0xbb7964,x,1+h*.5,-d,7.5,h,6.6);
      for(const roof of [-1,1]){
        box(0x3e344a,x+roof*1.87,h+1.94,-d,4.77,.48,7.6,[0,0,-roof*.48]);
        for(let k=0;k<2;k++)box(0xffc471,x+roof*3.78,2.24+k*1.87,-d, .14,1.07,1.28,null,'lit');
        box(0xffcb79,x+roof*1.86,3.23,-d+3.34,1.2,1.93,.14,null,'lit');
      }
      box(iron,x+2,h+3,-d-1,.74,2.5,.82);
      for(let k=0;k<4;k++){
        const px=x-s*8,pz=-d+4.2-k*2.8;
        pipe(iron,px,-.46,pz,.16,4.59,.16);
        ball(warm,px,1.84,pz,.16,.18,.16,null,'lit');
        if(k===1)lamps.push([px,1.84,pz,2.8]);
      }
    }
  }
  island(-46,785,20,3.8);island(21,754,11.6,2.9);
  // Falls break at different heights, with moving white ribbons and spray.
  for(const [x,d,h] of [[24,730,22],[-32,760,25],[30,791,31],[-26,836,15],[32,861,18]]){
    const s=Math.sign(x);
    for(let i=0;i<13;i++){
      piece('leaf',choose([0x4c3953,0x6b5261,0x9b6868]),x+9*s,-1.4,-d+i*1.54-9,11,h+3+rand()*6,7);
      fir(x+s*7,h,-d+rand()*16-8,4+rand()*7);
    }
    for(let j=0;j<22;j++){
      const z=-d-4+j*.36,top=h+2.8*Math.sin(j*.32);
      box(choose([0x49aab8,0x6bc5cc,0x5d98ae,0xaedbdf]),x-s*2.18,top*.5-2,z,.72,top,.46,[0,0,-s*.057]);
      for(let k=0;k<4;k++)ball(0xb0d8e0,x-s*(2+rand()*4),-2.04,z+rand(),.78,.34+rand()*.53,1.09);
    }
    tidefalls.push([x-s*2.7,h,d]);
  }
  bake(inlet);
  const cascading=new T.InstancedMesh(geometries.ball,new T.MeshBasicMaterial({color:0xffecdb,transparent:true,opacity:.57,depthWrite:false}),tidefalls.length*40);
  cascading.frustumCulled=false;inlet.add(cascading);
  // Travertine arch and small arches supporting the pedestrian deck.
  const spanZ=-813;
  for(const s of [-1,1]){
    for(let j=0;j<3;j++){
      const x=4+s*(15.7+j*10);
      box(0x916159,x,7,spanZ,3.8,20,5.86);
      box(0xd59160,x,1.3,spanZ,4.55,.78,6.7);
      box(0x694051,x,-1.02,spanZ,5,5.2,6.94);
      for(let n=0;n<16;n++){
        const a=Math.PI*(n+.5)/16;
        box(n%2?0xd69473:0xb9796b,x+s*(5+4.09*Math.cos(a)),9.58+4.1*Math.sin(a),spanZ,1.02,1.42,5.89,[0,0,-s*(Math.PI-a)]);
      }
    }
    for(let i=0;i<12;i++){
      const x=4+s*(2.22+3.38*i);
      pipe(bronze,x,18.67,spanZ+2.39,.091,3.38,.091);
      ball(0xffce86,x,20.25,spanZ+2.39,.29,.49,.29,null,'lit');
      lamps.push([x,20.25,spanZ+2.63,4.5]);
      if(i===11)continue;
      for(let j=0;j<8;j++){
        const p=k=>[x+s*3.38*k/8,19.71-.84*Math.sin(Math.PI*k/8),spanZ+2.39];
        rod(bronze,p(j),p(j+1),.023);if(j%2)ball(warm,...p(j),.068,.108,.068,null,'lit');
      }
    }
  }
  for(let i=0;i<44;i++){
    const a=Math.PI*(i+.5)/44,x=4+14.46*Math.cos(a),y=1+14.46*Math.sin(a);
    box(i%2?0xf1bc84:0xd98c6e,x,y,spanZ,1.16,1.82,6.39,[0,0,a-Math.PI/2]);
    box(warm,4+13.57*Math.cos(a),1+13.57*Math.sin(a),spanZ+3.22,1.01,.139,.14,[0,0,a-Math.PI/2],'lit');
    if(i%2===0)pipe(0x945054,x,(17+y)/2,spanZ,.235,17-y,.235);
  }
  box(0x975849,4,16.63,spanZ,93,1.69,5.91);
  box(cream,4,17.51,spanZ,94,.24,6.18);
  box(warm,4,16.18,spanZ+3.02,94,.118,.12,null,'lit');
  for(const s of [-1,1])rod(iron,[-42,18.36,spanZ+s*2.37],[50,18.36,spanZ+s*2.37],.071);
  bake(inlet);
  // Small sailing boats, each with a curved hull, coloured jib and timber cabin.
  for(const [x,d,size,tint] of [[-19,722,.78,0xce5b49],[6,768,.71,0xe8963f],[-14,798,.58,0x3a7582],
      [17,826,.8,0xd76645],[-5,845,.67,0xaa4857],[21,854,.5,0xd58032],[-20,858,.53,0xe9954a]]){
    const ship=new T.Group();
    ball(0x502f40,0,.27,0,5.92,1,1.85);
    ball(0xeee4b4,0,.81,0,5.67,.58,1.79);
    box(0xb86548,.95,1.73,0,3.94,1.33,2.17);box(0x453459,.95,2.46,0,4.16,.18,2.45);
    for(let k=0;k<4;k++)box(warm,k*.88-.43,1.86,1.12,.65,.52,.115,null,'lit');
    pipe(iron,-1.11,7,0,.106,14,.106);
    for(let k=0;k<36;k++){
      const w=1-k/36;
      box(k<4?tint:0xffedd0,-.96+2.67*w,2.87+.288*k,.33*Math.sin(w*3.14),5.21*w,.318,.12);
      box(tint,-1.21-1.94*w,2.2+.273*k,.12,3.78*w,.29,.084);
    }
    box(tint,-.32,13.64,0,1.72,.74,.085);
    bake(ship);inlet.add(ship);ship.scale.setScalar(size);vessels.push([ship,x,d]);
  }
  function moveInlet(t,v){
    inlet.visible=v>69&&v<130;
    if(!inlet.visible)return;
    let n=0;
    for(const [x,h,d] of tidefalls)for(let k=0;k<40;k++){
      const f=(t*(.41+.014*(k%6))+k*.612)%1;
      dummy.position.set(x+Math.sign(x)*(.39-1.26*f*f),h*(1-f*f)-2,-d-3.87+k%19*.41);
      dummy.scale.set(.055,.19+f*.86,.063);dummy.rotation.set(0,0,-Math.sign(x)*.07);dummy.updateMatrix();
      cascading.setMatrixAt(n++,dummy.matrix);
    }
    cascading.instanceMatrix.needsUpdate=true;
    vessels.forEach(([ship,x,d],i)=>{
      ship.position.set(x+.62*Math.sin(t*.157+i),-2.19+.074*Math.sin(t*1.44+i),-d);
      ship.rotation.set(.043*Math.cos(t+i),.25*Math.sin(i*12),.033*Math.sin(t*1.12+i));
    });
  }

  for(const [x,z,r] of [[-40,-791,10],[21,-754,7],[-58,-778,7]]){
    pipe(0xad7e76,x,4.82,z,r,9.64,r);
    pipe(0xffcb72,x,9.38,z,r+.49,.53,r+.49,null,'lit');
    ball(0x8c7d99,x,9.56,z,r,r,r,null,'metal');
    for(let j=0;j<24;j++){
      const a=j*Math.PI/12;
      box(j%3?warm:0x4f3d5d,x+r*Math.sin(a),6.55,z+r*Math.cos(a),.73,2.2,.23,[0,a,0],'lit');
    }
    rod(iron,[x,10,z],[x-8,24,z+6],1.76,'metal');
    rod(warm,[x-7.4,23,z+5.5],[x-8,24,z+6],2.01,'lit');
    rod(0x886390,[x-8,24,z+6],[x-8.3,24.55,z+6.3],2.08,'metal');
  }
  district(693,805);
  // Tidewater causeway and lighthouse.
  const beacon=new T.Group();
  const lx=-14,lz=-884;
  for(let i=0;i<9;i++){
    const a=i*Math.PI*2/9;
    rod(iron,[lx+2.47*Math.sin(a),22.23,lz+2.47*Math.cos(a)],[lx+2.47*Math.sin(a),23.01,lz+2.47*Math.cos(a)],.05);
    if(i<6)box(0xffe19b,lx+.11,4.64+i*2.43,lz+2.95-.175*i,.67,.91,.28,null,'lit');
  }
  piece('ring',iron,lx,23.01,lz,2.5,2.5,2,[Math.PI/2,0,0]);
  for(let i=0;i<16;i++)piece('leaf',choose([0x855465,0x514459,0xbb836f]),lx+rand()*16-8,-1,lz+rand()*13-6,4.15,2.33+rand()*3,4.5);
  for(let j=0;j<6;j++){
    const r=3.06-.23*j;
    pipe(j%2?0xffdfb4:0xd84936,lx,3+j*3.4,lz,r,3.44,r);
  }
  pipe(iron,lx,22,lz,2.6,.72,2.6);pipe(warm,lx,23.5,lz,1.51,2.7,1.51,null,'lit');
  piece('cone',0x8b3b51,lx,25.7,lz,2.29,1.92,2.29);
  for(let j=0;j<8;j++)pipe(iron,lx+1.5*Math.sin(j*Math.PI/4),23.4,lz+1.5*Math.cos(j*Math.PI/4),.09,2.65,.09);
  lamps.push([lx,23.5,lz+1.64,12]);
  district(778,895);
  const beam=new T.Mesh(new T.ConeGeometry(6,59,24,1,true),new T.MeshBasicMaterial({color:0xffef99,transparent:true,opacity:.117,side:T.DoubleSide,depthWrite:false}));
  beam.rotation.z=Math.PI/2;beam.position.x=29.5;beacon.add(beam);beacon.position.set(lx,23.5,lz);scene.add(beacon);

  // Brussels, seen from above, then in orbit. Rotate a cube onto a body diagonal.
  const city=new T.Group(),atom=[],axis=new T.Quaternion().setFromUnitVectors(new V(1,1,1).normalize(),up);
  scene.add(city);city.position.z=-1109;
  for(const x of [-10,10])for(const y of [-10,10])for(const z of [-10,10]){
    const p=new V(x,y,z).applyQuaternion(axis).addScaledVector(up,21.65).toArray();
    atom.push(p);
    if(p[1]<17&&p[1]>6)rod(0x926785,p,[1.23*p[0],0,1.23*p[2]],.69,'metal');
  }
  atom.push([0,21.65,0]);
  for(const [i,p] of atom.entries()){
    ball(0xb0afcc,...p,3.96,3.96,3.96,null,'metal');
    for(const h of [-.52,0,.52])piece('ring',h?0xb97274:warm,p[0],p[1]+h,p[2],3.968,3.968,1.5,[Math.PI/2,0,0],h?'':'lit');
    for(let j=0;j<i;j++)if(new V(...atom[j]).distanceTo(new V(...p))<20.1)rod(0xc6a4a9,p,atom[j],.611,'metal');
  }
  pipe(0x89577c,0,-1.67,0,42,3.32,42);
  for(let i=0;i<6;i++)piece('ring',i%2?0xdc9486:0xffcf88,0,0,0,25+i*3,25+i*3,2.5,[Math.PI/2,0,0],i%2?'':'lit');
  for(let i=0;i<120;i++){
    const a=i*2.39996,r=75+rand()*75,x=r*Math.cos(a),z=r*Math.sin(a),h=6+rand()*33;
    if(z < 0 && Math.abs(x) < 36)continue;
    box(choose([0x584567,0x936077,0x734f71,0x4d405e]),x,h/2-1.37,z,9.2,h+2.74,9);
    for(let n=2;n<h;n+=3){
      if(rand()>.38)box(choose([warm,0xffad78,0xf7a5ba]),x,n,z,9.27,.31,9.07,null,'lit');
    }
    box(0x704565,x,h,z,5,3,4);
    if(i%7===0){pipe(iron,x,h+3,z,.11,6,.11);ball(0xff5248,x,h+6,z,.34,.34,.34,null,'lit')}
  }
  for(let i=0;i<48;i++){
    const a=i*Math.PI/24,x=31*Math.cos(a),z=31*Math.sin(a);
    if(i%2){light(x,z);lamps.at(-1)[2]-=1109}
    else{tree(x,z);shadows.at(-1)[2]-=1109}
  }
  bake(city);
  // Scooter model in metres. Wheels spin around their axles, rider and chassis bank together.
  const vehicle=new T.Group(), rider=new T.Group(), wheels=[];
  scene.add(vehicle);vehicle.add(rider);
  const yellow=0xffa51a, leather=0x89442a, navy=0x222140,steel=0xd7c6b2,skin=0xab5738;
  for(const z of [-.68,.68]){
    const wheel=new T.Group();wheel.position.set(0,.263,z);vehicle.add(wheel);
    piece('tire',0x1e1723,0,0,0,.205,.205,.29,[0,Math.PI/2,0]);
    pipe(steel,0,0,0,.156,.15,.156,[0,0,Math.PI/2],'metal');
    for(let i=0;i<6;i++)for(const s of [-1,1])box(iron,s*.08,.092*Math.sin(i*1.047),.092*Math.cos(i*1.047),.03,.04,.05);
    bake(wheel);wheels.push(wheel);
  }
  box(yellow,0,.29,-.07,.45,.092,.99);
  ball(yellow,0,.485,.43,.31,.27,.56,null,'metal');
  ball(yellow,0,.48,-.68,.14,.099,.32,null,'metal');
  ball(yellow,0,.66,-.48,.27,.51,.109,[.31,0,0],'metal');
  rod(iron,[0,.24,-.68],[0,1.08,-.52],.05,'metal');
  ball(yellow,0,1.064,-.52,.164,.14,.17,null,'metal');
  ball(cream,0,1.075,-.651,.115,.115,.052,null,'lit');
  rod(iron,[-.46,1.07,-.47],[.46,1.07,-.47],.043);
  ball(leather,0,.747,.332,.255,.11,.491);
  ball(steel,0,.594,.938,.117,.082,.051,null,'metal');
  ball(0xff3824,0,.594,.962,.099,.061,.051,null,'lit');
  box(cream,0,.46,.955,.178,.11,.033);
  box(iron,0,.465,.975,.115,.024,.005);
  pipe(steel,.205,.24,.65,.065,.52,.065,[Math.PI/2,0,0],'metal');
  pipe(iron,.205,.24,.912,.047,.015,.047,[Math.PI/2,0,0]);
  for(const s of [-1,1]){
    rod(steel,[s*.31,1.06,-.47],[s*.498,1.31,-.51],.011,'metal');
    ball(steel,s*.498,1.31,-.51,.079,.068,.038,null,'metal');
    ball(0xbfbce2,s*.498,1.31,-.48,.063,.052,.02);
    for(let i=0;i<3;i++)box(bronze,s*.282,.45+i*.047,.56,.025,.013,.14);
    rod(steel,[s*.25,.49,.54],[s*.14,.49,.91],.014,'metal');
  }
  bake(vehicle);
  // Helmet, luggage and drivetrain. The driver is one rig with independent
  // elbow, knee and wing pivots, shared across road, flight and walking.
  const pi=Math.PI,tau=pi*2,sides=[-1,1],{sin,cos}=Math;
  const trim=0xffdf9b,ink=0x16172a,denimBlue=0x323956,amber=0xf98223;
  const hoop=(...a)=>piece('ring',...a);
  for(const wheel of wheels){
    for(const s of sides){
      for(const r of [.099,.16,.181])hoop(r>.17?cream:steel,s*.083,0,0,r,r,.128,[0,pi/2,0],'metal');
      pipe(bronze,s*.09,0,0,.061,.04,.061,[0,0,pi/2]);
      pipe(steel,s*.121,0,0,.033,.02,.033,[0,0,pi/2],'metal');
      for(let i=0;i<12;i++){
        let a=i*pi/6;
        rod(steel,[s*.096,.045*sin(a),.045*cos(a)],[s*.086,.146*sin(a+.2),.146*cos(a+.2)],.008,'metal');
      }
    }
    for(let i=0;i<36;i++){
      const a=i*tau/36;
      box(0x302834,0,.262*sin(a),.262*cos(a),.079,.013,.008,[-a,0,.22]);
    }
    bake(wheel);
  }
  for(const s of sides){
    rod(steel,[s*.13,.24,-.68],[s*.093,.79,-.574],.024,'metal');
    for(let k=0;k<11;k++)pipe(iron,s*(.124-k*.0014),.326+k*.018,-.667+k*.003,.03,.009,.03,[.18,0,0]);
    rod(iron,[s*.27,1.07,-.47],[s*.477,1.07,-.47],.045);
    rod(steel,[s*.293,1.046,-.535],[s*.465,1.048,-.549],.012,'metal');
    for(const y of [.285,.326])rod(y<.3?steel:ink,[s*.218,y,-.48],[s*.218,y,.24],.012,'metal');
    for(let k=0;k<9;k++)box(iron,s*.159,.345,-.409+.043*k,.12,.013,.016);
    for(let k=0;k<4;k++)box(bronze,s*.299,.456+.036*k,.476,.019,.015,.188,[0,-s*.049,-.05]);
    for(let j=0;j<17;j++){
      const pt=a=>[s*.269*cos(a),.489+.141*sin(a),.43+.461*sin(a)];
      rod(steel,pt(j*pi/34),pt((j+1)*pi/34),.01,'metal');
    }
    ball(steel,s*.22,.604,.801,.067,.046,.058,null,'metal');
    ball(amber,s*.226,.609,.827,.049,.036,.052,null,'lit');
    ball(amber,s*.192,.928,-.589,.049,.073,.036,null,'lit');
    rod(steel,[s*.208,.642,.56],[s*.208,.84,.834],.016,'metal');
    rod(steel,[s*.208,.84,.834],[s*.208,.84,1.012],.014,'metal');
    for(let j=0;j<7;j++)box(0xe09e53,s*.234,.762,.28+j*.044,.017,.027,.02);
    for(let j=0;j<3;j++)box(0xffdc92,s*.223,.65+j*.023,-.503,.02,.012,.105);
  }
  for(let j=0;j<5;j++)rod(steel,[-.208,.84,.834+.045*j],[.208,.84,.834+.045*j],.012,'metal');
  for(let j=0;j<6;j++)box(ink,-.065+j*.025,.438,.977,.012,.021,.006);
  for(const r of [.11,.127])hoop(steel,0,1.074,-.677,r,r,.34,null,'metal');
  box(ink,0,1.111,-.372,.151,.06,.049,[-.5,0,0]);box(0x75e6d9,0,1.12,-.347,.109,.025,.018,[-.5,0,0],'lit');
  for(let i=0;i<16;i++){
    const a=i*pi/16,b=(i+1)*pi/16;
    rod(trim,[.255*cos(a),.741,.332+.491*sin(a)],[.255*cos(b),.741,.332+.491*sin(b)],.009);
  }
  bake(vehicle);
  vehicle.remove(rider);scene.add(rider);
  const bodyRig=new T.Group(),helmet=new T.Group(),pack=new T.Group();
  rider.add(bodyRig);bodyRig.add(helmet,pack);
  ball(denimBlue,0,.01,0,.207,.158,.207);
  ball(navy,0,.283,-.048,.24,.361,.174,[-.16,0,0]);
  ball(0x393359,0,.495,-.053,.24,.107,.192);
  ball(0x383754,0,.371,.068,.234,.197,.126);
  ball(skin,0,.53,-.104,.097,.176,.106);
  for(const s of sides){
    rod(leather,[s*.148,.55,-.134],[s*.206,.283,.028],.029);
    rod(leather,[s*.148,.55,-.134],[s*.154,.45,.133],.035);
    rod(0x494766,[s*.18,.39,-.134],[s*.16,.08,-.096],.018);
    box(steel,s*.188,.305,-.01,.05,.05,.019);
  }
  for(const y of [.497,.526,.553])ball(0xd7412a,0,y,-.111,.176,.049,.156);
  bake(bodyRig);
  helmet.position.set(0,.707,-.121);
  ball(skin,0,-.068,-.025,.13,.171,.132);
  ball(0x252435,0,-.103,.032,.153,.094,.138);
  ball(yellow,0,.045,.003,.181,.192,.19,null,'metal');
  ball(ink,0,.008,-.116,.186,.101,.11,null,'metal');
  ball(0x253149,0,.022,-.14,.176,.077,.095,null,'metal');
  ball(0xb66544,0,-.09,-.131,.034,.037,.044);
  for(let i=0;i<8;i++){
    const p=k=>[(k-4)*.012,-.132+(k-4)**2*.00076,-.144+.00036*(k-4)**2];
    rod(0x572232,p(i),p(i+1),.006);
  }
  for(const s of sides){
    ball(ink,s*.16,-.049,.003,.044,.093,.093);
    pipe(steel,s*.193,-.012,-.025,.044,.029,.044,[0,0,pi/2],'metal');
    pipe(0xca7d28,s*.211,-.012,-.025,.027,.006,.027,[0,0,pi/2]);
    rod(ink,[s*.151,-.044,.007],[s*.081,-.205,-.106],.017);
    for(let k=0;k<18;k++){
      const point=a=>[s*.024,.046+.193*cos(a),.004+.192*sin(a)];
      rod(cream,point(k*.156-1.02),point((k+1)*.156-1.02),.011);
    }
    for(let k=0;k<3;k++)box(0xa5c1c7,s*(.091+k*.019),.028,-.224+k*.009,.011,.085,.008,[0,-s*.53,-.39],'lit');
  }
  for(let k=0;k<5;k++)box(ink,(k-2)*.022,-.02,.182,.011,.03,.011);
  ball(cream,0,.067,.191,.041,.04,.008);box(0xe86424,0,.067,.2,.033,.033,.006,[0,0,.786]);
  bake(helmet);
  
  pack.position.set(0,.276,.135);
  ball(leather,0,0,.012,.21,.261,.132);
  box(0xa7542f,0,0,.038,.352,.369,.171);
  ball(0xc76a36,0,.097,.108,.197,.108,.069);
  box(0x733625,0,-.087,.13,.267,.14,.061);
  box(0xc27446,0,-.064,.166,.253,.057,.019);
  for(const s of sides){
    box(0x593126,s*.106,.036,.171,.034,.205,.023);
    box(gold,s*.106,.004,.189,.052,.048,.015,null,'metal');
    box(0x623228,s*.106,.007,.2,.034,.019,.005);
    for(let j=0;j<9;j++)box(trim,s*.14,.119-j*.024,.145,.005,.011,.006);
    rod(0x69342c,[s*.089,.213,0],[s*.085,.291,0],.013);
    rod(leather,[s*.085,.291,0],[0,.302,0],.013);
  }
  box(trim,0,.108,.18,.073,.061,.008,[0,0,pi/4]);
  box(0x165769,0,.109,.188,.053,.046,.006,[0,0,pi/4]);
  bake(pack);
  const limbs=[];
  function limb(color,r,trimColor){
    const group=new T.Group();rider.add(group);
    piece('taper',color,0,.5,0,r,1,r);
    ball(color,0,0,0,r,.228,r);
    ball(color,0,.981,0,r*.74,.171,r*.74);
    for(let i=0;i<2;i++)pipe(i?trimColor:ink,0,.8+.071*i,0,r*.786,.063,r*.786);
    bake(group);return group;
  }
  const wings=[];
  for(const s of sides){
    const upper=limb(navy,.096,0x465173),lower=limb(navy,.084,amber),thigh=limb(denimBlue,.109,0x3e3a54),shin=limb(dark,.086,denimBlue);
    const hand=new T.Group(),shoe=new T.Group();rider.add(hand,shoe);
    ball(skin,0,0,0,.065,.057,.071);
    ball(leather,s*.011,.013,.018,.064,.055,.049);
    ball(skin,-s*.044,.024,-.017,.026,.025,.058);
    for(let j=0;j<4;j++)ball(skin,(j-1.5)*.025,.048,-.016,.014,.046+.009*sin(j),.026);
    bake(hand);
    ball(cream,0,.08,-.049,.088,.075,.164);
    ball(0xf2ad59,0,.036,-.049,.089,.032,.167);
    ball(ink,0,.106,.026,.089,.053,.082);
    for(let i=0;i<3;i++)box(0x9b6249,0,.154,-.038-.027*i,.084,.008,.011);
    bake(shoe);limbs.push({s,upper,lower,thigh,shin,hand,shoe});
    // The brass spars fold in as the pilot goes through the laurel wreath.
    const wing=new T.Group();pack.add(wing);wing.position.set(s*.112,.065,.022);
    for(let i=0;i<9;i++){
      const f=i/8,x=s*(.42+f*1.065),z=.19+.31*f,y=.018+.214*f;
      const a=[s*.038,.026,0],tip=[x,y,z+.43*(1-f)];
      const c=new V(...a),end=new V(...tip),axis=end.clone().sub(c),mid=c.lerp(end,.51);
      const rot=new T.Quaternion().setFromUnitVectors(up,axis.clone().normalize());
      ball([0x146477,0x218e98,0xffbb50,0xffe9b6,0x429e9b,0x157b88,0x1e6479,0x0e465f,0xf9a939][i],...mid.toArray(),.092,axis.length()*.555,.07,rot);
      rod(trim,[a[0],.085,.04],[x,y+.034,tip[2]],.012,'metal');
      ball(0xffdf9c,x,y+.03,tip[2],.026,.029,.029,null,'lit');
    }
    rod(gold,[0,0,0],[s*1.53,.241,.503],.036,'metal');
    rod(0x096878,[s*1.53,.241,.503],[s*1.75,.39,.604],.04);
    ball(cream,s*1.75,.39,.604,.047,.047,.047,null,'lit');
    bake(wing);wings.push(wing);
  }
  const scarf=new T.Group();bodyRig.add(scarf);scarf.position.set(-.139,.535,-.017);
  for(let j=0;j<8;j++)box(j===6?trim:0xdd4026,-.031*j,.018*sin(j*.83),j*.073,.115,.035,.107,[0,-.36,.1]);
  bake(scarf);
  const P=new V(),Q=new V(),D=new V(),support=new V();
  function pose(part,a,b){
    D.copy(b).sub(a);part.position.copy(a);part.scale.y=D.length();
    part.quaternion.setFromUnitVectors(up,D.normalize());
  }
  const trailX=d=>3.9*smooth(32,48,d)-9.1*smooth(49,68,d)+8.3*smooth(69,87,d)-3.1*smooth(88,99,d);
  const floorHeight=d=>.082+1.74*sin(pi*clamp((d-8)/24))+.16*smooth(7.24,8.5,d)*(1-smooth(31,32.7,d))+.15*smooth(96.6,99.1,d);
  function followPilot(t,v,bank,portrait,view){
    const launch=smooth(59.6,63.7,v),land=smooth(216.5,224,v),flying=launch*(1-land);
    const away=(view==='scenery'?smooth(60,64,v):0);
    const tuck=smooth(135,143,v)*(1-smooth(148,154,v));
    const interior=smooth(284,289,v);
    const wave=smooth(314,316.5,v);
    const [roomX,roomD,roomYaw,pace]=flight(v,[
      [283,0,101.21,0,101.2],[286,-.12,104.21,.13,104.21],[290,-.81,106.92,.46,107.01],
      [295,-4.04,107.73,.72,110.5],[297,-3.86,107.64,-.35,110.75],
      [299,-2.13,107.64,-1.14,112.48],[301,-1.05,108.64,-.93,113.99],
      [305,1.57,108.51,-1.17,116.66],
      [308,1.9,108.67,-1.25,117.43],[310,1.63,109.21,-.1,118.2],
      [313,-.55,109.64,1.12,120.54],[316,-1.18,109.22,2.84,121.4],[320,-1.18,109.22,2.9,121.4]
    ]);
    const glideScale=1-.35*tuck;
    rider.visible=away<1;
    vehicle.visible=v<65;
    const lift=smooth(59.4,61.8,v);

    if(!rider.visible){shade.visible=vehicle.visible;return}
    P.set(0,.91,.155).applyQuaternion(vehicle.quaternion).add(vehicle.position);
    const fov=Math.tan(camera.fov*pi/360),aft=(portrait?7.06:5.27)-tuck*(portrait?4.54:3.14);
    const side=(portrait?-.046:-.117)+.074*sin(v*.22);
    const flightY=-.382+.036*cos(v*.48)+.103*tuck+.069*smooth(155,165,v)*(1-smooth(181,185,v));
    Q.set(side*aft*fov*(1-tuck),flightY*aft*fov,-aft).applyQuaternion(camera.quaternion).add(camera.position);
    // A gentle lift from the saddle. The road sweeps down underneath him.
    Q.y=Math.max(1.23,Q.y+.072*sin(.93*t));
    P.lerp(Q,launch);P.y+=1.66*lift*(1-launch);
    // Release the steering line before the climbing camera turns across the road.
    if(v>59.6&&v<63.7){
      const right=D.set(1,0,0).applyQuaternion(camera.quaternion);
      P.addScaledVector(right,Q.sub(P).dot(right)*smooth(59.6,61.65,v));
      P.y+=.91*smooth(61.1,62.41,v)*(1-smooth(62.41,63.7,v));
    }
    const at=-camera.position.z-1280;
    const walkD=at+3.14+.48*(portrait?1:0)-smooth(94,101,at)*1.1;
    const dist=Math.min(105.77,walkD),face=-(trailX(dist+.45)-trailX(dist-.45));
    const stride=mix(dist,pace,interior)*4.23;
    const run=land*(1-smooth(312.6,315.5,v))*(1-.76*smooth(292,295,v)*(1-smooth(297,299,v)))*(1-.86*smooth(304,306,v)*(1-smooth(308,310,v)));
    const bob=.043*run*Math.abs(cos(stride));
    const px=trailX(dist)+.12*sin(dist*.23)-.68*smooth(99,105,dist);
    const ground=floorHeight(dist);
    support.set(mix(px,roomX,interior),ground+.896+bob,-1280-mix(dist,roomD,interior));
    P.lerp(support,land);
    rider.position.copy(P);
    rider.scale.setScalar((1-away)*glideScale);
    rider.quaternion.copy(vehicle.quaternion);
    const camTurn=Math.atan2(-lookDir.x,-lookDir.z);
    const angle=mix(Math.atan(face),roomYaw,interior)+.087*sin(stride)*run;
    const airQ=new T.Quaternion().setFromEuler(new T.Euler(
      mix(-.57+.19*tuck+Math.asin(lookDir.y)*.78,0,land),mix(camTurn+.103*sin(v*.34),angle,land),
      flying*(.111*sin(v*.54)+.052*sin(t*1.42)),'YXZ'));
    rider.quaternion.slerp(airQ,launch);
    bodyRig.rotation.x=.028*run+.012*sin(t*2.9);
    helmet.rotation.y=.132*sin(v*.4)+.051*sin(t*1.8);
    helmet.rotation.x=.42*flying+.04*cos(v*.37)+.082*wave;
    pack.rotation.z=.058*sin(stride)*run;
    scarf.rotation.x=mix(.22,1.16,land)+.096*sin(t*4+v);
    scarf.rotation.y=-.084+.157*sin(t*4.1+v);
    const opened=smooth(59.5,62.7,v)*(1-smooth(218,224,v))*(1-.58*tuck);
    for(const [i,arm] of limbs.entries()){
      const {s,upper,lower,hand,thigh,shin,shoe}=arm;
      wings[i].rotation.z=s*(.045+.074*sin(t*2.1+v));
      wings[i].rotation.y=-s*.96*(1-opened);
      wings[i].scale.setScalar(opened);wings[i].visible=opened>.005;
      const beat=sin(stride)*s,raise=Math.max(0,-s*cos(stride))*run;
      const shoulder=new V(s*.178,.435,-.105),elbow=new V(s*.319,.215,-.288),fist=new V(s*.39,.183,-.619);
      elbow.lerp(new V(s*.474,.34,.061),launch).lerp(new V(s*.257,.168,.116*beat*run),land);
      fist.lerp(new V(s*.721,.193,.136),launch).lerp(new V(s*.244,-.103,.246*beat*run-.156),land);
      if(s>0){
        elbow.lerp(new V(.462,.416,-.104),wave);
        fist.lerp(new V(.53+.113*sin(t*5.6),.72,-.188),wave);
        hand.rotation.z=-wave*(.15+.45*sin(t*5.6));
      }
      pose(upper,shoulder,elbow);pose(lower,elbow,fist);hand.position.copy(fist);
      const hip=new V(s*.126,0,0),knee=new V(s*.232,-.196,-.405),foot=new V(s*.186,-.556,-.289);
      knee.lerp(new V(s*.122,-.38,.142+.046*sin(t*2+s)),launch);
      foot.lerp(new V(s*.199,-.71,.413+.072*sin(2.5*t+s)),launch);
      knee.lerp(new V(s*.134,-.392+.094*raise,-.076-.151*beat*run-.074*raise),land);
      foot.lerp(new V(s*.129,-.896-bob+.182*raise,-.314*beat*run),land);
      pose(thigh,hip,knee);pose(shin,knee,foot.clone().add(new V(0,.109,.026)));
      shoe.position.copy(foot);shoe.rotation.x=.49*flying-.18*raise;
    }
    shade.visible=vehicle.visible||land>.72;
    if(land>.72){
      shade.position.set(P.x,ground+.071,P.z);shade.scale.set(1,.48,1);shade.rotation.z=angle;
    }else shade.scale.set(1.25,1.16,1);
  }

  const shadow=document.createElement('canvas');shadow.width=shadow.height=128;
  const ctx=shadow.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'rgba(21,12,35,.92)');g.addColorStop(.63,'rgba(21,12,35,.50)');g.addColorStop(1,'rgba(21,12,35,0)');
  ctx.fillStyle=g;ctx.fillRect(0,0,128,128);
  const shade=new T.Mesh(new T.PlaneGeometry(1.58,2.92),new T.MeshBasicMaterial({map:new T.CanvasTexture(shadow),transparent:true,depthWrite:false,side:T.DoubleSide}));
  shade.material.map.colorSpace=T.SRGBColorSpace;
  shade.scale.set(1.25,1.16,1);
  shade.rotation.x=-Math.PI/2;scene.add(shade);

  function gradientTexture(stops){
    const c=document.createElement('canvas');c.width=c.height=128;
    const ct=c.getContext('2d'),gr=ct.createRadialGradient(64,64,0,64,64,64);
    stops.forEach(([p,v])=>gr.addColorStop(p,v));ct.fillStyle=gr;ct.fillRect(0,0,128,128);
    const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex;
  }
  const glowTexture=gradientTexture([[0,'#fff4ad'],[.12,'#ffe59acf'],[.48,'#ff833046'],[1,'#ff462000']]);
  const lightMat=new T.SpriteMaterial({map:glowTexture,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.76});
  const flares=lamps.map(([x,y,z,w])=>{
    const sp=new T.Sprite(lightMat);sp.position.set(x,y,z);sp.scale.set(w,w,1);scene.add(sp);return sp;
  });
  const grounds=new T.InstancedMesh(new T.PlaneGeometry(),shade.material,shadows.length);
  shadows.forEach(([x,y,z,w,h],i)=>{
    dummy.rotation.set(-Math.PI/2,0,0);dummy.scale.set(w,h,1);dummy.position.set(x+.53,y,z+.68);dummy.updateMatrix();grounds.setMatrixAt(i,dummy.matrix);
  });scene.add(grounds);
  // Billboards are positioned in world space around the flight path.
  function cloudTexture(){
    const c=document.createElement('canvas');c.width=640;c.height=320;
    const ctx=c.getContext('2d');
    for(let i=0;i<550;i++){
      const dx=(rand()-.5)*470,x=320+dx,y=169+rand()*68-(1-Math.abs(dx)/235)*rand()*110;
      const r=rand()*51+26;
      const g=ctx.createRadialGradient(x,y,0,x,y,r);
      const v=clamp((y-75)/140),color=[255-58*v,222-87*v,187-18*v].map(Math.round).join(',');
      g.addColorStop(0,'rgba('+color+',.65)');g.addColorStop(.46,'rgba('+color+',.38)');g.addColorStop(1,'rgba('+color+',0)');
      ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
    }
    const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex;
  }
  const cloudMap=cloudTexture(),clouds=[];
  for(let i=0;i<93;i++){
    const plane=new T.Sprite(new T.SpriteMaterial({map:cloudMap,depthWrite:false,transparent:true,fog:false}));
    const w=32+rand()*68;
    plane.position.set((rand()-.5)*245,44+rand()*58,-941-rand()*224);plane.scale.set(w,w*.5,1);
    clouds.push(plane);scene.add(plane);
  }
  const aura=new T.Sprite(new T.SpriteMaterial({map:glowTexture,depthWrite:false,blending:T.AdditiveBlending}));
  aura.position.set(0,ringY,-927.25);aura.scale.set(8,8,1);scene.add(aura);
  const drift=[];
  for(let i=0;i<350;i++)drift.push(180*rand()-90,30+rand()*99,-941-rand()*200);
  const sparks=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(drift,3)),new T.PointsMaterial({color:0xffddaa,size:.17,depthWrite:false}));scene.add(sparks);
  const animateValley=window.buildValley({T,scene,geometries,piece,bake,box,ball,pipe,rod,rand,choose,glowTexture,shade,smooth,clamp,plaza});
  // The aerial portion exposes more of the land on both sides of the road.
  // Lay out fields along the bend, leaving a clear corridor for the camera.
  for(let band=0;band<8;band++){
    const d=423+band*46;
    for(const s of [-1,1]){
      for(let i=0;i<26;i++){
        const u=d+rand()*46,x=path(u)+s*(38+rand()*53),h=3+rand()*6;
        if(u>775||Math.abs(u-587)<4)continue;
        pipe(0x69303a,x,h*.25,-u,.19,h*.5,.19);
        for(let j=0;j<3;j++)piece('cone',choose([0x30515b,0x375c4a,0x46514a]),x,h*(.43+j*.22),-u,h*(.32-.061*j),h*.71,h*(.32-.061*j));
      }
      for(let j=0;j<5;j++){
        const u=d+4+j*8,x=path(u)+s*18;
        if(u>685||u>518&&u<554)continue;
        for(let k=0;k<3;k++){
          const cx=x+s*3*k;
          piece('leaf',choose([0x698147,0xb97639,0xc8904f,0x994a4b]),cx,.096,-u,1.65,.8,2.38,[0,yaw(u),0]);
        }
      }
    }
    district(d,d+47);
  }
  for(const s of [-1,1]){
    for(let i=0;i<9;i++){
      const x=-8+s*(7+i*3.5);
      if(s===1&&x>2)continue;
      box(0xbf825b,x,.013,-526,3.5,.115,11);
      for(const z of [-522,-531]){
        pipe(0x672836,x,1,z,.17,2,.17);
        piece('leaf',i%2?0xc66952:0x8b9845,x,2.55,z,1.69,1.84,1.57);
        pipe(0xd69162,x,.29,z,.77,.58,.77);
      }
    }
  }
  district(510,545);
  const sky=document.getElementById('sky');
  const soft=/swiftshader|software|llvmpipe/i.test((()=>{
    const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
    return ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'';
  })());
  let quality=1,frameSamples=0,frameCost=0;
  function resize(){
    camera.aspect=innerWidth/innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt((soft?530000:1550000)/(innerWidth*innerHeight)))*quality);
    renderer.setSize(innerWidth,innerHeight,false);camera.updateProjectionMatrix();
    const portrait=camera.aspect<=1;
    const aspect=Math.min(2,camera.aspect),theta=Math.atan(aspect*.195-.073)+Math.atan(.21*aspect);
    traveler.position.set(8+5.53*Math.tan(theta),0,77.81);traveler.rotation.y=.33;
  }
  resize();addEventListener('resize',resize);
  // Adjust the drawing buffer only, keeping layout, controls and travel unchanged.
  function adapt(dt){
    if(!dt||dt>.099||soft)return;
    frameCost+=dt;
    if(++frameSamples<75)return;
    const cost=frameCost/frameSamples;
    frameCost=frameSamples=0;
    if(cost>.033&&quality>.73){
      quality=Math.max(.72,quality-.14);resize();
    }else if(cost<.019&&quality<1){
      quality=Math.min(1,quality+.07);resize();
    }
  }

  // Non-uniform Hermite interpolation keeps the camera moving through keyframes
  // without overshooting the bridge, the statue or the centre of the wreath.
  function flight(t,stops){
    const n=stops.length-1;
    let j=0;while(j<n-1&&stops[j+1][0]<t)j++;
    const a=stops[j],b=stops[j+1],dur=b[0]-a[0],f=clamp((t-a[0])/dur),f2=f*f;
    return a.slice(1).map((v,k)=>{
      const i=k+1;
      function slope(l){
        if(!l||l===n)return 0;
        const [p,q,r]=stops.slice(l-1,l+2);
        const u=(q[i]-p[i])/(q[0]-p[0]),w=(r[i]-q[i])/(r[0]-q[0]);
        return u*w>0?2*u*w/(u+w):0;
      }
      return v+(b[i]-v)*f2*(3-2*f)+dur*(slope(j)*f*(1-f)*(1-f)-slope(j+1)*f2*(1-f));
    });
  }
  const fogBase=new T.Color(0xffb497),cool=new T.Color(0x835d92),moon=new T.Color(0x56447e);
  const lookDir=new V();
  function paint(t,progress,lane,bank,look,mood,mode='follow'){
    const inserted=Math.min(60,Math.max(0,progress-63.6)), p=progress-inserted;
    const aspect=camera.aspect,portrait=aspect<=1,thin=clamp((1.35-aspect)/.85),wide=Math.min(2,aspect);
    const u=Math.max(0,Math.min(51,p-17));
    const meter=u<3?u*u/6:u>48?48-(51-u)*(51-u)/6:u-1.5;
    const d=5+meter*9.54+448*(inserted/60),rolling=smooth(15.4,19.4,p),stop=smooth(55,62,progress);
    const laneX=mix(portrait?.83:Math.min(1.6,aspect*.76),lane*(1-stop),rolling);
    const x=path(d)+laneX,z=-d,turn=yaw(d),lean=(yaw(d+4)-yaw(d-4))*.98;
    vehicle.position.set(x,.008,z+11*smooth(59.72,65,progress));
    vehicle.rotation.set(0,mix(1.12,turn,rolling),-bank*.19+lean,'YXZ');

    shade.position.set(x+.09,.026,vehicle.position.z+.19);shade.rotation.z=vehicle.rotation.y;
    wheels.forEach(w=>w.rotation.x=-d/.262);
    wheel.rotation.z=t*.074;farwheel.rotation.z=-t*.05;
    const back=6.17+thin*1.14,follow=path(d-back)+laneX*.66;
    const chaseX=path(d+3)+laneX*.81;
    const side=portrait?0:.72;
    let route;
    if(p<=19.4){
      const passenger=portrait?1.19:-.23;
      route=flight(p,[
        [0,8,1.75,83.34,8+103*(.195*wide-.073),1.75+13+9*thin,-20],
        [1.9,7.4,4.91,74,13,19,-19],
        [4.9,3.4,7.6,33,.32,11,-18],
        [6.9,-1.8,3.4,6.7,.13,3.6,-11],
        [8.5,-.59,1.31,portrait?1.85:-.1,passenger,portrait?2.58:1.41,-7],
        [15.2,.03,1.19,portrait?1.56:-.18,passenger,portrait?2.69:1.34,-7],
        [19.4,follow,1.58,z+back,chaseX,1.73,z-3]
      ]);
    }else if(progress<60){
      const onBend=smooth(24,31,p)*(1-smooth(43,47,p));
      const arc=side*(onBend*Math.sin((p-24)*.31)+.39*Math.sin((progress-19.4)*.41))*(1-stop);
      route=[follow+arc,1.58+onBend*.26,z+back,chaseX-arc*.42,1.73+onBend*.23,z-3];
    }else{
      // Travel beyond the rider, up the clock tower and across the train.
      const v=progress;
      const opening=flight(v,[
        [57,0,2,-356,0,2,-365],
        [60,path(395),2,-395,path(408),2.9,-409],
        [64,12,13,-432,24,9,-469],
        [68,24,19,-477,-5,12,-539],
        [71,16,23,-508,-5,15,-541],
        [74,11,22,-535,1,12,-569],
        [78,3,19,-568,13,10,-598],
        [82,12,17,-594,25,13,-635],
        [88,28,15,-642,21,10,-675],
        [94,12,14,-681,-2,9,-718],
        [98,1,22,-707,-4,7,-755],
        [101,-7,21,-733,-17,8,-776],
        [104,-13,15,-759,-25,9,-796],
        [107,-8,8,-784,0,6,-813],
        [111,4,4.67,-813,7,4.11,-845],
        [114.6,10,5.31,-842,-4,10,-884],
        [118,5,11,-861,-14,16,-884],
        [121,1,15,-873,-6,16,-899],
        [126,1,7,-892,0,16,-927],
        [131,-6,12,-903,0,19,-927],
        [135,-9,17,-915,0,22,-927],
        [139,-5,21,-920,0,23,-927],
        [142,-1,23.6,-922,0,24,-927],
        [145,0,26.2,-924,0,26.55,-928],
        [148,0,26.54,-927,0,26.54,-933],
        [151,0,29,-935,0,39,-950],
        [155,2,62,-958,3,90,-984],
        [159,7,96,-983,13,107,-1012],
        [165,17,108,-1002,24,107,-1044],
        [180,24,109,-1040,9,106,-1082],
        [185,16,102,-1059,-2,82,-1096],
        [191,-4,76,-1080,0,38,-1110],
        [196,-17,53,-1101,1,31,-1120],
        [201,-14,39,-1143,4,21,-1194],
        [207,2,31,-1198,1,11,-1258],
        [213,2.6,14,-1241,0,9,-1281],
        [218,-.7,6.4,-1260,0,5.6,-1280],
        [222,-.46,3.6,-1272,0,2.3,-1281],
        [226,0,2.22,-1280,0,2.32,-1290],
        [230,.41,1.97,-1287,0,3.15,-1297],
        [235,.41,3.17,-1295,1.6,3.49,-1304],
        [238,.64,3.95,-1300,4.37,1.02,-1306.8],
        [242,-.24,3.34,-1306,0,1.68,-1314],
        [246,0,1.86,-1312,.76,1.73,-1318],
        [251,2.69,1.67,-1322,4.52,1.96,-1329],
        [255,3.83,1.72,-1330,3.42,1.95,-1336],
        [259,.63,1.84,-1337,-.21,2,-1346],
        [263,-4.51,2.19,-1345,-1.52,2.42,-1351.15],
        [266,-5.09,2.42,-1350,-2.9,2.42,-1356],
        [270,-1.14,2.25,-1358,2.53,3.19,-1369],
        [275,3.04,2.66,-1367,0,4.13,-1382],
        [279,1.89,1.85,-1373,0,2.94,-1382],
        [283,.064,1.78,-1379,0,1.94,-1383],
        [286,0,1.77,-1382,0,1.8,-1387],
        [291,-.62,1.89,-1385,-2.3,2.26,-1390],
        [296,-2.38,1.72,-1385.17,-5.36,1.83,-1389.5],
        [300,-1.14,1.51,-1385.14,-.58,1.79,-1391.5],
        [305,.04,1.56,-1386.06,3.43,1.29,-1389.56],
        [308,.68,1.64,-1386.46,4.12,1.47,-1389.43],
        [312,1,1.89,-1387.59,.22,2.27,-1391.56],
        [316,.15,1.49,-1386.36,portrait?-.9:.36,1.46,-1391.5],
        [320,.09,1.49,-1386.46,portrait?-.9:.36,1.46,-1391.5]
      ]);
      const chase=[follow,1.58,z+back,chaseX,1.73,z-3];
      route=opening.map((val,i)=>mix(chase[i],val,smooth(60,63.6,v)));
    }
    const v=progress;
    const view=50+smooth(60,76,v)*7+smooth(194,225,v)*9+smooth(281,290,v)*6+thin*(smooth(61,70,v)*14+smooth(199,221,v)*6);
    if(Math.abs(camera.fov-view)>.003){camera.fov=view;camera.updateProjectionMatrix()}
    camera.position.set(...route.slice(0,3));
    const glance=look*(1-smooth(137,145,v)+smooth(150,160,v));
    camera.position.x+=glance*.093;
    const glanceWidth=1.71-1.34*smooth(4,7,v)+.73*smooth(59,65,v)-.51*smooth(125,131,v)-.24*smooth(215,223,v);
    camera.lookAt(route[3]+glance*glanceWidth,route[4],route[5]);
    camera.rotateZ(-lean*.26*(1-smooth(60,64,v))+.045*Math.sin((v-101)*.43)*smooth(92,100,v)*(1-smooth(115,123,v))+.032*Math.sin(v*.21)*smooth(62,71,v)*(1-smooth(118,131,v))+.039*Math.sin(v*.29)*smooth(150,159,v)*(1-smooth(198,211,v)));
    camera.getWorldDirection(lookDir);
    const pitch=Math.asin(lookDir.y);
    const cloudsUp=smooth(149,158,v)*(1-smooth(186,198,v)),twilight=.28*smooth(184,210,v)+.72*smooth(237,284,v);
    sky.style.setProperty('--horizon',(48+Math.max(-37,Math.min(41,pitch*101))+cloudsUp*22)+'%');
    sky.style.setProperty('--view',(-7*lookDir.x-9*cloudsUp+glance*.42)+'%');
    sky.style.setProperty('--dusk',twilight*.74);
    moveInlet(t,v);
    followPilot(t,v,bank,portrait,mode);
    // Keep the walker in the lower third while following the path, even as
    // the viewpoint turns towards the pond or the fountain.
    if(v>214&&v<314&&mode!=='scenery'){
      const weight=smooth(214,221,v)*(1-smooth(310,314,v));
      const local=Q.copy(rider.position).sub(camera.position).applyQuaternion(camera.quaternion.clone().invert());
      const az=Math.atan2(local.x,-local.z),el=Math.atan2(local.y,Math.hypot(local.x,local.z));
      const xLimit=Math.atan(Math.tan(camera.fov*Math.PI/360)*aspect*(portrait?.31:.61));
      const aim=weight*(el+Math.atan(Math.tan(camera.fov*Math.PI/360)*.32));
      camera.rotateY((Math.min(xLimit,Math.max(-xLimit,az))-az)*weight);
      camera.rotateX(aim*.87);
      camera.getWorldDirection(lookDir);
      sky.style.setProperty('--horizon',(48+Math.max(-37,Math.min(41,Math.asin(lookDir.y)*101)))+'%');
    }
    const at=camera.position;
    for(const {g,from,to} of chapters)g.visible=-at.z>from-189&&-at.z<to+23&&v<135;
    for(const [i,b] of rotors.entries()){
      b.visible=v>59&&v<99;
      b.rotation.z=i*2.72+.64*t+d*.018;
    }
    train.visible=v>59&&v<86;
    train.position.set((v-79)*6-24,0,-587);
    beacon.visible=v>94&&v<127;
    beacon.rotation.y=-1.5+.84*Math.sin(.9*t);
    sky.style.setProperty('--coast',rangeCoast(d));
    function rangeCoast(x){return smooth(625,717,x)*(1-smooth(775,876,x))*.57}
    paris.visible=p<34;traveler.visible=p<2.32;

    city.visible=v>149&&v<221;plaza.visible=v>98&&v<150;
    districts.forEach((group,j)=>{group.visible=-at.z<j*32+44&&-at.z>j*32-183&&v<151});
    for(const light of flares)light.visible=Math.abs(light.position.z-at.z)<72&&v<140||v>184&&v<215&&light.position.z<-1010;
    const vapor=smooth(145,153,v)*(1-smooth(190,202,v));
    clouds.forEach((plane,i)=>{
      const depth=(plane.position.x-at.x)*lookDir.x+(plane.position.y-at.y)*lookDir.y+(plane.position.z-at.z)*lookDir.z;
      const dist=at.distanceTo(plane.position);
      plane.material.opacity=vapor*smooth(11,33,depth)*smooth(13,45,dist)*(1-smooth(125,193,dist))*(.64-.33*smooth(186,195,v));
      plane.visible=depth>10&&plane.material.opacity>.01;
      if(plane.visible)plane.material.rotation=.05*Math.sin(i+t*.04);
    });
    sparks.visible=v>=145&&v<=195;sparks.rotation.z=.034*Math.sin(t*.32);
    aura.visible=v>119&&v<148;aura.material.opacity=smooth(125,145,v)*(.45+.14*Math.sin(3*t))*(1-smooth(146,148,v));
    scene.fog.density=.0066+.006*smooth(4,14,p)*(1-smooth(61,71,p))+.009*smooth(202,224,v)+.012*smooth(228,266,v)-.02*smooth(275,289,v);
    scene.fog.color.copy(fogBase).lerp(cool,Math.max(twilight,.65*rangeCoast(d)));if(mood==='moon')scene.fog.color.lerp(moon,.7);
    fill.intensity=mood==='moon'?.84:1.67-twilight*.41;
    sun.intensity=mood==='moon'?1.2:2.65-twilight*1.23-1.1*rangeCoast(d);
    water.material.uniforms.time.value=t;
    animateValley(t,v,camera);
    renderer.render(scene,camera);
  }
  return {paint,soft,adapt};
};
