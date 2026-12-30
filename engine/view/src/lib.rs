//! Her face: blends the expressions, turns the head, and draws her twice if asked: as a person and as a blueprint.
//! The page sends how strong each expression is. Everything here is in centimetres.
use bytemuck::{Pod, Zeroable, bytes_of, cast_slice, pod_collect_to_vec};
use glam::{Mat4, Quat, Vec3, Vec4};
use wasm_bindgen::prelude::*;
use wgpu::util::DeviceExt;

const DEPTH: wgpu::TextureFormat = wgpu::TextureFormat::Depth32Float;
const SAMPLES: u32 = 4;
const FOV: f32 = 0.36; // radians. A long lens, as for a portrait

#[repr(C)] #[derive(Clone, Copy, Pod, Zeroable)]
struct Scene { view: [[f32; 4]; 4], head: [[f32; 4]; 4], eye: [f32; 4], sun: [f32; 4], how: [f32; 4] }
#[repr(C)] #[derive(Clone, Copy, Pod, Zeroable)]
struct Point { at: [f32; 3], normal: [f32; 3], heat: f32, color: [u8; 4] }
/// One expression: how far each point it touches moves.
struct Shape { points: Vec<u16>, moves: Vec<Vec3> }
/// An eyeball that turns in its socket, and the lid points that ride over it.
struct Ball { middle: Vec3, size: f32, bulge: f32, front: usize, points: Vec<(usize, f32)>, lids: Vec<(usize, f32)> }
/// Eyebrow hairs: each one's points at rest, and the three face points that carry it.
#[derive(Default)]
struct Brows { rest: Vec<[i16; 4]>, now: Vec<[i16; 4]>, at: Vec<u16>, hold: Vec<f32> }
/// A material: its triangles, its lines, and 0 hidden, 1 solid, 2 glass.
#[derive(Clone, Copy)]
struct Group { corners: [u32; 2], lines: [u32; 2], show: u8 }

/// Right-handed, depth from 0 to 1.
fn lens(tall: f32, wide: f32, near: f32, far: f32) -> Mat4 {
    let f = 1.0 / (tall / 2.0).tan(); let k = far / (near - far);
    Mat4::from_cols(Vec4::new(f / wide, 0.0, 0.0, 0.0), Vec4::new(0.0, f, 0.0, 0.0), Vec4::new(0.0, 0.0, k, -1.0), Vec4::new(0.0, 0.0, near * k, 0.0))
}
fn look(eye: Vec3, at: Vec3, up: Vec3) -> Mat4 {
    let z = (eye - at).normalize(); let x = up.cross(z).normalize(); let y = z.cross(x);
    Mat4::from_cols(Vec4::new(x.x, y.x, z.x, 0.0), Vec4::new(x.y, y.y, z.y, 0.0), Vec4::new(x.z, y.z, z.z, 0.0), Vec4::new(-x.dot(eye), -y.dot(eye), -z.dot(eye), 1.0))
}

/// Where the camera is, and where it is going.
#[derive(Clone, Copy)]
struct Camera { target: Vec3, turn: f32, nod: f32, far: f32 }
impl Camera {
    fn toward(&mut self, to: &Camera, k: f32) -> bool {
        let moved = self.target.distance(to.target) / to.far + (self.turn - to.turn).abs() + (self.nod - to.nod).abs() + (self.far / to.far - 1.0).abs();
        if moved < 1e-4 { *self = *to; return false; }
        self.target += (to.target - self.target) * k; self.turn += (to.turn - self.turn) * k; self.nod += (to.nod - self.nod) * k; self.far += (to.far - self.far) * k; true
    }
    fn rotation(&self) -> Quat { Quat::from_rotation_y(self.turn) * Quat::from_rotation_x(self.nod) }
    fn eye(&self) -> Vec3 { self.target + self.rotation() * Vec3::Z * self.far }
}

