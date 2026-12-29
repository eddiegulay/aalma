import { BodyView } from './body.js';
// Draws the posed points with WebGL 2, back to front, each as a soft oval.
const VS = `#version 300 es
layout(location=0) in vec2 q; layout(location=1) in vec3 p; layout(location=2) in vec3 a0; layout(location=3) in vec3 a1; layout(location=4) in vec3 a2; layout(location=5) in vec4 c;
uniform vec3 eye; uniform vec2 size; uniform float f; uniform float soft; out vec2 v; out vec4 col; flat out float far;
vec2 flat2(vec3 a, vec3 d, float z){ return vec2(f/z*a.x + f*d.x/z/z*a.z, f/z*a.y + f*d.y/z/z*a.z); }
void main(){
  vec3 d = p - eye; float z = -d.z; vec2 u0=flat2(a0,d,z), u1=flat2(a1,d,z), u2=flat2(a2,d,z);
  float A=soft+u0.x*u0.x+u1.x*u1.x+u2.x*u2.x, B=u0.x*u0.y+u1.x*u1.y+u2.x*u2.y, C=soft+u0.y*u0.y+u1.y*u1.y+u2.y*u2.y;
  float m=.5*(A+C), r=sqrt(max(.25*(A-C)*(A-C)+B*B,0.)), l1=m+r, l2=max(m-r,.01);
  vec2 e = abs(B)>1e-6 ? normalize(vec2(B,l1-A)) : (A>=C ? vec2(1,0) : vec2(0,1));
  vec2 o = q.x*3.*min(sqrt(l1),400.)*e + q.y*3.*min(sqrt(l2),400.)*vec2(-e.y,e.x);
  v=q*3.; col=c; far=z; gl_Position=vec4((vec2(d.x,d.y)*f/z+o)/(size*.5),0,1);
}`;
const FS = `#version 300 es
precision highp float; in vec2 v; in vec4 col; flat in float far; uniform highp sampler2D body; uniform float worn; out vec4 o;
void main(){ float r=dot(v,v); if(r>9.) discard; float a=col.a*exp(-.5*r); if(worn>.5){ float d=texelFetch(body,ivec2(gl_FragCoord.xy),0).r*5.7+.3; a*=1.-smoothstep(.001,.009,far-d); if(a<.002) discard; } o=vec4(col.rgb*a,a); }`;   // what is behind the collar or a hand stays behind it
const FS3 = `#version 300 es
precision highp float; in vec2 t; uniform sampler2D s; uniform float show; out vec4 o; void main(){ o=texture(s,t)*show; }`;
const VS2 = `#version 300 es
layout(location=0) in vec2 q; out vec2 t; void main(){ t=q*.5+.5; gl_Position=vec4(q,0,1); }`;
const FS2 = `#version 300 es
precision highp float; in vec2 t; uniform sampler2D s; uniform float time; out vec4 o;
float grain(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233))+time)*43758.5453)-.5; }
void main(){   // crisper edges and a trace of camera grain, so skin does not look airbrushed
  vec2 d=1.4/vec2(textureSize(s,0)); vec4 c=texture(s,t), b=(texture(s,t+vec2(d.x,0))+texture(s,t-vec2(d.x,0))+texture(s,t+vec2(0,d.y))+texture(s,t-vec2(0,d.y)))*.25;
  vec3 k=c.rgb+(c.rgb-b.rgb)*.9; k+=grain(gl_FragCoord.xy)*.022*c.a; o=vec4(clamp(k,0.,c.a),c.a); }`;

