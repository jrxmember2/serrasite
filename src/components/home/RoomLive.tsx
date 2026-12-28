'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { BackSide, Color, Matrix4, NoColorSpace, PerspectiveCamera, Texture } from 'three';
import { corridor, posterCamera, scene } from './scene';

type Props = { onReady: () => void; onFail: () => void };
type Maps = { room: Texture; plan: Texture };

/* A sala ao vivo: um corredor de verdade (caixa em metros) com o render projetado a partir da câmera
   original. Parada, é idêntica à imagem; ao rolar, a câmera anda e a perspectiva se comporta como tal.
   O desenho técnico é a segunda textura, revelada na linha onde o capítulo seguinte começa. */
const shader = {
  vertexShader: `
    uniform mat4 uPoster;
    varying vec4 vPoster;
    void main() {
      vec4 world = modelMatrix * vec4(position, 1.0);
      vPoster = uPoster * world;
      gl_Position = projectionMatrix * viewMatrix * world;
    }`,
  fragmentShader: `
    uniform sampler2D uRoom;
    uniform sampler2D uPlan;
    uniform float uWipe;
    uniform float uEdge;
    uniform vec3 uSignal;
    varying vec4 vPoster;
    void main() {
      vec2 uv = vPoster.xy / vPoster.w * 0.5 + 0.5;
      vec3 color = mix(texture2D(uRoom, uv).rgb, texture2D(uPlan, uv).rgb, step(gl_FragCoord.y, uWipe));
      color = mix(color, uSignal, step(abs(gl_FragCoord.y - uWipe), uEdge) * step(1.0, uWipe));
      gl_FragColor = vec4(color, 1.0);
    }`,
};

/** Decodifica fora da thread principal: pelo TextureLoader, só isto travava a página por mais de um segundo. */
async function loadMap(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  const bitmap = await createImageBitmap(await response.blob(), { imageOrientation: 'flipY', colorSpaceConversion: 'none' });
  const texture = new Texture(bitmap);
  // Os pixels passam direto, sem conversão de cor, para a cena bater com a imagem estática.
  texture.colorSpace = NoColorSpace;
  texture.anisotropy = 4;
  texture.flipY = false;
  texture.needsUpdate = true;
  return texture;
}

const nextFrame = () => new Promise(requestAnimationFrame);

/** Carrega o mesmo arquivo que a imagem da página já baixou e envia uma textura por quadro à placa de vídeo. */
function useMaps(onFail: () => void) {
  const gl = useThree((state) => state.gl);
  const [maps, setMaps] = useState<Maps>();
  useEffect(() => {
    const abort = new AbortController();
    const loaded: Texture[] = [];
    (async () => {
      const poster = document.querySelector<HTMLImageElement>('[data-room-poster] img')?.currentSrc;
      const width = poster?.match(/corredor-(\d+)\./)?.[1] ?? '1920';
      const urls = [`/media/sala/corredor-${width}.${poster?.endsWith('.avif') ? 'avif' : 'webp'}`, `/media/sala/projeto-${width}.webp`];
      for (const url of urls) {
        const texture = await loadMap(url, abort.signal);
        loaded.push(texture);
        await nextFrame();
        if (abort.signal.aborted) return;
        gl.initTexture(texture);
      }
      await nextFrame();
      if (!abort.signal.aborted) setMaps({ room: loaded[0], plan: loaded[1] });
    })().catch(() => abort.signal.aborted || onFail());
    return () => {
      abort.abort();
      for (const texture of loaded) {
        texture.dispose();
        (texture.image as ImageBitmap).close();
      }
    };
  }, [gl, onFail]);
  return maps;
}

const degrees = (radians: number) => (radians * 180) / Math.PI;
const verticalFov = 2 * Math.atan(posterCamera.halfWidth / posterCamera.aspect);

function Scene({ onReady, onFail }: Props) {
  const maps = useMaps(onFail);
  return maps ? <Corridor {...maps} onReady={onReady} /> : null;
}

