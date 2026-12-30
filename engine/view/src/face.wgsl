struct Scene { view: mat4x4f, head: mat4x4f, eye: vec4f, sun: vec4f, how: vec4f }   // how: 1 for the blueprint, see-through share, heat share, the height of a pixel (2 for the whole canvas)
@group(0) @binding(0) var<uniform> scene: Scene;
@group(0) @binding(1) var skin: texture_2d<f32>;
@group(0) @binding(2) var smooth_: sampler;
struct Out { @builtin(position) at: vec4f, @location(0) world: vec3f, @location(1) normal: vec3f, @location(2) heat: f32, @location(3) color: vec4f, @location(4) uv: vec2f }
@vertex fn face(@location(0) p: vec3f, @location(1) n: vec3f, @location(2) heat: f32, @location(3) c: vec4f, @location(4) uv: vec2f) -> Out { return Out(scene.view * vec4f(p, 1), p, n, heat, c, uv); }
@vertex fn wire(@location(0) p: vec3f, @location(1) n: vec3f, @location(2) heat: f32, @location(3) c: vec4f, @location(4) uv: vec2f) -> Out { let q = p + n * .012; return Out(scene.view * vec4f(q, 1), q, n, heat, c, uv); }

fn tint(c: vec4f) -> vec3f {   // an iris with a sharp pupil and a dark ring
  if (c.a > .995) { return c.rgb; } let r = c.a * 1.5; let k = r / .60;
  let iris = mix(vec3f(.40, .19, .085), vec3f(.20, .085, .04), smoothstep(.45, 1.0, k)); return mix(mix(vec3f(.012), iris, smoothstep(.19, .215, r)), c.rgb * mix(vec3f(.93), vec3f(.74, .66, .64), smoothstep(.7, 1.45, r)), smoothstep(.57, .63, r));
}
fn warm(h: f32) -> vec3f { return mix(vec3f(.20, .45, .62), mix(vec3f(1.0, .62, .15), vec3f(1.0, .30, .16), smoothstep(.5, 1.0, h)), smoothstep(.02, .45, h)); }

