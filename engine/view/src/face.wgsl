struct Scene { view: mat4x4f, eye: vec4f, sun: vec4f, how: vec4f }   // how: 1 for the blueprint, see-through share, heat share, 0
@group(0) @binding(0) var<uniform> scene: Scene;
struct Out { @builtin(position) at: vec4f, @location(0) world: vec3f, @location(1) normal: vec3f, @location(2) heat: f32, @location(3) color: vec4f }
@vertex fn face(@location(0) p: vec3f, @location(1) n: vec3f, @location(2) heat: f32, @location(3) c: vec4f) -> Out { return Out(scene.view * vec4f(p, 1), p, n, heat, c); }
@vertex fn wire(@location(0) p: vec3f, @location(1) n: vec3f, @location(2) heat: f32, @location(3) c: vec4f) -> Out { let q = p + n * .012; return Out(scene.view * vec4f(q, 1), q, n, heat, c); }

fn tint(c: vec4f) -> vec3f {   // an iris with a sharp pupil and a dark ring
  if (c.a > .995) { return c.rgb; } let r = c.a * 1.5; let k = r / .60;
  let iris = mix(vec3f(.36, .21, .10), vec3f(.17, .09, .045), smoothstep(.45, 1.0, k)); return mix(mix(vec3f(.012), iris, smoothstep(.19, .215, r)), c.rgb, smoothstep(.57, .63, r));
}
fn warm(h: f32) -> vec3f { return mix(vec3f(.20, .45, .62), mix(vec3f(1.0, .62, .15), vec3f(1.0, .30, .16), smoothstep(.5, 1.0, h)), smoothstep(.02, .45, h)); }

fn paint(i: Out, glass: bool) -> vec4f {
  let v = normalize(scene.eye.xyz - i.world); var n = normalize(i.normal); if (dot(n, v) < 0.0) { n = -n; } let sun = scene.sun.xyz; let facing = clamp(dot(n, v), 0.0, 1.0); let shine = select(28.0, 160.0, i.color.a < .995);
  if (scene.how.x > .5) {
    let c = mix(vec3f(.045, .13, .20), vec3f(.10, .25, .36), facing * (.5 + .5 * dot(n, sun))) + warm(i.heat) * smoothstep(.02, .3, i.heat) * .42 * scene.how.z; return vec4f(c, select(1.0, .30 + .4 * pow(1.0 - facing, 2.0), glass));
  }
  let base = pow(tint(i.color), vec3f(2.2)); let d = dot(n, sun); let wrap = vec3f(.34, .16, .11); let soft = clamp((vec3f(d) + wrap) / (1.0 + wrap), vec3f(0), vec3f(1));
  let sky = mix(vec3f(.24, .20, .19), vec3f(.44, .48, .54), n.y * .5 + .5); let h = normalize(sun + v);
  var c = base * (sky * mix(.55, 1.0, facing) + soft * vec3f(1.5, 1.42, 1.32)) + pow(max(dot(n, h), 0.0), shine) * select(.07, .8, i.color.a < .995) + pow(1.0 - facing, 4.0) * .07;
  c = c * (1.0 + c * .10) / (1.0 + c * .55); return vec4f(pow(c, vec3f(1.0 / 2.2)), select(1.0, .16 + .5 * pow(1.0 - facing, 2.0), glass));
}
@fragment fn solid(i: Out) -> @location(0) vec4f { return paint(i, false); }
@fragment fn glass(i: Out) -> @location(0) vec4f { return paint(i, true); }
@fragment fn nothing(i: Out) -> @location(0) vec4f { return vec4f(0); }
@fragment fn line(i: Out) -> @location(0) vec4f { let facing = abs(dot(normalize(i.normal), normalize(scene.eye.xyz - i.world))); let h = i.heat * scene.how.z; return vec4f(mix(vec3f(.42, .68, .84), warm(i.heat), smoothstep(.02, .2, h)), mix(.10, .42, facing) + .4 * smoothstep(.02, .3, h)); }
