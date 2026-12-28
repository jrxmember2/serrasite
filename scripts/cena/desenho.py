# desenho técnico a partir das passadas (profundidade, normal, material). uso: python desenho.py entrada.exr saida.png fator
import OpenImageIO as oiio, numpy as np, sys
src, out, f = sys.argv[1], sys.argv[2], int(sys.argv[3])
i = oiio.ImageInput.open(src); ps, ch, k = [], [], 0
while i.seek_subimage(k, 0):
    sp = i.spec(); q = i.read_image(k, 0, 0, sp.nchannels, 'float'); ps.append(q.reshape(sp.height, sp.width, -1)); nm = sp.getattribute('name') or ''
    ch += [c if '.' in c and len(c) > 3 else f'{nm}.{c}' for c in sp.channelnames]; k += 1
i.close(); a = np.concatenate(ps, 2)
def g(*k):
    for n in ch:
        if all(x.lower() in n.lower() for x in k): return a[..., ch.index(n)]
    raise SystemExit(f'sem canal {k}: {ch}')
z = np.minimum(g('depth'), 40.)
nx, ny, nz = (g('normal', '.' + c) for c in 'xyz'); mi = g('index')
H, W = z.shape; iz = 1 / np.maximum(z, .05)
def nb(p, dy, dx): return np.roll(np.roll(p, dy, 0), dx, 1)
sil = np.zeros((H, W)); cr = np.zeros((H, W)); mt = np.zeros((H, W))
for dy, dx in ((0, 1), (1, 0)):
    # 1/z é linear no plano da imagem: a segunda diferença só acusa degrau de verdade
    d2 = np.abs(nb(iz, dy, dx) + nb(iz, -dy, -dx) - 2 * iz) * z
    sil = np.maximum(sil, (d2 > .012) * (iz >= np.maximum(nb(iz, dy, dx), nb(iz, -dy, -dx)) - 1e-6))
    dot = nx * nb(nx, dy, dx) + ny * nb(ny, dy, dx) + nz * nb(nz, dy, dx); cr = np.maximum(cr, dot < .86)
    mt = np.maximum(mt, np.abs(mi - nb(mi, dy, dx)) > .5)
fade = np.clip(1.12 - z / 13.5, .10, 1.)
ink = np.maximum.reduce([sil * .95, cr * .55, mt * .60]) * fade
ink[:2] = 0; ink[:, :2] = 0; ink[-2:] = 0; ink[:, -2:] = 0
teal = np.isin(np.round(mi), (14, 17)) * np.clip(1.25 - z / 14, .2, 1.)
def down(p): return p[:H // f * f, :W // f * f].reshape(H // f, f, W // f, f).mean((1, 3))
ink, teal = np.clip(down(ink) * (1.25 if f > 1 else 1), 0, 1), np.clip(down(teal), 0, 1)
bg, navy, tl = np.array([243, 246, 248.]), np.array([14, 42, 87.]), np.array([0, 160, 150.])
rgb = bg * (1 - ink[..., None]) + navy * ink[..., None]; rgb = rgb * (1 - teal[..., None] * .85) + tl * teal[..., None] * .85
o = np.clip(rgb, 0, 255).astype(np.uint8); w = oiio.ImageOutput.create(out); w.open(out, oiio.ImageSpec(o.shape[1], o.shape[0], 3, 'uint8')); w.write_image(o); w.close(); print('OK', o.shape, 'canais', len(ch))
