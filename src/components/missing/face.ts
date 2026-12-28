/* O visor do robô é um painel de LEDs de 27 por 15. Cada expressão é um desenho em texto: # acende o ponto. */
export const led = { cols: 27, rows: 15 };

const eyes = {
  open: ['.####.', '######', '######', '######', '######', '.####.'],
  shut: ['......', '......', '......', '######', '......', '......'],
  glad: ['......', '..##..', '.####.', '##..##', '#....#', '......'],
  dead: ['#....#', '.#..#.', '..##..', '..##..', '.#..#.', '#....#'],
};
const mouths = {
  zigzag: ['.#...#...#.', '#.#.#.#.#.#', '...#...#...'],
  smile: ['#.........#', '.##.....##.', '...#####...'],
  flat: ['...........', '.#########.', '...........'],
  sad: ['...#####...', '.##.....##.', '#.........#'],
};
const four = ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'];
const zero = ['.###.', '#...#', '#..##', '#.#.#', '##..#', '#...#', '.###.'];

export type Face = { eye: keyof typeof eyes; mouth: keyof typeof mouths; dx?: number; dy?: number };

/** Um traço de comprimento quase zero com ponta redonda desenha um ponto: o visor inteiro cabe num único <path>. */
const stamp = (sprite: string[], x: number, y: number) =>
  sprite.map((line, row) => [...line].map((dot, col) => (dot === '#' ? `M${x + col + 0.5} ${y + row + 0.5}h.01` : '')).join('')).join('');

export const code404 = [four, zero, four].map((glyph, i) => stamp(glyph, 4 + i * 7, 4)).join('');

/** O olho da direita fica embaixo da trinca e não volta mais. */
export const drawFace = ({ eye, mouth, dx = 0, dy = 0 }: Face) => stamp(eyes[eye], 4 + dx, 2 + dy) + stamp(eyes.dead, 17, 2) + stamp(mouths[mouth], 8, 10);
