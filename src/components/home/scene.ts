/** Estado compartilhado entre a rolagem (GSAP) e a cena 3D. Fica fora do React para não renderizar a cada quadro. */
export const scene: { push: number; redraw?: () => void } = { push: 0 };

/* A câmera que gerou as imagens da sala. As duas versões (render e desenho) usam a mesma,
   por isso uma encaixa na outra; a cena ao vivo repete estes números. Medidas em metros. */
export const posterCamera = {
  height: 1.42,
  aspect: 16 / 9,
  halfWidth: 18 / 22, // sensor de 36 mm com lente de 22 mm
};
export const corridor = { width: 1.8, ceiling: 2.84, end: 11.3 };