#[wasm_bindgen]
pub struct Viewer {
    surface: wgpu::Surface<'static>, device: wgpu::Device, queue: wgpu::Queue, config: wgpu::SurfaceConfiguration,
    solid: wgpu::RenderPipeline, front: wgpu::RenderPipeline, veil: wgpu::RenderPipeline, wire: wgpu::RenderPipeline, curls: wgpu::RenderPipeline, lashes: wgpu::RenderPipeline, hair: wgpu::Buffer, locks: u32, head: Mat4, balls: Vec<Ball>, brows: Brows, brow: Option<wgpu::Buffer>,
    points: wgpu::Buffer, places: wgpu::Buffer, corners: wgpu::Buffer, lines: wgpu::Buffer, scenes: [(wgpu::Buffer, wgpu::BindGroup); 2], color: wgpu::TextureView, depth: wgpu::TextureView,
    rest: Vec<Vec3>, now_at: Vec<Vec3>, normals: Vec<Vec3>, out: Vec<Point>, tri: Vec<u16>, same: Vec<u16>, shapes: Vec<Shape>, groups: Vec<Group>, neck: [f32; 2],
    side: u8, curly: bool, still: Option<(Mat4, Vec3)>, now: Camera, to: Camera,
}
fn target(device: &wgpu::Device, c: &wgpu::SurfaceConfiguration, format: wgpu::TextureFormat) -> wgpu::TextureView {
    device.create_texture(&wgpu::TextureDescriptor { label: None, size: wgpu::Extent3d { width: c.width, height: c.height, depth_or_array_layers: 1 }, mip_level_count: 1, sample_count: SAMPLES, dimension: wgpu::TextureDimension::D2, format, usage: wgpu::TextureUsages::RENDER_ATTACHMENT, view_formats: &[], texture_binding_view_dimension: None }).create_view(&Default::default())
}

/// Her skin, with smaller and smaller copies so it does not shimmer from afar.
fn picture(device: &wgpu::Device, queue: &wgpu::Queue, mut data: Vec<u8>, wide: u32) -> wgpu::TextureView {
    let (mut w, mut h) = (wide, (data.len() / 4) as u32 / wide); let levels = w.min(h).ilog2() + 1;
    let t = device.create_texture(&wgpu::TextureDescriptor { label: None, size: wgpu::Extent3d { width: w, height: h, depth_or_array_layers: 1 }, mip_level_count: levels, sample_count: 1, dimension: wgpu::TextureDimension::D2, format: wgpu::TextureFormat::Rgba8UnormSrgb, usage: wgpu::TextureUsages::TEXTURE_BINDING | wgpu::TextureUsages::COPY_DST, view_formats: &[], texture_binding_view_dimension: None });
    for level in 0..levels {
        queue.write_texture(wgpu::TexelCopyTextureInfo { texture: &t, mip_level: level, origin: wgpu::Origin3d::ZERO, aspect: wgpu::TextureAspect::All }, &data, wgpu::TexelCopyBufferLayout { offset: 0, bytes_per_row: Some(w * 4), rows_per_image: Some(h) }, wgpu::Extent3d { width: w, height: h, depth_or_array_layers: 1 });
        if level + 1 == levels { break; } let (nw, nh) = (w / 2, h / 2); let at = |x: u32, y: u32, c: u32| data[((y * w + x) * 4 + c) as usize] as u32;
        let mut half = Vec::with_capacity((nw * nh * 4) as usize); for y in 0..nh { for x in 0..nw { for c in 0..4 { half.push(((at(2 * x, 2 * y, c) + at(2 * x + 1, 2 * y, c) + at(2 * x, 2 * y + 1, c) + at(2 * x + 1, 2 * y + 1, c) + 2) / 4) as u8); } } } data = half; (w, h) = (nw, nh);
    }
    t.create_view(&Default::default())
}

