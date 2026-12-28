# Origem das imagens de `public/media/sala` e `public/media/robo`

Ilustração 3D própria, modelada por código. Não usa foto, modelo de terceiros nem gerador de imagem.

1. `corredor.py` monta o corredor no Blender 5.2 e gera o render ou as passadas para o desenho técnico:

   ```
   blender -b --factory-startup -P corredor.py -- sala.png beauty 2560 1440 96 hero
   blender -b --factory-startup -P corredor.py -- sala-vertical.png beauty 1080 1920 80 tall
   blender -b --factory-startup -P corredor.py -- rack.png beauty 960 1200 96 rack
   blender -b --factory-startup -P corredor.py -- passadas.exr lines 5120 2880 1 hero
   ```

2. `desenho.py` transforma as passadas (profundidade, normal, material) no desenho técnico. Precisa de `numpy` e `OpenImageIO`:

   ```
   python desenho.py passadas.exr desenho.png 2
   ```

3. O resultado é exportado para AVIF e WebP em 1280, 1920 e 2560 px (vertical em 720 e 1080 px).

Render e desenho saem da mesma câmera (lente de 22 mm, sensor de 36 mm, 1,42 m de altura). A cena ao vivo
repete esses números em `src/components/home/scene.ts`: se a câmera mudar aqui, mude lá também.

Quando houver foto real da sala, ela substitui os arquivos `corredor-*`. O desenho e a cena ao vivo
dependem do mesmo enquadramento, então troque os três juntos ou desligue a cena em `Room.tsx`.

## O robô da 404

`robo.py` monta o robô e a luz da cena. Quem roda é o `corredor.py`, com a câmera `robo`. A página usa três
camadas do mesmo quadro de 2,5:1:

```
blender -b --factory-startup -P corredor.py -- base.png base 3600 1440 64 robo
blender -b --factory-startup -P corredor.py -- clarao.png clarao 1800 720 64 robo
RECORTE=.64,.80,.24,.50 blender -b --factory-startup -P corredor.py -- mola.png mola 3600 1440 96 robo
```

- `base`: a sala com o robô, sem a mola. Vira `robo-*.avif` e `robo-*.webp` em 1800, 2700 e 3600 px.
- `clarao`: só a luz da faísca, somada por cima da base quando ele solta faísca (`clarao.webp`, 1350 px, com ganho de 2,6 na exportação).
- `mola`: a mola e os fios com transparência, no recorte indicado (`mola.webp`), para balançar.

O script imprime `VISOR` e `PESCOCO`, a posição dos cantos do visor e do pescoço em porcentagem do quadro. O
encaixe dos LEDs, da mola, das faíscas e da fala em `src/styles/missing.css` vem desses números: se a câmera ou a
pose mudar, atualize lá também.
