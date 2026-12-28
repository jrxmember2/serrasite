# Corredor de data center da ilustração da home. Tudo é modelado aqui: sem foto, sem modelo de terceiros.
# uso: blender -b --factory-startup -P corredor.py -- <saida> <modo: beauty|lines|base|mola|clarao> <largura> <altura> <amostras> <camera: hero|rack|tall|robo>
import bpy, sys, math, os, random, time
from mathutils import Vector
out, mode, W, H, spp, camname = sys.argv[sys.argv.index('--') + 1:]
W, H, spp = int(W), int(H), int(spp)
import ctypes; ctypes.windll.kernel32.SetPriorityClass(ctypes.windll.kernel32.GetCurrentProcess(), 0x4000)
random.seed(42)
for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
sc = bpy.context.scene; col = sc.collection

def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) for x in c) + (1,)
def mat(name, color, rough=.5, metal=0., emit=None, power=0., spec=.5, bump=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree.nodes; b = n.get('Principled BSDF')
    b.inputs['Base Color'].default_value = srgb(color); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if 'Specular IOR Level' in b.inputs: b.inputs['Specular IOR Level'].default_value = spec
    if emit: b.inputs['Emission Color'].default_value = srgb(emit); b.inputs['Emission Strength'].default_value = power
    return m
M = dict(
    frame=mat('frame', '#142c55', .4, .5), door=mat('door', '#1b3868', .44, .5), dark=mat('dark', '#040a16', .8, 0),
    blade=mat('blade', '#2b4a7c', .36, .6), blade2=mat('blade2', '#3d5f93', .32, .65), handle=mat('handle', '#8fa3bd', .25, .9),
    tray=mat('tray', '#6d7f98', .35, .85), wall=mat('wall', '#c9d5e2', .7, 0), ceil=mat('ceil', '#0d1d38', .8, 0),
    floor=mat('floor', '#20385f', .16, .0, spec=.6), joint=mat('joint', '#0a1730', .6, 0), perf=mat('perf', '#0c1b36', .4, .5),
    lamp=mat('lamp', '#ffffff', .5, 0, '#dcecff', 9.), teal=mat('teal', '#00b8ac', .5, 0, '#12d6c4', 5.), white=mat('ledw', '#ffffff', .5, 0, '#cfe4ff', 4.),
    cabN=mat('cabN', '#17356b', .55, 0), cabT=mat('cabT', '#0f8f8a', .55, 0), cabW=mat('cabW', '#c4d2e4', .6, 0), glass=mat('glass', '#dbe8f5', .08, 0),
)
def box(name, size, loc, m, bevel=0.):
    x, y, z = [s / 2 for s in size]
    me = bpy.data.meshes.new(name)
    me.from_pydata([(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)], [], [(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])
    me.materials.append(m); o = bpy.data.objects.new(name, me); o.location = loc; col.objects.link(o)
    if bevel: b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 2
    return o
def tube(name, pts, r, m):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 2
    s = cu.splines.new('BEZIER'); s.bezier_points.add(len(pts) - 1)
    for p, q in zip(s.bezier_points, pts): p.co = q; p.handle_left_type = p.handle_right_type = 'AUTO'
    cu.materials.append(m); o = bpy.data.objects.new(name, cu); col.objects.link(o); return o

# medidas reais em metros: rack 0,60 x 2,10 (42U de 44,45 mm), corredor de 1,80
RW, RH, RD, AISLE, N, U = .60, 2.10, 1.0, 1.80, 18, .04445
WALLX = AISLE / 2; Y0 = -.2
def rack(side, i):
    y = Y0 + i * RW + RW / 2; s = side; fx = s * WALLX
    X = lambda d: fx + s * d   # d>0 entra no rack
    box('corpo', (.04, RW, RH), (X(RD * .9), y, RH / 2 + .06), M['dark'])
    for dy in (-RW / 2 + .02, RW / 2 - .02): box('montante', (.09, .038, RH), (X(.045), y + dy, RH / 2 + .06), M['frame'], .004)
    box('topo', (RD, RW, .05), (X(RD / 2), y, RH + .085), M['frame'], .004); box('rodape', (.10, RW, .10), (X(.05), y, .05), M['frame'], .004)
    z = .13; inner = RW - .10; k = 0
    while z < RH - .02:
        u = random.choice([1, 1, 1, 2, 2, 2, 3, 4]); h = u * U - .005
        if z + h > RH + .02: break
        kind = random.random(); depth = .075 if kind < .82 else .10
        m = M['blade'] if random.random() < .62 else M['blade2']
        if kind > .93: m = M['dark']
        box('lamina', (.03, inner, h), (X(depth), y, z + h / 2), m, .0022)
        if m is not M['dark']:
            for dy in (-inner / 2 + .018, inner / 2 - .018): box('puxador', (.022, .012, max(h * .62, .018)), (X(depth - .024), y + dy, z + h / 2), M['handle'], .002)
            if u >= 2:   # gavetas de disco
                n = 8 if u == 2 else 12
                for j in range(n):
                    yy = y - inner / 2 + .05 + (inner - .16) * (j + .5) / n
                    box('gaveta', (.012, (inner - .16) / n * .84, h * .74), (X(depth - .018), yy, z + h / 2), M['door'], .0015)
                    if random.random() < .26: box('led', (.004, .007, .004), (X(depth - .026), yy, z + h * .24), M['teal'] if random.random() < .8 else M['white'])
            else:
                box('fenda', (.006, inner * .52, h * .30), (X(depth - .016), y - .05, z + h / 2), M['dark'])
                for j in range(random.choice([1, 2, 2])): box('led', (.004, .008, .006), (X(depth - .017), y + inner / 2 - .06 - j * .017, z + h / 2), M['teal'] if j else M['white'])
        z += u * U; k += 1
    # régua de luz de estado no topo da porta
    box('estado', (.008, RW - .16, .012), (X(.006), y, RH + .085), M['teal'])
def fuse(objs, name):
    dg = bpy.context.evaluated_depsgraph_get(); vs, fs, mi, ms = [], [], [], []
    for o in objs:
        me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); mw = o.matrix_world; off = len(vs)
        m = me.materials[0]
        if m not in ms: ms.append(m)
        k = ms.index(m); vs += [tuple(mw @ v.co) for v in me.vertices]; fs += [tuple(off + i for i in p.vertices) for p in me.polygons]; mi += [k] * len(me.polygons)
    for o in objs: bpy.data.objects.remove(o, do_unlink=True)
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs)
    for m in ms: me.materials.append(m)
    me.polygons.foreach_set('material_index', mi); me.update(); return me