#[wasm_bindgen]
impl Viewer {
    /// `uv`: where each drawn point is on the skin picture, below 0 for none. `same`: which point each drawn point is a copy of. `skin`: the picture, 4 bytes a pixel.
    /// `hair`: points of 8 bytes, x y z in hundredths of a millimetre, width, shade; two spare ones at each end.
    /// `neck`: heights where the neck starts to turn with the head, and where it has turned fully.
    pub async fn open(canvas: web_sys::HtmlCanvasElement, pos: Vec<f32>, color: Vec<u8>, tri: Vec<u16>, edge: Vec<u16>, neck: Vec<f32>, uv: Vec<f32>, same: Vec<u16>, skin: Vec<u8>, skin_wide: u32, hair: Vec<u8>) -> Result<Viewer, JsError> {
        std::panic::set_hook(Box::new(|e| web_sys::console::error_1(&e.to_string().into())));
        if pos.len() % 3 != 0 || color.len() / 4 != pos.len() / 3 || neck.len() != 2 || edge.iter().chain(&same).any(|i| *i as usize >= pos.len() / 3) || tri.iter().any(|i| *i as usize >= same.len()) || uv.len() != same.len() * 2 || hair.len() < 40 || hair.len() % 8 != 0 || skin_wide == 0 || skin.is_empty() || skin.len() % (skin_wide as usize * 4) != 0 { return Err(JsError::new("The face file is damaged. Reload the page.")); }
        let rest: Vec<Vec3> = pos.chunks_exact(3).map(Vec3::from_slice).collect(); let out: Vec<Point> = same.iter().map(|i| (&rest[*i as usize], &color[*i as usize * 4..][..4])).map(|(p, c)| Point { at: p.to_array(), normal: [0.0; 3], heat: 0.0, color: [c[0], c[1], c[2], c[3]] }).collect();
        let (width, height) = (canvas.width().max(1), canvas.height().max(1)); let instance = wgpu::Instance::new(wgpu::InstanceDescriptor::new_without_display_handle()); let surface = instance.create_surface(wgpu::SurfaceTarget::Canvas(canvas))?;
        let adapter = instance.request_adapter(&wgpu::RequestAdapterOptions { compatible_surface: Some(&surface), power_preference: wgpu::PowerPreference::HighPerformance, ..Default::default() }).await?; let (device, queue) = adapter.request_device(&wgpu::DeviceDescriptor::default()).await?;
        let config = surface.get_default_config(&adapter, width, height).ok_or_else(|| JsError::new("This browser cannot draw here."))?; surface.configure(&device, &config);
        let fill = |data: &[u8], usage| { let mut d = data.to_vec(); d.resize(data.len().next_multiple_of(4), 0); device.create_buffer_init(&wgpu::util::BufferInitDescriptor { label: None, contents: &d, usage }) }; use wgpu::BufferUsages as U;
        let locks = (hair.len() / 8 - 4) as u32; let hair = fill(&hair, U::VERTEX); let places = fill(cast_slice(&uv), U::VERTEX); let (points, corners, lines) = (fill(cast_slice(&out), U::VERTEX | U::COPY_DST), fill(&pod_collect_to_vec::<u16, u8>(&tri), U::INDEX), fill(&pod_collect_to_vec::<u16, u8>(&edge), U::INDEX));
        let layout = device.create_bind_group_layout(&wgpu::BindGroupLayoutDescriptor { label: None, entries: &[wgpu::BindGroupLayoutEntry { binding: 0, visibility: wgpu::ShaderStages::VERTEX_FRAGMENT, ty: wgpu::BindingType::Buffer { ty: wgpu::BufferBindingType::Uniform, has_dynamic_offset: false, min_binding_size: None }, count: None },
            wgpu::BindGroupLayoutEntry { binding: 1, visibility: wgpu::ShaderStages::FRAGMENT, ty: wgpu::BindingType::Texture { sample_type: wgpu::TextureSampleType::Float { filterable: true }, view_dimension: wgpu::TextureViewDimension::D2, multisampled: false }, count: None }, wgpu::BindGroupLayoutEntry { binding: 2, visibility: wgpu::ShaderStages::FRAGMENT, ty: wgpu::BindingType::Sampler(wgpu::SamplerBindingType::Filtering), count: None }] });
        let skin = picture(&device, &queue, skin, skin_wide); let sampler = device.create_sampler(&wgpu::SamplerDescriptor { mag_filter: wgpu::FilterMode::Linear, min_filter: wgpu::FilterMode::Linear, mipmap_filter: wgpu::MipmapFilterMode::Linear, anisotropy_clamp: 8, ..Default::default() });
        let scenes = [0, 1].map(|_| { let b = fill(bytes_of(&Scene::zeroed()), U::UNIFORM | U::COPY_DST); let g = device.create_bind_group(&wgpu::BindGroupDescriptor { label: None, layout: &layout, entries: &[wgpu::BindGroupEntry { binding: 0, resource: b.as_entire_binding() }, wgpu::BindGroupEntry { binding: 1, resource: wgpu::BindingResource::TextureView(&skin) }, wgpu::BindGroupEntry { binding: 2, resource: wgpu::BindingResource::Sampler(&sampler) }] }); (b, g) });
        let module = device.create_shader_module(wgpu::ShaderModuleDescriptor { label: Some("face"), source: wgpu::ShaderSource::Wgsl(include_str!("face.wgsl").into()) });
        let space = device.create_pipeline_layout(&wgpu::PipelineLayoutDescriptor { label: None, bind_group_layouts: &[Some(&layout)], immediate_size: 0 });
        let pipe = |vs, fs, blend, write, compare, topology| device.create_render_pipeline(&wgpu::RenderPipelineDescriptor {
            label: Some(fs), layout: Some(&space), multiview_mask: None, cache: None, primitive: wgpu::PrimitiveState { topology, ..Default::default() }, multisample: wgpu::MultisampleState { count: SAMPLES, ..Default::default() },
            vertex: wgpu::VertexState { module: &module, entry_point: Some(vs), compilation_options: Default::default(), buffers: &[Some(wgpu::VertexBufferLayout { array_stride: 32, step_mode: wgpu::VertexStepMode::Vertex, attributes: &wgpu::vertex_attr_array![0 => Float32x3, 1 => Float32x3, 2 => Float32, 3 => Unorm8x4] }), Some(wgpu::VertexBufferLayout { array_stride: 8, step_mode: wgpu::VertexStepMode::Vertex, attributes: &wgpu::vertex_attr_array![4 => Float32x2] })] },
            depth_stencil: Some(wgpu::DepthStencilState { format: DEPTH, depth_write_enabled: Some(write), depth_compare: Some(compare), stencil: Default::default(), bias: Default::default() }),
            fragment: Some(wgpu::FragmentState { module: &module, entry_point: Some(fs), compilation_options: Default::default(), targets: &[Some(wgpu::ColorTargetState { format: config.format, blend, write_mask: wgpu::ColorWrites::ALL })] }),
        });
        use wgpu::{CompareFunction::{Less, LessEqual}, PrimitiveTopology::{LineList, TriangleList}}; let blend = Some(wgpu::BlendState::ALPHA_BLENDING);
        // glass: first only how near it is, then its colour once, so the far side does not show through the near one
        let (solid, front, veil, wire) = (pipe("face", "solid", None, true, Less, TriangleList), pipe("face", "nothing", blend, true, Less, TriangleList), pipe("face", "glass", blend, false, LessEqual, TriangleList), pipe("wire", "line", blend, false, LessEqual, LineList));
        let lashes = pipe("face", "lash", blend, false, LessEqual, TriangleList);
        // each piece of a lock is a strip turned to the viewer; it reads the points before and after it to bend smoothly
        let near: Vec<[wgpu::VertexAttribute; 2]> = (0..4).map(|i| [wgpu::VertexAttribute { format: wgpu::VertexFormat::Snorm16x4, offset: 0, shader_location: i * 2 }, wgpu::VertexAttribute { format: wgpu::VertexFormat::Unorm8x4, offset: 4, shader_location: i * 2 + 1 }]).collect();
        let rows: Vec<_> = near.iter().map(|a| Some(wgpu::VertexBufferLayout { array_stride: 8, step_mode: wgpu::VertexStepMode::Instance, attributes: a })).collect();
        let curls = device.create_render_pipeline(&wgpu::RenderPipelineDescriptor {
            label: Some("hair"), layout: Some(&space), multiview_mask: None, cache: None, primitive: wgpu::PrimitiveState { topology: wgpu::PrimitiveTopology::TriangleStrip, ..Default::default() }, multisample: wgpu::MultisampleState { count: SAMPLES, ..Default::default() },
            vertex: wgpu::VertexState { module: &module, entry_point: Some("lock"), compilation_options: Default::default(), buffers: &rows }, depth_stencil: Some(wgpu::DepthStencilState { format: DEPTH, depth_write_enabled: Some(true), depth_compare: Some(Less), stencil: Default::default(), bias: Default::default() }),
            fragment: Some(wgpu::FragmentState { module: &module, entry_point: Some("strand"), compilation_options: Default::default(), targets: &[Some(wgpu::ColorTargetState { format: config.format, blend: None, write_mask: wgpu::ColorWrites::ALL })] }),
        });
        let (color, depth) = (target(&device, &config, config.format), target(&device, &config, DEPTH)); let camera = Camera { target: Vec3::new(0.0, 0.0, 0.0), turn: 0.0, nod: 0.0, far: 90.0 };
        Ok(Self { surface, device, queue, config, solid, front, veil, wire, curls, lashes, hair, locks, head: Mat4::IDENTITY, balls: vec![], brows: Brows::default(), brow: None, points, places, corners, lines, scenes, color, depth, now_at: rest.clone(), normals: vec![Vec3::ZERO; rest.len()], rest, out, tri, same, shapes: vec![], groups: vec![], neck: [neck[0], neck[1]], side: 0, curly: true, still: None, now: camera, to: camera })
    }
    /// Adds one expression and returns its number. `moves` are whole numbers, `scale` cm at 32767.
    pub fn shape(&mut self, points: Vec<u16>, moves: Vec<i16>, scale: f32) -> usize {
        let n = self.rest.len(); let ok = points.len() * 3 == moves.len() && points.iter().all(|p| (*p as usize) < n); let k = scale / 32767.0;
        self.shapes.push(if ok { Shape { moves: moves.chunks_exact(3).map(|m| Vec3::new(m[0] as f32, m[1] as f32, m[2] as f32) * k).collect(), points } } else { Shape { points: vec![], moves: vec![] } }); self.shapes.len() - 1
    }
    pub fn eye(&mut self, middle: &[f32], size: f32, bulge: f32, front: usize, ball: &[u16], lids: &[u16]) {
        if middle.len() != 3 || front >= self.rest.len() || ball.iter().chain(lids).any(|i| *i as usize >= self.rest.len()) { return; }
        let middle = Vec3::from_slice(middle); let far = |l: &[u16]| l.iter().map(|i| (*i as usize, self.rest[*i as usize].distance(middle))).collect(); let (points, lids) = (far(ball), far(lids)); self.balls.push(Ball { middle, size, bulge, front, points, lids });
    }
    pub fn brows(&mut self, hair: &[u8], at: Vec<u16>, hold: Vec<f32>) {
        if hair.len() % 8 != 0 || at.len() != hold.len() || at.len() % 3 != 0 || (hair.len() / 8).saturating_sub(4) != at.len() / 3 * 6 || at.iter().any(|i| *i as usize >= self.rest.len()) { return; }
        let rest: Vec<[i16; 4]> = pod_collect_to_vec(hair); self.brow = Some(self.device.create_buffer_init(&wgpu::util::BufferInitDescriptor { label: None, contents: hair, usage: wgpu::BufferUsages::VERTEX | wgpu::BufferUsages::COPY_DST })); self.brows = Brows { now: rest.clone(), rest, at, hold };
    }
    pub fn group(&mut self, first: u32, count: u32, line: u32, lines: u32) { self.groups.push(Group { corners: [first, first + count], lines: [line, line + lines], show: 1 }); }
    /// One number a material: 0 hidden, 1 solid, 2 glass, 3 lashes. `curly`: whether her hair shows.
    pub fn show(&mut self, how: &[u8], curly: bool) { self.curly = curly; for (g, h) in self.groups.iter_mut().zip(how) { g.show = *h; } }
    /// 0 the person, 1 the blueprint, 2 both side by side.
    pub fn look(&mut self, side: u8) { self.side = side; }
    /// Colours the blueprint by how far these expressions move each point. None: no colour.
    pub fn heat(&mut self, shapes: &[usize]) {
        let mut far = vec![0f32; self.rest.len()]; for s in shapes.iter().filter_map(|i| self.shapes.get(*i)) { for (p, m) in s.points.iter().zip(&s.moves) { far[*p as usize] = far[*p as usize].max(m.length()); } }
        let most = far.iter().copied().fold(0.0, f32::max).max(1e-6); for (o, i) in self.out.iter_mut().zip(&self.same) { o.heat = far[*i as usize] / most; }
    }
    pub fn resize(&mut self, width: u32, height: u32) {
        let (w, h) = (width.max(1), height.max(1)); if (w, h) == (self.config.width, self.config.height) { return; }
        self.config.width = w; self.config.height = h; self.surface.configure(&self.device, &self.config); self.color = target(&self.device, &self.config, self.config.format); self.depth = target(&self.device, &self.config, DEPTH);
    }
    /// Radians.
    pub fn orbit(&mut self, turn: f32, nod: f32) { self.to.turn += turn; self.to.nod = (self.to.nod + nod).clamp(-1.4, 1.4); }
    pub fn zoom(&mut self, by: f32) { self.to.far = (self.to.far * by).clamp(12.0, 220.0); }
    pub fn focus(&mut self, x: f32, y: f32, z: f32, radius: f32, turn: f32, nod: f32) { self.to = Camera { target: Vec3::new(x, y, z), turn, nod, far: radius * 2.3 / FOV / self.wide().min(1.0) }; }
    fn wide(&self) -> f32 { self.config.width as f32 / self.config.height as f32 / if self.side == 2 { 2.0 } else { 1.0 } }
    /// Sees her from where a picture was taken (see `see` in tools/fit_person.py). `left`, `top`: the pixel of the picture at the canvas corner; `across`, `down`: how many of its pixels the canvas covers. Empty: the free camera.
    pub fn still(&mut self, q: &[f32], left: f32, top: f32, across: f32, down: f32) {
        self.still = if q.len() != 7 || across <= 0.0 || down <= 0.0 { None } else {
            let far = 150.0; let turn = Mat4::from_rotation_z(q[2]) * Mat4::from_rotation_y(q[1]) * Mat4::from_rotation_x(q[0]); let e = q[5].exp() * far; let (near, end) = (far - 60.0, far + 60.0); let k = end / (near - end); let (a, b) = (2.0 / across, 2.0 / down);
            let (cx, cy) = (a * (q[3] * 1000.0 - left) - 1.0, 1.0 - b * (q[4] * 1000.0 - top));   // where the middle of her head falls, from -1 to 1
            let m = Mat4::from_cols(Vec4::new(a * e * q[6].exp(), 0.0, 0.0, 0.0), Vec4::new(0.0, b * e, 0.0, 0.0), Vec4::new(-cx, -cy, k, -1.0), Vec4::new(cx * far, cy * far, k * (near - far), far)); Some((m * turn, turn.inverse().transform_point3(Vec3::Z * far)))
        };
    }
    fn stand(&self) -> Vec3 { self.still.map_or(self.now.eye(), |s| s.1) }
    fn lens(&self) -> Mat4 { if let Some((m, _)) = self.still { return m; } let c = &self.now; lens(FOV, self.wide(), c.far * 0.1, c.far + 60.0) * look(c.eye(), c.target, c.rotation() * Vec3::Y) }