fn tall(uv: vec2f) -> f32 { let a = textureSampleLevel(skin, smooth_, uv, 0.0).g; let b = textureSampleLevel(skin, smooth_, uv, 3.5).g; return clamp(a / (b + .02) - 1.0, -.35, .25); }
fn paint(i: Out, glass: bool) -> vec4f {
  let tex = textureSample(skin, smooth_, i.uv).rgb; let ux = dpdx(i.uv); let uy = dpdy(i.uv); let px_x = dpdx(i.world); let px_y = dpdy(i.world); let here = tall(i.uv); let rise = vec2f(tall(i.uv + ux) - here, tall(i.uv + uy) - here);
  let v = normalize(scene.eye.xyz - i.world); var n = normalize(i.normal); if (dot(n, v) < 0.0) { n = -n; } let sun = scene.sun.xyz; let facing = clamp(dot(n, v), 0.0, 1.0); let shine = select(28.0, 160.0, i.color.a < .995);
  if (scene.how.x > .5) {
    let c = mix(vec3f(.045, .13, .20), vec3f(.10, .25, .36), facing * (.5 + .5 * dot(n, sun))) + warm(i.heat) * smoothstep(.02, .3, i.heat) * .42 * scene.how.z; return vec4f(c, select(1.0, .30 + .4 * pow(1.0 - facing, 2.0), glass));
  }
  var base = pow(tint(i.color), vec3f(2.2)); let open = select(1.0, i.color.r, i.uv.x >= 0.0); let sky = mix(vec3f(.42, .32, .255), vec3f(.52, .49, .46), n.y * .5 + .5) * pow(vec3f(open), vec3f(.75, 1.0, 1.1)); var c: vec3f;
  if (i.uv.x >= 0.0) {   // her skin, from the picture
    let bright = dot(tex, vec3f(.3, .5, .2)); let hair = smoothstep(.10, .035, bright) * step(i.uv.y, .5); let lip = smoothstep(.30, .42, (tex.r - tex.g) / (tex.r + .02) - .12) * smoothstep(.06, .12, bright);
    // pores and fine lines: what is a little darker than the skin around it lies a little lower
    let r1 = cross(px_y, n); let r2 = cross(n, px_x); let det = dot(px_x, r1); let bump = normalize(abs(det) * n - sign(det) * (rise.x * r1 + rise.y * r2) * .017 * (1.0 - hair)); n = normalize(mix(n, bump, smoothstep(0.0, .25, facing)));
    let d = dot(n, sun); let red = dot(normalize(i.normal), sun);   // red light travels furthest inside the skin, so shadows end soft and warm
    let soft = vec3f(smoothstep(-.42, 1.05, mix(d, red, .75)), smoothstep(-.20, 1.02, mix(d, red, .35)), smoothstep(-.12, 1.0, d)) * mix(vec3f(1.0), smoothstep(vec3f(.05, .15, .18), vec3f(.75, .85, .88), vec3f(open)), .75);
    let h = normalize(sun + v); let nh = max(dot(n, h), 0.0); let edge = .028 + .5 * pow(1.0 - max(dot(v, h), 0.0), 5.0); let fill = max(dot(n, normalize(vec3f(-.8, .15, .5))), 0.0);
    let gloss = (pow(nh, 14.0) * 1.1 + pow(nh, 60.0) * mix(1.6, 5.0, lip)) * edge * 2.3 * max(d, 0.0) * (1.0 - .6 * hair);
    c = tex * vec3f(.86, .83, .80) * mix(vec3f(.16, .09, .08), vec3f(1.0), smoothstep(.04, .34, open)) * (sky * mix(.72, 1.0, facing) + soft * vec3f(1.46, 1.36, 1.27) + fill * vec3f(.30, .25, .20)) + gloss + pow(1.0 - facing, 4.0) * sky * .10 * (1.0 - hair);
  } else {
    let d = dot(n, sun); let wrap = vec3f(.34, .16, .11); let soft = clamp((vec3f(d) + wrap) / (1.0 + wrap), vec3f(0), vec3f(1)); let h = normalize(sun + v);
    c = base * (sky * mix(.55, 1.0, facing) + soft * vec3f(1.5, 1.42, 1.32)) + (pow(max(dot(n, h), 0.0), shine) * select(.10, .8, i.color.a < .995) + pow(1.0 - facing, 4.0) * .05) * smoothstep(.12, .6, i.color.r);
  }
  c = c * (1.0 + c * .10) / (1.0 + c * .55); return vec4f(pow(c, vec3f(1.0 / 2.2)), select(1.0, .16 + .5 * pow(1.0 - facing, 2.0), glass));
}
@fragment fn solid(i: Out) -> @location(0) vec4f { return paint(i, false); }
@fragment fn glass(i: Out) -> @location(0) vec4f { return paint(i, true); }
@fragment fn nothing(i: Out) -> @location(0) vec4f { return vec4f(0); }
@fragment fn line(i: Out) -> @location(0) vec4f { let facing = abs(dot(normalize(i.normal), normalize(scene.eye.xyz - i.world))); let h = i.heat * scene.how.z; return vec4f(mix(vec3f(.42, .68, .84), warm(i.heat), smoothstep(.02, .2, h)), mix(.10, .42, facing) + .4 * smoothstep(.02, .3, h)); }

// her lashes: single hairs, thick at the lid and thin at the tip, on the strips FaceKit gives
fn dice(n: f32) -> f32 { return fract(sin(n * 12.9898) * 43758.547); }
@fragment fn lash(i: Out) -> @location(0) vec4f {
  let v = normalize(scene.eye.xyz - i.world); let t = i.uv.y; let row = floor(-i.uv.x - 2.0); let x = (-i.uv.x + t * t * .012 * (dice(row) - .5)) * 118.0; let soft = fwidth(x); let cell = floor(x); let a = dice(cell + .3); let long = .45 + .55 * dice(cell + 7.7);
  let off = abs(fract(x) - .5 + (a - .5) * .5 * (1.0 - t)); let wide = .15 * (1.0 - t / long); let hair = (1.0 - smoothstep(wide - soft * .5, wide + soft * .5, off)) * step(t, long);
  if (scene.how.x > .5) { return vec4f(.42, .68, .84, hair * .5); } return vec4f(vec3f(.045, .030, .026), hair * .8 * smoothstep(0.0, .06, t));
}

