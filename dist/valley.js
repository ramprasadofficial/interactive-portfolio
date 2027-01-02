/* The garden begins 1,280 m downstream. All scenery uses the same camera. */
window.buildValley=function({T,scene,geometries,piece,bake,box,ball,pipe,rod,rand,choose,glowTexture,shade,smooth,clamp,plaza}){
  const pi=Math.PI, tau=2*pi, {sin,cos}=Math, sides=[-1,1];
  const group=new T.Group();scene.add(group);group.position.z=-1280;
  const oak=0x58313b,wood=0x965149,ink=0x302440,teal=0x175461,cream=0xffdfa0,
    brass=0xdd8f31,peach=0xff8776,gold=0xffbd47,lemon=0xffeb99,lit='lit',met='metal';
  const pink=[0xff7279,0xf44466,0xffb197,0xf695cd,0xffdea5,0xc896ef],green=[0x208371,0x19545a,0x367d63,0x7ca14e,0x146369,0x78b678];
  const gem=(...a)=>piece('leaf',...a),ring=(...a)=>piece('ring',...a),cone=(...a)=>piece('cone',...a),taper=(...a)=>piece('taper',...a);
  const turn=[pi/2,0,0],flip=[pi,0,0];
  geometries.drop=new T.SphereGeometry(1,8,5);
  const drop=(...a)=>piece('drop',...a);
  const zones=[],halos=[],shadows=[];
  function bulk(parent=group){const g=new T.Group();bake(g);parent.add(g);return g}
  const finish=(a,b)=>zones.push([bulk(),a,b]);
  const halo=(x,y,z,size,c=0xffbf7c)=>halos.push([x,y,z,size,c]);
  const shadow=(...a)=>shadows.push(a);

  // Sculpted feathered mantle and circlet. Leave the wreath opening clear.
  for(const s of sides){
    for(let j=0;j<3;j++)for(let i=0;i<15;i++){
      const f=i/14,w=1-j*.21,x=s*(.43+w*(5-2.6*f)),y=22.84+w*(2.5-5.32*f),z=-.65-j*.18;
      const dx=x-s*.26, dy=y-22.42;
      ball([0xe19339,0xffce74,0xfca63d][j],x-dx*.5,y-dy*.5,z*.5-.125,.22*w,Math.hypot(dx,dy)*.55,.136,[0,0,-Math.atan2(dx,dy)],met);
      rod(0xffde8c,[s*.26,22.42,-.12],[x,y,z+.13],.026,met);
    }
    for(let i=0;i<9;i++){
      const f=i/8;
      ball(0xbf6222,s*(.31+.065*sin(f*pi)),23.81-f*.95,-.085-.12*f,.096,.22,.14,[0,f,.1*s],met);
      drop(gold,s*(.48+.65*f),22.91+f*1.18,.14,.035,.05,.04);
    }
    ball(0x8c4821,s*.149,23.695,.368,.104,.025,.024,[0,s*.33,-s*.17],met);
    ball(0xdf8720,s*.153,23.746,.356,.129,.036,.033,[0,s*.33,-s*.15],met);
    ball(gold,s*.38,23.595,.02,.069,.114,.055,null,met);
    ball(cream,s*.4,23.425,.062,.044,.104,.04,null,lit);
    for(let i=0;i<4;i++)rod(0xf5a743,[1.16*s+i*.04*s,25.21,.09],[1.1*s+.043*s*i,25.41,.115],.028,met);
    for(let j=0;j<7;j++){
      box(0xca824c,s*(1.26-j*.058),5.4+j*1.88,1.25-j*.058,.055,1.82,.061);
      box(brass,s*.23,5.4+j*1.88,1.356-j*.062,.29,.29,.12,[0,0,pi/4],met);
    }
  }
  ball(gold,0,23.623,.397,.052,.102,.061,null,met);ball(0xa74722,0,23.51,.381,.071,.019,.018);
  ring(0xffd480,0,23.67,-.37,.89,.89,.89,null,lit);
  for(let i=0;i<37;i++){
    const a=tau*i/37,r=i%2?1.16:1;
    rod(gold,[sin(a)*.91,23.67+cos(a)*.91,-.39],[sin(a)*r,23.67+cos(a)*r,-.39],.019,met);
  }
  for(let j=0;j<3;j++)ring(j===1?brass:lemon,0,21.73+j*.062,0,.546,.425,.7,turn,met);
  for(let i=0;i<36;i++){
    const a=pi*(i/35-.5);
    drop(gold,.365*sin(a),23.97+.093*cos(a*6)**2,.353*cos(a),.045,.145,.05,[0,0,-a*.45],met);
  }
  for(let i=0;i<8;i++)for(let j=0;j<27;j++){
    const a=pi*(j/26-.5),r=1.11-i*.073;
    drop(0xffc244,r*sin(a),18.91+i*.344+.28*(1-cos(a)),r*.72*cos(a)+.044,.052,.042,.054,null,met);
  }
  bake(plaza);

  function post(x,y,z,h=2){
    pipe(oak,x,y+h/2,z,.068,h,.068);
    for(const t of [.1,.25,h-.13,h])pipe(brass,x,y+t,z,.117,.071,.117);
    taper(0xffd775,x,y+h+.19,z,.155,.36,.155,flip,lit);
    cone(oak,x,y+h+.465,z,.286,.225,.286);drop(gold,x,y+h+.61,z,.062,.09,.062,null,met);
    halo(x,y+h+.21,z,1.85);
  }
  function cord(a,b,sag,n){
    const point=f=>a.map((v,i)=>v+(b[i]-v)*f-(i===1?sin(pi*f)*sag:0));
    for(let i=1;i<=n;i++){
      const q=point(i/n);rod(oak,point((i-1)/n),q,.018);
      drop(i%3?0xffdd91:0xffa06b,q[0],q[1]-.069,q[2],.06,.097,.06,null,lit);
      if(i%2)halo(q[0],q[1],q[2],.73);
    }
  }
  function flower(x,y,z,s,c=choose(pink)){
    const h=s*(1.45+rand());
    rod(0x286040,[x,y,z],[x,y+h,z],.032*s);
    for(const k of sides)gem(choose(green),x+k*.36*s,y+.49*h,z,.24*s,.68*s,.12*s,[0,0,-k*.88]);
    for(let j=0;j<5;j++){
      const a=j*tau/5;
      drop(c,x+sin(a)*.454*s,y+h+cos(a)*.36*s,z+cos(a)*.27*s,.33*s,.4*s,.228*s,[.54,0,-a]);
    }
    drop(gold,x,y+h+.04*s,z+.07*s,.284*s,.3*s,.31*s,null,lit);
  }
  function grove(x,z,h,blossom=false){
    const palette=blossom?[0xe97c86,0xfd9e92,0xffbc9c,0xb44567,0xea7184]:green;
    taper(oak,x,h*.32,z,.076*h,h*.66,.076*h);
    for(let i=0;i<7;i++){
      const a=i*2.4,k=h*(.21+rand()*.107),u=x+k*sin(a),v=z+k*cos(a),l=h*(.6+rand()*.36);
      rod(wood,[x,h*.35,z],[u,l,v],h*.031,'','taper');
      gem(choose(palette),u,l,v,h*.261,h*.19,h*.245,[rand(),a,rand()]);
      gem(choose(palette),u,l+h*.15,v,h*.147,h*.145,h*.126);
    }
    shadow(x,.025,z,h*.88,h*.65);
  }
  // Shoulder-to-shoulder pines and layered mountains surround the valley.
  for(let j=0;j<2;j++)for(let i=0;i<60;i++){
    const a=i*tau/60,h=13+rand()*48+20*j,r=115+j*55+rand()*22;
    if(sin(a)>.4&&Math.abs(cos(a))<.41)continue;
    gem(choose([0x464066,0x593f65,0x43395e,0x7d5a78]),r*cos(a),-9,r*sin(a)-34,24+rand()*23,h,27,[0,a,.23]);
  }
  for(let i=0;i<250;i++){
    const z=96-rand()*254,x=(i%2?1:-1)*(23+rand()*62),h=7+rand()*24;
    gem(choose([0x16334d,0x193a48,0x275454,0x433652]),x,-4.9,z,14,h*.49,17);
    for(let j=0;j<3;j++)cone(choose([0x1f454a,0x153249,0x21535d,0x233a54]),x,h*(.27+j*.22),z,h*(.28-j*.05),h*.71,h*(.28-j*.05));
  }
  finish(-140,140);
  box(0x356c5b,0,-1.57,39,136,3.1,96);
  for(const s of sides){
    for(let i=0;i<15;i++)grove(s*(10+rand()*11),78-i*6.32,6+rand()*12,i%4===1);
    for(let j=0;j<12;j++){
      const a=tau*j/12;
      let prev;
      for(const [w,y,f] of [[7.4,-.23,1.4],[4.9,1,.95],[3.86,3.9,.82],[3.41,6.8,.73],[2.3,8.6,.68],[.42,10,.56],[1.16,13,.44],[4.76,16,.28]]){
        const u=a+y*.116,p=[s*(w+cos(u)*1.85*f),y,sin(u)*2.34*f];
        if(prev)rod([0x683236,0x703b3c,0x884442,0x563037][j%4],prev,p,f*.83,'','taper');
        drop(wood,...p,.77*f,1.09*f,.76*f);prev=p;
      }
      rod(oak,[s*4.5,1,0],[s*(5+rand()*12),-.22,(rand()-.5)*14],.74,'','taper');
    }
    for(let i=0;i<24;i++){
      const a=i*2.3,r=5+rand()*10,pt=[s*(1.72+r*.77),11+rand()*6.3,r*sin(a)];
      const mid=[pt[0]*.64,pt[1]-3,pt[2]*.57];
      rod(oak,[s*1.5,10,0],mid,.56,'','taper');rod(wood,mid,pt,.345,'','taper');
      for(let k=0;k<10;k++){
        const x=pt[0]+(rand()-.5)*5,y=pt[1]+(rand()-.5)*4,z=pt[2]+(rand()-.5)*5;
        gem(choose([0xff8f99,0xe76d90,0xb64669,0xf59e98,0xdc6084]),x,y,z,2.1,1.61,2.5,[rand(),rand(),rand()]);
        for(let j=0;j<4;j++)gem(choose(pink),x+rand()*3-1.5,y+1.32,z+rand()*3-1.5,.68,.55,.64);
      }
      const [x,y,z]=pt,low=5.1+rand()*4;
      rod(oak,pt,[x,low,z],.02);
      for(let k=0;k<12;k++)gem(k%2?peach:0xffabc9,x+.21*sin(k),low+.45*k,z+.19*cos(k),.17,.27,.17);
      if(i%2) {
        ball(0xffaf59,x,low-.49,z,.37,.57,.37,null,lit);
        for(const h of [.05,.93])pipe(brass,x,low-h,z,.22,.13,.22);
        halo(x,low-.52,z,3.8);
      }
    }
    for(let k=0;k<15;k++){
      post(s*2.85,0,3+k*4.3,.94);
      for(let j=0;j<4;j++)gem(choose(green),s*(3+rand()*3),.15,k*4.3+j,1,.4+rand(),1);
    }
  }
  for(let i=0;i<54;i++)box(i%2?0xae7873:0xc48e79,0,.019,67-i*1.38,4+rand()*.5,.095,1.354,[0,.018*sin(i),0]);
  cord([-5,9,2.82],[5,9,2.82],2.3,25);cord([-5,8.4,-2],[5,8.4,-2],2.9,18);
  shadow(0,.108,0,24,21);
  for(let i=0;i<220;i++)gem(choose(pink),(rand()-.5)*18,.102,rand()*19-9,.087,.027,.18,[0,rand()*6,0]);
  finish(-12,90);
  // Carp, lotuses, lantern bridge, and twin cascades.
  box(0x155666,0,-.86,-20,67,.18,26.1);
  const arch=z=>.13+1.74*sin(pi*clamp((-z-8)/24));
  for(let i=0;i<60;i++){
    const z=-8-i*.4, y=arch(z),next=arch(z-.4);
    box(i%2?0xa84d39:0xb8573f,0,y,z,3.8,.22,.412,[Math.atan((y-next)/.4),0,0]);
    for(const s of sides){
      const x=s*1.79;
      if(i%5===0){
        pipe(0x932b2c,x,y+.11,z,.107,2.37,.107);pipe(brass,x,y+1.27,z,.159,.12,.159);
        drop(cream,x,y+1.43,z,.12,.167,.12,null,lit);halo(x,y+1.47,z,1.03);
        rod(oak,[x,y-.18,z],[x,-1.19,z],.155);
      }
      for(const h of [.54,1.126])rod(h>.6?0xd84324:0x852f2d,[x,y+h,z],[x,next+h,z-.4],.067);
    }
  }
  for(let i=0;i<95;i++){
    const x=(i%2?1:-1)*(2.45+rand()*9),z=-8-rand()*23;
    pipe(choose(green),x,-.735,z,.49,.038,.44);
    if(i%4===0){
      for(let j=0;j<9;j++){
        const a=j*tau/9;
        drop(j%2?0xffafc9:0xff738e,x+.22*sin(a),-.59,z+.22*cos(a),.12,.18,.242,[0,a,0]);
      }
      drop(lemon,x,-.51,z,.123,.11,.123,null,lit);halo(x,-.47,z,.87);
    }
  }
  finish(-35,-7);
  const carp=[];
  for(let i=0;i<9;i++){
    drop(0xff7e34,0,0,0,.52,.092,.172);drop(cream,.29,.015,0,.18,.089,.166);gem(peach,-.53,0,0,.19,.046,.196);
    for(const s of sides)drop(oak,.37,.055,s*.084,.045,.052,.04);
    carp.push(bulk());
  }
  for(const s of sides){
    const x=s*14;
    for(let i=0;i<32;i++)gem(choose([0x495269,0x3c4257,0x63455c]),x+s*rand()*3,rand()*5-1,-20+rand()*18-9,2.1,rand()*5+2,2.55,[0,rand(),.25]);
    for(let i=0;i<22;i++){
      const z=-23+i*.27;
      box(choose([0x8ed2cf,0x54b5c4,0x2f8eac]),x*.84,2.26,z,.25,6+rand(),.31,[0,0,-.13*s]);
      for(let j=0;j<6;j++)drop(0xb1ece0,s*(9+rand()*2.6),rand()*.28-.58,z,.43,.32,.4);
    }
    for(let i=0;i<30;i++)rod(0x63a7ac,[s*(2.4+i*.33),-.726,-19+sin(i)*9],[s*(3+i*.33),-.726,-19+sin(i)*9],.017,lit);
  }
  finish(-35,-7);
  const walk=d=>3.9*smooth(32,48,d)-9.1*smooth(49,68,d)+8.3*smooth(69,87,d)-3.1*smooth(88,99,d);
  box(0x36674c,0,-1.54,-91,145,3.04,119);
  finish(-151,-31);
  for(let i=0;i<75;i++){
    const d=32+i*.92,x=walk(d),a=-Math.atan(walk(d+.5)-walk(d-.5));
    box(i%2?0xc98b7b:0xe7af8a,x,.021,-d,3.57,.124,1.08,[0,a,0]);
    for(const s of sides){
      const xx=x+2.13*s;
      gem(choose(green),xx,.14,-d,.624,.31+rand()*.36,.71);
      if(i%6===0)post(xx,0,-d,1.32);
      for(let j=0;j<4;j++)flower(xx+s*rand()*.88,.3,-d+rand()*.8,.13+rand()*.27,pink[(Math.floor(i/6)+j%2)%6]);
      if(i%5===0)grove(x+s*(8+rand()*6),-d,5+rand()*6,i%3===0);
      if(i%2===0)for(let j=0;j<5;j++)gem(choose(green),s*(7+rand()*10),.01,-d+rand(),1.5,rand()+.44,1.4);
    }
    if(i%15===14)finish(-d-4,-d+18);
  }
  for(let i=0;i<8;i++){
    const d=35+i*2.62,x=walk(d);
    for(const s of sides){
      const xx=x+s*2.18;
      box(0x39594a,xx,1.38,-d,.18,2.76,.18);
      for(const y of [.33,1.88,2.63])box(brass,xx,y,-d,.26,.17,.26);
      for(let j=0;j<13;j++)gem(choose(green),xx+.124*sin(j),j*.212,-d+.124*cos(j),.22,.25,.25);
      if(i<7)rod(teal,[xx,2.66,-d],[walk(d+2.62)+s*2.18,2.66,-d-2.62],.061);
    }
    const pt=a=>[x+2.18*cos(a),2.6+1.74*sin(a),-d];
    for(let j=0;j<24;j++){
      const p=pt(j*pi/24),q=pt((j+1)*pi/24);
      rod(teal,p,q,.114);gem(choose(green),...p,.26,.29,.33,[rand(),rand(),rand()]);
      const [u,y,z]=p;
      for(let k=0;k<3;k++)gem(choose(pink),u+rand()*.21,y-.22+rand()*.31,z+.22+rand()*.12,.138,.16,.16);
      if(j%4===0){
        const h=.36+rand()*.94;
        rod(green[0],p,[u,y-h,z],.026);
        for(let l=0;l<7;l++)gem(l%2?0xb883dd:0xeb90bc,u+.08*sin(l),y-h*l/7,z,.137,.155,.135);
      }
    }
    cord([x-2.16,3.1,-d],[x+2.16,3.1,-d],.43,12);
  }
  finish(-56,-32);
  const fx=.63;
  pipe(0xf2c291,fx,.23,-68,4.25,.48,4.25);pipe(0x3998a5,fx,.49,-68,3.94,.09,3.94);
  for(let j=0;j<3;j++){
    const m=3-j,h=.53+1.49*j,r=m*.7;
    taper(0xc28667,fx,h+.71,-68,.55*m*.53,1.52,.55*m*.53);
    taper(0xf5c696,fx,h+1.32,-68,r,.46,r,flip);
    ring(brass,fx,h+1.53,-68,r,r,.97,turn);
    for(let k=0;k<15;k++){
      const a=k*tau/15;
      const pt=f=>[fx+(r+.66*f)*sin(a),h+1.55-1.5*f*f,-68+(r+.66*f)*cos(a)];
      for(let n=0;n<5;n++)rod(0x82d7d7,pt(n/5),pt((n+1)/5),.032,lit);
    }
  }
  ball(0xffdc8b,fx,5.42,-68,.47,.47,.47,null,lit);halo(fx,5.42,-68,5);
  for(let i=0;i<15;i++)post(fx+3.99*sin(tau*i/15),.42,-68+3.99*cos(tau*i/15),.48);
  for(const s of sides){
    for(let i=0;i<4;i++){
      const x=s*9,z=-81-i*3.9;
      box(oak,x,2.9,z,.18,5.8,.18);cord([x,5.81,z],[-x,5.81,z-1.6],1.46,32);
    }
    for(let i=0;i<8;i++){
      const x=s*(4.5+rand()*3),z=-73-rand()*22;
      for(let j=0;j<16;j++)flower(x+rand()*3-1.5,0,z+rand()*3-1.5,.15+rand()*.43);
    }
  }
  finish(-100,-58);

  const front=-102,back=-114,doors=[];
  function windowFrame(x,y,z,w,h,litPane){
    if(litPane)box(0xffc571,x,y,z,w,h,.058,null,lit);
    for(const s of sides){
      box(oak,x+s*w/2,y,z,.116,h+.18,.2);box(oak,x,y+h*s/2,z,w+.26,.115,.24);
    }
    for(let i=-1;i<2;i++)box(oak,x+w*i/4,y,z,.058,h,.096);
    box(oak,x,y+.24*h,z,w,.067,.13);
  }
  for(const s of sides){
    const x=4.23*s;
    box(0xb65e4a,x,3,front,6.55,6,.34);box(oak,s*7.52,3,-108,.33,6,12.34);
    for(let j=0;j<20;j++)box(j%2?0xba6951:0xad5948,x,.15+j*.3,front+.192,6.49,.29,.051);
    windowFrame(x,2.46,front+.27,3.24,2.35,true);
    box(0x2b5151,x,1.04,front+.51,3.58,.38,.59);
    for(let i=0;i<14;i++)flower(x-1.62+i*.24,1.15,front+.56,.2);
    for(let i=0;i<3;i++){
      const u=s*(1.28+3*i);
      box(oak,u,3,front+.27,.22,6,.29);
      if(i)box(oak,u,1.93,front+2.64,.19,3.86,.22);
    }
    box(ink,s*4.03,7.45,-108,9.42,.53,14.38,[0,0,-s*.456]);
    for(let k=0;k<18;k++)box(k%2?0x53415c:0x453859,s*(.2+k*.459),9.66-k*.225,-108,.596,.136,14.49,[0,0,-s*.456]);
    rod(wood,[0,9.79,front+1.39],[s*8.42,5.66,front+1.39],.172);
    post(s*1.87,.2,front+1.96,1.74);
  }
  for(let i=0;i<17;i++)box(i%2?0xc2815a:0xbb754e,0,6.056+i*.203,front,14.94-i*.87,.2,.32);
  box(oak,0,5.82,front+.24,15.24,.31,.32);
  box(wood,0,4.55,front,1.93,2.9,.34);
  pipe(0xffca69,0,7.34,front+.27,.924,.14,.924,turn,lit);ring(oak,0,7.34,front+.35,.96,.96,1.7);
  halo(0,7.34,front+.64,4);
  box(oak,0,7.34,front+.44,.088,1.87,.097);box(oak,0,7.34,front+.44,1.86,.087,.097);
  box(ink,0,3.99,front+1.685,15.44,.216,3.64,[.138,0,0]);
  box(wood,0,3.66,front+3.45,15.52,.23,.31);
  box(oak,0,.03,front+1.49,15.49,.4,3.43);
  for(let i=0;i<3;i++)box(wood,0,.13-i*.057,front+3.33+i*.28,4.24,.15,.34);
  for(const s of sides)cord([s*7.2,3.58,front+3.5],[s*2,3.58,front+3.5],.62,18);
  box(wood,5.24,7.17,-110,1.51,4.92,1.3);box(oak,5.24,9.68,-110,1.8,.32,1.58);
  for(let i=0;i<3;i++)box(i%2?teal:brass,0,3.14+i*.08,front+.24,2.04+i*.22,.077,.36);
  finish(-117,-96);
  for(const s of sides){
    const a=-s*.474;
    box(teal,a,1.67,0,.952,2.95,.126);
    for(let k=0;k<2;k++){
      box(0x204147,a,.61+k*.664,.072,.726,.501,.053);
      box(0x286060,a,.61+k*.664,.11,.61,.39,.022);
    }
    box(0xffce77,a,2.32,.077,.72,1.24,.06,null,lit);
    box(teal,a,2.32,.12,.059,1.31,.077);
    for(const y of [2.09,2.55])box(teal,a,y,.131,.76,.052,.06);
    ball(brass,-s*.8,1.52,.176,.078,.078,.078,null,met);
    const door=bulk();door.position.set(s*.96,0,front+.02);doors.push(door);
  }
  // Room and evening bay beyond the window.
  box(oak,0,.1,-108,15.06,.18,12.1);
  for(let i=0;i<36;i++)box(choose([0xbd7455,0xa65f46,0xa76644,0xb16e4f]),0,.202,front-.17-i/3,15,.027,.329);
  box(oak,0,5.87,-108,15.08,.27,12.06);
  for(let i=0;i<7;i++)box(wood,0,5.54,front-i*1.94,15.11,.438,.31);
  for(const s of sides){
    box(0x9d5446,s*5.46,3,back,4.1,6,.25);box(0xcc8758,s*7.31,3,-108,.093,6,12.1);
    box(oak,s*7.23,.46,-108,.23,.5,12.13);
  }
  box(wood,0,.67,back,7,1.34,.24);box(wood,0,5.48,back,7,1.06,.23);
  windowFrame(0,3.14,back+.12,6.78,3.74,false);
  box(brass,0,1.23,back+.181,7,.15,.47);
  for(const s of sides)for(let i=0;i<7;i++)pipe(i%2?0x9a3444:0x82233c,s*(2.95+i*.142),3.14,back+.32+sin(i)*.075,.144,4.42,.15);
  box(0x302958,0,6,-145,57,37,.18,null,lit);
  ball(0xffe9b0,-4.3,8,-144,2.52,2.52,1,null,lit);halo(-4.3,8,-141,13);
  for(let i=0;i<100;i++)drop(lemon,rand()*36-18,rand()*11+3,-143,.047,.047,.047,null,lit);
  for(let i=0;i<16;i++)gem(0x191e46,rand()*42-21,-3,-136,4+rand()*6,3+rand()*6,6);
  for(let i=0;i<50;i++)box(choose([gold,peach,lemon]),rand()*32-16,rand()*.82,-125,.12,.15,.13,null,lit);
  for(let i=0;i<9;i++)pipe([0x782941,0xfeae6a,0x883347,0x4d3752,0xffaf63,0x9e4141,0x843143,0xf39b60,0x95333d][i],0,.228+i*.002,-107.1,[3.83,3.59,3.52,3.35,3.13,3.06,2.86,1.45,1.31][i],.012,2.71*(1-i*.072));
  for(let i=0;i<54;i++){const a=i*tau/54;box(0xffb869,2.46*sin(a),.263,-107.1+1.28*cos(a),.148,.024,.152,[0,a+.78,0]);}
  function stack(x,y,z,n){
    for(let j=0;j<n;j++)box(choose([teal,peach,brass,cream,0x46528f]),x+.01*j,y+j*.084,z,.59,.079,.38,[0,.13*sin(j*5),0]);
  }
  function plant(x,y,z,s){
    taper(0xbf5a3c,x,y+.22*s,z,.36*s,.51*s,.36*s,flip);
    pipe(0xee9254,x,y+.47*s,z,.39*s,.11*s,.39*s);
    for(let i=0;i<14;i++){
      const a=i*2.37,u=x+s*.39*sin(a),v=z+s*.39*cos(a),h=y+s*(.74+rand()*.84);
      rod(0x355142,[x,y+.42*s,z],[u,h,v],.02*s);drop(choose(green),u,h,v,.18*s,.47*s,.098*s,[.25,a,-.81]);
    }
  }
  function lamp(x,y,z,s){
    pipe(oak,x,y+.04*s,z,.23*s,.076*s,.23*s);pipe(brass,x,y+.441*s,z,.031*s,.87*s,.031*s);
    taper(0xffbd62,x,y+.824*s,z,.312*s,.42*s,.312*s,null,lit);halo(x,y+.7*s,z,2.33*s);
  }
  for(const s of sides){
    const x=s*5.43;
    box(oak,x,2.49,-113.24,3.36,4.63,.92);
    for(let j=0;j<6;j++){
      box(wood,x,.53+j*.79,-113.15,3.46,.107,1.02);
      for(let i=0;i<15;i++){
        const w=.177,h=.36+rand()*.32,u=x-1.41+i*.198,y=.58+j*.79;
        box(choose([teal,0xa74237,0x483f64,0x427378,0xda9264,0x7f293f]),u,y+h*.5,-112.623,w,h,.375);
        for(const k of [.2,.82])box(brass,u,y+k*h,-112.43,w,.028,.014);
      }
    }
    plant(s*3.24,.216,-112.06,1.24);
  }
  const dx=-.62,dz=-111.51;
  box(wood,dx,1.16,dz,4.64,.152,1.57);box(oak,dx,1.049,dz,4.44,.092,1.43);
  for(const s of sides)for(const k of sides)box(oak,dx+s*1.98,.62,dz+k*.56,.144,.91,.145);
  box(ink,dx,1.53,dz,.157,.67,.1);box(ink,dx,1.27,dz,.85,.059,.389);box(ink,dx,2.21,dz,2.19,1.227,.145);
  box(0x1d2740,dx,2.21,dz+.079,2.078,1.114,.036,null,lit);
  for(let i=0;i<20;i++)box(new T.Color(0xf88b79).lerp(new T.Color(0x433060),i/19),dx,1.68+i*.055,dz+.104,2.04,.056,.012,null,lit);
  pipe(cream,dx+.33,2.18,dz+.118,.279,.033,.279,turn,lit);
  for(let i=0;i<60;i++){
    const h=.18+.094*cos(i*.21)+.11*sin(.07*i)+.041*rand();
    box(0x27223d,dx-1.005+i*.034,1.652+h*.5,dz+.143,.035,h,.012,null,lit);
  }
  box(ink,dx,1.254,dz+.49,1.17,.044,.388);
  for(let i=0;i<14;i++)for(let j=0;j<5;j++)box(0x806279,dx-.54+i*.083,1.283,dz+.35+.068*j,.071,.024,.053);
  stack(dx+1.66,1.293,dz+.038,4);lamp(dx-1.74,1.24,dz,1.33);
  pipe(cream,dx+1.04,1.417,dz+.455,.139,.348,.139);pipe(oak,dx+1.04,1.593,dz+.455,.119,.012,.119);
  ring(cream,dx+1.18,1.452,dz+.455,.089,.095,.51);
  shadow(dx,.222,dz,6,3.6);cord([-3.52,4.98,-113.4],[3.52,4.98,-113.4],.73,27);
  const hearth=-5.58,fz=-109.85;
  box(0x753c37,hearth,2.93,fz,2.91,5.84,1.78);
  for(let i=0;i<20;i++)for(let j=0;j<5;j++)box(choose([0x914232,0xb75639,0x97412f]),hearth-1.15+j*.58,.39+i*.268,fz+.924,.573,.253,.131);
  box(oak,hearth,2.32,fz,3.39,.27,2.66);box(0x392035,hearth,1.17,fz+1,2.13,1.83,.13);
  box(oak,hearth,.305,fz+1.23,3.34,.18,1.18);
  for(let i=0;i<4;i++)rod(wood,[hearth-.85,.5,fz+1.19+i*.14],[hearth+.85,.52,fz+1.19+i*.14],.123);
  halo(hearth,1.15,fz+1.66,5,0xff7326);
  ring(brass,hearth,3.59,fz+1.057,.86,.86,1.63);pipe(cream,hearth,3.59,fz+1.049,.809,.06,.809,turn);
  rod(oak,[hearth,3.59,fz+1.12],[hearth-.36,3.97,fz+1.12],.034);rod(oak,[hearth,3.59,fz+1.12],[hearth+.37,3.68,fz+1.12],.034);
  plant(hearth+1.08,2.48,fz+.84,.63);
  for(let j=0;j<4;j++)pipe(cream,hearth-.94+j*.167,2.651,fz+.85,.072,.32+j*.035,.072);
  const sx=4.27;
  box(0x27515b,sx,.612,-109.45,3.81,.67,1.74);
  for(const k of sides){
    ball(0x388178,sx+k*.84,.962,-109.42,1.11,.24,.88);
    ball(0x296566,sx+k*.87,1.42,-110.17,1.24,.96,.31);
    ball(0x214552,sx+k*1.92,1.1,-109.44,.27,.562,1);
    ball(k===1?peach:gold,sx+k*1.29,1.49,-109.65,.48,.576,.226,[-.33,0,k*.21]);
  }
  lamp(6.54,.23,-111.34,3.37);plant(6.38,.22,-106.81,1.44);plant(-4.26,.25,-105.45,1.28);
  shadow(sx,.223,-109.48,5.79,3);
  pipe(wood,3.35,.72,-107.51,1.14,.116,.72);
  for(const k of sides)pipe(oak,3.35+k*.68,.444,-107.51,.097,.45,.097);
  stack(3.56,.82,-107.48,3);plant(4.03,.81,-107.48,.32);
  // The pieces on the coffee table match the playable position in the story.
  const boardX=2.83,boardZ=-107.48,square=.079;
  box(brass,boardX,.801,boardZ,.685,.046,.685);
  for(let file=0;file<8;file++)for(let rank=0;rank<8;rank++){
    box((file+rank)%2?cream:oak,boardX+(file-3.5)*square,.829,boardZ+(3.5-rank)*square,square,.011,square);
  }
  for(const [file,rank,paint,queen] of [[5,6,cream,false],[6,5,cream,true],[7,8,ink,false]]){
    const x=boardX+(file-3.5)*square,z=boardZ+(4.5-rank)*square;
    pipe(paint,x,.85,z,.034,.026,.034);
    taper(paint,x,.899,z,.025,.077,.025);
    pipe(paint,x,.933,z,.029,.018,.029);
    if(queen)ball(gold,x,.959,z,.019,.023,.019);
    else{
      box(paint,x,.971,z,.012,.065,.012);
      box(paint,x,.983,z,.044,.013,.014);
    }
  }
  const cat=0xf79742;
  ball(cat,4.52,1.339,-109.03,.667,.26,.413);ball(cat,4.126,1.481,-108.775,.339,.294,.267);
  for(const s of sides){
    cone(cat,4.13+.203*s,1.727,-108.814,.141,.252,.118);
    ball(cream,4.128+s*.069,1.415,-108.51,.083,.066,.03);
    drop(ink,4.125+.127*s,1.511,-108.516,.064,.012,.011);ball(cream,4.23+.129*s,1.245,-108.524,.154,.104,.127);
  }
  for(let i=0;i<10;i++)drop(i%2?0xc05725:cat,4.62+.47*cos(i*.189),1.316,-109.03+.4*sin(i*.189),.117,.106,.108);
  // A pair of framed prints and a strip of timber panelling along each wall.
  for(const s of sides){
    box(oak,s*7.2,1.64,-108,.12,.13,12.05);
    for(let k=0;k<36;k++)box(k%2?0xbd6b48:wood,s*7.21,1.05,-102.17-k/3,.12,1.12,.317);
    for(const z of [-106.55,-109.37]){
      box(oak,s*7.18,3.34,z,.17,2.19,1.91);
      box(cream,s*7.074,3.34,z,.063,2,1.74);
      box(s>0?teal:0x724765,s*7.03,3.34,z,.05,1.78,1.54);
      ball(0xffb85a,s*6.986,3.68,z+.18,.022,.38,.38,null,lit);
      for(let k=0;k<18;k++){
        const h=.33+.31*sin(k*.28+z)+.22*cos(k*.74);
        box(0x36293d,s*6.95,2.48+h*.5,z-.72+k*.084,.04,h,.09);
      }
    }
  }
  // Side table with an open book and candle beside the hearth.
  box(oak,-3.3,.68,-108.7,1.37,.105,.88);
  for(const s of sides)for(const k of sides)box(wood,-3.3+s*.57,.45,-108.7+k*.31,.09,.54,.09);
  for(const s of sides){
    box(cream,-3.35+s*.19,.78,-108.43,.381,.066,.44,[0,0,-s*.16]);
    for(let k=0;k<6;k++)box(0x855445,-3.35+s*.19,.819,-108.55+k*.05,.26,.006,.013,[0,0,-s*.16]);
  }
  pipe(cream,-3.78,.946,-108.93,.087,.404,.087);
  drop(gold,-3.78,1.24,-108.93,.034,.11,.042,null,lit);halo(-3.78,1.24,-108.86,.89);
  finish(-145,-102);
  const flames=[];
  for(let i=0;i<11;i++){
    cone(i%2?0xff7421:0xffcb52,0,.45,0,.152,.92,.18,null,lit);
    const f=bulk();f.position.set(hearth-.72+.144*i,.531,fz+1.41+.12*cos(i));flames.push(f);
  }

  // Hot-air balloons with individually coloured panels, braided ropes and baskets.
  const balloons=[];
  const colors=[0xca424b,0x278086,0xcb6333,0x683f7c];
  for(const [x,y,z,r,index] of [[-9,40,-965,4.81,0],[16,48,-976,6,1],[4,57,-1019,3.8,3],
      [-22,82,-1008,7,2],[23,96,-1012,5.5,0],[-5,102,-1034,6.5,1],[54,106,-1051,6,3],
      [-39,78,-1097,7.48,0],[41,67,-1109,6.8,2],[15,47,-1173,4.97,3],[-32,39,-1197,6,1]]){
    const tint=colors[index];
    for(let i=0;i<16;i++){
      const a=i*tau/16;
      ball(i%2?0xffdc9e:tint,.56*sin(a),0,.56*cos(a),.244,.98,.51,[0,a,0]);
      rod(i%2?0xffdc9e:tint,[.724*sin(a),-.67,.724*cos(a)],[.17*sin(a),-1.33,.17*cos(a)],.111,'','taper');
      if(i%4===0)rod(oak,[.21*sin(a),-1.32,.21*cos(a)],[.145*sin(a),-1.78,.145*cos(a)],.014);
    }
    ball(tint,0,.18,0,.887,.849,.887);
    cone(tint,0,-.838,0,.753,1.41,.753,flip);
    pipe(oak,0,-1.31,0,.283,.083,.283);
    pipe(gold,0,-1.46,0,.094,.148,.094,null,lit);
    box(wood,0,-1.79,0,.347,.31,.347);box(brass,0,-1.67,0,.38,.045,.38);
    const balloon=bulk(scene);
    balloon.position.set(x,y,z);balloon.scale.setScalar(r);balloons.push([balloon,x,y,r]);
  }
  // Shared draws for contact shadows and lantern blooms.
  const obj=new T.Object3D(),color=new T.Color();
  const projected=new T.InstancedMesh(new T.PlaneGeometry(),shade.material,shadows.length);
  shadows.forEach(([x,y,z,w,h],i)=>{
    obj.rotation.set(-pi/2,0,0);obj.position.set(x,y,z);obj.scale.set(w,h,1);obj.updateMatrix();projected.setMatrixAt(i,obj.matrix);
  });group.add(projected);
  const blooms=new T.InstancedMesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({map:glowTexture,transparent:true,opacity:.89,blending:T.AdditiveBlending,depthWrite:false}),halos.length);
  blooms.frustumCulled=false;group.add(blooms);
  const dots=new T.InstancedMesh(geometries.leaf,new T.MeshBasicMaterial({color:0xffdf76}),250);
  dots.frustumCulled=false;group.add(dots);
  const fireflies=Array.from({length:250},()=>[rand()*17-8.5,rand()*4,rand()*117-100,rand()*6]);
  const firelight=new T.PointLight(0xff6922,0,9),lamplight=new T.PointLight(0xffb366,0,8);
  firelight.position.set(hearth,1.47,fz+2);lamplight.position.set(dx-1.63,2.4,dz+.49);group.add(firelight,lamplight);
  // Gulls with articulated wings, flying ahead in a loose V formation.
  const flock=new T.Group();scene.add(flock);
  const birds=[];
  for(let i=0;i<13;i++){
    const bird=new T.Group();flock.add(bird);
    ball(0xffeee2,0,0,0,.19,.2,.57);drop(cream,0,.099,-.44,.189,.172,.236);
    rod(gold,[0,.07,-.61],[0,.066,-.88],.071,'','cone');
    for(const s of sides){
      drop(ink,s*.148,.145,-.524,.031,.032,.032);drop(cream,s*.086,0,.524,.135,.036,.321,[0,s*.24,0]);
    }
    bake(bird);
    const wings=sides.map(s=>{
      drop(cream,s*.467,0,-.028,.55,.07,.237,[0,s*.19,0]);
      for(let k=0;k<6;k++)drop(k>3?ink:0xffe9c7,s*(.73+k*.122),-.034*k,-.124+.064*k,.36,.047,.142,[0,-s*(.25+k*.071),-s*.19]);
      return bulk(bird);
    });
    birds.push([bird,wings]);
  }
  return function animate(t,v,camera){
    const z=camera.position.z+1280;
    group.visible=v>161;flock.visible=v>148&&v<217;
    for(const [balloon,x,y,r] of balloons){
      balloon.visible=v>125&&v<213;
      if(balloon.visible){
        balloon.position.x=x+.93*sin(t*.15+x);
        balloon.position.y=y+.64*sin(t*.38+y);
        balloon.rotation.z=.042*sin(t*.42+x);
        balloon.scale.setScalar(r*smooth(125,142,v)*(1-smooth(204,213,v)));
      }
    }
    if(flock.visible){
      const k=smooth(149,156,v)*(1-smooth(206,217,v));
      const delta=smooth(184,210,v);
      const distance=13+15*(1-k);
      const offset=new T.Vector3(0,.22+1.35*sin(v*.31),-distance).applyQuaternion(camera.quaternion);
      flock.position.copy(camera.position).add(offset);flock.quaternion.copy(camera.quaternion);
      birds.forEach(([bird,wings],i)=>{
        const side=i%2?-1:1,n=Math.ceil(i/2);
        bird.position.set(side*n*2.58+sin(t*.54+i)*.56+sin(v*.33)*1.96,.51*sin(t*.91+i)+.46*n+delta*.43,n*.96-1.39);
        bird.scale.setScalar((.63+i*.014)*k);
        bird.rotation.set(.12*cos(i+t),.23*sin(i+t*.4),.14*sin(t*.82+i));
        wings.forEach((wing,j)=>wing.rotation.z=sides[j]*(.34+.47*sin(4.53*t+i*2.32)));
      });
    }
    if(!group.visible)return;
    for(const [section,a,b] of zones)section.visible=z>a-16&&z<b+(b>60?235:94);
    doors.forEach((door,i)=>door.rotation.y=-sides[i]*1.69*smooth(279,285,v));
    const inside=smooth(277,287,v);
    firelight.intensity=inside*(8+1.63*sin(t*11));lamplight.intensity=inside*5.9;
    flames.forEach((f,i)=>{f.visible=inside>0;f.scale.y=.73+sin(i*14+t*8)*.17+.16*cos(t*9+i*.3)});
    carp.forEach((fish,i)=>{
      fish.visible=z<28&&z>-36;
      const a=t*.39+i*3;
      fish.position.set((i%2?1:-1)*5+2*cos(a),-.69,-11-i*2+2*sin(a));fish.rotation.y=-a-pi/2;
    });
    let n=0;
    halos.forEach(([x,y,h,size,c])=>{
      if(h>z+3||h<z-52)return;
      obj.quaternion.copy(camera.quaternion);obj.position.set(x,y,h+.148);obj.scale.set(size,size,1);obj.updateMatrix();
      blooms.setMatrixAt(n,obj.matrix);blooms.setColorAt(n++,color.set(c));
    });
    blooms.count=n;blooms.instanceMatrix.needsUpdate=true;if(n)blooms.instanceColor.needsUpdate=true;
    n=0;
    for(const [x,y,h,a] of fireflies){
      if(h>z+3||h<z-43)continue;
      obj.position.set(x+sin(t*.83+a),.8+y+.54*sin(t*1.24+a),h+cos(t*.71+a));obj.scale.setScalar(.018+.015*sin(t*1.73+a*9));obj.updateMatrix();
      dots.setMatrixAt(n++,obj.matrix);
    }
    dots.count=n;dots.instanceMatrix.needsUpdate=true;
  };
};