    /// `weights`: how strong each expression is, in the order they were added. `nod`, `turn`, `tilt`: her head, in radians.
    pub fn pose(&mut self, weights: &[f32], nod: f32, turn: f32, tilt: f32) {
        self.now_at.copy_from_slice(&self.rest);
        for (s, w) in self.shapes.iter().zip(weights) { if w.abs() < 1e-3 { continue; } for (p, m) in s.points.iter().zip(&s.moves) { self.now_at[*p as usize] += *m * *w; } }
        // an eye turns, it does not slide: every point keeps its distance from the middle, and the lids are lifted clear of it
        for b in &self.balls {
            for (i, r) in &b.points { let d = self.now_at[*i] - b.middle; self.now_at[*i] = b.middle + d.normalize_or(Vec3::Z) * *r; } let gaze = (self.now_at[b.front] - b.middle).normalize_or(Vec3::Z);
            for (i, r) in &b.lids { let d = self.now_at[*i] - b.middle; let far = d.length(); let way = d / far.max(1e-4); let stand = |way: Vec3, gaze: Vec3| { let off = way.dot(gaze).clamp(-1.0, 1.0).acos() / 0.5; b.size + 0.035 + b.bulge * (-off * off).exp() }; let calm = stand((self.rest[*i] - b.middle) / r.max(1e-4), (self.rest[b.front] - b.middle).normalize_or(Vec3::Z)); let need = r + (stand(way, gaze) - calm).clamp(0.0, 0.22); // at rest nothing is lifted, so the eyes keep their own opening
                if far < need { self.now_at[*i] = b.middle + way * need; } }
        }
        // the neck twists along its length: nothing at its foot, all of it under the skull
        let pivot = Vec3::new(0.0, self.neck[1] + 1.0, -1.5); self.head = Mat4::from_translation(pivot) * Mat4::from_euler(glam::EulerRot::YXZ, turn, nod, tilt) * Mat4::from_translation(-pivot); let ease = |t: f32| { let t = t.clamp(0.0, 1.0); t * t * (3.0 - 2.0 * t) };
        for (p, r) in self.now_at.iter_mut().zip(&self.rest) { let k = ease((r.y - self.neck[0]) / (self.neck[1] + 2.5 - self.neck[0])).max(ease((r.z - 3.0) / 3.0) * ease((r.y - self.neck[1] + 1.5) / 1.5)); if k > 0.0 { *p = Quat::from_euler(glam::EulerRot::YXZ, turn * k, nod * k, tilt * k) * (*p - pivot) + pivot; } }
        let back = self.head.inverse(); let b = &mut self.brows; for (h, (at, hold)) in b.at.chunks_exact(3).zip(b.hold.chunks_exact(3)).enumerate() {
            let mut m = Vec3::ZERO; for (i, k) in at.iter().zip(hold) { let i = *i as usize; m += (back.transform_point3(self.now_at[i]) - self.rest[i]) * *k; } let m = m * 1000.0;
            for j in 2 + h * 6..8 + h * 6 { let r = b.rest[j]; b.now[j] = [(r[0] as f32 + m.x) as i16, (r[1] as f32 + m.y) as i16, (r[2] as f32 + m.z) as i16, r[3]]; }
        }
        self.normals.fill(Vec3::ZERO); for t in self.tri.chunks_exact(3) { let [a, b, c] = [0, 1, 2].map(|k| self.same[t[k] as usize] as usize); let n = (self.now_at[b] - self.now_at[a]).cross(self.now_at[c] - self.now_at[a]); self.normals[a] += n; self.normals[b] += n; self.normals[c] += n; }
        for n in self.normals.iter_mut() { *n = n.normalize_or_zero(); } for (o, i) in self.out.iter_mut().zip(&self.same) { let i = *i as usize; o.at = self.now_at[i].to_array(); o.normal = self.normals[i].to_array(); }
    }
    /// Where these points are on the canvas: x and y from 0 to 1, and whether each faces the viewer.
    pub fn find(&self, points: &[u16]) -> Vec<f32> {
        let (m, eye) = (self.lens(), self.stand()); points.iter().flat_map(|i| { let i = (*i as usize).min(self.now_at.len() - 1); let p = self.now_at[i]; let q = m.project_point3(p); let x = q.x * 0.5 + 0.5; [if self.side == 2 { 0.5 + x / 2.0 } else { x }, 0.5 - q.y * 0.5, Vec3::from(self.out[i].normal).dot((eye - p).normalize())] }).collect()
    }
    /// Centimetres across the height of the picture, at her face.
    pub fn tall(&self) -> f32 { 2.0 * (self.now.far - 8.0).max(4.0) * (FOV / 2.0).tan() }
    pub fn turned(&self) -> f32 { self.now.turn }

