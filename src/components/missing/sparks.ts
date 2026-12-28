type Spark = { x: number; y: number; vx: number; vy: number; age: number; life: number; size: number; floor: number };

const GRAVITY = 2.4;

/** Faíscas do pescoço aberto. As medidas são frações da altura do quadro, então servem a qualquer tela. */
export function burst(canvas: HTMLCanvasElement, origin: { x: number; y: number }, amount = 34) {
  const paint = canvas.getContext('2d');
  if (!paint) return () => {};
  const box = canvas.getBoundingClientRect();
  const unit = box.height;
  const scale = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(box.width * scale);
  canvas.height = Math.round(box.height * scale);
  paint.scale(scale, scale);
  paint.lineCap = 'round';
  paint.globalCompositeOperation = 'lighter';

  const start = { x: (origin.x * box.width) / unit, y: origin.y };
  const sparks: Spark[] = Array.from({ length: amount }, (_, i) => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.5;
    const speed = 0.35 + Math.random() * 0.85;
    // Duas descargas em sequência, como um fio encostando duas vezes.
    return { ...start, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, age: i % 3 ? 0 : -0.16, life: 0.45 + Math.random() * 0.6, size: 0.7 + Math.random() * 1.3, floor: 0.86 + Math.random() * 0.12 };
  });

  let last = performance.now();
  let frame = requestAnimationFrame(function draw(now) {
    const dt = Math.min((now - last) / 1000, 0.04);
    last = now;
    paint.clearRect(0, 0, box.width, box.height);
    let alive = false;
    for (const s of sparks) {
      s.age += dt;
      if (s.age > s.life) continue;
      alive = true;
      if (s.age < 0) continue;
      const from = { x: s.x, y: s.y };
      s.vy += GRAVITY * dt;
      s.vx *= 1 - 0.9 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      // Cada uma quica no piso na distância em que caiu.
      if (s.y > s.floor) {
        s.y = s.floor;
        s.vy *= -0.32;
        s.vx *= 0.6;
      }
      const heat = 1 - s.age / s.life;
      paint.strokeStyle = `rgb(255 ${Math.round(110 + 135 * heat)} ${Math.round(30 + 190 * heat * heat)} / ${Math.min(1, heat * 1.8)})`;
      paint.lineWidth = s.size;
      paint.beginPath();
      paint.moveTo((from.x - s.vx * 0.012) * unit, (from.y - s.vy * 0.012) * unit);
      paint.lineTo(s.x * unit, s.y * unit);
      paint.stroke();
    }
    if (alive) frame = requestAnimationFrame(draw);
    else paint.clearRect(0, 0, box.width, box.height);
  });
  return () => cancelAnimationFrame(frame);
}
