// Her body from the hips to the collar, with arms, hands and every finger. A solid surface with a photographed cloth,
// moved by a skeleton. The hands are placed by where the wrist should be, and the shoulder and elbow follow from that.
const TYPES = { int16: Int16Array, int8: Int8Array, uint16: Uint16Array, uint8: Uint8Array };
import { JOINTS as JT, HANDS } from './settings.js';
import { V, M, trunk, shoulders } from './skeleton.js';
import { Cloth } from './cloth.js';
const PARTS = ['at', 'to', 'palm', 'elbow', 'curl'];
export function blendHands(list) {   // [[pose, share]], shares adding to 1
  const o = { spread: 0 }; for (const p of PARTS) o[p] = HANDS.rest[p].map(() => 0); for (const [h, k] of list) { for (const p of PARTS) h[p].forEach((v, i) => { o[p][i] += v * k; }); o.spread += h.spread * k; } return o;
}
// one curl shared over the three joints of a finger, each finger in its own way
const bend = (f, g) => { const F = JT.finger, m = Math.min(F.most[1], g * F.middle); return [Math.min(F.most[0], g * F.knuckle[f]), m, m * F.end[f]]; };
export class Body {
  constructor(meta, buffer, pivots) {
    this.pivots = pivots; const get = n => { const b = meta.blocks[n]; return new TYPES[b.type](buffer, b.offset, b.length); }; Object.assign(this, { pos: get('pos'), normal: get('normal'), uv: get('uv'), bone: get('bone'), weight: get('weight'), kind: get('kind'), tri: get('tri'), netAt: get('netAt'), net: get('net'), unit: meta.blocks.pos.scale, verts: meta.verts, names: meta.bones, parents: meta.parents, fit: meta.fit });
    this.J = meta.joints.map(p => [...p]); this.names = [...this.names]; this.parents = [...this.parents]; this.bone = this.bone.slice(); this.weight = this.weight.slice(); this.rollers(); this.n = this.names.length; this.mats = new Float32Array(this.n * 12); this.at = this.J.map(p => [...p]); this.R = this.J.map(() => M.id); const id = this.id = Object.fromEntries(this.names.map((n, i) => [n, i]));
    this.side = { L: this.arm('L', 1), R: this.arm('R', -1) }; this.id = id; this.pose({}); this.cloth = new Cloth(this);
  }
  // The file has one bone in the forearm. A turning hand would wring it like a cloth, so its skin is shared out over places along the arm
  rollers() {
    const R = JT.forearm.at, { bone, weight, pos, unit, J, names } = this; for (const s of ['L', 'R']) {
      const f = names.indexOf(s + ' Forearm'), E = J[f], H = J[names.indexOf(s + ' Hand')], ax = V.sub(H, E), l = V.dot(ax, ax), ids = [f]; for (let k = 1; k < R.length; k++) { ids.push(names.length); names.push(`${s} Forearm${k}`); this.parents.push(f); J.push([...E]); }
      for (let i = 0; i < this.verts; i++) { const q = i * 4, at = [0, 1, 2, 3].find(c => weight[q + c] && bone[q + c] === f); if (at === undefined) continue; const w = weight[q + at], t = Math.max(0, Math.min(1, V.dot(V.sub([pos[i * 3] * unit, pos[i * 3 + 1] * unit, pos[i * 3 + 2] * unit], E), ax) / l)); let k = 1; while (R[k] < t) k++; const g = Math.round(w * (t - R[k - 1]) / (R[k] - R[k - 1])), free = [0, 1, 2, 3].find(c => c !== at && !weight[q + c]); if (free === undefined) { bone[q + at] = ids[g * 2 > w ? k : k - 1]; continue; } bone[q + at] = ids[k - 1]; weight[q + at] = w - g; bone[q + free] = ids[k]; weight[q + free] = g; }
      (this.roller ??= {})[s] = ids;
    }
  }
  arm(s, m) {   // what the arm looks like in the file, to turn from there
    const J = this.J, i = n => this.id[`${s} ${n}`], S = J[i('UpperArm')], E = J[i('Forearm')], H = J[i('Hand')], mid = J[i('Finger2')], ix = J[i('Finger1')], lit = J[i('Finger4')], to = V.unit(V.sub(V.mix(ix, lit, .4), H)), palm = V.unit(V.cross(V.sub(ix, lit), to).map(v => v * -m));
    const bend = V.cross(V.sub(E, S), V.sub(H, E)), fingers = [0, 1, 2, 3, 4].map(f => { const j = ['', '1', '2'].map(k => i(`Finger${f}${k}`)), d = V.unit(V.sub(J[j[2]], J[j[0]])); return { j, axis: f ? V.unit(V.cross(d, palm)) : V.unit(V.cross(d, V.unit(V.add(V.sub(lit, J[j[0]]).map(v => v * 6), palm)))), side: palm }; });
    return { m, i: { C: i('Clavicle'), S: i('UpperArm'), E: i('Forearm'), H: i('Hand') }, l1: V.len(V.sub(E, S)), l2: V.len(V.sub(H, E)), upper: M.flip(M.frame(V.sub(E, S), bend)), lower: M.flip(M.frame(V.sub(H, E), bend)), hand: M.flip(M.frame(to, palm)), to, palm, fingers };
  }
  put(i, R, at) { this.R[i] = R; this.at[i] = at; const p = this.J[i], q = M.on(R, p), o = i * 12, m = this.mats; for (let r = 0; r < 3; r++) { m[o + r * 4] = R[r * 3]; m[o + r * 4 + 1] = R[r * 3 + 1]; m[o + r * 4 + 2] = R[r * 3 + 2]; m[o + r * 4 + 3] = at[r] - q[r]; } }
  child(i, turn = null) { const p = this.parents[i], at = V.add(this.at[p], M.on(this.R[p], V.sub(this.J[i], this.J[p]))); this.put(i, turn ? M.mul(turn, this.R[p]) : this.R[p], at); }
  place(p) { const { size, at } = this.fit; return p.map((v, i) => v * size + at[i]); }   // the hand places above are for an unscaled body
  // state: the one description of her at this moment, the same that moves her head. L and R in it: a blend of the hand places
  pose(state = {}) {
    const { chest = [0, 0, 0], travel = [0, 0, 0], hips = [0, 0, 0], hipTilt = 0, L = HANDS.rest, R = HANDS.rest } = state, id = this.id, share = JT.spine, t = state.trunk ??= trunk(state, this.pivots), pivot = t.pivots.chest, up = state.up || shoulders(state.weights);
    for (const n in share) { const s = share[n], k = s[0], T = M.vec(chest.map((v, c) => v * s[c] + (c === 2 ? hipTilt * (1 - k) : 0))), i = id[n]; this.put(i, T, V.add(V.add(V.add(M.on(T, V.sub(this.J[i], pivot)), pivot), hips, 1 - k), travel, k)); }
    this.put(id.Neck, t.neck, t.low(this.J[id.Neck])); const top = this.R[id.Spine2], over = t.over;   // the foot of her neck turns with her head's neck, so the collar and the skin stay together
    this.trunk = t; this.back = top; for (const s of ['L', 'R']) {
      const a = this.side[s], h = s === 'L' ? L : R, m = a.m, mir = v => [v[0] * m, v[1], v[2]], G = JT.girdle, from = mir(G.from), root = over(from), goal = over(mir(this.place(h.at))), pole = M.on(top, mir(h.elbow)), J = this.J, shrug = up[s === 'L' ? 0 : 1] / JT.collarbone.length;
      // one raise of the arm lifts the collarbone, swings it back and turns the shoulder blade. They depend on each other, so it settles in a few rounds
      let high = .4, out = .5, S, E, W, turn, blade; for (let round = 0; round < 4; round++) {
        const lift = Math.max(0, high - G.hangs); blade = G.blade[0] * Math.min(lift, G.turnsAt) + G.blade[1] * Math.max(0, lift - G.turnsAt); turn = M.mul(top, M.mul(M.about([0, 0, 1], m * (shrug + G.lift * lift)), M.about([0, 1, 0], m * G.back * lift * out)));
        S = V.add(V.add(root, M.on(turn, V.sub(J[a.i.S], from))), M.on(top, [m * G.below * Math.sin(blade), G.below * (1 - Math.cos(blade)), 0]));
        const d = V.sub(goal, S), near = Math.sqrt(a.l1 * a.l1 + a.l2 * a.l2 + 2 * a.l1 * a.l2 * Math.cos(JT.arm.bent)), far = Math.max(near, Math.min(V.len(d), (a.l1 + a.l2) * JT.arm.straight)), dir = V.unit(d), q = V.unit(V.sub(pole, dir.map(v => v * V.dot(pole, dir)))), cos = Math.max(-1, Math.min(1, (a.l1 * a.l1 + far * far - a.l2 * a.l2) / (2 * a.l1 * far)));
        E = V.add(V.add(S, dir, a.l1 * cos), q, a.l1 * Math.sqrt(1 - cos * cos)); W = V.add(S, dir, far); const e = M.on(M.flip(top), V.unit(V.sub(E, S))); high = Math.acos(Math.max(-1, Math.min(1, -e[1]))); out = Math.max(0, e[0] * m) / (Math.hypot(e[0], e[2]) || 1);
      } a.high = high; a.blade = blade; a.turn = turn; a.root = root; this.put(a.i.C, turn, V.add(root, M.on(turn, V.sub(J[a.i.C], from))));
      const plane = V.unit(V.cross(V.sub(E, S), V.sub(W, E))), ax = V.unit(V.sub(W, E)), up1 = M.mul(M.frame(V.sub(E, S), plane), a.upper), low = M.mul(M.frame(ax, plane), a.lower); let to = V.unit(M.on(top, mir(h.to))), palm = M.on(top, mir(h.palm));
      // a wrist bends only so far, and a palm turns only so far from thumb-up
      { const b = Math.acos(Math.max(-1, Math.min(1, V.dot(to, ax)))), most = V.dot(palm, ax) < 0 ? JT.wrist.forward : JT.wrist.back; a.wrist = b; a.stop = b > most ? 'wrist' : ''; if (b > most) { const t = M.about(V.cross(to, ax), b - most); to = M.on(t, to); palm = M.on(t, palm); } }
      { const n0 = plane.map(v => v * m), p = V.sub(palm, ax.map(v => v * V.dot(palm, ax))), t = -m * Math.atan2(V.dot(V.cross(n0, p), ax), V.dot(n0, p)), ok = Math.max(-JT.forearm.down, Math.min(JT.forearm.up, t)); a.palmTurn = t; if (ok !== t) { a.stop = 'palm'; const r = M.about(ax, -m * (ok - t)); to = M.on(r, to); palm = M.on(r, palm); } }
      const hand = M.mul(M.frame(to, palm), a.hand), rel = M.mul(hand, M.flip(low)), sinT = (rel[7] - rel[5]) * ax[0] + (rel[2] - rel[6]) * ax[1] + (rel[3] - rel[1]) * ax[2], roll = Math.atan2(sinT / 2, (rel[0] + rel[4] + rel[8] - 1) / 2); a.roll = roll;
      this.put(a.i.S, up1, S); this.roller[s].forEach((i, k) => this.put(i, k ? M.mul(M.about(ax, roll * JT.forearm.share[k]), low) : low, E)); this.put(a.i.H, hand, W);
      a.fingers.forEach((f, k) => { const g = h.curl[k], fan = m * ((k - 2.2) * -h.spread * (k ? JT.finger : JT.thumb).fan + (k ? JT.finger.close[k - 1] : 0)); f.j.forEach((i, n) => { const p = this.parents[i], turn = M.about(M.on(this.R[p], f.axis), k ? bend(k - 1, g)[n] : g * JT.thumb.bend[n]), fanned = n ? turn : M.mul(turn, M.about(M.on(this.R[p], f.side), fan)); this.child(i, fanned); }); });
    }
    this.over = over; return this;
  }
  // for the blueprint: the bones under the jacket, as lines. The collarbone and the blade move with the arm; the two forearm bones cross as the palm turns
  bones(s) {
    const a = this.side[s], m = a.m, B = JT.bladeShape, G = JT.girdle, top = this.back, at = this.at, J = this.J, tip0 = V.add(J[a.i.S], [0, G.below, 0]), from = [G.from[0] * m, G.from[1], G.from[2]], tip = V.add(a.root, M.on(a.turn, V.sub(tip0, from)));
    const face = M.about([0, 1, 0], m * B.turnedIn), lean = M.about([1, 0, 0], B.tipped), turn = M.mul(top, M.mul(face, M.mul(lean, M.about([0, 0, 1], m * (B.turnedUp + a.blade))))), p = (x, y) => V.add(tip, M.on(turn, [-m * x, -y, 0]));
    const W = at[a.i.H], E = at[a.i.E], ax = V.unit(V.sub(W, E)), across = (d, k) => { const q = V.unit(V.sub(d, ax.map(v => v * V.dot(d, ax)))); return q.map(v => v * k); }, thumb = V.sub(at[a.fingers[1].j[0]], at[a.fingers[4].j[0]]), hinge = V.cross(V.sub(E, at[a.i.S]), V.sub(W, E)).map(v => v * m);
    return { collar: [a.root, tip], blade: [p(0, 0), p(B.wide, .012), p(B.wide * .82, B.tall), p(.012, .040), p(0, 0)], ridge: [tip, p(B.wide * .97, .038)], ulna: [V.add(E, across(hinge, .016)), V.add(W, across(thumb, -.017))], radius: [V.add(E, across(hinge, -.014), 1), V.add(W, across(thumb, .017))] };
  }
  // for the blueprint: where the points you can hold are, and her net
  mark(name, s) {
    const a = this.side[s]; if (name === 'chest') return this.over([0, 1.455, .095]); if (name === 'shoulder') return this.at[a.i.S]; if (name === 'elbow') return this.at[a.i.E]; if (name === 'wrist') return this.at[a.i.H];
    const [, m, t] = a.fingers[+name.at(-1)].j; return V.add(this.at[t], V.sub(this.at[t], this.at[m]), .85);   // a fingertip
  }
  points() {
    const { netAt, pos, unit, bone, weight, mats } = this, o = this.netOut ??= new Float32Array(netAt.length * 3);
    for (let j = 0; j < netAt.length; j++) { const v = netAt[j], x = pos[v * 3] * unit, y = pos[v * 3 + 1] * unit, z = pos[v * 3 + 2] * unit; let X = 0, Y = 0, Z = 0; for (let q = v * 4; q < v * 4 + 4; q++) { const w = weight[q] / 255, m = bone[q] * 12; if (!w) continue; X += w * (mats[m] * x + mats[m + 1] * y + mats[m + 2] * z + mats[m + 3]); Y += w * (mats[m + 4] * x + mats[m + 5] * y + mats[m + 6] * z + mats[m + 7]); Z += w * (mats[m + 8] * x + mats[m + 9] * y + mats[m + 10] * z + mats[m + 11]); } o[j * 3] = X; o[j * 3 + 1] = Y; o[j * 3 + 2] = Z; this.cloth.addTo(o, v, j * 3); } return o;
  }
}
// the window as a lamp far away. It sees a square metre of her, from the hem to the collar
const LAMP = (() => { const z = [.2110, .6140, .7604], x = V.unit(V.cross([0, 1, 0], z)), y = V.cross(z, x), c = [0, 1.22, .05], s = 1 / .56, d = 1 / .7, m = [...[0, 1, 2].flatMap(i => [x[i] * s, y[i] * s, -z[i] * d, 0]), -V.dot(x, c) * s, -V.dot(y, c) * s, V.dot(z, c) * d, 1]; return { px: 1024, view: new Float32Array(m), head: [0, 1.715, 0], jaw: [0, 1.628, .032] }; })();
const VS = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec4 n; layout(location=2) in vec2 t; layout(location=3) in vec4 b; layout(location=4) in vec4 w; layout(location=5) in float k; layout(location=6) in vec4 near; layout(location=7) in vec4 share; layout(location=8) in vec4 lie;
uniform highp sampler2D drape; uniform sampler2D bones; uniform vec3 eye; uniform vec2 size; uniform float f, rise, unit, air, lamping; uniform mat4 lamp; out vec3 L; out vec3 P, N, rest; out vec2 T; out float kind, squeeze; out vec3 stack, along;
void main(){ vec4 r0=vec4(0),r1=vec4(0),r2=vec4(0); vec3 q=p*unit; ivec4 B=ivec4(b+.5); for(int i=0;i<4;i++){ if(w[i]<.002) continue; r0+=w[i]*texelFetch(bones,ivec2(0,B[i]),0); r1+=w[i]*texelFetch(bones,ivec2(1,B[i]),0); r2+=w[i]*texelFetch(bones,ivec2(2,B[i]),0); }
  rest=q; float c=smoothstep(1.222,1.372,q.y)*smoothstep(1.562,1.477,q.y)*smoothstep(.2,.1,abs(q.x))*smoothstep(-.02,.06,q.z); float belly=smoothstep(1.012,1.112,q.y)*smoothstep(1.312,1.192,q.y)*smoothstep(.17,.05,abs(q.x))*smoothstep(-.02,.06,q.z); vec4 h=vec4(q+(vec3(0.,.0022,.0036)*c+vec3(0.,0.,.0013)*belly)*air,1.); P=vec3(dot(r0,h),dot(r1,h),dot(r2,h)); N=vec3(dot(r0.xyz,n.xyz),dot(r1.xyz,n.xyz),dot(r2.xyz,n.xyz)); T=t; kind=k; stack=lie.xyz; along=vec3(dot(r0.xyz,lie.xyz),dot(r1.xyz,lie.xyz),dot(r2.xyz,lie.xyz)); squeeze=0.; ivec4 M=ivec4(near+.5); for(int i=0;i<4;i++){ if(share[i]<.002) continue; vec4 q=texelFetch(drape,ivec2(M[i],0),0); P+=q.xyz*share[i]; squeeze+=q.w*share[i]; }
  vec4 S=lamp*vec4(P,1.); L=S.xyz*.5+.5; if(lamping>.5){ gl_Position=S; return; }
  vec3 d=P-eye; float z=-d.z; gl_Position=vec4(d.x*f/(size.x*.5), (d.y*f+rise*z)/(size.y*.5), (z-.3)/(6.-.3)*2.*z-z, z); }`;
const FS = `#version 300 es
precision highp float; in vec3 L; uniform highp sampler2DShadow dark; uniform vec3 heads[4]; uniform float lamping; in vec3 P, N, rest; in vec2 T; in float kind, squeeze; in vec3 stack, along; uniform sampler2D color, bump; uniform vec3 eye; out vec4 o;
float h2(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
// what stands between this place and the window: her arms and hands from a picture taken from the light, her head and jaw as two smooth balls
const vec3 sun=vec3(.2110,.6140,.7604);
float shaded(vec3 n){ float s=0., t=2.*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*3.1416; mat2 r=mat2(cos(t),-sin(t),sin(t),cos(t)); if(L.x>0.&&L.x<1.&&L.y>0.&&L.y<1.) for(int i=0;i<12;i++){ float k=sqrt((float(i)+.5)/12.), a=float(i)*2.4; s+=1.-texture(dark,vec3(L.xy+r*vec2(cos(a),sin(a))*k*.013,L.z-.0045)); } s/=12.;
  float b=0.; for(int i=0;i<4;i+=2){ vec3 q=(P-heads[i])/heads[i+1], w=sun/heads[i+1]; float u=-dot(q,w)/dot(w,w); if(u>0.) b=max(b,smoothstep(1.10,.80,length(q+w*u))); } return clamp(max(s,b),0.,1.); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
void main(){ if(lamping>.5) return;
  // 0 blazer, 1 skin, 2 shirt, 4 hands, 5 lapels and collar of the blazer, 6 shirt buttons, 7 trousers, 8 the blazer's button
  int k=int(kind+.5); bool skin=k==1||k==4, wool=k==0||k==5||k==7; vec3 n=normalize(N), a, v=normalize(eye-P); float px=length(fwidth(rest)), edge=T.x*.05;
  float far=k==4?smoothstep(-.284,-.255,dot(vec3(abs(rest.x),rest.yz),vec3(.6893,-.6113,.3889))):1.;   // how far past the wrist: there her hand's own picture fades into plain skin
  if(k==0||k==4&&far>.01||k==7){ vec3 dx=dFdx(P), dy=dFdy(P); vec2 tx=dFdx(T), ty=dFdy(T); float det=tx.x*ty.y-tx.y*ty.x; if(abs(det)>1e-12){ vec3 tan=normalize((dx*ty.y-dy*tx.y)/det), bit=normalize((dy*tx.x-dx*ty.x)/det), m=texture(bump,T).xyz*2.-1.; float s=k==4?1.45*far:1.35; n=normalize(tan*m.x*s-bit*m.y*s+n*max(m.z,.3)); } }
  bool inner=!gl_FrontFacing&&k!=4; if(inner) n=-n; float crease=0.;
  float gather=k==5?squeeze*.25:squeeze; if((wool||k==2)&&gather>.01){   // folds stack along the sleeve or down the body. They keep their place on the cloth and only rise and sink
    float s=dot(rest,normalize(stack+1e-5)); vec2 c=vec2(rest.x*1.3+rest.z,rest.y-rest.z*.4); float warp=noise(c*7.)*5.5+noise(c*19.)*1.6, a1=(s+rest.z*.55)*6.2832/.036+warp*1.9, a2=(s-rest.z*.8)*6.2832/.019-warp*2.3+1.7, where=smoothstep(.34,.74,noise(c*11.+3.7)), other=smoothstep(.40,.70,noise(c*8.+9.1)), f=gather*(.10+.90*where);
    n=normalize(n-normalize(along+1e-5)*(cos(a1)*1.15*f+cos(a2)*.8*gather*gather*other)); crease=f*(.5-.5*sin(a1)); }
  vec2 q=vec2(rest.x+rest.z*.6,rest.y+rest.z*.25); float cloudy=noise(q*22.)*.6+noise(q*55.)*.4-.5;
  if(wool){ float worn=k==0?texture(color,T).r:.20; a=vec3(.135,.146,.178)*(k==7?.80:1.)*(.72+.56*worn)*(1.-.42*crease);
    float thread=(noise(q*vec2(900.,900.))-.5)*smoothstep(.0011,.0003,px)*.19+(noise(q*vec2(330.,520.))-.5)*smoothstep(.0035,.001,px)*.10; a*=1.+thread+cloudy*.07;
    float ax=abs(rest.x), hole=(ax-.158)*.86+(rest.y-1.455)*-.30+.012*sin((rest.y-1.40)*22.); if(k==0&&rest.y>1.33){ float q2=smoothstep(max(.0010,px),.0002,abs(hole))*(.55+.45*smoothstep(1.50,1.42,rest.y)), fall=smoothstep(.0,.010,hole)*smoothstep(.022,.008,hole); a*=1.-.26*q2-.09*fall+.05*smoothstep(-.006,-.0015,hole)*step(hole,-.0008); }   // the seam where the sleeve is set in
    if(k==5){ float line=abs(edge-.0052), w=max(.0006,px*.6); a*=1.-.22*smoothstep(w*1.8,w*.5,line)*min(1.,.0011/w)*step(edge,.02); a*=1.+.10*smoothstep(.0022,.0,edge); } }
  if(k==1){ float x=abs(rest.x), bone=1.499+.30*x-1.6*x*x, dy=(rest.y-bone)/.007; float line=exp(-dy*dy)*smoothstep(.006,.018,x), below=exp(-(dy+1.9)*(dy+1.9)*.7)*smoothstep(.010,.034,x), dip=exp(-(x*x)/.00007-(rest.y-1.494)*(rest.y-1.494)/.00013);
    a=mix(vec3(.865,.712,.622),vec3(.775,.625,.535),smoothstep(.016,.056,x)); a*=1.+.045*line-.055*below-.045*dip+cloudy*.035+(noise(rest.xy*1500.)-.5)*.03*smoothstep(.0012,.0003,px); a.gb*=1.-.02*noise(rest.xy*70.);
    float up=clamp((rest.y-1.490)/.075,0.,1.), cord=.010+.036*up, tx=(x-cord)/.0045; a*=1.+(.026*exp(-tx*tx)-.045*exp(-(tx-1.7)*(tx-1.7))-.030*exp(-(tx+1.8)*(tx+1.8)))*smoothstep(0.,.12,up)*smoothstep(1.,.70,up)*(rest.x>0.?1.:.8);   // the two cords from behind her ears to the notch between her collarbones
    a*=1.+(noise(rest.xy*420.)-.5)*.05*smoothstep(.0020,.0006,px); }
  if(k==4) a=mix(vec3(.90,.750,.662),texture(color,T).rgb,.66*far)*vec3(1.05,1.05,1.06)*(1.+vec3(.03,-.02,-.02)*(noise(rest.xy*60.+rest.z*40.)-.5)*2.)*(1.+(noise(T*900.)-.5)*.05*smoothstep(.0012,.0003,px));
  if(k==2){ a=vec3(.885,.885,.88)*(1.-.10*crease); float w=max(.0004,px*.5); a*=1.-.055*smoothstep(w*1.8,w*.5,abs(edge-.0045))*min(1.,.001/w)*step(edge,.02); a*=1.+cloudy*.03; vec2 g=vec2(noise(q*vec2(48.,16.))-noise(q*vec2(48.,16.)+vec2(.35,0.)),noise(q*vec2(30.,20.))-noise(q*vec2(30.,20.)+vec2(0.,.35))); n=normalize(n+vec3(g*.28,0.)); float pull=0.; for(int i=0;i<3;i++){ vec2 b=rest.xy-vec2(0.,1.417-.08*float(i)); float r=length(b*vec2(1.,1.5)); pull+=sin(atan(b.y,abs(b.x)+.002)*7.+float(i)*1.3+noise(b*40.)*1.5)*smoothstep(.055,.012,r)*smoothstep(.004,.010,r); } n=normalize(n+vec3(.02*pull,.11*pull,0.)*step(0.,rest.z)); }
  if(k==6) a=vec3(.86,.85,.82)*(edge<.0016?.80:1.);
  if(k==8) a=vec3(.085,.088,.10)*(edge<.0022?1.35:1.);
  // one soft window, high and in front, as on her face
  vec3 key=normalize(vec3(.10,.62,.78)), side=normalize(vec3(-.8,.2,.55)); float d=dot(n,key), soft=max(0.,(d+.30)/1.30), s2=max(0.,(dot(n,side)+.4)/1.4), sky=.5+.5*n.y, nv=max(dot(n,v),0.); vec3 h=normalize(key+v), c; float dim=shaded(n)*smoothstep(-.15,.25,dot(n,sun)); soft*=1.-(wool?.78:.60)*dim; s2*=1.-.35*dim;
  if(k==1) c=a*(.60+.36*soft+.07*s2)*mix(vec3(1.),vec3(.755,.665,.615),dim);
  else if(k==4){ vec3 l=vec3(.63,.595,.580)+vec3(.31,.335,.345)*soft+vec3(.08)*s2+.05*sky; c=a*l*1.03+pow(max(dot(n,h),0.),22.)*.04; float L=dot(c,vec3(.333)); c=mix(vec3(L),c,1.00)*vec3(1.01,1.,1.)*(.84+.16*smoothstep(.76,.52,L)); c+=vec3(.040,.026,.020)*smoothstep(.62,.30,L); c*=mix(vec3(1.),vec3(.90,.85,.83),dim); }   // her hands answer the light as her face does: no hotter in the light, no darker between the fingers
  else if(k==2&&inner) c=a*(vec3(.80,.765,.74)+.12*soft);   // inside a collar or cuff, light comes back warm off her skin
  else if(k==2||k==6) c=a*(vec3(.44,.455,.48)+vec3(.50,.49,.475)*soft+.06*s2+.04*sky)+(k==6?pow(max(dot(n,h),0.),40.)*.25:0.);
  else if(k==8) c=a*(.55+.75*soft+.2*sky)+pow(max(dot(n,h),0.),26.)*.22*(1.-dim);
  else c=a*(vec3(.34,.35,.37)+vec3(1.18,1.16,1.12)*pow(soft,1.45)+.20*s2+.16*sky)+vec3(.115,.12,.135)*pow(1.-nv,3.2)*(.35+.65*soft);   // wool scatters a little light at its edges
  if(k==2&&rest.y>1.500){ float L=dot(c,vec3(.333)); c=mix(c,vec3(1.03,1.,.96)*mix(.60,.86,smoothstep(1.505,1.565,rest.y)),smoothstep(.030,.044,edge)*.92); }   // behind her neck the band takes the warmth of her skin
  if(inner) c*=k==2?vec3(1.,.975,.945):vec3(.45); o=vec4(min(c,1.),1.); }`;
export class BodyView {   // draws into its own picture with smooth edges, and keeps how far each pixel is, so the neck can sit inside the collar
  constructor(gl, program, body, pictures) {
    this.gl = gl; this.body = body; this.prog = program(VS, FS); this.u = Object.fromEntries(['bones', 'eye', 'size', 'f', 'rise', 'unit', 'air', 'color', 'bump', 'drape', 'lamping', 'lamp', 'dark', 'heads'].map(n => [n, gl.getUniformLocation(this.prog, n)])); this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao);
    const put = (at, data, size, type, norm) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, size, type, norm, 0, 0); };
    put(0, body.pos, 3, gl.SHORT, false); put(1, body.normal, 4, gl.BYTE, true); put(2, body.uv, 2, gl.UNSIGNED_SHORT, true); put(3, body.bone, 4, gl.UNSIGNED_BYTE, false); put(4, body.weight, 4, gl.UNSIGNED_BYTE, true); put(5, body.kind, 1, gl.UNSIGNED_BYTE, false); put(6, body.cloth.ids, 4, gl.UNSIGNED_SHORT, false); put(7, body.cloth.part, 4, gl.UNSIGNED_BYTE, true); put(8, body.cloth.fold, 4, gl.BYTE, true);
    const e = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, body.tri, gl.STATIC_DRAW); gl.bindVertexArray(null);
    const tex = (pic, near) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); if (pic) { pic.data ? gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, pic.width, pic.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, pic.data) : gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pic); gl.generateMipmap(gl.TEXTURE_2D); } gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, near ? gl.NEAREST : gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, near ? gl.NEAREST : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; };
    this.color = tex(pictures.color); this.bump = tex(pictures.normal); this.bones = tex(null, true); this.drape = tex(null, true); this.out = tex(null, true); this.far = tex(null, true); this.fbSmooth = gl.createFramebuffer(); this.fbOut = gl.createFramebuffer(); this.fbFar = gl.createFramebuffer(); this.rbColor = gl.createRenderbuffer(); this.rbFar = gl.createRenderbuffer(); this.samples = Math.min(4, gl.getParameter(gl.MAX_SAMPLES) || 1);
    // the picture from the light: only how far things are
    this.dark = gl.createTexture(); this.fbDark = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, this.dark); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, LAMP.px, LAMP.px, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbDark); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.dark, 0);
  }
  resize(w, h) {
    if (this.w === w && this.h === h) return; this.w = w; this.h = h; const { gl } = this;
    gl.bindRenderbuffer(gl.RENDERBUFFER, this.rbColor); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, this.samples, gl.RGBA8, w, h); gl.bindRenderbuffer(gl.RENDERBUFFER, this.rbFar); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, this.samples, gl.DEPTH_COMPONENT24, w, h);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbSmooth); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, this.rbColor); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, this.rbFar);
    gl.bindTexture(gl.TEXTURE_2D, this.out); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.bindTexture(gl.TEXTURE_2D, this.far); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, w, h, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    for (const t of [this.out, this.far]) { gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbOut); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.out, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbFar); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.far, 0);
  }
  draw(w, h, eye, f, air, rise = 0) {
    this.resize(w, h); const { gl, u, body } = this; gl.bindTexture(gl.TEXTURE_2D, this.bones); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 3, body.n, 0, gl.RGBA, gl.FLOAT, body.mats); gl.bindTexture(gl.TEXTURE_2D, this.drape); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, body.cloth.n, 1, 0, gl.RGBA, gl.FLOAT, body.cloth.out);
    gl.useProgram(this.prog); gl.uniform1i(u.bones, 2); gl.uniform1i(u.color, 0); gl.uniform1i(u.bump, 1); gl.uniform1i(u.drape, 3); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, this.drape); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, this.bones); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.bump); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.color);
    gl.uniform3fv(u.eye, eye); gl.uniform2f(u.size, w, h); gl.uniform1f(u.f, f); gl.uniform1f(u.rise, rise); gl.uniform1f(u.unit, body.unit); gl.uniform1f(u.air, air); gl.bindVertexArray(this.vao); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.clearColor(0, 0, 0, 0);
    const t = body.trunk, heads = [t ? t.high(LAMP.head) : LAMP.head, [.080, .112, .092], t ? t.high(LAMP.jaw) : LAMP.jaw, [.050, .046, .058]].flat(); gl.uniform1i(u.dark, 4); gl.uniform3fv(u.heads, heads); gl.uniformMatrix4fv(u.lamp, false, LAMP.view); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, null); gl.uniform1f(u.lamping, 1); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbDark); gl.viewport(0, 0, LAMP.px, LAMP.px); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2); gl.drawElements(gl.TRIANGLES, body.tri.length, gl.UNSIGNED_SHORT, 0); gl.disable(gl.POLYGON_OFFSET_FILL); gl.uniform1f(u.lamping, 0); gl.bindTexture(gl.TEXTURE_2D, this.dark); gl.activeTexture(gl.TEXTURE0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbSmooth); gl.viewport(0, 0, w, h); gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT); gl.drawElements(gl.TRIANGLES, body.tri.length, gl.UNSIGNED_SHORT, 0);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.fbSmooth); for (const [to, what] of [[this.fbOut, gl.COLOR_BUFFER_BIT], [this.fbFar, gl.DEPTH_BUFFER_BIT]]) { gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, to); gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, what, gl.NEAREST); } gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(null);
  }
}
