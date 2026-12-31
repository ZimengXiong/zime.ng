import{P as E,S as W,b as U,e as P,c as C}from"./ui-B4XKfMgE.js";import{T as S,H as X,S as Z,s as J}from"./scrapnc-p_nLHOYi.js";import{S as Q,a1 as Y,C as tt,_ as et,a2 as q,e as M,f as A,g as j,a3 as D,a4 as I,a5 as st,a6 as at,a7 as it,F as _,a8 as O,G as N,a9 as ot,j as nt,M as V,v as H,aa as rt}from"./three-BeQKguO5.js";import"./scene-CflJPgU1.js";const lt=`
float box( vec2 p, vec2 b, float r ) {
	vec2 d = abs( p ) - b + r;
	return length( max( d, 0.0 ) ) + min( max( d.x, d.y ), 0.0 ) - r;
}
vec2 gear( vec2 p ) {
	float r = length( p );
	float a = atan( p.y, p.x );
	float pitch = 6.28318 / 60.0;
	float t = abs( mod( a, pitch ) - 0.5 * pitch ) * r;
	float half1 = mix( 1.28, 0.42, clamp( ( r - 30.4 ) / 2.4, 0.0, 1.0 ) );
	float body = max( r - 32.8, min( r - 30.4, ( t - half1 ) * 0.93 ) );
	float b = mod( a + 0.785398, 1.570796 ) - 0.785398;
	vec2 q = vec2( cos( b ), sin( b ) ) * r;
	float c = mod( a, 1.570796 ) - 0.785398;
	vec2 l = vec2( cos( c ), sin( c ) ) * r;
	vec2 h = abs( p );
	float rim = 27.9 - r;
	float hub = box( p, vec2( 8.4 ), 2.6 );
	float boss = length( q - vec2( 17.0, 0.0 ) ) - 4.8;
	float lens = box( l - vec2( 18.8, 0.0 ), vec2( 6.0, 4.3 ), 4.2 );
	float rib = min( max( abs( q.y ) - 0.65, 17.0 - q.x ), max( abs( l.y ) - 0.65, 9.0 - l.x ) );
	float high = min( min( rim, hub ), min( min( boss, lens ), rib ) );
	float hole = min( box( p, vec2( 5.8 ), 0.6 ), min( length( q - vec2( 17.0, 0.0 ) ) - 2.3, box( l - vec2( 18.8, 0.0 ), vec2( 3.8, 2.2 ), 2.15 ) ) );
	return vec2( max( body, - hole ), high );
}`;class ht{target;scene=new Q;camera=new Y;now={value:0};brush;start=[];clear=new tt;constructor(e,s,t,i,r,a,n,c){const d=2048/Math.max(a.z,a.w);this.target=new et(Math.round(a.z*d),Math.round(a.w*d),{depthBuffer:!1,minFilter:q,magFilter:q,generateMipmaps:!1});const[p,m]=[[],[]];for(let o=1;o<s.length;o++){const[w,f]=[o*3-3,o*3],[v,g]=[i-e[w+2],i-e[f+2]];Math.max(v,g)<=.005||(p.push(e[w]-t[0],e[w+1]-t[1],v,s[o-1]),m.push(e[f]-t[0],e[f+1]-t[1],g,s[o]),this.start.push(s[o-1]))}const u={uniforms:{uNow:this.now,uRect:{value:a},uDeep:{value:n},uR:{value:r},uTexel:{value:1/d},uAt:{value:new M(...c??[0,0])}},depthTest:!1,depthWrite:!1,transparent:!0,blending:at,blendEquation:st,blendSrc:I,blendDst:I};if(c){const o=new A(new j(2,2),new D({...u,vertexShader:"uniform vec4 uRect; varying vec2 vP; void main() { vP = uRect.xy + ( position.xy * 0.5 + 0.5 ) * uRect.zw; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",fragmentShader:`uniform float uTexel; uniform float uDeep; uniform vec2 uAt; varying vec2 vP;${lt}
void main() {
	vec2 g = gear( vP - uAt );
	float web = clamp( 1.0 + g.y / uTexel / 1.5, 0.0, 1.0 ) * 5.6 / uDeep;
	float out1 = clamp( 1.0 + g.x / uTexel / 1.5, 0.0, 1.0 );
	gl_FragColor = vec4( max( web, out1 ), clamp( 0.5 + 0.5 * max( g.x, g.y ), 0.0, 1.0 ), 0.0, 1.0 );
}`}));o.frustumCulled=!1,this.scene.add(o)}const l=this.brush=new it;l.setAttribute("position",new _([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),l.setIndex([0,1,2,0,2,3]),l.setAttribute("from",new O(new Float32Array(p),4)),l.setAttribute("to",new O(new Float32Array(m),4));const h=new A(l,new D({...u,vertexShader:`attribute vec4 from; attribute vec4 to; uniform float uNow; uniform float uR; uniform vec4 uRect; varying vec2 vP; varying vec3 vA; varying vec3 vB;
void main() {
	float f = clamp( ( uNow - from.w ) / max( to.w - from.w, 1e-5 ), 0.0, 1.0 );
	vA = from.xyz;
	vB = mix( from.xyz, to.xyz, f );
	vec2 d = vB.xy - vA.xy;
	float l = length( d );
	vec2 u = l > 1e-5 ? d / l : vec2( 1.0, 0.0 );
	float w = uR + 1.1;
	vP = ( position.x > 0.0 ? vB.xy : vA.xy ) + u * position.x * w + vec2( - u.y, u.x ) * position.y * w;
	gl_Position = vec4( ( vP - uRect.xy ) / uRect.zw * 2.0 - 1.0, 0.0, 1.0 );
}`,fragmentShader:`uniform float uR; uniform float uTexel; uniform float uDeep; varying vec2 vP; varying vec3 vA; varying vec3 vB;
void main() {
	vec2 d = vB.xy - vA.xy;
	float n = dot( d, d );
	float h = n > 1e-9 ? clamp( dot( vP - vA.xy, d ) / n, 0.0, 1.0 ) : 1.0;
	float z = mix( vA.z, vB.z, h );
	if ( z <= 0.0 ) discard;
	float r = uR - length( vP - vA.xy - d * h );
	gl_FragColor = vec4( clamp( 1.0 + r / uTexel / 1.5, 0.0, 1.0 ) * z / uDeep, clamp( 0.5 + 0.5 * r, 0.0, 1.0 ), 0.0, 1.0 );
}`}));h.frustumCulled=!1,h.renderOrder=1,this.scene.add(h)}draw(e,s){this.now.value=s;let[t,i]=[0,this.start.length];for(;t<i;){const a=t+i>>1;this.start[a]<s?t=a+1:i=a}this.brush.instanceCount=t,e.getClearColor(this.clear);const r=e.getClearAlpha();e.setClearColor(0,0),e.setRenderTarget(this.target),e.render(this.scene,this.camera),e.setRenderTarget(null),e.setClearColor(this.clear,r)}}const ct=["Totoro","Bear","Pentagon","Electronics Plate","Gear"],T={Totoro:"totoro",Bear:"bear",Pentagon:"pentagon","Electronics Plate":"plate",Gear:"gear"},L=["1×","5×","20×"],ut={kraft:"Cardboard",clear:"Polycarbonate",birch:"Plywood",gear:"Plastic gear"},dt={Totoro:1,Bear:1,Pentagon:.955,"Electronics Plate":.76,Gear:.62},mt={Totoro:{dir:[.16,-.76,1],at:[-4,-66],w:350,h:330},Bear:{dir:[.16,-.76,1],at:[-22,-94],w:262,h:246},Pentagon:{dir:[.26,-.86,.64],at:[4,-98],w:124,h:108},"Electronics Plate":{dir:[.16,-.76,1],at:[2,-88],w:384,h:350},Gear:{dir:[.3,-.84,.72],at:[1,-82],w:128,h:112}};function $(x,[e,s,t,i],r,a){const[n,c]=[40,14],d=[],p=[];for(const[u,l,h,o,w]of x){const f=h*Math.PI/180,v=d.length/3;for(let g=0;g<=n;g++)for(let k=0;k<=c;k++){const[G,F]=[(g/n-.5)*o,(k/c-.5)*w],B=u+G*Math.cos(f)-F*Math.sin(f),R=l+G*Math.sin(f)+F*Math.cos(f),K=Math.max(0,Math.hypot(Math.max(e-B,0,B-s),Math.max(t-R,0,R-i))-1.4),z=Math.min(1,K/(r*1.3));if(d.push(B,R,S+.3+r*(1-z*z*(3-2*z))),g&&k){const y=v+g*(c+1)+k;p.push(y-c-2,y-1,y,y-c-2,y,y-c-1)}}}const m=new nt;m.setAttribute("position",new _(d,3)),m.setIndex(p),m.computeVertexNormals();const b=new A(m,new V({color:a,roughness:.72,side:H}));return b.castShadow=b.receiveShadow=!0,b}function ft(x,e,s){const t=Array.from({length:13},(a,n)=>new M(5.2*Math.cos(n/12*Math.PI*.5),2.4*Math.sin(n/12*Math.PI*.5))),i=new rt([new M(3,-.7),new M(5.4,-.7),new M(5.4,0),...t],40).rotateX(Math.PI/2).translate(x,e,s),r=new A(i,new V({color:"#8d9094",roughness:.33,metalness:.85,side:H}));return r.receiveShadow=!0,r}class vt{root=new N;total;paint;q;t;constructor(e,s){const t=e.info.jobs[s],i=t.kind==="gear";this.q=e.arr[`${s}/q`],this.t=e.arr[`${s}/t`],this.total=this.t[this.t.length-1];const[r,a,n,c]=i?t.box:[t.cut[0]-4,t.cut[1]+4,t.cut[2]-4,t.cut[3]+4],d=new ot(r,n,a-r,c-n),[p,m]=[(t.cut[0]+t.cut[1])/2,(t.cut[2]+t.cut[3])/2];this.paint=new ht(this.q,this.t,[...X],t.thick,e.info.bit/2,d,t.deep,i?[p,m]:void 0);const b=new Z(t.kind,{map:this.paint.target.texture,rect:d,deep:t.deep,thick:t.thick},t.kind==="birch"?[400,60]:[0,0]),[u,l,h,o]=t.box,w=S+t.thick,f=i?new j(l-u,o-h).translate((u+l)/2,(h+o)/2,w):J(u,l,h,o,S,w),v=new A(f,b.mat);v.renderOrder=5,v.receiveShadow=!0,v.castShadow=t.kind==="birch"||t.kind==="kraft",this.root.add(v),t.kind==="kraft"&&this.root.add($([[u+9,h+9,-45,84,34],[l-9,h+9,45,84,34],[l-9,o-9,-45,84,34],[u+9,o-9,45,84,34]],t.box,t.thick,"#d9933a")),t.kind==="clear"&&this.root.add($([[u,(h+o)/2,0,44,34],[l,(h+o)/2,0,44,34]],t.box,t.thick,"#3f76b0")),i&&this.root.add(ft(p,m,S+5.4))}pose(e){let[s,t]=[0,this.t.length-1];for(;t-s>1;){const n=s+t>>1;this.t[n]<=e?s=n:t=n}const i=this.t[t]-this.t[s],r=i>0?Math.min(1,Math.max(0,(e-this.t[s])/i)):1,a=n=>this.q[s*3+n]*(1-r)+this.q[t*3+n]*r;return{x:a(0),y:a(1),z:a(2)}}}class bt{constructor(e,s,t,i){this.scene=e,this.rig=s,this.data=t,this.pick=new E(ct,i,a=>{history.replaceState(null,"",`#${T[a]}`),this.load(a),this.scene.view(this.view)}),this.speed=new E(L,L[1],()=>{},"row speed"),this.slide=new W("Progress",0,1,1e-4,0,a=>`${Math.round(a*100)}%`,a=>{this.cut&&(this.halt(!1),this.time=a*this.cut.total,this.stale=!0)}),this.play=U("",()=>this.halt(!this.run)),this.halt(!1);const r=(a,n)=>P("div","slide pair",P("span","",a),n);this.ui.append(this.pick.el,this.slide.el,r("Stock",this.stock),r("Z",this.height),P("div","row",this.play,this.speed.el)),this.load(i)}scene;rig;data;root=new N;ui=P("div","dock arm");made=new Map;cut=null;pick;speed;slide;stock=P("output");height=P("output");play;run=!1;on=!1;time=0;spin=0;stale=!0;get value(){return this.pick.value}choose(e){this.pick.set(e,!0),this.load(e)}get view(){const{dir:e,at:s,w:t,h:i}=mt[this.pick.value];return{dir:e,target:[s[0],s[1],S+14],w:C()?t*.84:t,h:i}}load(e){this.halt(!1);let s=this.made.get(e);s||(s=new vt(this.data,T[e]),this.made.set(e,s),this.rig.model.root.add(s.root)),this.cut=s,this.time=s.total*dt[e],this.stock.textContent=ut[this.data.info.jobs[T[e]].kind],this.dress(this.on),this.stale=!0,this.scene.wake()}halt(e){e&&this.cut&&this.time>=this.cut.total&&(this.time=0),this.run=e,this.stale=!0,this.play.textContent=e?"Pause":"Play"}dress(e){this.on=e;for(const s of this.made.values())s.root.visible=e&&s===this.cut}enter(){this.root.add(this.rig.model.root),this.dress(!0),document.body.classList.add("split"),this.scene.inset(C()?0:430,0,C()?70:64,C()?192:0),this.scene.ground(0,420,0,0),this.stale=!0}leave(){this.halt(!1),this.dress(!1),document.body.classList.remove("split")}tick(e){const s=this.cut;if(!s)return!1;if(this.run&&(this.time=Math.min(s.total,this.time+e*parseFloat(this.speed.value)),this.spin+=e*9,this.time===s.total&&this.halt(!1),this.stale=!0),!this.stale)return this.run;this.stale=!1;const t=s.pose(this.time);this.rig.model.pose(t,0,-this.spin),s.paint.draw(this.scene.renderer,this.time),this.slide.set(this.time/s.total);const{thick:i}=this.data.info.jobs[T[this.pick.value]];return this.height.textContent=`${(t.z-i).toFixed(1).replace("-0.0","0.0").replace("-","−")} mm`,this.scene.moved(),this.run}}export{ct as NAMES,T as SLUG,bt as Samples};
