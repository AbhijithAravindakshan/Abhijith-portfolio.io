/** Credentials: light shafts and floating dust in a dark vault. */
export function createVaultScene() {
  var beams = [],
    motes = [];
  return {
    setup: function (W, H) {
      var i,
        n = Math.min(150, Math.round((W * H) / 9000));
      beams = [];
      for (i = 0; i < 6; i++)
        beams.push({
          x: W * (0.08 + i * 0.17 + Math.random() * 0.06),
          a: -0.18 + Math.random() * 0.36,
          w: 30 + Math.random() * 60,
          p: Math.random() * 6.28,
          s: 0.12 + Math.random() * 0.18,
          c: i === 2 ? "255,214,150" : "140,200,255",
        });
      motes = [];
      for (i = 0; i < n; i++)
        motes.push({
          x: Math.random() * W,
          y: Math.random() * H,
          z: 0.15 + Math.random() * 0.85,
          p: Math.random() * 6.28,
          f: 0.5 + Math.random() * 1.4,
        });
    },
    frame: function (ctx, W, H, dt, t) {
      var i, b, m, g;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      for (i = 0; i < beams.length; i++) {
        b = beams[i];
        var ang = b.a + Math.sin(t * b.s + b.p) * 0.07,
          al = 0.1 + 0.06 * Math.sin(t * b.s * 1.7 + b.p),
          x2 = b.x + ang * H * 1.4;
        g = ctx.createLinearGradient(b.x, 0, x2, H);
        g.addColorStop(0, "rgba(" + b.c + "," + (al * 1.6).toFixed(3) + ")");
        g.addColorStop(0.55, "rgba(" + b.c + "," + (al * 0.5).toFixed(3) + ")");
        g.addColorStop(1, "rgba(" + b.c + ",0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(b.x - b.w * 0.25, -10);
        ctx.lineTo(b.x + b.w * 0.25, -10);
        ctx.lineTo(x2 + b.w * 1.6, H);
        ctx.lineTo(x2 - b.w * 1.6, H);
        ctx.closePath();
        ctx.fill();
      }
      for (i = 0; i < motes.length; i++) {
        m = motes[i];
        m.y -= (5 + 16 * m.z) * dt;
        m.x += Math.sin(t * 0.35 * m.f + m.p) * 10 * m.z * dt;
        if (m.y < -20) {
          m.y = H + 20;
          m.x = Math.random() * W;
        }
        if (m.x < -20) m.x = W + 20;
        if (m.x > W + 20) m.x = -20;
        var tw = 0.55 + 0.45 * Math.sin(t * m.f + m.p),
          r = 1 + m.z * 2.6;
        if (m.z > 0.78) {
          var R = 14 + m.z * 14;
          g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, R);
          g.addColorStop(0, "rgba(190,225,255," + (0.22 * tw).toFixed(3) + ")");
          g.addColorStop(
            0.7,
            "rgba(190,225,255," + (0.08 * tw).toFixed(3) + ")",
          );
          g.addColorStop(1, "rgba(190,225,255,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(m.x, m.y, R, 0, 6.283);
          ctx.fill();
        } else {
          ctx.fillStyle =
            "rgba(215,236,255," + ((0.25 + 0.55 * m.z) * tw).toFixed(3) + ")";
          ctx.beginPath();
          ctx.arc(m.x, m.y, r, 0, 6.283);
          ctx.fill();
        }
      }
      ctx.globalCompositeOperation = "source-over";
    },
  };
}
