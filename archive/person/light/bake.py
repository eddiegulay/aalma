"""Save the simulated light into the skin and the top.  python3 bake.py <person> <skin> <size> <samples> <hair>"""
import sys; A = sys.argv[:]; sys.argv = ['scene.py', A[1], A[2], 'work/none.png', '18', '64', '64', '1', A[5]]
src = open('person/light/scene.py').read(); src = src.replace("bpy.ops.render.render(write_still=True); print('drawn', round(time.time() - t0), 's')", ""); exec(src)
N_, spp = int(A[3]), int(A[4]); S.render.engine = 'CYCLES'; S.cycles.samples = spp; S.cycles.use_adaptive_sampling = False; S.cycles.use_denoising = False; S.render.bake.use_pass_direct = True; S.render.bake.use_pass_indirect = True; S.render.bake.use_pass_color = False; S.render.bake.margin = 12; S.render.film_transparent = False
for o, nm in ((face, 'face'), (back, 'back')):
    t0 = time.time()
    if nm == 'back': l = o.data.uv_layers[0]; q = np.empty(len(l.data) * 2, np.float32); l.data.foreach_get('uv', q); q[0::2] -= 1; l.data.foreach_set('uv', q)
    im = bpy.data.images.new('light_' + nm, N_, N_, float_buffer=True); im.colorspace_settings.name = 'Linear Rec.709'; nt = o.data.materials[0].node_tree; n = nt.nodes.new('ShaderNodeTexImage'); n.image = im; [setattr(x, 'select', False) for x in nt.nodes]; n.select = True; nt.nodes.active = n
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.bake(type='DIFFUSE'); px = np.empty(N_ * N_ * 4, np.float32); im.pixels.foreach_get(px); np.save(f'work/{A[1]}_{nm}.npy', px.reshape(N_, N_, 4)[..., :3].astype(np.float16)); print('baked', nm, round(time.time() - t0), 's', px.reshape(-1, 4)[:, :3].mean(0))
