/** Contact: Riyadh at dusk with clouds, a passing plane and a lit skyline. */
export function createDuskScene() {
  var S = {
    stars: [],
    clouds: [],
    far: [],
    near: [],
    tw: 0,
    s: 1,
    fa: null,
    kc: null,
  };
  function row(W, minW, maxW, minH, maxH, gap, win) {
    var arr = [],
      x = -20,
      w,
      h,
      b,
      cols,
      rows,
      k;
    while (x < W + 20) {
      w = minW + Math.random() * (maxW - minW);
      h = minH + Math.random() * (maxH - minH);
      b = { x: x, w: w, h: h, cols: 0, rows: 0, lit: [] };
      if (win) {
        b.cols = Math.max(1, Math.floor((w - 6) / 8));
        b.rows = Math.max(1, Math.floor((h - 12) / 11));
        for (k = 0; k < b.cols * b.rows; k++) {
          var r = Math.random();
          b.lit.push(r < 0.42 ? 1 : r < 0.5 ? 2 : 0);
        }
      }
      arr.push(b);
      x += w + Math.random() * gap;
    }
    return arr;
  }
  function blob(ctx, x, y, r, a) {
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "rgba(150,175,225," + a + ")");
    g.addColorStop(1, "rgba(150,175,225,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 6.283);
    ctx.fill();
  }
  function beacon(ctx, x, y, t, ph) {
    var on = Math.sin(t * 2.4 + ph) > 0.55;
    ctx.fillStyle = "rgba(255,70,55," + (on ? 1 : 0.25) + ")";
    ctx.shadowColor = "rgba(255,70,55,1)";
    ctx.shadowBlur = on ? 14 : 2;
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, 6.283);
    ctx.fill();
    ctx.shadowBlur = 0;
  }
  return {
    setup: function (W, H) {
      var s = Math.min(1.25, Math.max(0.6, W / 1100)),
        i,
        k,
        n = Math.min(260, Math.round((W * H) / 7000)),
        mh = Math.min(H * 0.4, 320 * s);
      S.s = s;
      S.stars = [];
      for (i = 0; i < n; i++)
        S.stars.push({
          x: Math.random() * W,
          y: Math.random() * H * 0.6,
          r: 0.3 + Math.random() * 1.1,
          p: Math.random() * 6.28,
          v: 0.6 + Math.random() * 1.8,
        });
      S.clouds = [];
      for (i = 0; i < 7; i++) {
        var pc = 6 + Math.floor(Math.random() * 5),
          cw = (170 + Math.random() * 230) * s,
          puffs = [];
        for (k = 0; k < pc; k++)
          puffs.push({
            dx: (k / (pc - 1) - 0.5) * cw,
            dy: (Math.random() - 0.5) * 26 * s,
            r: (36 + Math.random() * 34) * s,
          });
        S.clouds.push({
          x: Math.random() * W,
          y: H * (0.08 + Math.random() * 0.42),
          v: (3 + Math.random() * 7) * (i % 2 ? 1 : 0.6),
          puffs: puffs,
          w: cw,
          a: 0.05 + Math.random() * 0.06,
        });
      }
      S.far = row(W, 26 * s, 60 * s, mh * 0.25, mh * 0.62, 6 * s, false);
      S.near = row(W, 24 * s, 56 * s, mh * 0.3, mh * 0.82, 10 * s, true);
      S.fa = { x: W * 0.2, w: 46 * s, h: Math.min(H * 0.5, mh * 1.12) };
      S.kc = { x: W * 0.74, w: 58 * s, h: Math.min(H * 0.55, mh * 1.3) };
    },
    frame: function (ctx, W, H, dt, t) {
      var i,
        k,
        b,
        c,
        p,
        s = S.s,
        g;
      g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#03060f");
      g.addColorStop(0.5, "#0a1531");
      g.addColorStop(0.82, "#1b2d56");
      g.addColorStop(1, "#4d5478");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      g = ctx.createRadialGradient(
        W * 0.5,
        H,
        0,
        W * 0.5,
        H,
        Math.max(W, H) * 0.7,
      );
      g.addColorStop(0, "rgba(255,150,80,.3)");
      g.addColorStop(1, "rgba(255,150,80,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      for (i = 0; i < S.stars.length; i++) {
        k = S.stars[i];
        ctx.fillStyle =
          "rgba(225,235,255," +
          (0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * k.v + k.p))).toFixed(3) +
          ")";
        ctx.fillRect(k.x, k.y, k.r, k.r);
      }
      /* moon */
      var mx = W * 0.86,
        my = Math.min(150 * s, H * 0.1) + 30;
      g = ctx.createRadialGradient(mx, my, 0, mx, my, 110 * s);
      g.addColorStop(0, "rgba(200,220,255,.35)");
      g.addColorStop(1, "rgba(200,220,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(mx, my, 110 * s, 0, 6.283);
      ctx.fill();
      ctx.fillStyle = "#e6edf9";
      ctx.beginPath();
      ctx.arc(mx, my, 17 * s, 0, 6.283);
      ctx.fill();
      ctx.fillStyle = "rgba(120,135,170,.28)";
      ctx.beginPath();
      ctx.arc(mx - 5 * s, my - 3 * s, 4 * s, 0, 6.283);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(mx + 5 * s, my + 5 * s, 3 * s, 0, 6.283);
      ctx.fill();
      /* clouds */
      for (i = 0; i < S.clouds.length; i++) {
        c = S.clouds[i];
        c.x += c.v * dt;
        if (c.x - c.w / 2 > W + 60) c.x = -c.w / 2 - 60;
        for (k = 0; k < c.puffs.length; k++) {
          p = c.puffs[k];
          blob(ctx, c.x + p.dx, c.y + p.dy, p.r, c.a);
        }
      }
      /* plane with strobe and beacon */
      var pp = ((t + 12) % 40) / 40,
        px = -30 + (W + 60) * pp,
        py = H * 0.14 + pp * H * 0.07;
      ctx.fillStyle = "rgba(230,235,245,.22)";
      ctx.fillRect(px - 7, py - 0.5, 14, 1);
      ctx.fillStyle = "rgba(255,70,55,.95)";
      ctx.shadowColor = "rgba(255,70,55,1)";
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(px - 7, py, 1.2, 0, 6.283);
      ctx.fill();
      if ((t * 1.1) % 1 < 0.1) {
        ctx.fillStyle = "#fff";
        ctx.shadowColor = "#fff";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(px + 7, py, 1.4, 0, 6.283);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      /* far skyline */
      ctx.fillStyle = "#0b1429";
      for (i = 0; i < S.far.length; i++) {
        b = S.far[i];
        ctx.fillRect(b.x, H - b.h, b.w, b.h);
      }
      /* window flicker */
      S.tw += dt;
      while (S.tw > 0.12) {
        S.tw -= 0.12;
        for (k = 0; k < 6 && S.near.length; k++) {
          b = S.near[Math.floor(Math.random() * S.near.length)];
          if (b.lit.length) {
            var wi = Math.floor(Math.random() * b.lit.length);
            b.lit[wi] = b.lit[wi] ? 0 : Math.random() < 0.8 ? 1 : 2;
          }
        }
      }
      /* near skyline with lit windows */
      ctx.fillStyle = "#04070e";
      for (i = 0; i < S.near.length; i++) {
        b = S.near[i];
        ctx.fillRect(b.x, H - b.h, b.w, b.h);
      }
      for (var pass = 1; pass <= 2; pass++) {
        ctx.fillStyle =
          pass === 1 ? "rgba(255,198,112,.85)" : "rgba(150,205,255,.8)";
        for (i = 0; i < S.near.length; i++) {
          b = S.near[i];
          for (k = 0; k < b.lit.length; k++)
            if (b.lit[k] === pass)
              ctx.fillRect(
                b.x + 4 + (k % b.cols) * 8,
                H - b.h + 7 + Math.floor(k / b.cols) * 11,
                4,
                6,
              );
        }
      }
      /* Faisaliyah-style tower: tapered shaft, glowing sphere, spire */
      var f = S.fa,
        top = H - f.h,
        cx = f.x + f.w / 2;
      ctx.fillStyle = "#04070e";
      ctx.beginPath();
      ctx.moveTo(f.x, H);
      ctx.lineTo(f.x + f.w, H);
      ctx.lineTo(f.x + f.w * 0.72, top + f.h * 0.12);
      ctx.lineTo(f.x + f.w * 0.28, top + f.h * 0.12);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, top + f.h * 0.1, f.w * 0.34, 0, 6.283);
      ctx.fill();
      g = ctx.createRadialGradient(
        cx,
        top + f.h * 0.1,
        0,
        cx,
        top + f.h * 0.1,
        f.w * 0.7,
      );
      g.addColorStop(0, "rgba(255,190,100,.55)");
      g.addColorStop(1, "rgba(255,190,100,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, top + f.h * 0.1, f.w * 0.7, 0, 6.283);
      ctx.fill();
      ctx.fillStyle = "#04070e";
      ctx.fillRect(cx - 1, top - f.h * 0.1, 2, f.h * 0.12);
      beacon(ctx, cx, top - f.h * 0.1, t, 0);
      /* Kingdom Centre-style tower with the arch cut-out */
      var q = S.kc,
        qt = H - q.h,
        ch = q.h * 0.16;
      ctx.fillStyle = "#04070e";
      ctx.beginPath();
      ctx.moveTo(q.x, H);
      ctx.lineTo(q.x, qt);
      ctx.lineTo(q.x + q.w * 0.22, qt);
      ctx.quadraticCurveTo(q.x + q.w * 0.5, qt + ch * 2, q.x + q.w * 0.78, qt);
      ctx.lineTo(q.x + q.w, qt);
      ctx.lineTo(q.x + q.w, H);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(255,198,112,.28)";
      for (k = 0; k < 14; k++)
        ctx.fillRect(
          q.x + q.w * 0.46,
          qt + ch * 1.6 + (k * (q.h - ch * 2)) / 14,
          q.w * 0.08,
          q.h * 0.02,
        );
      beacon(ctx, q.x + q.w * 0.11, qt, t, 1.7);
      beacon(ctx, q.x + q.w * 0.89, qt, t, 3.1);
    },
  };
}
