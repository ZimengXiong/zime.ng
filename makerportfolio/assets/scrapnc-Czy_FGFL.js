import{i as Y,P as U,S as j,b as xt,e as k,c as C,n as wt,f as bt,l as Q}from"./ui-D-O1mHjo.js";import{S as gt}from"./scene-Bd9rybc7.js";import{C as _,b as O,G as z,V as G,B as X,F as W,i as A,m as yt,a as kt,L as Pt,n as Ct,M as R,S as St,o as qt,p as Mt,q as J,j as ct,r as Z,s as tt,t as Bt,u as zt,I as At,v as et,w as Rt,x as lt,y as Tt}from"./three-D7Wi-kF4.js";import{G as Dt}from"./glide-SI5mrObt.js";const K=["Sample Cuts","All Parts","Printed Parts","Belt Channel"],It={"Sample Cuts":1,"All Parts":1,"Printed Parts":.24,"Belt Channel":0},Et=new _("#c4161c"),Lt=new _("#c9cbce"),Nt={4:1,11:1,12:1,13:1,22:1,27:1,40:1,7:.36,2:.3,14:.3};class Ft{constructor(t){this.rig=t,this.list=t.model.pieces.map(({parts:e})=>{const i=e[0].ink.color;return{from:1,tint:i.clone(),ink:i,to:1,goal:i.clone()}})}rig;wood=1;from=1;to=1;line=0;lineTo=0;list;aim(t){this.from=this.wood,this.to=It[t],this.line=this.rig.lines.material.opacity,this.lineTo=t==="Belt Channel"?.8:0,this.rig.model.pieces.forEach(({row:e,parts:i},s)=>{const a=this.list[s];a.from=i[0].alpha,a.tint.copy(i[0].tint??a.ink),a.to=t==="Belt Channel"?Nt[e.id]??0:t==="Printed Parts"&&!e.printed?.24:1,a.goal.copy(t==="Belt Channel"&&e.id===4?Et:t==="Printed Parts"&&!e.printed?Lt:a.ink)})}blend(t){this.rig.model.pieces.forEach(({parts:s},a)=>{const n=this.list[a],o=t===1&&n.goal.equals(n.ink);for(const c of s)c.alpha=n.from+(n.to-n.from)*t,c.tint=o||s.length>1&&n.goal.equals(n.ink)?null:new _().lerpColors(n.tint,n.goal,t)});const{lines:e,board:i}=this.rig;e.material.opacity=this.line+(this.lineTo-this.line)*t,e.visible=e.material.opacity>.01,this.wood=this.from+(this.to-this.from)*t,i.set(this.wood)}}const b=(l,t,e=0)=>new O({color:l,roughness:t,metalness:e}),it={print:b("#5a2d82",.5),frame:b("#c3c5c8",.4,.7),rail:b("#9a9da1",.32,.85),block:b("#74777b",.36,.8),steel:b("#8d9094",.33,.85),pulley:b("#a5a8ac",.34,.8),belt:b("#1b1c1e",.75),shell:b("#aeb1b5",.36,.78),dark:b("#2a2b2e",.5),motor_alu:b("#a9acb0",.4,.75),motor_dark:b("#1f2022",.55,.2),motor_steel:b("#8d9094",.33,.85),bit:b("#34386a",.3,.7)},Gt={2:[-34,0,0],34:[34,0,0],4:[-66,0,0],0:[66,0,0],3:[0,0,60],5:[0,0,60],10:[-60,0,40],14:[0,0,0],12:[0,0,30],13:[0,0,30],15:[0,0,66],11:[0,0,128],29:[0,0,0],28:[0,0,30],31:[0,0,30],30:[0,0,66],32:[0,0,128],24:[0,0,0],23:[70,0,0],22:[0,0,34],25:[0,0,74],27:[0,0,118],26:[0,0,160],21:[0,0,0],17:[-70,0,0],16:[0,0,34],18:[0,0,74],20:[0,0,118],19:[0,0,160],1:[-78,0,60],33:[78,0,60],47:[-112,0,130],35:[112,0,130],39:[-160,0,130],37:[160,0,130],40:[-196,0,130],36:[196,0,130],41:[0,0,130],46:[0,0,130],43:[0,-34,130],49:[0,-34,130],50:[0,-62,130],38:[0,0,172],44:[176,0,130],51:[176,0,74],52:[176,0,176],45:[-176,0,130],42:[0,-84,130],48:[0,-84,130],64:[0,-112,130],54:[0,-150,130],55:[0,-150,226],61:[0,-150,226],53:[0,-150,200],58:[0,-150,262],59:[0,-150,336],60:[-48,-150,150],56:[0,-150,290],57:[0,-150,290],62:[0,-150,290],63:[0,-150,290],65:[0,-214,130],66:[0,-214,130],67:[0,-214,160],68:[0,-262,130]},ht=87,P=[62,-70.3],_t=new Set([75,77,81,ht]),S=12,Ot=[159,251.8],$t={"":[0,0],fl:[-52,-52],fr:[52,-52],bl:[-52,52],br:[52,52]},jt={x:[0,320],y:[0,320],z:[0,60]},st=l=>l<8.5?28:l<20?7:0;function Kt(){const[l,t,e,i]=[1.5875,S,S+13,40],[s,a]=[36,40],n=[],o=[];for(let r=0;r<=a+2;r++){const m=r<=a?t+(e-t)*r/a:r===a+1?e+1.2:i;for(let f=0;f<s;f++){const g=f/s*Math.PI*2,v=g%Math.PI/Math.PI*2-1,d=r<=a?l*(.5+.5*Math.min(1,Math.max(0,Math.abs(v+.15)*1.9-.35))):l,u=g+(m-t)/17*Math.PI*2;if(n.push(P[0]+d*Math.cos(u),P[1]+d*Math.sin(u),m),r){const[h,p]=[r*s+f,r*s+(f+1)%s];o.push(h-s,p-s,p,h-s,p,h)}}}n.push(P[0],P[1],t+.25);for(let r=0;r<s;r++)o.push(n.length/3-1,(r+1)%s,r);const c=new X;return c.setAttribute("position",new W(n,3)),c.setIndex(o),c.computeVertexNormals(),c}class Ut{root=new z;pieces=[];at;constructor(t){const[e,i,s,a]=[0,1,2,3].map(()=>new z);this.at={frame:e,y:i,x:s,z:a},this.root.add(e,i),i.add(s),s.add(a);for(const c of t.info.parts){const r=new z,m=new z;m.matrixAutoUpdate=!1;const[f,g,v,d,u,h,p,x,y,w,M,T]=c.m;m.matrix.set(f,g,v,d,u,h,p,x,y,w,M,T,0,0,0,1);const D=c.mesh.map(H=>new Y(t.geo[H],it[t.mat[H]]));m.add(...D),r.add(m),this.at[c.group].add(r);const[I,E,$]=Gt[c.id]??(c.id>68?[0,-262,262]:[0,0,0]),[L,q]=$t[c.corner];this.pieces.push({row:c,parts:D,o:r,away:new G(I+L,E+q,$),at:new G(d,x,T)})}const n=new z,o=new Y(Kt(),it.bit);n.add(o),a.add(n),this.pieces.push({row:{id:ht,mesh:[],group:"z",printed:!1,corner:"",m:[]},parts:[o],o:n,away:new G(0,-262,205),at:new G(...P,S)})}pose(t,e=0,i=0){this.at.y.position.y=t.y-181.5,this.at.x.position.x=t.x-221,this.at.z.position.z=t.z;const[s,a]=[Math.cos(i),Math.sin(i)];for(const{row:n,o,away:c}of this.pieces)o.position.copy(c).multiplyScalar(e),_t.has(n.id)&&(o.rotation.z=i,o.position.x+=P[0]-s*P[0]+a*P[1],o.position.y+=P[1]-a*P[0]-s*P[1])}}const Vt={birch:0,kraft:1,clear:2,gear:3},Xt={birch:.62,kraft:.92,clear:.12,gear:.42},Wt=`
float hash( vec2 p ) {
	vec3 q = fract( vec3( p.xyx ) * 0.1031 );
	q += dot( q, q.yzx + 33.33 );
	return fract( ( q.x + q.y ) * q.z );
}
float noise( vec2 p ) {
	vec2 i = floor( p );
	vec2 f = p - i;
	f = f * f * ( 3.0 - 2.0 * f );
	return mix( mix( hash( i ), hash( i + vec2( 1.0, 0.0 ) ), f.x ), mix( hash( i + vec2( 0.0, 1.0 ) ), hash( i + vec2( 1.0, 1.0 ) ), f.x ), f.y );
}
vec3 birch( vec2 p, float px ) {
	float bend = noise( p * vec2( 0.006, 0.018 ) + 7.0 ) * 3.2 + noise( p * vec2( 0.016, 0.06 ) ) * 0.8;
	float wave = 0.5 + 0.5 * sin( p.y * 0.42 + bend * 3.4 );
	float line = noise( p * vec2( 0.014, 0.9 ) + 31.0 ) * smoothstep( 1.4, 0.3, px );
	float hair = noise( p * vec2( 0.05, 4.0 ) + 3.0 ) * smoothstep( 0.4, 0.08, px );
	float v = 0.2 * wave * wave * wave + 0.34 * line + 0.24 * hair + 0.26 * noise( p * vec2( 0.008, 0.02 ) + 11.0 );
	return mix( vec3( 0.445, 0.342, 0.222 ), vec3( 0.315, 0.212, 0.114 ), v );
}
vec3 plies( vec2 p, float z ) {
	float n = z / 1.5;
	float odd = step( 1.0, mod( n, 2.0 ) );
	float seam = smoothstep( 0.0, 0.12, min( fract( n ), 1.0 - fract( n ) ) );
	vec3 c = mix( vec3( 0.43, 0.315, 0.19 ), vec3( 0.29, 0.185, 0.098 ), odd );
	return c * ( 0.86 + 0.2 * noise( p * vec2( 1.1, 1.1 ) + n ) ) * mix( 0.8, 1.0, seam );
}
vec3 kraft( vec2 p, float px ) {
	float pulp = noise( p * vec2( 0.9, 0.5 ) ) * 0.5 + noise( p * vec2( 2.6, 1.1 ) + 9.0 ) * 0.5;
	float flute = 0.5 + 0.5 * sin( p.x * 6.2832 / 7.0 );
	float v = 0.5 * noise( p * 0.02 + 4.0 ) + 0.4 * pulp * smoothstep( 1.0, 0.2, px ) + 0.1 * flute;
	return mix( vec3( 0.36, 0.235, 0.127 ), vec3( 0.28, 0.174, 0.09 ), v );
}`,Ht=`
uniform sampler2D uCut;
uniform vec4 uRect;
uniform float uDeep;
uniform float uThick;
uniform mat4 projectionMatrix;
vec3 spot;
vec2 read( vec2 p ) {
	vec2 t = texture2D( uCut, ( p - uRect.xy ) / uRect.zw ).rg;
	float y = ( t.y - 0.5 ) * 2.0;
#if KIND == 1
	y += ( noise( p * 2.3 ) - 0.5 ) * 0.22;
#endif
	return vec2( t.x * uDeep, y );
}
vec4 carve( vec3 p, float px, vec3 direct, vec3 ambient ) {
	vec2 c = read( p.xy );
	if ( c.y <= 0.0 ) return vec4( -1.0 );
	vec3 ray = normalize( p - vec3( cameraPosition.x, - cameraPosition.z, cameraPosition.y ) );
	vec2 k = ray.xy / max( - ray.z, 0.05 );
	float step1 = uDeep / 36.0;
	float s = 0.0;
	float was = 0.0;
	int hit = 0;
	for ( int i = 1; i <= 36; i ++ ) {
		was = s;
		s = step1 * float( i );
		c = read( p.xy + k * s );
		if ( c.y <= 0.0 ) { hit = 1; break; }
		if ( c.x <= s ) { hit = c.x >= was - 0.02 ? 3 : 2; break; }
	}
	vec3 n = vec3( 0.0, 0.0, 1.0 );
	if ( hit == 1 || hit == 2 ) {
		float a = was;
		float b = s;
		for ( int i = 0; i < 6; i ++ ) {
			float m = 0.5 * ( a + b );
			vec2 q = read( p.xy + k * m );
			if ( hit == 1 ? q.y <= 0.0 : q.x <= m ) b = m; else a = m;
		}
		s = 0.5 * ( a + b );
		vec2 q = p.xy + k * s;
		vec2 e = vec2( hit == 1 ? 0.12 : 0.07, 0.0 );
		vec2 g = vec2( hit == 1 ? read( q + e.xy ).y - read( q - e.xy ).y : read( q + e.xy ).x - read( q - e.xy ).x, hit == 1 ? read( q + e.yx ).y - read( q - e.yx ).y : read( q + e.yx ).x - read( q - e.yx ).x );
		n = vec3( normalize( g + vec2( 1e-5, 0.0 ) ), 0.0 );
	} else s = min( c.x, uDeep );
	vec2 q = p.xy + k * s;
	spot = vec3( q, p.z - s );
	float open = max( read( q ).y, 0.0 );
	float lit = 1.0;
	vec2 sun = vec2( 0.2357, -0.3357 );
	for ( int i = 1; i <= 8; i ++ ) {
		float t = float( i ) / 8.0;
		vec2 r = read( q + sun * s * t + n.xy * 0.14 );
		lit = min( lit, max( smoothstep( -0.12, 0.12, r.y ) * smoothstep( -0.3, -0.02, r.x - s * ( 1.0 - t ) ), 0.0 ) );
	}
	float near = max( 0.0, 1.06 * exp( - open / 0.36 ) - 0.066 );
	float shade = hit == 3 ? 1.0 - ( 0.18 + 0.4 * near ) * min( s / 2.0, 1.0 ) : 1.0 - 0.5 * min( s / 2.6, 1.0 );
	float turn = hit == 3 ? 1.0 : max( dot( n, vec3( 0.2182, -0.3108, 0.9257 ) ), 0.0 ) / 0.9257;
	vec3 light = ambient * shade + direct * turn * lit;
	if ( hit == 3 && s > uThick - 0.06 ) {
		spot.z += 0.2;
		return vec4( vec3( 0.02, 0.014, 0.01 ), 1.0 - ( 0.54 + 0.46 * lit ) * ( 1.0 - 0.45 * near ) );
	}
#if KIND == 0
	vec3 ink = hit == 3 ? birch( q.yx * vec2( 1.0, 1.6 ) + 90.0, px ) * vec3( 0.86, 0.74, 0.62 ) : plies( q, s );
	return vec4( ink * light, 1.0 );
#elif KIND == 1
	float rib = 0.5 + 0.5 * sin( q.x * 6.2832 / 7.0 + ( hit == 3 ? 0.0 : s * 2.4 ) );
	vec3 ink = mix( vec3( 0.15, 0.085, 0.038 ), vec3( 0.235, 0.142, 0.068 ), 0.55 * noise( q * 3.1 ) + 0.45 * rib );
	return vec4( ink * light, 1.0 );
#elif KIND == 2
	float mill = 0.9 + 0.1 * noise( q * 5.0 );
	if ( hit == 3 ) return vec4( vec3( 0.50, 0.55, 0.58 ) * mill * light, 0.72 );
	return vec4( mix( vec3( 0.26, 0.34, 0.39 ), vec3( 0.54, 0.60, 0.63 ), 0.35 + 0.65 * smoothstep( 0.3, 1.0, fract( s / 0.7 ) ) ) * light, 0.9 );
#else
	float mill = hit == 3 && s < 3.0 ? 1.0 : 0.0;
	vec3 ink = mix( vec3( 0.52, 0.004, 0.012 ), vec3( 0.60, 0.03, 0.035 ), mill * ( 0.8 + 0.2 * noise( q * 4.0 ) ) );
	return vec4( ink * light, 1.0 );
#endif
}`;class dt{mat;pale={value:0};carved;constructor(t,e,i=[0,0]){this.carved=!!e;const s=this.mat=new O({roughness:Xt[t],metalness:0,transparent:this.carved});s.defines={...s.defines,KIND:Vt[t],...e?{CUT:1}:{}},s.onBeforeCompile=a=>{a.uniforms.uPale=this.pale,a.uniforms.uShift={value:new A(...i)},e&&Object.assign(a.uniforms,{uCut:{value:e.map},uRect:{value:e.rect},uDeep:{value:e.deep},uThick:{value:e.thick}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBed;
varying vec3 vSide;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBed = position;
vSide = normal;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBed;
varying vec3 vSide;
uniform float uPale;
uniform vec2 uShift;${Wt}${e?Ht:""}`).replace("#include <color_fragment>",`vec2 bedX = dFdx( vBed.xy );
	vec2 bedY = dFdy( vBed.xy );
	float px = max( length( bedX ), length( bedY ) );
	bool up = vSide.z > 0.5;
	vec2 edge = vec2( abs( vSide.x ) > 0.5 ? vBed.y : vBed.x, vBed.z );
#if KIND == 0
	diffuseColor.rgb = up ? uShift.x > 0.0 ? birch( vBed.yx + uShift, px ) * vec3( 1.2, 1.19, 1.17 ) : birch( vBed.xy, px ) : plies( edge * vec2( 0.4, 0.0 ), vBed.z );
#elif KIND == 1
	float fold = abs( sin( edge.x * 3.1416 / 7.0 ) );
	float gap = smoothstep( 0.09, 0.2, abs( fract( edge.y / 4.0 ) - 0.12 - 0.76 * fold ) );
	diffuseColor.rgb = up ? kraft( vBed.xy, px ) : mix( vec3( 0.33, 0.21, 0.11 ), vec3( 0.13, 0.072, 0.03 ), abs( vSide.y ) > 0.5 ? gap * smoothstep( 0.8, 0.2, px ) : 0.15 );
#elif KIND == 2
	diffuseColor = up ? vec4( 0.17, 0.30, 0.49, 0.45 ) : vec4( 0.075, 0.16, 0.225, 0.88 );
#else
	diffuseColor.rgb = vec3( 0.60, 0.004, 0.014 );
#endif
	diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.72 ), uPale );
	diffuseColor.a *= opacity;`).replace("#include <opaque_fragment>",e?`vec3 base = max( diffuseColor.rgb, vec3( 0.002 ) );
	vec3 sunny = reflectedLight.directDiffuse / base;
	vec3 room = reflectedLight.indirectDiffuse / base;
	float away = 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) );
#if KIND == 2
	if ( up ) diffuseColor.a = mix( diffuseColor.a, 0.9, pow( away, 4.0 ) );
#endif
	vec4 mixed = vec4( outgoingLight * diffuseColor.a, diffuseColor.a );
	float deepest = gl_FragCoord.z;
	if ( up ) {
		vec4 sum = vec4( 0.0 );
		float flat1 = 0.0;
		for ( int i = 0; i < 4; i ++ ) {
			vec2 o = i == 0 ? vec2( -0.125, -0.375 ) : i == 1 ? vec2( 0.375, -0.125 ) : i == 2 ? vec2( -0.375, 0.125 ) : vec2( 0.125, 0.375 );
			vec4 c = carve( vec3( vBed.xy + bedX * o.x + bedY * o.y, vBed.z ), px, sunny, room );
			if ( c.a < 0.0 ) flat1 += 0.25; else sum += vec4( c.rgb * c.a, c.a ) * 0.25 * opacity;
		}
		mixed = mixed * flat1 + sum;
		if ( flat1 < 0.6 ) {
			vec4 at = projectionMatrix * viewMatrix * vec4( spot.x, spot.z, - spot.y, 1.0 );
			deepest = 0.5 + 0.5 * at.z / at.w;
		}
	}
	gl_FragDepth = deepest;
	gl_FragColor = vec4( mixed.rgb / max( mixed.a, 0.001 ), mixed.a );`:"#include <opaque_fragment>")},s.customProgramCacheKey=()=>`skin${t}${e?1:0}`}fade(t){const e=this.mat;this.pale.value=1-t,e.opacity=t,e.transparent=this.carved||t<1}}function ft(l,t,e,i,s,a){return new yt(t-l,i-e,a-s).translate((l+t)/2,(e+i)/2,(s+a)/2)}class Yt{mesh;skin=new dt("birch");constructor(){this.mesh=new R(ft(-182,182,-238,150,0,S),this.skin.mat),this.mesh.renderOrder=1,this.set(1)}set(t){this.skin.fade(t),this.mesh.visible=t>.004,this.mesh.castShadow=this.mesh.receiveShadow=t>.999}}class Qt{model;board=new Yt;lines;constructor(t,e){this.model=new Ut(e);const i=new X;i.setAttribute("position",new kt(e.arr.channel,3)),this.lines=new Pt(i,new Ct({color:"#5c5f63",transparent:!0,opacity:0})),this.lines.renderOrder=4,this.lines.visible=!1,this.model.root.add(this.lines,this.board.mesh),t.root.add(this.model.root),t.batch(this.model.root,[],!0)}}const Jt=`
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
}`;class Zt{target;scene=new St;camera=new qt;now={value:0};brush;start=[];clear=new _;constructor(t,e,i,s,a,n,o,c){const r=2048/Math.max(n.z,n.w);this.target=new Mt(Math.round(n.z*r),Math.round(n.w*r),{depthBuffer:!1,minFilter:J,magFilter:J,generateMipmaps:!1});const[m,f]=[[],[]];for(let h=1;h<e.length;h++){const[p,x]=[h*3-3,h*3],[y,w]=[s-t[p+2],s-t[x+2]];Math.max(y,w)<=.005||(m.push(t[p]-i[0],t[p+1]-i[1],y,e[h-1]),f.push(t[x]-i[0],t[x+1]-i[1],w,e[h]),this.start.push(e[h-1]))}const v={uniforms:{uNow:this.now,uRect:{value:n},uDeep:{value:o},uR:{value:a},uTexel:{value:1/r},uAt:{value:new A(...c??[0,0])}},depthTest:!1,depthWrite:!1,transparent:!0,blending:zt,blendEquation:Bt,blendSrc:tt,blendDst:tt};if(c){const h=new R(new ct(2,2),new Z({...v,vertexShader:"uniform vec4 uRect; varying vec2 vP; void main() { vP = uRect.xy + ( position.xy * 0.5 + 0.5 ) * uRect.zw; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",fragmentShader:`uniform float uTexel; uniform float uDeep; uniform vec2 uAt; varying vec2 vP;${Jt}
void main() {
	vec2 g = gear( vP - uAt );
	float web = clamp( 1.0 + g.y / uTexel / 1.5, 0.0, 1.0 ) * 5.6 / uDeep;
	float out1 = clamp( 1.0 + g.x / uTexel / 1.5, 0.0, 1.0 );
	gl_FragColor = vec4( max( web, out1 ), clamp( 0.5 + 0.5 * max( g.x, g.y ), 0.0, 1.0 ), 0.0, 1.0 );
}`}));h.frustumCulled=!1,this.scene.add(h)}const d=this.brush=new At;d.setAttribute("position",new W([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),d.setIndex([0,1,2,0,2,3]),d.setAttribute("from",new et(new Float32Array(m),4)),d.setAttribute("to",new et(new Float32Array(f),4));const u=new R(d,new Z({...v,vertexShader:`attribute vec4 from; attribute vec4 to; uniform float uNow; uniform float uR; uniform vec4 uRect; varying vec2 vP; varying vec3 vA; varying vec3 vB;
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
}`}));u.frustumCulled=!1,u.renderOrder=1,this.scene.add(u)}draw(t,e){this.now.value=e;let[i,s]=[0,this.start.length];for(;i<s;){const n=i+s>>1;this.start[n]<e?i=n+1:s=n}this.brush.instanceCount=i,t.getClearColor(this.clear);const a=t.getClearAlpha();t.setClearColor(0,0),t.setRenderTarget(this.target),t.render(this.scene,this.camera),t.setRenderTarget(null),t.setClearColor(this.clear,a)}}function at(l,[t,e,i,s],a,n){const[o,c]=[40,14],r=[],m=[];for(const[v,d,u,h,p]of l){const x=u*Math.PI/180,y=r.length/3;for(let w=0;w<=o;w++)for(let M=0;M<=c;M++){const[T,D]=[(w/o-.5)*h,(M/c-.5)*p],I=v+T*Math.cos(x)-D*Math.sin(x),E=d+T*Math.sin(x)+D*Math.cos(x),$=Math.max(0,Math.hypot(Math.max(t-I,0,I-e),Math.max(i-E,0,E-s))-1.4),L=Math.min(1,$/(a*1.3));if(r.push(I,E,S+.3+a*(1-L*L*(3-2*L))),w&&M){const q=y+w*(c+1)+M;m.push(q-c-2,q-1,q,q-c-2,q,q-c-1)}}}const f=new X;f.setAttribute("position",new W(r,3)),f.setIndex(m),f.computeVertexNormals();const g=new R(f,new O({color:n,roughness:.72,side:lt}));return g.castShadow=g.receiveShadow=!0,g}function te(l,t,e){const i=Array.from({length:13},(n,o)=>new A(5.2*Math.cos(o/12*Math.PI*.5),2.4*Math.sin(o/12*Math.PI*.5))),s=new Tt([new A(3,-.7),new A(5.4,-.7),new A(5.4,0),...i],40).rotateX(Math.PI/2).translate(l,t,e),a=new R(s,new O({color:"#8d9094",roughness:.33,metalness:.85,side:lt}));return a.receiveShadow=!0,a}class ee{root=new z;total;paint;done=-1;skin;solid=[];q;t;constructor(t,e){const i=t.info.jobs[e],s=i.kind==="gear";this.q=t.arr[`${e}/q`],this.t=t.arr[`${e}/t`],this.total=this.t[this.t.length-1];const[a,n,o,c]=s?i.box:[i.cut[0]-4,i.cut[1]+4,i.cut[2]-4,i.cut[3]+4],r=new Rt(a,o,n-a,c-o),[m,f]=[(i.cut[0]+i.cut[1])/2,(i.cut[2]+i.cut[3])/2];this.paint=new Zt(this.q,this.t,[...Ot],i.thick,t.info.bit/2,r,i.deep,s?[m,f]:void 0);const g=this.skin=new dt(i.kind,{map:this.paint.target.texture,rect:r,deep:i.deep,thick:i.thick},i.kind==="birch"?[400,60]:[0,0]),[v,d,u,h]=i.box,p=S+i.thick,x=s?new ct(d-v,h-u).translate((v+d)/2,(u+h)/2,p):ft(v,d,u,h,S,p),y=new R(x,g.mat);y.renderOrder=5,y.receiveShadow=!0,y.castShadow=i.kind==="birch"||i.kind==="kraft",this.root.add(y),i.kind==="kraft"&&this.root.add(at([[v+9,u+9,-45,84,34],[d-9,u+9,45,84,34],[d-9,h-9,-45,84,34],[v+9,h-9,45,84,34]],i.box,i.thick,"#d9933a")),i.kind==="clear"&&this.root.add(at([[v,(u+h)/2,0,44,34],[d,(u+h)/2,0,44,34]],i.box,i.thick,"#3f76b0")),s&&this.root.add(te(m,f,S+5.4));for(const w of this.root.children)w.castShadow&&this.solid.push(w)}fade(t){this.skin.fade(t),this.root.visible=t>.004;for(const e of this.solid)e.castShadow=t>.999;for(const e of this.root.children)e.receiveShadow=t>.999,e.material!==this.skin.mat&&(e.material.opacity=t,e.material.transparent=t<1)}draw(t,e){e!==this.done&&(this.done=e,this.paint.draw(t,e))}pose(t){let[e,i]=[0,this.t.length-1];for(;i-e>1;){const o=e+i>>1;this.t[o]<=t?e=o:i=o}const s=this.t[i]-this.t[e],a=s>0?Math.min(1,Math.max(0,(t-this.t[e])/s)):1,n=o=>this.q[e*3+o]*(1-a)+this.q[i*3+o]*a;return{x:n(0),y:n(1),z:n(2)}}}const V=["Totoro","Bear","Pentagon","Electronics Plate","Gear"],N={Totoro:"totoro",Bear:"bear",Pentagon:"pentagon","Electronics Plate":"plate",Gear:"gear"},ot=["x","y","z"],nt=["1×","5×","20×"],ie={kraft:"Cardboard",clear:"Polycarbonate",birch:"Plywood",gear:"Plastic gear"},se={Totoro:.45,Bear:1,Pentagon:.955,"Electronics Plate":.76,Gear:.62},ae={Totoro:{dir:[.16,-.76,1],at:[-4,-66],w:350,h:330},Bear:{dir:[.16,-.76,1],at:[-22,-94],w:262,h:246},Pentagon:{dir:[.26,-.86,.64],at:[4,-98],w:124,h:108},"Electronics Plate":{dir:[.16,-.76,1],at:[2,-88],w:384,h:350},Gear:{dir:[.3,-.84,.72],at:[1,-82],w:128,h:112}},oe=[["320 × 320 mm","cut area"],["$217","spent"],["30","printed parts"]];class ne{constructor(t,e,i,s,a){this.scene=t,this.rig=e,this.data=i,this.views=s,this.root=e.model.root,this.looks=new Ft(e),this.pick=new U(V,a,o=>{this.load(o),this.mark(),this.near&&this.scene.view(this.view)}),this.speed=new U(nt,nt[1],()=>{},"row speed"),this.slide=new j("Progress",0,1,1e-4,0,o=>`${Math.round(o*100)}%`,o=>{this.halt(!1),this.time=o*this.cut.total,this.hand&&this.back()}),this.play=xt("",()=>{this.halt(!this.run),this.hand&&this.back()}),this.halt(!1);const n=k("div","dock arm mm",this.pick.el,this.slide.el,k("div","slide pair",k("span","","Stock"),this.stock));for(const o of ot){const c=o==="z"?r=>`${(r-this.thick).toFixed(1).replace("-0.0","0.0").replace("-","−")} mm`:r=>`${Math.round(r)} mm`;this.slides[o]=new j(o.toUpperCase(),...jt[o],o==="z"?.1:1,0,c,r=>this.jog(o,r)),n.append(this.slides[o].el)}this.open=new j("Explode",0,100,1,0,o=>`${o}%`,o=>{(this.near||this.views.value==="Belt Channel")&&this.views.set("All Parts");const[c,r]=[this.wide,this.blast];this.blast=o/100,this.shut=0,t.zoom(this.wide/c,128*(this.blast-r)),this.stale=!0}),n.append(this.open.el,k("div","row",this.play,this.speed.el)),this.ui.append(n,this.facts),document.body.classList.add("shop"),this.load(a),this.looks.aim(s.value),this.paint(1)}scene;rig;data;views;root;ui=k("div");facts=k("table","facts",k("tbody","",...oe.map(([t,e])=>k("tr","",k("td","",t),k("th","",e)))));made=new Map;cut;pick;speed;slide;stock=k("output");slides={};open;play;looks;q={x:0,y:0,z:0};glide=new Dt;hand=!1;run=!1;time=0;spin=0;blast=0;shut=0;mix=1;stale=!0;get near(){return this.views.value==="Sample Cuts"}get thick(){return this.data.info.jobs[N[this.pick.value]].thick}get wide(){return 1+.5*this.blast}get view(){if(this.near){const{dir:t,at:e,w:i,h:s}=ae[this.pick.value];return{dir:t,target:[e[0],e[1],S+14],w:C()?i*.84:i,h:s}}return this.views.value==="Belt Channel"?{dir:[-.62,-.95,.74],target:[-226,-212,14],w:C()?150:250,h:C()?110:168}:{dir:[.75,-.95,.66],target:[C()?34:20,-38,56+128*this.blast],w:850*this.wide,h:604*this.wide}}mark(){history.replaceState(null,"",`#${this.near?N[this.pick.value]:this.views.value.toLowerCase().replace(" ","-")}`)}load(t){this.halt(!1);let e=this.made.get(t);e||(e=new ee(this.data,N[t]),this.made.set(t,e),this.root.add(e.root));const i=!this.cut;this.cut=e,this.time=e.total*se[t],this.stock.textContent=ie[this.data.info.jobs[N[t]].kind],this.wood(),i?this.halt(!0):this.back(),this.stale=!0}wood(){for(const t of this.made.values())t.fade(t===this.cut?this.looks.wood:0)}paint(t){this.looks.blend(t),this.wood()}turn(){this.mark(),this.shut=this.near||this.views.value==="Belt Channel"?this.blast:0,this.shut&&this.open.set(this.blast=0),this.fit(!0),this.looks.aim(this.views.value),this.mix=0,this.scene.view(this.view)}back(){this.hand=!1,this.glide.from(this.q,this.cut.pose(this.time)),this.stale=!0}jog(t,e){this.halt(!1),this.glide.stop(),this.hand=!0,this.q[t]=e,this.q.z=Math.max(this.q.z,st(this.q.y),this.thick),this.read(),this.stale=!0}read(){for(const t of ot)this.slides[t].set(this.q[t])}halt(t){t&&this.time>=this.cut.total&&(this.time=0),this.run=t,this.stale=!0,this.play.textContent=t?"Pause":"Play"}fit(t=!1){if((this.near||!t)&&(this.facts.hidden=this.near),document.body.classList.toggle("split",this.near),document.body.classList.toggle("bar",this.views.value==="Belt Channel"),this.near)this.scene.inset(C()?0:430,0,C()?70:64,C()?282:0,t);else{const e=this.views.value==="Belt Channel";this.scene.inset(C()?0:e?380:180,0,C()?e?250:100:40,C()?280:30,t)}this.stale=!0}enter(){this.fit()}tick(t){this.run&&(this.time=Math.min(this.cut.total,this.time+t*parseFloat(this.speed.value)),this.spin+=t*9,this.time===this.cut.total&&this.halt(!1),this.stale=!0);let e=this.blast;if(this.mix<1){this.mix=Math.min(1,this.mix+t/.6);const i=this.mix*this.mix*(3-2*this.mix);this.paint(i),this.shut&&(e=this.shut*(1-i)),this.mix===1&&(this.facts.hidden=this.near),this.stale=!0}if(!this.stale)return this.run;if(this.stale=this.mix<1,!this.hand){this.q=this.cut.pose(this.time);const i=this.glide.step(t,this.q);i&&(this.q.z+=Math.max(0,this.thick+5-this.q.z,st(this.q.y)-this.q.z)*Math.min(1,i*4),this.stale=!0)}return this.rig.model.pose(this.q,e,-this.spin),this.cut.draw(this.scene.renderer,this.time),this.scene.ground(0,420+230*e,0,0),this.slide.set(this.time/this.cut.total),this.read(),this.scene.moved(),this.run||this.stale}}const rt={machine:new URL("/makerportfolio/assets/machine-OMGq8bQQ.bin",import.meta.url).href,cuts:new URL("/makerportfolio/assets/cuts-DhkIRTJb.bin",import.meta.url).href},ut=location.hash.slice(1),F=new gt;let B=null;const mt=new U(K,K.find(l=>l.toLowerCase().replace(" ","-")===ut)??K[0],()=>B?.turn()),vt=document.getElementById("modes");vt.append(...mt.el.childNodes);wt(vt);function pt(){B&&(B.enter(),F.view(B.view,!0))}async function re(){const[l,t]=await Promise.all([Q(rt.machine),Q(rt.cuts)]);B=new ne(F,new Qt(F,l),t,mt,V.find(e=>N[e]===ut)??V[0]),document.getElementById("ui")?.append(B.ui),pt(),F.live=e=>B?.tick(e)??!1,F.wake(),document.documentElement.dataset.ready="samples"}re().catch(bt);addEventListener("resize",pt);
