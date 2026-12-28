# Robô da página 404: sentado no corredor, com a mola do pescoço à mostra e a própria cabeça entre as pernas.
# Não roda sozinho: corredor.py o carrega quando a câmera é "robo" e empresta box, tube, mat, M e col.
import bmesh
from mathutils import Matrix, Euler

RX, RY = .30, 3.0          # onde ele está sentado no corredor
rad = math.radians

def verniz(m, peso=.7, rug=.08):
    b = m.node_tree.nodes['Principled BSDF']; b.inputs['Coat Weight'].default_value = peso; b.inputs['Coat Roughness'].default_value = rug; return m
K = dict(
    casca=verniz(mat('casca', '#e4ebf2', .38)), junta=mat('junta', '#142a52', .55), manga=mat('manga', '#7388a8', .46, .15), sola=mat('sola', '#10234a', .7),
    aco=mat('aco', '#b4c1d1', .22, 1.), vidro=verniz(mat('vidro', '#030813', .12), 1., .03), painel=mat('painel', '#0a1730', .5, .2), baia=mat('baia', '#34558a', .34, .55),
    cobre=mat('cobre', '#c98352', .3, 1.), terra=mat('terra', '#793a35', .5), papel=mat('papel', '#dfe7ef', .85), tinta=mat('tinta', '#8a9cb6', .9), trinca=mat('trinca', '#9db4d0', .3), lampada=verniz(mat('lampada', '#0f6f6b', .3)), curativo=mat('curativo', '#c49a83', .75), gaze=mat('gaze', '#e7d3c6', .9),
)
def no(nome, pai=None, loc=(0, 0, 0), rot=(0, 0, 0)):
    o = bpy.data.objects.new(nome, None); o.location = loc; o.rotation_euler = [rad(a) for a in rot]; col.objects.link(o); o.parent = pai; return o
def peca(nome, bm, m, pai=None, loc=(0, 0, 0), rot=(0, 0, 0), chanfro=0., seg=3, liso=True):
    me = bpy.data.meshes.new(nome); bm.to_mesh(me); bm.free(); me.materials.append(m); me.polygons.foreach_set('use_smooth', [liso] * len(me.polygons))
    o = bpy.data.objects.new(nome, me); col.objects.link(o); o.parent = pai; o.location = loc; o.rotation_euler = [rad(a) for a in rot]
    if chanfro:
        b = o.modifiers.new('c', 'BEVEL'); b.width = chanfro; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = rad(35)
        o.modifiers.new('n', 'WEIGHTED_NORMAL').keep_sharp = False
    return o
