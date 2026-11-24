/** Projects: drifting network nodes with data packets and detect-and-contain alerts. */
export function createNetworkScene() {
  const AZ = "77,163,255";
  const IC = "165,219,255";
  const TH = "255,107,87";
  let nodes = [];
  let packets = [];
  let rings = [];
  let nextAlert = 1.5;

  const linked = (a, b, W) => {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const D = Math.min(190, Math.max(120, W / 7));
    return dx * dx + dy * dy < D * D;
  };

  function setup(W, H) {
    const n = Math.round(Math.min(90, Math.max(28, (W * H) / 17000)));
    nodes = Array.from({ length: n }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.5) * 14,
      r: 1.6 + Math.random() * 2.2,
      t: 0,
    }));
    packets = [];
    rings = [];
  }

  function frame(ctx, W, H, dt) {
    ctx.clearRect(0, 0, W, H);
    for (const a of nodes) {
      a.x += a.vx * dt;
      a.y += a.vy * dt;
      if (a.x < -20) a.x = W + 20;
      if (a.x > W + 20) a.x = -20;
      if (a.y < -20) a.y = H + 20;
      if (a.y > H + 20) a.y = -20;
      if (a.t > 0) a.t = Math.max(0, a.t - dt * 0.22);
    }

    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        if (!linked(a, b, W)) continue;
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        const alpha = Math.max(0, 1 - d / 190) * 0.55 + 0.1;
        ctx.strokeStyle = `rgba(${a.t > 0 || b.t > 0 ? TH : AZ},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        if (packets.length < 70 && Math.random() < dt * 0.05) {
          packets.push({
            a,
            b,
            p: 0,
            s: 0.35 + Math.random() * 0.5,
            hot: a.t > 0 || b.t > 0,
          });
        }
      }
    }

    for (let i = packets.length - 1; i >= 0; i--) {
      const k = packets[i];
      k.p += k.s * dt;
      if (k.p >= 1 || !linked(k.a, k.b, W)) {
        packets.splice(i, 1);
        continue;
      }
      const x = k.a.x + (k.b.x - k.a.x) * k.p;
      const y = k.a.y + (k.b.y - k.a.y) * k.p;
      ctx.fillStyle = `rgba(${k.hot ? TH : IC},.95)`;
      ctx.shadowColor = `rgba(${k.hot ? TH : AZ},1)`;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(x, y, 2.2, 0, 6.283);
      ctx.fill();
    }

    ctx.shadowBlur = 0;
    for (const a of nodes) {
      const hot = a.t > 0;
      ctx.fillStyle = `rgba(${hot ? TH : IC},${hot ? 1 : 0.85})`;
      ctx.shadowColor = `rgba(${hot ? TH : AZ},1)`;
      ctx.shadowBlur = hot ? 18 : 8;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r + (hot ? 1.5 : 0), 0, 6.283);
      ctx.fill();
    }
    ctx.shadowBlur = 0;

    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i];
      r.p += dt * 0.55;
      if (r.p >= 1) {
        rings.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = `rgba(${r.c},${((1 - r.p) * 0.9).toFixed(3)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(r.x, r.y, 8 + r.p * 70, 0, 6.283);
      ctx.stroke();
    }

    nextAlert -= dt;
    if (nextAlert <= 0 && nodes.length) {
      const n = nodes[Math.floor(Math.random() * nodes.length)];
      n.t = 3.2;
      rings.push({ x: n.x, y: n.y, p: 0, c: TH });
      setTimeout(() => rings.push({ x: n.x, y: n.y, p: 0, c: AZ }), 2600);
      nextAlert = 2.2 + Math.random() * 2.2;
    }
  }

  return { setup, frame };
}