VAR = {}
for sd in (-1, 1):
    for v in range(6):
        antes = set(bpy.data.objects); random.seed(100 + v * 7 + sd); rack(sd, 0); bpy.context.view_layer.update()
        VAR[(sd, v)] = fuse([o for o in bpy.data.objects if o not in antes], f'rack{sd}{v}')
random.seed(9); ult = {-1: -1, 1: -1}
for i in range(N):
    for sd in (-1, 1):
        v = random.choice([x for x in range(6) if x != ult[sd]]); ult[sd] = v
        o = bpy.data.objects.new('rack', VAR[(sd, v)]); o.location = (0, i * RW, 0); col.objects.link(o)
L = Y0 + N * RW
# portas de contenção no fundo
box('fundo', (AISLE + .02, .05, 3.1), (0, L + 1.5, 1.55), M['wall'])
for s in (-1, 1):
    box('caixilho', (.06, .08, 2.3), (s * .86, L + .35, 1.15), M['frame'], .004); box('trilho', (.03, .06, 2.16), (s * .03, L + .35, 1.12), M['frame'], .003)
    box('barra', (.028, .05, .5), (s * .13, L + .30, 1.1), M['handle'], .006)
box('verga', (AISLE, .10, .16), (0, L + .35, 2.26), M['frame'], .004)
# teto do corredor contido: travessas e luminárias contínuas
box('laje', (AISLE + 3, L + 5, .06), (0, L / 2, 3.12), M['ceil'])
for s in (-1, 1): box('painel', (.05, L + 2.5, .86), (s * (WALLX + .02), L / 2 - .4, 2.63), M['door'], .004)
for i in range(N + 1): box('travessa', (AISLE + .02, .035, .05), (0, Y0 - .3 + i * RW, 2.86), M['frame'], .004)
for s in (-1, 1): box('luminaria', (.055, L + 1.6, .03), (s * .56, L / 2 - .3, 2.80), M['lamp'])
# leito de cabos central: longarinas, degraus e feixes
for s in (-1, 1): box('longarina', (.02, L + 2., .075), (s * .25, L / 2 - .4, 2.52), M['tray'], .003)
for i in range(int((L + 1.6) / .3)): box('degrau', (.50, .028, .02), (0, -1. + i * .3, 2.49), M['tray'], .002)
for i in range(22):
    x0 = -.21 + .42 * (i % 11) / 10; z0 = 2.525 + (.030 if i >= 11 else 0); m = M['cabT'] if i % 9 == 4 else (M['cabW'] if i % 7 == 3 else M['cabN'])
    tube('cabo', [(x0 + random.uniform(-.012, .012), -1.2 + (L + 1.8) * t / 9, z0 + random.uniform(0, .008)) for t in range(10)], .0135, m)