def caixa(nome, dim, m, raio, **k):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.); bmesh.ops.scale(bm, vec=dim, verts=bm.verts); return peca(nome, bm, m, chanfro=raio, seg=k.pop('seg', 9), **k)
def bola(nome, r, m, escala=(1, 1, 1), **k):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=40, v_segments=24, radius=r); bmesh.ops.scale(bm, vec=escala, verts=bm.verts); return peca(nome, bm, m, **k)
def tambor(nome, r, h, m, r2=None, lados=56, chanfro=.003, **k):   # cilindro no eixo Z
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=lados, radius1=r, radius2=r if r2 is None else r2, depth=h); return peca(nome, bm, m, chanfro=chanfro, **k)
def placa(nome, w, h, t, canto, m, chanfro=.002, **k):             # retângulo de cantos redondos, frente para -Y
    bm = bmesh.new(); vs = []
    for cx, cz, a0 in ((w / 2 - canto, h / 2 - canto, 0), (-w / 2 + canto, h / 2 - canto, 90), (-w / 2 + canto, -h / 2 + canto, 180), (w / 2 - canto, -h / 2 + canto, 270)):
        for i in range(11): a = rad(a0 + 9 * i); vs.append(bm.verts.new((cx + canto * math.cos(a), -t / 2, cz + canto * math.sin(a))))
    f = bm.faces.new(vs); ex = bmesh.ops.extrude_face_region(bm, geom=[f]); bmesh.ops.translate(bm, vec=(0, t, 0), verts=[g for g in ex['geom'] if isinstance(g, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return peca(nome, bm, m, chanfro=chanfro, **k)
def curva(pts, n=300):
    P = [Vector(p) for p in pts]; P = [2 * P[0] - P[1]] + P + [2 * P[-1] - P[-2]]; out = []
    for i in range(1, len(P) - 2):
        for j in range(n):
            t = j / n; a, b, c_, d = P[i - 1], P[i], P[i + 1], P[i + 2]
            out.append(.5 * ((2 * b) + (c_ - a) * t + (2 * a - 5 * b + 4 * c_ - d) * t * t + (3 * b - a - 3 * c_ + d) * t ** 3))
    out.append(P[-2]); return out
def varredura(pts, raio, passo, lados=26):
    """Sólido ao longo de uma curva; raio(s, S) devolve o raio naquele comprimento."""
    C = curva(pts); S = [0.]
    for a, b in zip(C, C[1:]): S.append(S[-1] + (b - a).length)
    n = max(3, int(S[-1] / passo)); eixo = []; j = 0
    for i in range(n + 1):
        s = S[-1] * i / n
        while j < len(S) - 2 and S[j + 1] < s: j += 1
        f = (s - S[j]) / max(S[j + 1] - S[j], 1e-9); eixo.append((C[j].lerp(C[j + 1], f), s))
    bm = bmesh.new(); aneis = []; T = (eixo[1][0] - eixo[0][0]).normalized(); N = T.orthogonal().normalized()
    for i, (p, s) in enumerate(eixo):
        T2 = (eixo[min(i + 1, n)][0] - eixo[max(i - 1, 0)][0]).normalized(); N = (N - T2 * N.dot(T2)).normalized(); B = T2.cross(N); r = raio(s, S[-1])
        aneis.append([bm.verts.new(p + r * (math.cos(2 * math.pi * k / lados) * N + math.sin(2 * math.pi * k / lados) * B)) for k in range(lados)])
    for a, b in zip(aneis, aneis[1:]):
        for k in range(lados): bm.faces.new((a[k], a[(k + 1) % lados], b[(k + 1) % lados], b[k]))
    bm.faces.new(aneis[0][::-1]); bm.faces.new(aneis[-1]); return bm
def manga(nome, pts, r, m=None, gomo=.019, fundo=.17, **k):        # mangueira sanfonada
    return peca(nome, varredura(pts, lambda s, S: r * (1 - fundo * (.5 - .5 * math.cos(2 * math.pi * s / gomo)) ** .7), gomo / 9), m or K['manga'], **k)
def dedo(nome, pts, r, m, **k):                                    # tubo de pontas redondas
    return peca(nome, varredura(pts, lambda s, S: r * math.sqrt(max(1e-4, 1 - max(0, 1 - s / r, 1 - (S - s) / r) ** 2)), r / 6, 24), m, **k)
def fio(nome, pts, r, m, pai=None):
    return peca(nome, varredura(pts, lambda s, S: r, max(r, .002), 10), m, pai=pai)

robo = no('robo', None, (RX, RY, 0), (0, 0, -7))
# ---- tronco: um servidor de rack com casca esmaltada
tronco = no('tronco', robo, (0, .02, .015), (-7, 2.5, 0))
caixa('casca', (.44, .31, .50), K['casca'], .085, pai=tronco, loc=(0, 0, .27))
caixa('cinta', (.425, .30, .05), K['junta'], .02, pai=tronco, loc=(0, 0, .035), seg=4)
placa('moldura', .318, .196, .012, .022, K['junta'], pai=tronco, loc=(0, -.1535, .372)); placa('painel', .304, .182, .012, .016, K['painel'], pai=tronco, loc=(0, -.1565, .372))
for l in range(2):
    for c_ in range(5):
        x, z = -.1155 + c_ * .0578, .413 - l * .082
        if (l, c_) == (0, 3): continue                               # gaveta que saltou
        placa('gaveta', .049, .070, .010, .004, K['baia'], .0012, pai=tronco, loc=(x, -.1625, z)); placa('puxador', .030, .007, .006, .003, K['aco'], .0008, pai=tronco, loc=(x, -.169, z + .021))
        placa('led', .0075, .0075, .004, .0036, M['teal'] if (l * 5 + c_) % 3 else M['white'], .0004, pai=tronco, loc=(x + .014, -.1685, z - .024))
solta = no('solta', tronco, (.070, -.236, .398), (34, 14, 10)); placa('gaveta', .049, .070, .092, .004, K['baia'], .0012, pai=solta); placa('puxador', .030, .007, .006, .003, K['aco'], .0008, pai=solta, loc=(0, -.048, .021)); placa('led', .0075, .0075, .004, .0036, K['terra'], .0004, pai=solta, loc=(.014, -.0475, -.024))
for k in range(3): fio('fita', [(.050 + k * .006, -.158, .418), (.050 + k * .006, -.176, .434), (.056 + k * .006, -.196, .430), (.062 + k * .006, -.204, .412)], .0024, (K['terra'], M['cabT'], M['cabW'])[k], tronco)
for sx in (-1, 1):
    for dz in (.468, .276): tambor('parafuso', .0062, .006, K['aco'], pai=tronco, loc=(sx * .178, -.1545, dz), rot=(90, 0, 0), chanfro=.001, lados=20)
# ---- pescoço aberto
tambor('gola', .098, .040, K['junta'], .090, pai=tronco, loc=(0, 0, .532)); tambor('anel', .080, .020, K['aco'], pai=tronco, loc=(0, 0, .556)); tambor('fundo', .068, .004, K['painel'], pai=tronco, loc=(0, 0, .5665), chanfro=0)
MOLA = no('mola', tronco, (0, 0, .566))
eixo = curva([(0, 0, 0), (.003, 0, .08), (-.014, -.002, .165), (-.060, -.006, .245)], 200); voltas, NP = 7.5, 420; pts = []
for i in range(NP + 1):
    t = i / NP; j = min(int(t * (len(eixo) - 1)), len(eixo) - 2); d = (eixo[j + 1] - eixo[j]).normalized(); n1 = d.cross(Vector((0, 1, 0))).normalized(); n2 = d.cross(n1); a = 2 * math.pi * voltas * t; r = .041 * (1 - .14 * t)
    pts.append(eixo[j] + r * (math.cos(a) * n1 + math.sin(a) * n2))
cu = bpy.data.curves.new('espira', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = .0066; cu.bevel_resolution = 5; sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
for p, q in zip(sp.points, pts): p.co = (*q, 1)
sp.use_smooth = True; cu.materials.append(K['aco']); o = bpy.data.objects.new('espira', cu); col.objects.link(o); o.parent = MOLA
for i, (m, P) in enumerate((
    (M['cabT'], [(.030, -.020, 0), (.044, -.034, .052), (.076, -.040, .084), (.108, -.052, .072)]), (K['terra'], [(-.028, -.030, 0), (-.046, -.050, .048), (-.086, -.058, .062), (-.112, -.070, .030)]),
    (M['cabW'], [(.040, .010, 0), (.066, .004, .062), (.082, .010, .118), (.070, .012, .152)]), (M['cabN'], [(-.040, .014, 0), (-.074, .014, .054), (-.100, .010, .108), (-.128, .006, .120)]))):
    fio('condutor', P, .0066, m, MOLA); a, b = Vector(P[-2]), Vector(P[-1]); d = (b - a).normalized()
    for k in range(4): e = Vector((random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(-1, 1))) * .30; fio('cobre', [b - d * .003, b + (d + e * .5) * .009, b + (d + e) * .022], .0012, K['cobre'], MOLA)
# ---- ombros e braços
for s in (-1, 1):
    tambor('encaixe', .058, .030, K['junta'], pai=tronco, loc=(s * .226, -.01, .430), rot=(0, 90, 0)); bola('ombro', .062, K['casca'], pai=tronco, loc=(s * .255, -.01, .430))
manga('braço', [(-.262, .010, .425), (-.345, -.040, .345), (-.352, -.190, .215), (-.262, -.300, .185)], .037, pai=robo); manga('braço', [(.262, .015, .425), (.350, -.045, .330), (.352, -.200, .205), (.262, -.305, .180)], .037, pai=robo)
# ---- pernas em V, com as solas viradas para quem chega; a bota esquerda dele ficou pelo caminho
for s in (-1, 1): bola('quadril', .064, K['junta'], pai=robo, loc=(s * .150, -.115, .085))
manga('perna', [(-.150, -.130, .085), (-.215, -.290, .120), (-.300, -.450, .118), (-.352, -.590, .092)], .047, pai=robo); manga('perna', [(.150, -.130, .085), (.225, -.270, .088), (.310, -.400, .064), (.372, -.520, .058)], .047, pai=robo)
def bota(pai, loc, rot):
    b = no('bota', pai, loc, rot)                                    # origem no tornozelo; sola em -Y, bico em +Z
    tambor('cano', .060, .050, K['junta'], .064, pai=b, loc=(0, .010, 0), rot=(90, 0, 0)); caixa('corpo', (.158, .118, .245), K['casca'], .056, pai=b, loc=(0, -.062, .040)); placa('sola', .166, .254, .026, .072, K['sola'], .006, pai=b, loc=(0, -.128, .040))
    for i in range(7): placa('ranhura', .118 if 0 < i < 6 else .084, .013, .010, .005, K['junta'], .002, pai=b, loc=(0, -.1405, -.052 + i * .031))
    return b
bota(robo, (-.362, -.612, .092), (6, -7, -20)); tambor('punho', .054, .030, K['aco'], pai=robo, loc=(.377, -.530, .058), rot=(90, 0, 36))
for i, (m, d) in enumerate(((M['cabT'], (.030, .020)), (M['cabW'], (-.012, -.018)), (K['terra'], (.006, .004)))): fio('nervo', [(.375, -.525, .058), (.392, -.562, .058 + d[1]), (.402 + d[0], -.600, .030 + d[1] * .4), (.420 + d[0], -.640 - i * .012, .010)], .0055, m, robo)
bota(robo, (.505, -.250, .147), (90, 0, -34))
# ---- a cabeça, no chão entre as pernas, olhando para quem chegou
cab = no('cabeca', robo, (-.008, -.365, .172), (-9, -7, -5))
caixa('cranio', (.430, .285, .325), K['casca'], .095, pai=cab, seg=12); placa('vedacao', .366, .236, .022, .068, K['junta'], .004, pai=cab, loc=(0, -.1375, .002)); VID = placa('visor', .350, .220, .022, .060, K['vidro'], .005, pai=cab, loc=(0, -.1425, .002))
for s in (-1, 1): tambor('orelha', .056, .026, K['junta'], pai=cab, loc=(s * .222, 0, .004), rot=(0, 90, 0)); tambor('tampa', .040, .014, K['casca'], pai=cab, loc=(s * .240, 0, .004), rot=(0, 90, 0), chanfro=.005); tambor('pino', .010, .006, K['aco'], pai=cab, loc=(s * .248, 0, .004), rot=(0, 90, 0), chanfro=.001)
tambor('base', .024, .018, K['junta'], pai=cab, loc=(-.118, .01, .164)); fio('antena', [(-.118, .01, .168), (-.120, .01, .200), (-.128, .008, .222), (-.158, .002, .226), (-.196, -.004, .206)], .0046, K['aco'], cab); bola('ponta', .017, K['lampada'], pai=cab, loc=(-.203, -.005, .200))
for P in ([(.128, .070), (.140, .084), (.139, .096), (.147, .108)], [(.128, .070), (.147, .067), (.158, .074), (.174, .071)], [(.128, .070), (.133, .050), (.128, .032), (.134, .010), (.129, -.008)],
          [(.128, .070), (.108, .076), (.094, .071), (.070, .080), (.052, .078)], [(.128, .070), (.112, .056), (.106, .042), (.088, .030)], [(.128, .070), (.121, .088), (.110, .098), (.108, .109)],
          [(.147, .067), (.143, .054), (.131, .051)], [(.108, .076), (.108, .061), (.114, .058)], [(.121, .088), (.130, .086), (.138, .083)]):
    for a, b in zip(P, P[1:]): fio('trinca', [(a[0], -.1539, a[1]), ((a[0] + b[0]) / 2, -.1539, (a[1] + b[1]) / 2), (b[0], -.1539, b[1])], .00042, K['trinca'], cab)
bpy.context.view_layer.update(); cranio = next(o for o in bpy.data.objects if o.name.startswith('cranio')); dg = bpy.context.evaluated_depsgraph_get(); ce = cranio.evaluated_get(dg)
def adesivo(cx, cz, w, h, giro, m, alt):
    bm = bmesh.new(); nx, nz = 26, 10; g = {}; c0, s0 = math.cos(rad(giro)), math.sin(rad(giro))
    for i in range(nx + 1):
        for j in range(nz + 1):
            u = (i / nx - .5) * w; v = (j / nz - .5) * h; fora = max(0, abs(u) - (w - h) / 2); lim = math.sqrt(max(0, (h / 2) ** 2 - fora ** 2)); v = v / (h / 2) * lim
            ok, pt, nn, _ = ce.ray_cast(Vector((cx + u * c0 - v * s0, -.4, cz + u * s0 + v * c0)), Vector((0, 1, 0)))
            if ok: g[i, j] = bm.verts.new(pt + nn * alt)
    for i in range(nx):
        for j in range(nz):
            q = [g.get(k) for k in ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))]
            if all(q): bm.faces.new(q)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); peca('adesivo', bm, m, pai=cab).modifiers.new('e', 'SOLIDIFY').thickness = .0016
adesivo(.150, .134, .098, .030, -34, K['curativo'], .0018); adesivo(.150, .134, .030, .026, -34, K['gaze'], .0026)
# ---- mãos segurando a cabeça pelos lados
for s in (-1, 1):
    mao = no('mao', robo, (s * .243 - .006, -.330, .168), (0, 0, 0)); bola('palma', .044, K['junta'], (.62, 1.05, 1.05), pai=mao, loc=(s * .014, .012, .004))
    for dz in (.040, .002, -.036): dedo('dedo', [(s * .014, -.004, dz * .8), (s * .022, -.060, dz * 1.1), (s * .010, -.118, dz * 1.18), (-s * .022, -.150, dz * 1.2)], .0165, K['casca'], pai=mao); bola('unha', .0172, K['junta'], pai=mao, loc=(-s * .0225, -.1505, dz * 1.2))
    dedo('polegar', [(s * .010, .010, .036), (s * .004, -.018, .098), (-s * .022, -.050, .146)], .0165, K['casca'], pai=mao)
# ---- o que ele revirou: páginas, dois parafusos
def folha(x, y, giro, curl, z=.0015):
    bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=14, y_segments=18, size=.5)
    for v in bm.verts: v.co.x *= .210; v.co.y *= .297; u = v.co.y / .297 + .5; w = v.co.x / .21 + .5; v.co.z = curl[0] * max(0, u - .55) ** 2 + curl[1] * max(0, .5 - w) ** 2
    f = peca('folha', bm, K['papel'], loc=(x, y, z), rot=(0, 0, giro)); f.modifiers.new('e', 'SOLIDIFY').thickness = .0004
    h = lambda u, w: curl[0] * max(0, u - .55) ** 2 + curl[1] * max(0, .5 - w) ** 2
    for i in range(11):
        u = .90 - i * .068; larg = .30 if i == 0 else (.74 if i % 4 else .52); bm = bmesh.new(); n = 12; ant = None
        for k in range(n + 1):
            w = .13 + larg * k / n; a = bm.verts.new(((w - .5) * .21, (u - .5) * .297 - (.0045 if i == 0 else .0016), h(u, w) + .0007)); b = bm.verts.new(((w - .5) * .21, (u - .5) * .297 + (.0045 if i == 0 else .0016), h(u, w) + .0007))
            if ant: bm.faces.new((ant[0], a, b, ant[1]))
            ant = (a, b)
        peca('linha', bm, K['tinta'], loc=(x, y, z), rot=(0, 0, giro))
