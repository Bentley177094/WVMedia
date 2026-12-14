/* Willow Vale Media: WebGL scenes (three.js r128) */
(function(){
if(!window.THREE)return;
var T=THREE,rm=matchMedia("(prefers-reduced-motion:reduce)").matches,mx=0,my=0,items=[];
var GOLD=0xe9c477,LEAF=0x8eae91,FOR=0x397b68,PAPER=0xf4f7f1,DARK=0x14392e;
function mk(c){try{var r=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));return r}catch(e){return null}}
function lit(s){s.add(new T.AmbientLight(0xffffff,.65));var d=new T.DirectionalLight(0xffffff,.9);d.position.set(4,6,5);s.add(d);var p=new T.PointLight(GOLD,1.1,40);p.position.set(-4,2,5);s.add(p)}
function mat(c){return new T.MeshStandardMaterial({color:c,flatShading:true,roughness:.55,metalness:.1})}
function box(w,h,d,c,x,y,z){var m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));m.position.set(x||0,y||0,z||0);return m}
function win(c){var g=new T.Group();g.add(box(2.4,1.5,.08,PAPER));g.add(box(2.4,.24,.1,c,0,.63,.01));g.add(box(1.6,.1,.1,c,-.3,.2,.02));g.add(box(1.1,.1,.1,0xbfd0c3,-.55,0,.02));g.add(box(.8,.4,.1,c,.6,-.4,.02));return g}
function fit(r,c,cam){var w=c.clientWidth,h=c.clientHeight;if(!w||!h)return false;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();return true}
function reg(c,o){o.vis=true;new IntersectionObserver(function(e){o.vis=e[0].isIntersecting}).observe(c);new ResizeObserver(function(){o.resize&&o.resize()}).observe(c);items.push(o)}

function hero(c,home){
 var r=mk(c);if(!r)return false;
 var s=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.1,100),G=new T.Group(),lv=[],pn=[];
 cam.position.z=10;lit(s);s.add(G);G.scale.setScalar(home?1:.8);
 var orb=new T.Mesh(new T.IcosahedronGeometry(1.5,1),mat(GOLD));G.add(orb);
 var ring=new T.Mesh(new T.TorusGeometry(2.5,.035,8,90),new T.MeshBasicMaterial({color:LEAF}));ring.rotation.x=1.25;G.add(ring);
 for(var i=0;i<(home?22:14);i++){var l=new T.Mesh(new T.SphereGeometry(.3,7,5),mat(i%3?LEAF:0xb4c99c));l.scale.set(.4,1.5,.1);l.userData={a:i*.3,r:3+(i%5)*.4,y:(i%7-3)*.4,s:.15+(i%4)*.04};G.add(l);lv.push(l)}
 if(home)[[GOLD,-3.3,1.5,1],[FOR,3.3,-1.4,1.5],[LEAF,-1.2,-2.3,-1]].forEach(function(d){var w=win(d[0]);w.position.set(d[1],d[2],d[3]);G.add(w);pn.push(w)});
 reg(c,{resize:function(){fit(r,c,cam)},draw:function(t){
  orb.rotation.y=t*.3;orb.rotation.x=t*.15;ring.rotation.z=t*.2;
  lv.forEach(function(l,i){var u=l.userData,a=u.a+t*u.s;l.position.set(Math.cos(a)*u.r,u.y+Math.sin(t+i)*.25,Math.sin(a)*u.r*.7);l.rotation.z=a;l.rotation.y=t*.5+i});
  pn.forEach(function(w,i){w.position.y+=Math.sin(t*.8+i*2)*.0025;w.rotation.y=Math.sin(t*.4+i)*.35});
  G.rotation.y+=(mx*.45-G.rotation.y)*.05;G.rotation.x+=(-my*.25-G.rotation.x)*.05;
  r.render(s,cam)}});
 return true}

function layers(sec){
 var c=sec.querySelector("canvas"),r=mk(c);
 if(!r){sec.hidden=true;return}
 var s=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.1,100),st=new T.Group(),ly=[],cur=0,last=-1;
 cam.position.set(0,0,13);lit(s);s.add(st);st.rotation.x=-1;
 var cols=[FOR,LEAF,GOLD,PAPER],CAP=[["Step 1","Design","We shape your pages around what customers need to do: call, book or buy."],["Step 2","Build","The design becomes a fast, mobile-friendly site you can update yourself."],["Step 3","Launch","Domain, hosting, email and tracking are set up and the site goes live."],["Step 4","Advertise","Ads bring in visitors, and each month you see what they delivered."]];
 for(var i=0;i<4;i++){var g=new T.Group();g.add(box(5,3.3,.12,cols[i]));
  if(i==0){g.add(box(3.6,.25,.1,PAPER,-.5,.9,.1));g.add(box(2.6,.15,.1,PAPER,-1,.4,.1));g.add(box(1.8,.9,.1,DARK,.9,-.6,.1))}
  if(i==1)for(var k=0;k<6;k++)g.add(box(1.3,.8,.1,PAPER,-1.5+(k%3)*1.5,.6-Math.floor(k/3)*1.1,.1));
  if(i==2){var gb=new T.Mesh(new T.IcosahedronGeometry(1,1),mat(FOR));gb.position.z=.7;g.add(gb);g.userData.gb=gb}
  if(i==3)for(var k=0;k<5;k++){var h=.5+k*.38;g.add(box(.55,.55,h,FOR,-1.8+k*.9,-.4,.06+h/2))}
  st.add(g);ly.push(g)}
 var $=function(id){return sec.querySelector(id)};
 reg(c,{resize:function(){if(fit(r,c,cam)){var w=cam.aspect>1.1;st.scale.setScalar(w?1:.62);st.position.set(w?2.2:0,w?0:1.2,0)}},draw:function(t){
  var b=sec.getBoundingClientRect(),p=Math.min(1,Math.max(0,-b.top/(b.height-innerHeight)));
  cur+=(p-cur)*.12;var gap=.15+Math.min(1,cur*1.6)*1.5,idx=Math.min(3,Math.floor(p*4));
  ly.forEach(function(g,i){g.position.z=(i-1.5)*gap;g.position.x+=((i==idx&&cur>.05?.5:0)-g.position.x)*.1;if(g.userData.gb)g.userData.gb.rotation.y=cur*6});
  st.rotation.z=.5-cur;
  if(idx!==last){last=idx;$(".l3-step").textContent=CAP[idx][0];$(".l3-title").textContent=CAP[idx][1];$(".l3-text").textContent=CAP[idx][2]}
  r.render(s,cam)}})}

var hc=document.getElementById("gl");
if(hc)hero(hc,true);
else{var ph=document.querySelector(".pagehero");
 if(ph){var pc=document.createElement("canvas");pc.className="pg-gl";pc.setAttribute("aria-hidden","true");ph.insertBefore(pc,ph.firstChild);if(!hero(pc,false))pc.remove()}}
var ls=document.getElementById("layers");if(ls)layers(ls);
addEventListener("pointermove",function(e){if(!rm){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}});
items.forEach(function(o){o.resize()});
var t0=performance.now();
(function frame(now){var t=rm?0:(now-t0)/1000;items.forEach(function(o){if(o.vis)o.draw(t)});requestAnimationFrame(frame)})(t0);
})();