for i in range(1, N, 2):   # descidas de cabo para os racks
    for s in (-1, 1):
        y = Y0 + i * RW
        for c in range(4): tube('descida', [(s * .24, y - .10 + c * .03, 2.54), (s * .46, y - .06 + c * .024, 2.555 - c * .004), (s * .78, y + c * .024, 2.40), (s * (WALLX + .03), y + c * .03, 2.22)], .0085, M['cabW'] if c == 1 else (M['cabT'] if c == 3 and i % 4 == 1 else M['cabN']))
# piso elevado: placas de 60 cm com junta, e placas perfuradas no eixo
box('contrapiso', (AISLE + .2, L + 5, .02), (0, L / 2, -.03), M['joint'])
for i in range(-3, N + 5):
    for j, x in enumerate((-.6, 0, .6)):
        yy = Y0 + i * .6 + .3
        if yy < -.9: continue
        perf = j == 1 and i % 3 != 2
        box('placa', (.596, .596, .02), (x, yy, -.01), M['perf'] if perf else M['floor'], .002)
        if perf:
            for r in range(9): box('fenda', (.50, .018, .006), (x, yy - .24 + r * .06, .001), M['dark'])
# luz: além das luminárias, um preenchimento frio e baixo
def area(loc, rot, sx, sy, p, c):
    l = bpy.data.lights.new('a', 'AREA'); l.shape = 'RECTANGLE'; l.size = sx; l.size_y = sy; l.energy = p; l.color = srgb(c)[:3]
    o = bpy.data.objects.new('a', l); o.location = loc; o.rotation_euler = rot; col.objects.link(o); return o
area((0, L / 2, 2.78), (0, 0, 0), 1.2, L, 95, '#dcebff'); area((0, L + 1.1, 1.5), (math.radians(-90), 0, 0), 1.7, 2.6, 70, '#e6f2ff'); area((0, -1.2, 1.9), (math.radians(78), 0, 0), 2.2, 1.6, 26, '#bcd4f5')
for sd in (-1, 1): area((sd * .10, L / 2, 2.40), (0, math.radians(-62 * sd), 0), .5, L, 88, '#cfe3ff')
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = srgb('#0b1c38'); w.node_tree.nodes['Background'].inputs[1].default_value = .6
# câmera: perspectiva de um ponto, com o ponto de fuga no centro exato do quadro
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); col.objects.link(co); sc.camera = co; cam.clip_start = .02; cam.sensor_width = 36
if camname == 'rack': co.location = (-.22, 2.2, 1.30); co.rotation_euler = (math.radians(90), 0, math.radians(-52)); cam.lens = 30
elif camname == 'tall': co.location = (0, -.35, 1.42); co.rotation_euler = (math.radians(90), 0, 0); cam.lens = 24; cam.sensor_fit = 'VERTICAL'; cam.sensor_height = 36
elif camname == 'robo': exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'robo.py'), encoding='utf8').read(), 'robo.py', 'exec'))
else: co.location = (0, -.35, 1.42); co.rotation_euler = (math.radians(90), 0, 0); cam.lens = 22
sc.render.engine = 'CYCLES'; c = sc.cycles; c.device = 'CPU'; c.samples = spp; c.use_adaptive_sampling = True; c.adaptive_threshold = .03
c.max_bounces = 5; c.diffuse_bounces = 3; c.glossy_bounces = 3; c.transmission_bounces = 1; c.caustics_reflective = c.caustics_refractive = False; c.sample_clamp_indirect = 4
c.use_denoising = True; sc.render.threads_mode = 'FIXED'; sc.render.threads = 11
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = W, H, 100
sc.view_settings.exposure = .55; sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast' if 'AgX - Medium High Contrast' in [l.identifier for l in type(sc.view_settings).bl_rna.properties['look'].enum_items] else 'None'
if mode == 'lines':
    vl = sc.view_layers[0]; vl.use_pass_z = vl.use_pass_normal = vl.use_pass_material_index = vl.use_pass_position = True
    grp = dict(frame=1, door=2, dark=3, blade=4, blade2=5, handle=6, tray=7, wall=8, ceil=9, floor=10, joint=11, perf=12, lamp=13, ledt=14, ledw=15, cabN=16, cabT=17, cabW=18)
    for k, m in M.items(): m.pass_index = grp.get('ledt' if k == 'teal' else 'ledw' if k == 'white' else k, 20)
    c.samples = 1; c.use_denoising = False; c.use_adaptive_sampling = False; c.max_bounces = 0; c.pixel_filter_type = 'BOX'; c.filter_width = .01
    im = sc.render.image_settings
    if hasattr(im, 'media_type'): im.media_type = 'MULTI_LAYER_IMAGE'
    im.file_format = 'OPEN_EXR_MULTILAYER'; im.color_depth = '32'
else: sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_depth = '8'
sc.render.filepath = out; t = time.time(); print('OBJ', len(bpy.data.objects)); bpy.ops.render.render(write_still=True); print('T', round(time.time() - t, 1))