    fn draw(&self, p: &mut wgpu::RenderPass<'_>, plan: bool) {
        p.set_bind_group(0, &self.scenes[plan as usize].1, &[]); p.set_vertex_buffer(0, self.points.slice(..)); p.set_vertex_buffer(1, self.places.slice(..)); p.set_index_buffer(self.corners.slice(..), wgpu::IndexFormat::Uint16);
        for (pipe, want) in [(&self.solid, 1), (&self.front, 2), (&self.veil, 2), (&self.lashes, 3)] { p.set_pipeline(pipe); for g in self.groups.iter().filter(|g| g.show == want) { p.draw_indexed(g.corners[0]..g.corners[1], 0, 0..1); } }
        if !plan && self.curly { p.set_pipeline(&self.curls); for i in 0..4 { p.set_vertex_buffer(i, self.hair.slice(i as u64 * 8..)); } p.draw(0..4, 1..self.locks); if let Some(b) = &self.brow { for i in 0..4 { p.set_vertex_buffer(i, b.slice(i as u64 * 8..)); } p.draw(0..4, 1..self.brows.rest.len() as u32 - 4); } }
        if plan { p.set_pipeline(&self.wire); p.set_index_buffer(self.lines.slice(..), wgpu::IndexFormat::Uint16); for g in self.groups.iter().filter(|g| g.show > 0) { p.draw_indexed(g.lines[0]..g.lines[1], 0, 0..1); } }
    }
    pub fn frame(&mut self, seconds: f32) {
        let to = self.to; self.now.toward(&to, 1.0 - (-seconds.min(0.1) * 9.0).exp()); use wgpu::CurrentSurfaceTexture as T;
        let picture = match self.surface.get_current_texture() { T::Success(t) | T::Suboptimal(t) => t, T::Outdated | T::Lost => { self.surface.configure(&self.device, &self.config); return; } _ => return };
        self.queue.write_buffer(&self.points, 0, cast_slice(&self.out)); if let Some(b) = &self.brow { self.queue.write_buffer(b, 0, cast_slice(&self.brows.now)); } let sun = Vec3::new(0.42, 0.62, 0.95).normalize(); let view = self.lens().to_cols_array_2d(); let eye = self.stand().extend(1.0).to_array();
        for (i, (b, _)) in self.scenes.iter().enumerate() { self.queue.write_buffer(b, 0, bytes_of(&Scene { view, head: self.head.to_cols_array_2d(), eye, sun: sun.extend(0.0).to_array(), how: [i as f32, 0.0, 1.0, 0.0] })); }
        let screen = picture.texture.create_view(&Default::default()); let mut e = self.device.create_command_encoder(&Default::default()); let (w, h) = (self.config.width as f32, self.config.height as f32);
        {
            let mut p = e.begin_render_pass(&wgpu::RenderPassDescriptor { color_attachments: &[Some(wgpu::RenderPassColorAttachment { view: &self.color, depth_slice: None, resolve_target: Some(&screen), ops: wgpu::Operations { load: wgpu::LoadOp::Clear(wgpu::Color { r: 0.043, g: 0.106, b: 0.157, a: 1.0 }), store: wgpu::StoreOp::Discard } })], depth_stencil_attachment: Some(wgpu::RenderPassDepthStencilAttachment { view: &self.depth, depth_ops: Some(wgpu::Operations { load: wgpu::LoadOp::Clear(1.0), store: wgpu::StoreOp::Discard }), stencil_ops: None }), ..Default::default() });
            if self.side == 2 { p.set_viewport(0.0, 0.0, w / 2.0, h, 0.0, 1.0); self.draw(&mut p, false); p.set_viewport(w / 2.0, 0.0, w / 2.0, h, 0.0, 1.0); self.draw(&mut p, true); } else { self.draw(&mut p, self.side == 1); }
        }
        self.queue.submit([e.finish()]); self.queue.present(picture);
    }
}
