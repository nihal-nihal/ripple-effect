document.body.style.background = "#071917";
const waves = [{ x: 180, y: 200, t: 0 }];
let lastX = 0,
  lastY = 0;
run(
  380,
  430,
  (dt) => {
    for (const w of waves) w.t += dt;
    while (waves[0]?.t > 2.4) waves.shift();
    for (let row = 0; row < 30; row++)
      for (let col = 0; col < 25; col++) {
        let x = 19 + 14 * col + (row % 2) * 7,
          y = 14 + 14 * row,
          v = 0;
        for (const w of waves) {
          const d = hypot(w.x - x, w.y - y) - w.t * 280;
          v +=
            (exp((-d * d) / 680) + 0.43 * exp(-((d + 53) ** 2) / 320)) *
            exp(-w.t * 0.67);
        }
        v = min(1, v);
        c.save();
        c.translate(x, y);
        c.rotate(0.68 + v * 2);
        box(
          -1.4 - v,
          -3 - v * 4,
          2.8 + 2 * v,
          6 + 8 * v,
          3,
          "hsl(" + (167 - 112 * v) + " 75% " + (17 + 69 * v) + "%)",
        );
        c.restore();
      }
  },
  (type, x, y) => {
    if (
      type === "start" ||
      (type === "move" && hypot(x - lastX, y - lastY) > 33)
    ) {
      waves.push({ x, y, t: 0 });
      lastX = x;
      lastY = y;
      if (waves.length > 9) waves.shift();
    }
  },
);