export const EYE = [0, 1.664, 1.0], FOV = 18.5, WAIST = { eye: [0, 1.362, 2.62], fov: 20.6 };
// the camera, from close up (0) to the waist (1). It moves back along a curve so she shrinks evenly
export function camera(k) { const e = EYE, w = WAIST.eye, a = Math.tan(FOV * Math.PI / 360) * e[2], b = Math.tan(WAIST.fov * Math.PI / 360) * w[2], half = a * (b / a) ** k, share = (half - a) / (b - a), z = e[2] + (w[2] - e[2]) * share; return { eye: [0, e[1] + (w[1] - e[1]) * share, z], fov: Math.atan(half / z) * 360 / Math.PI }; }
export class HeadView {
  constructor(canvas, head) {
    this.canvas = canvas; this.h = head; const gl = this.gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) throw new Error('This browser has no WebGL 2, which the face needs.');
    this.deep = !!gl.getExtension('EXT_color_buffer_float') || !!gl.getExtension('EXT_color_buffer_half_float');   // finer shades, so soft skin has no bands
    this.prog = this.program(VS, FS); this.copy = this.program(VS2, FS2); this.lay = this.program(VS2, FS3); this.laid = this.gl.getUniformLocation(this.lay, 'show'); this.u = Object.fromEntries(['eye', 'size', 'f', 'soft', 'body', 'worn'].map(n => [n, gl.getUniformLocation(this.prog, n)]));
    this.time = gl.getUniformLocation(this.copy, 'time'); this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao);
    const quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.data = new Float32Array(head.count * 16); this.buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.buf); gl.bufferData(gl.ARRAY_BUFFER, this.data.byteLength, gl.DYNAMIC_DRAW);
    [[1, 3, 0], [2, 3, 3], [3, 3, 6], [4, 3, 9], [5, 4, 12]].forEach(([l, n, o]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 64, o * 4); gl.vertexAttribDivisor(l, 1); });
    this.vao2 = gl.createVertexArray(); gl.bindVertexArray(this.vao2); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.none = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.none); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);   // stands in until the body is on
    this.order = new Uint32Array(head.count); this.key = new Uint16Array(head.count); this.bins = new Uint32Array(65537);
  }
  program(v, f) {
    const gl = this.gl, p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); return p;
  }
  wear(body, pictures) { this.body = new BodyView(this.gl, (v, f) => this.program(v, f), body, pictures); this.poseOfBody = body; }
  resize() {
    const c = this.canvas, r = Math.min(2, window.devicePixelRatio || 1), k = Math.min(1, 1400 / (Math.max(c.clientWidth, c.clientHeight) * r)), w = Math.max(2, Math.round(c.clientWidth * r * k)), h = Math.max(2, Math.round(c.clientHeight * r * k)), gl = this.gl;
    if (c.width === w && c.height === h && this.tex) return; c.width = w; c.height = h;
    this.tex ??= gl.createTexture(); this.fb ??= gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, this.deep ? gl.RGBA16F : gl.RGBA8, w, h, 0, gl.RGBA, this.deep ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null);
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.tex, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE && this.deep) { this.deep = false; c.width = 0; this.resize(); }
  }
  draw(poser, { eye = EYE, fov = FOV } = {}) {
    this.resize(); const { gl, h, data, order, key, bins } = this, { pos, axes, opacity, light } = poser, n = poser.count ?? h.count, W = this.canvas.width, H = this.canvas.height;
    bins.fill(0); for (let i = 0; i < n; i++) { const z = Math.max(0, Math.min(65535, (pos[i * 3 + 2] + 0.4) * 81920)) | 0; key[i] = z; bins[z + 1]++; }
    for (let i = 0; i < 65536; i++) bins[i + 1] += bins[i]; for (let i = 0; i < n; i++) order[bins[key[i]]++] = i;   // far points first
    for (let j = 0, o = 0; j < n; j++) { const i = order[j]; for (let k = 0; k < 3; k++) data[o++] = pos[i * 3 + k]; for (let k = 0; k < 9; k++) data[o++] = axes[i * 9 + k]; const lit = light ? light[i] / 65535 : 1 / 65535; for (let k = 0; k < 3; k++) data[o++] = h.color[i * 3 + k] * lit; data[o++] = opacity[i]; }
    const f = H / 2 / Math.tan(fov * Math.PI / 360), worn = this.body && poser.worn > 0; if (worn) this.body.draw(W, H, eye, f, poser.air || 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.activeTexture(gl.TEXTURE0); if (worn) { gl.disable(gl.BLEND); gl.useProgram(this.lay); gl.uniform1f(this.laid, poser.worn); gl.bindTexture(gl.TEXTURE_2D, this.body.out); gl.bindVertexArray(this.vao2); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    gl.useProgram(this.prog); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform3fv(this.u.eye, eye); gl.uniform2f(this.u.size, W, H); gl.uniform1f(this.u.f, f); gl.uniform1i(this.u.body, 0); gl.uniform1f(this.u.worn, worn ? 1 : 0); gl.bindTexture(gl.TEXTURE_2D, worn ? this.body.far : this.none); gl.uniform1f(this.u.soft, 0.25);
    gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, this.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, n * 16); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clear(gl.COLOR_BUFFER_BIT); gl.disable(gl.BLEND); gl.useProgram(this.copy); gl.uniform1f(this.time, Math.random() * 10); gl.bindTexture(gl.TEXTURE_2D, this.tex); gl.bindVertexArray(this.vao2); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
}