for f in ((-.245, 2.62, 24, (.10, .0)), (-.52, 3.02, -38, (.0, .12)), (-.12, 3.42, 71, (.14, 0)), (.70, 2.74, -12, (0, .10)), (.02, 3.95, 15, (.10, .06)), (-.42, 4.3, -60, (.12, 0)), (.44, 4.6, 40, (0, .12)), (-.46, 2.30, 58, (.08, 0))): folha(*f)
for x, y, g in ((-.12, 2.38, 30), (.06, 2.46, 115)):
    p = no('solto', None, (x, y, .0062), (0, 84, g)); tambor('cabeça', .0078, .006, K['aco'], pai=p, lados=6, chanfro=.0008); tambor('rosca', .0038, .026, K['aco'], pai=p, loc=(0, 0, .015), chanfro=.0004, lados=20)

# ---- luz e câmera da 404: corredor na penumbra e uma única luminária acesa em cima dele
def quadro(o_co, pontos):
    from bpy_extras.object_utils import world_to_camera_view as w2c
    bpy.context.view_layer.update(); return [(round(v.x * 100, 3), round((1 - v.y) * 100, 3)) for v in (w2c(sc, o_co, p) for p in pontos)]
if camname == 'robo':
    for l, f in zip([o.data for o in col.objects if o.type == 'LIGHT'], (.05, .55, .05, .02, .02)): l.energy *= f
    M['lamp'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = .9
    M['teal'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 3.2
    w.node_tree.nodes['Background'].inputs[1].default_value = .13
    foco = area((RX - .05, RY - .55, 2.55), (rad(-6), 0, 0), .42, .42, 74, '#e9f2ff'); foco.data.spread = rad(58)
    area((RX - .95, RY - 1.5, 1.05), (rad(72), 0, rad(-36)), .7, .7, 4, '#cfe0ff'); area((RX, RY + 1.7, 1.25), (rad(-86), 0, 0), 1.2, 1.3, 26, '#dcebff')
    cam.dof.use_dof = True; cam.dof.aperture_fstop = 2.0; cam.dof.focus_distance = 2.12
    # Quadro de 2,5:1 com o robô a 70% da largura. A página corta os lados conforme a tela, sempre com ele à vista.
    co.location = (RX - .10, RY - 2.52, .66); co.rotation_euler = (rad(90), 0, 0); cam.lens = 32 * 16 / 9 / (W / H); cam.shift_x = -.185; cam.shift_y = -.036 * 2.5 / (W / H)
    sc.render.resolution_x, sc.render.resolution_y = W, H
    molas = [o for o in col.objects if o.parent == MOLA]
    if mode in ('base', 'clarao'):                                   # sem a mola, que a página balança por cima
        for o in molas: o.visible_camera = False
    if mode == 'mola':                                             # só a mola e os fios, com transparência
        for o in col.objects: o.is_holdout = o not in molas and o.type not in ('EMPTY', 'LIGHT', 'CAMERA')
        sc.render.film_transparent = True
    elif mode == 'clarao':                                           # só a luz da faísca, para somar por cima
        for l in bpy.data.lights: l.energy = 0
        for m in ('lamp', 'teal', 'white'): M[m].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 0
        w.node_tree.nodes['Background'].inputs[1].default_value = 0
        pl = bpy.data.lights.new('faisca', 'POINT'); pl.energy = 16; pl.shadow_soft_size = .02; pl.color = srgb('#ffcf96')[:3]; po = bpy.data.objects.new('faisca', pl); col.objects.link(po)
        bpy.context.view_layer.update(); po.location = MOLA.matrix_world @ Vector((.02, -.07, .10))
    if os.environ.get('RECORTE'):                                    # x0,x1,y0,y1 em fração do quadro, y de cima para baixo
        x0, x1, y0, y1 = map(float, os.environ['RECORTE'].split(',')); r = sc.render; r.use_border = r.use_crop_to_border = True; r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = x0, x1, 1 - y1, 1 - y0
    vx = VID.matrix_world; print('VISOR', quadro(co, [vx @ Vector((x, -.0112, z)) for x, z in ((-.175, .110), (.175, .110), (.175, -.110), (-.175, -.110))]))
    print('PESCOCO', quadro(co, [MOLA.matrix_world @ Vector(q) for q in ((0, 0, 0), (-.060, 0, .245))]))