struct Lock { @builtin(position) at: vec4f, @location(0) world: vec3f, @location(1) along: vec3f, @location(2) across: f32, @location(3) shade: f32 }
@vertex fn lock(@builtin(vertex_index) k: u32, @location(0) p0: vec4f, @location(1) i0: vec4f, @location(2) p1: vec4f, @location(3) i1: vec4f, @location(4) p2: vec4f, @location(5) i2: vec4f, @location(6) p3: vec4f, @location(7) i3: vec4f) -> Lock {
  let end = k >= 2u; let side = f32(k & 1u) * 2.0 - 1.0; let s = 32.767; let a = select(p1.xyz, p2.xyz, end) * s; let was = select(select(p0.xyz, p1.xyz, i0.z == 0.0), p1.xyz, end); let next = select(p2.xyz, select(p3.xyz, p2.xyz, i2.z == 0.0), end); let info = select(i1, i2, end);
  let world = (scene.head * vec4f(a, 1)).xyz; let along = normalize((scene.head * vec4f(next - was + vec3f(1e-6), 0)).xyz); let v = normalize(scene.eye.xyz - world); let out = normalize(cross(along, v) + vec3f(1e-6)); let at = scene.view * vec4f(world, 1); let dot_ = at.w * scene.how.w / length(vec3f(scene.view[0].y, scene.view[1].y, scene.view[2].y));   // a pixel, in cm. A hair is never drawn finer than about half of one, so it stays a line and not dots
  let real = info.z * .1275; let wide = select(max(real, dot_ * .6), 0.0, i1.z == 0.0 || real == 0.0);
  return Lock(scene.view * vec4f(world + out * side * wide * .5, 1), world, along, side, info.w);
}
@fragment fn strand(i: Lock) -> @location(0) vec4f {
  let v = normalize(scene.eye.xyz - i.world); let t = normalize(i.along); let sun = scene.sun.xyz; let out = normalize(cross(t, v)); let n = normalize(cross(out, t) * sqrt(max(1.0 - i.across * i.across, 0.0)) + out * i.across);
  let deep = i.shade; let ts = dot(t, sun); let lit = sqrt(max(1.0 - ts * ts, 0.0)); let round = clamp(dot(n, sun) * .6 + .4, 0.0, 1.0);
  let h = normalize(sun + v); let th = dot(normalize(t + n * .10), h); let th2 = dot(normalize(t - n * .16), h); let spec = pow(sqrt(max(1.0 - th * th, 0.0)), 120.0) * .075; let warm2 = pow(sqrt(max(1.0 - th2 * th2, 0.0)), 24.0) * .050;
  let base = mix(vec3f(.0012, .0008, .0006), vec3f(.0105, .0060, .0038), deep * deep); let head = normalize((scene.head * vec4f(0.0, 0.0, 0.0, 0.0)).xyz + i.world - (scene.head * vec4f(0.0, 6.0, 0.0, 1.0)).xyz); let day = clamp(dot(head, sun) * .6 + .5, .08, 1.0); let open = mix(.06, 1.0, smoothstep(.05, .8, deep));
  var c = base * (vec3f(.34, .33, .34) * open + lit * round * day * vec3f(1.9, 1.75, 1.6)) + (spec * vec3f(1.0, .95, .9) + warm2 * vec3f(.95, .60, .40)) * round * day * open * open; c = c * (1.0 + c * .10) / (1.0 + c * .55); return vec4f(pow(c, vec3f(1.0 / 2.2)), 1.0);
}