function Corridor({ room, plan, onReady }: Maps & Pick<Props, 'onReady'>) {
  const { gl, size, invalidate } = useThree();
  const camera = useThree((state) => state.camera) as PerspectiveCamera;
  const pointer = useRef({ x: 0, y: 0 });
  const rest = useRef({ x: 0, y: 0, z: 0, entered: 0, since: 0 });

  const uniforms = useMemo(() => {
    const poster = new PerspectiveCamera(degrees(verticalFov), posterCamera.aspect, 0.05, 30);
    poster.position.set(0, posterCamera.height, 0);
    poster.updateMatrixWorld();
    return {
      uRoom: { value: room },
      uPlan: { value: plan },
      uPoster: { value: new Matrix4().multiplyMatrices(poster.projectionMatrix, poster.matrixWorldInverse) },
      uWipe: { value: 0 },
      uEdge: { value: 1 },
      uSignal: { value: new Color().setStyle('#00b8ac', NoColorSpace) },
    };
  }, [room, plan]);

  // Mesmo recorte do object-fit: cover da imagem.
  useEffect(() => {
    const aspect = size.width / size.height;
    camera.fov = degrees(aspect > posterCamera.aspect ? 2 * Math.atan(posterCamera.halfWidth / aspect) : verticalFov);
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, size, invalidate]);

  useEffect(() => {
    scene.redraw = invalidate;
    const move = (event: PointerEvent) => {
      pointer.current = { x: event.clientX / innerWidth - 0.5, y: event.clientY / innerHeight - 0.5 };
      invalidate();
    };
    const scroll = () => invalidate();
    addEventListener('pointermove', move, { passive: true });
    addEventListener('scroll', scroll, { passive: true });
    const frame = requestAnimationFrame(() => {
      invalidate();
      onReady();
    });
    return () => {
      scene.redraw = undefined;
      cancelAnimationFrame(frame);
      removeEventListener('pointermove', move);
      removeEventListener('scroll', scroll);
    };
  }, [invalidate, onReady]);

  useFrame((state, delta) => {
    const step = 1 - Math.exp(-Math.min(delta, 0.05) * 5);
    const now = rest.current;
    // Durante a troca (0,7 s) a câmera fica exatamente onde a imagem foi feita; só depois ganha vida.
    now.since += Math.min(delta, 0.05);
    if (now.since > 0.9) now.entered += (1 - now.entered) * step * 0.6;
    const target = {
      x: pointer.current.x * 0.12 * now.entered,
      y: -pointer.current.y * 0.07 * now.entered,
      z: 0.3 * now.entered + scene.push * 1.15,
    };
    now.x += (target.x - now.x) * step;
    now.y += (target.y - now.y) * step;
    now.z += (target.z - now.z) * Math.min(1, step * 2.4);
    camera.position.set(now.x, posterCamera.height + now.y, -now.z);

    const canvas = gl.domElement.getBoundingClientRect();
    const project = document.querySelector('.project')?.getBoundingClientRect();
    const ratio = gl.getPixelRatio();
    uniforms.uWipe.value = project ? Math.max(0, Math.min(canvas.height + 4, canvas.bottom - project.top)) * ratio : 0;
    uniforms.uEdge.value = ratio;

    const moving = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) + Math.abs(target.z - now.z) + (1 - now.entered);
    if (moving > 0.002) state.invalidate();
  });

  return (
    <mesh position={[0, corridor.ceiling / 2, -(corridor.end - 1) / 2]}>
      <boxGeometry args={[corridor.width, corridor.ceiling, corridor.end + 1]} />
      <shaderMaterial args={[{ ...shader, uniforms, side: BackSide }]} />
    </mesh>
  );
}

/** Qualquer falha de WebGL ou de textura devolve a página à imagem estática. */
class Guard extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function RoomLive({ onReady, onFail }: Props) {
  return (
    <Guard onFail={onFail}>
      <Canvas
        flat
        linear
        frameloop="demand"
        dpr={[1, 1.5]}
        // Sem rotação explícita o R3F apontaria a câmera para a origem, ou seja, para o piso.
        camera={{ position: [0, posterCamera.height, 0], rotation: [0, 0, 0], near: 0.05, far: 30 }}
        gl={{ antialias: false, alpha: false, stencil: false, powerPreference: 'default' }}
        onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', onFail, { once: true })}
      >
        <Scene onReady={onReady} onFail={onFail} />
      </Canvas>
    </Guard>
  );
}
