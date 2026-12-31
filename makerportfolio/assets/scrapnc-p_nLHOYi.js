const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/samples-ub_my5K9.js","assets/ui-B4XKfMgE.js","assets/three-BeQKguO5.js","assets/scene-CflJPgU1.js","assets/scene-CjcIfvdh.css"])))=>i.map(i=>d[i]);
import{i as L,P as $,e as v,S as R,c as y,f as F,h as ne,o as M,l as H}from"./ui-B4XKfMgE.js";import{S as re,_ as ce}from"./scene-CflJPgU1.js";import{M as V,G as u,V as q,j,F as le,C as A,e as he,k as de,l as fe,L as me,m as pe,f as ve}from"./three-BeQKguO5.js";const l=(i,e,t=0)=>new V({color:i,roughness:e,metalness:t}),T={print:l("#5a2d82",.5),frame:l("#c3c5c8",.4,.7),rail:l("#9a9da1",.32,.85),block:l("#74777b",.36,.8),steel:l("#8d9094",.33,.85),pulley:l("#a5a8ac",.34,.8),belt:l("#1b1c1e",.75),shell:l("#aeb1b5",.36,.78),dark:l("#2a2b2e",.5),motor_alu:l("#a9acb0",.4,.75),motor_dark:l("#1f2022",.55,.2),motor_steel:l("#8d9094",.33,.85),bit:l("#34386a",.3,.7)},ue={2:[-34,0,0],34:[34,0,0],4:[-66,0,0],0:[66,0,0],3:[0,0,60],5:[0,0,60],10:[-60,0,40],14:[0,0,0],12:[0,0,30],13:[0,0,30],15:[0,0,66],11:[0,0,128],29:[0,0,0],28:[0,0,30],31:[0,0,30],30:[0,0,66],32:[0,0,128],24:[0,0,0],23:[70,0,0],22:[0,0,34],25:[0,0,74],27:[0,0,118],26:[0,0,160],21:[0,0,0],17:[-70,0,0],16:[0,0,34],18:[0,0,74],20:[0,0,118],19:[0,0,160],1:[-78,0,60],33:[78,0,60],47:[-112,0,130],35:[112,0,130],39:[-160,0,130],37:[160,0,130],40:[-196,0,130],36:[196,0,130],41:[0,0,130],46:[0,0,130],43:[0,-34,130],49:[0,-34,130],50:[0,-62,130],38:[0,0,172],44:[176,0,130],51:[176,0,74],52:[176,0,176],45:[-176,0,130],42:[0,-84,130],48:[0,-84,130],64:[0,-112,130],54:[0,-150,130],55:[0,-150,226],61:[0,-150,226],53:[0,-150,200],58:[0,-150,262],59:[0,-150,336],60:[-48,-150,150],56:[0,-150,290],57:[0,-150,290],62:[0,-150,290],63:[0,-150,290],65:[0,-214,130],66:[0,-214,130],67:[0,-214,160],68:[0,-262,130]},G=87,d=[62,-70.3],xe=new Set([75,77,81,G]),B=12,$e=[159,251.8],be={"":[0,0],fl:[-52,-52],fr:[52,-52],bl:[-52,52],br:[52,52]},we={x:[0,320],y:[0,320],z:[0,60]},ye=i=>i<8.5?28:i<20?7:0;function ge(){const[i,e,t,s]=[1.5875,B,B+13,40],[o,a]=[36,40],h=[],n=[];for(let r=0;r<=a+2;r++){const m=r<=a?e+(t-e)*r/a:r===a+1?t+1.2:s;for(let p=0;p<o;p++){const C=p/o*Math.PI*2,z=C%Math.PI/Math.PI*2-1,x=r<=a?i*(.5+.5*Math.min(1,Math.max(0,Math.abs(z+.15)*1.9-.35))):i,S=C+(m-e)/17*Math.PI*2;if(h.push(d[0]+x*Math.cos(S),d[1]+x*Math.sin(S),m),r){const[b,w]=[r*o+p,r*o+(p+1)%o];n.push(b-o,w-o,w,b-o,w,b)}}}h.push(d[0],d[1],e+.25);for(let r=0;r<o;r++)n.push(h.length/3-1,(r+1)%o,r);const c=new j;return c.setAttribute("position",new le(h,3)),c.setIndex(n),c.computeVertexNormals(),c}class ke{root=new u;pieces=[];at;constructor(e){const[t,s,o,a]=[0,1,2,3].map(()=>new u);this.at={frame:t,y:s,x:o,z:a},this.root.add(t,s),s.add(o),o.add(a);for(const c of e.info.parts){const r=new u,m=new u;m.matrixAutoUpdate=!1;const[p,C,z,x,S,b,w,I,J,Z,ee,N]=c.m;m.matrix.set(p,C,z,x,S,b,w,I,J,Z,ee,N,0,0,0,1);const E=c.mesh.map(_=>new L(e.geo[_],T[e.mat[_]]));m.add(...E),r.add(m),this.at[c.group].add(r);const[te,se,ie]=ue[c.id]??(c.id>68?[0,-262,262]:[0,0,0]),[oe,ae]=be[c.corner];this.pieces.push({row:c,parts:E,o:r,away:new q(te+oe,se+ae,ie),at:new q(x,I,N)})}const h=new u,n=new L(ge(),T.bit);h.add(n),a.add(h),this.pieces.push({row:{id:G,mesh:[],group:"z",printed:!1,corner:"",m:[]},parts:[n],o:h,away:new q(0,-262,205),at:new q(...d,B)})}pose(e,t=0,s=0){this.at.y.position.y=e.y-181.5,this.at.x.position.x=e.x-221,this.at.z.position.z=e.z;const[o,a]=[Math.cos(s),Math.sin(s)];for(const{row:h,o:n,away:c}of this.pieces)n.position.copy(c).multiplyScalar(t),xe.has(h.id)&&(n.rotation.z=s,n.position.x+=d[0]-o*d[0]+a*d[1],n.position.y+=d[1]-a*d[0]-o*d[1])}}const O=["All parts","Printed parts","Belt channel"],Ce=[["320 × 320 mm","cut area"],["$217","spent"],["30","printed parts"]],Se={"All parts":1,"Printed parts":.24,"Belt channel":0},qe=new A("#c4161c"),Be=new A("#c9cbce"),ze={4:1,11:1,12:1,13:1,22:1,27:1,40:1,7:.36,2:.3,14:.3};class Me{constructor(e){this.scene=e,this.show=new $(O,O.find(s=>`#${s.toLowerCase().replace(" ","-")}`===location.hash)??"All parts",()=>this.turn());const t=v("div","dock mm",this.show.el);for(const s of["x","y","z"])this.slides[s]=new R(s.toUpperCase(),...we[s],1,this.q[s],o=>`${Math.round(o)} mm`,o=>{this.q[s]=o,this.settle()}),t.append(this.slides[s].el);this.open=new R("Explode",0,100,1,0,s=>`${s}%`,s=>{const[o,a]=[this.wide,this.blast];this.blast=s/100,e.zoom(this.wide/o,128*(this.blast-a)),this.stale=!0}),t.append(this.open.el),this.ui.append(t,v("table","facts",v("tbody","",...Ce.map(([s,o])=>v("tr","",v("td","",s),v("th","",o))))))}scene;root=new u;ui=v("div");rig=null;q={x:160,y:150,z:20};slides={};show;open;blast=0;mix=1;wood=1;from=1;stale=!0;look=[];get wide(){return 1+.5*this.blast}get view(){return this.show.value==="Belt channel"?{dir:[-.62,-.95,.74],target:[-226,-212,14],w:y()?150:250,h:168}:{dir:[.75,-.95,.66],target:[y()?34:20,-38,56+128*this.blast],w:850*this.wide,h:604*this.wide}}build(e){this.rig=e,this.look=e.model.pieces.map(({parts:t})=>{const s=t[0].ink.color;return{from:1,tint:s.clone(),ink:s,to:1,goal:s.clone()}}),this.settle()}leave(){if(this.rig){for(const{parts:e}of this.rig.model.pieces)for(const t of e)[t.alpha,t.tint]=[1,null];this.rig.lines.visible=!1,this.rig.board.set(1)}}aim(){const e=this.show.value;this.mix=0,this.from=this.wood,this.rig?.model.pieces.forEach(({row:t,parts:s},o)=>{const a=this.look[o];a.from=s[0].alpha,a.tint.copy(s[0].tint??a.ink),a.to=e==="All parts"?1:e==="Printed parts"?t.printed?1:.24:ze[t.id]??0,a.goal.copy(e==="Belt channel"&&t.id===4?qe:e==="Printed parts"&&!t.printed?Be:a.ink)})}blend(){const e=this.mix*this.mix*(3-2*this.mix);if(this.rig?.model.pieces.forEach(({parts:a},h)=>{const n=this.look[h],c=this.mix===1&&n.goal.equals(n.ink);for(const r of a)r.alpha=n.from+(n.to-n.from)*e,r.tint=c||a.length>1&&n.goal.equals(n.ink)?null:new A().lerpColors(n.tint,n.goal,e)}),!this.rig)return;const{lines:t,board:s}=this.rig,o=this.show.value==="Belt channel"?.8:0;t.material.opacity+=(o-t.material.opacity)*e,t.visible=t.material.opacity>.01,this.wood=this.from+(Se[this.show.value]-this.from)*e,s.set(this.wood)}turn(){history.replaceState(null,"",`#${this.show.value.toLowerCase().replace(" ","-")}`),this.show.value==="Belt channel"&&this.open.set(this.blast=0),this.fit(),this.aim(),this.scene.view(this.view)}settle(){this.q.z=Math.max(this.q.z,ye(this.q.y));for(const e of["x","y","z"])this.slides[e].set(this.q[e]);this.stale=!0}floor(){this.scene.ground(0,420+230*this.blast,0,0)}enter(){this.rig&&(this.root.add(this.rig.model.root),this.aim(),this.mix=1,this.blend()),this.fit()}fit(){this.scene.inset(y()?0:this.show.value==="Belt channel"?380:180,0,y()?100:40,y()?190:30),this.floor(),this.stale=!0}tick(e){return!this.rig||(this.mix<1&&(this.mix=Math.min(1,this.mix+e/.6),this.blend(),this.stale=!0),!this.stale)?!1:(this.stale=!1,this.rig.model.pose(this.q,this.blast),this.floor(),this.scene.moved(),this.mix<1)}}const Ae={birch:0,kraft:1,clear:2,gear:3},Pe={birch:.62,kraft:.92,clear:.12,gear:.42},De=`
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
}`,Ie=`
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
}`;class Ne{mat;pale={value:0};constructor(e,t,s=[0,0]){const o=this.mat=new V({roughness:Pe[e],metalness:0,transparent:!!t});o.defines={...o.defines,KIND:Ae[e],...t?{CUT:1}:{}},o.onBeforeCompile=a=>{a.uniforms.uPale=this.pale,a.uniforms.uShift={value:new he(...s)},t&&Object.assign(a.uniforms,{uCut:{value:t.map},uRect:{value:t.rect},uDeep:{value:t.deep},uThick:{value:t.thick}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBed;
varying vec3 vSide;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBed = position;
vSide = normal;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBed;
varying vec3 vSide;
uniform float uPale;
uniform vec2 uShift;${De}${t?Ie:""}`).replace("#include <color_fragment>",`vec2 bedX = dFdx( vBed.xy );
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
	diffuseColor.a *= opacity;`).replace("#include <opaque_fragment>",t?`vec3 base = max( diffuseColor.rgb, vec3( 0.002 ) );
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
			if ( c.a < 0.0 ) flat1 += 0.25; else sum += vec4( c.rgb * c.a, c.a ) * 0.25;
		}
		mixed = mixed * flat1 + sum;
		if ( flat1 < 0.6 ) {
			vec4 at = projectionMatrix * viewMatrix * vec4( spot.x, spot.z, - spot.y, 1.0 );
			deepest = 0.5 + 0.5 * at.z / at.w;
		}
	}
	gl_FragDepth = deepest;
	gl_FragColor = vec4( mixed.rgb / max( mixed.a, 0.001 ), mixed.a );`:"#include <opaque_fragment>")},o.customProgramCacheKey=()=>`skin${e}${t?1:0}`}fade(e){const t=this.mat;this.pale.value=1-e,t.opacity=e,t.transparent=e<1}}function Ee(i,e,t,s,o,a){return new de(e-i,s-t,a-o).translate((i+e)/2,(t+s)/2,(o+a)/2)}class _e{mesh;skin=new Ne("birch");constructor(){this.mesh=new ve(Ee(-182,182,-238,150,0,B),this.skin.mat),this.mesh.renderOrder=1,this.set(1)}set(e){this.skin.fade(e),this.mesh.visible=e>.004,this.mesh.castShadow=this.mesh.receiveShadow=e>.999}}class Le{model;board=new _e;lines;constructor(e,t){this.model=new ke(t);const s=new j;s.setAttribute("position",new fe(t.arr.channel,3)),this.lines=new me(s,new pe({color:"#5c5f63",transparent:!0,opacity:0})),this.lines.renderOrder=4,this.lines.visible=!1,this.model.root.add(this.lines,this.board.mesh),e.root.add(this.model.root),e.batch(this.model.root,[],!0)}}const Re=["CNC Assembly","Sample Cuts"],X={"#samples":"Totoro","#totoro":"Totoro","#bear":"Bear","#pentagon":"Pentagon","#plate":"Electronics Plate","#gear":"Gear"},P={machine:new URL("/makerportfolio/assets/machine-OMGq8bQQ.bin",import.meta.url).href,cuts:new URL("/makerportfolio/assets/cuts-DhkIRTJb.bin",import.meta.url).href},f=new re,k={},K=document.getElementById("ui");let D="CNC Assembly";const U=M(async()=>new Le(f,await H(P.machine))),Te={"CNC Assembly":M(async()=>{const i=new Me(f);k["CNC Assembly"]=i,f.root.add(i.root),g(),i.build(await U()),g()}),"Sample Cuts":M(async()=>{const[i,e,t]=await Promise.all([ce(()=>import("./samples-ub_my5K9.js"),__vite__mapDeps([0,1,2,3,4])),U(),H(P.cuts)]),s=new i.Samples(f,e,t,X[location.hash]??"Totoro");k["Sample Cuts"]=s,f.root.add(s.root),g()})};function g(){const i=k[D];for(const e of Object.values(k))e.root.visible=e===i,e!==i&&e.leave?.();if(f.moved(),!i)return K.replaceChildren();K.replaceChildren(i.ui),i.enter(),f.view(i.view,!0)}async function Y(i){D=i,g(),await Te[i](),f.wake(),document.documentElement.dataset.ready=i==="Sample Cuts"?"samples":"assembly"}const Q=new $(Re,X[location.hash]?"Sample Cuts":"CNC Assembly",i=>{history.replaceState(null,"",i==="Sample Cuts"?"#samples":"#all-parts"),Y(i).catch(F)}),W=document.getElementById("modes");W.append(...Q.el.childNodes);f.live=i=>k[D]?.tick(i)??!1;Y(Q.value).catch(F);for(const i of["pointerover","focusin","pointerdown"])W.addEventListener(i,e=>e.target.textContent==="Sample Cuts"&&ne([P.cuts]));addEventListener("resize",g);export{$e as H,Ne as S,B as T,Ee as s};
