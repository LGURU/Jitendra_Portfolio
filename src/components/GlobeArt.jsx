import React, { useEffect } from "react";
import rows from "../assets/dots.json";
// Decorative network. All routes are illustrative.
export default function GlobeArt({ light, paused }) {
  const canvas = React.useRef(),
    time = React.useRef(0);
  useEffect(() => {
    const el = canvas.current,
      c = el.getContext("2d"),
      cache = document.createElement("canvas");
    // Cap the canvas resolution on smaller displays to reduce fill work.
    const size = Math.min(
      1200,
      Math.max(
        720,
        Math.round(el.clientWidth * Math.max(1.5, devicePixelRatio)),
      ),
    );
    const scale = size / 600;
    el.width = el.height = cache.width = cache.height = size;
    const g = cache.getContext("2d"),
      rad = Math.PI / 180,
      R = 216;
    for (const ctx of [c, g])
      ctx.setTransform(scale, 0, 0, scale, size / 2, size / 2);
    function point(lon, lat) {
      const a = (lon - longitude) * rad,
        b = lat * rad,
        d = 23 * rad,
        x = Math.cos(b) * Math.sin(a),
        y = Math.sin(b),
        z = Math.cos(b) * Math.cos(a);
      return [
        R * x,
        R * (z * Math.sin(d) - y * Math.cos(d)),
        z * Math.cos(d) + y * Math.sin(d),
      ];
    }
    function circle(ctx, x, y, r, fill, stroke) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 7);
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.stroke();
      }
    }
    const grad = (ctx, x, y, r, colors) => {
      let f = ctx.createRadialGradient(x, y, 0, x, y, r);
      colors.forEach(([i, v]) => f.addColorStop(i, v));
      return f;
    };
    let seed = 888;
    function random() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    for (let i = 0; i < 470; i++)
      circle(
        g,
        random() * 600 - 300,
        random() * 600 - 300,
        random() * 0.95,
        light ? "#505bb974" : "#abe5ff77",
      );
    circle(
      g,
      0,
      0,
      298,
      grad(g, 0, 0, 298, [
        [0, "#163eaa00"],
        [0.65, "#1869ff66"],
        [0.71, "#178bff55"],
        [1, "#204cff00"],
      ]),
    );
    g.lineWidth = 0.7;
    for (const r of [229, 264]) {
      g.setLineDash(r === 229 ? [1, 5] : []);
      circle(g, 0, 0, r, null, light ? "#3e58ab55" : "#5297eb42");
    }
    g.setLineDash([]);
    const surface = document.createElement("canvas");
    surface.width = surface.height = size;
    const base = surface.getContext("2d");
    base.setTransform(scale, 0, 0, scale, size / 2, size / 2);
    let longitude = 60;
    circle(
      base,
      0,
      0,
      R,
      grad(base, -105, -115, 360, [
        [0, "#103a77"],
        [0.47, "#071b46"],
        [0.85, "#040b24"],
        [1, "#29195f"],
      ]),
      "#7dccff",
    );
    circle(
      base,
      0,
      0,
      R,
      grad(base, 0, 0, R, [
        [0, "#00000000"],
        [0.8, "#00000000"],
        [0.97, "#458aff33"],
        [1, "#88eaffaa"],
      ]),
    );
    base.lineWidth = 0.5;
    base.strokeStyle = "#67bbff26";
    for (let i = -180; i <= 180; i += 15)
      for (let mode of [0, 1]) {
        base.beginPath();
        let prev = false;
        for (let j = -180; j <= 180; j += 2) {
          if (mode ? Math.abs(i) > 90 : Math.abs(j) > 90) continue;
          let [x, y, z] = mode ? point(j, i) : point(i, j);
          if (z > 0) prev ? base.lineTo(x, y) : base.moveTo(x, y);
          prev = z > 0;
        }
        base.stroke();
      }
    // Cache the stars and atmosphere. Project land and routes together as the globe turns.

    const land = [];
    rows.forEach((row, i) => {
      const lat = (-87 + i * 1.12) * rad;
      for (let j = 0; j < row.length; j++)
        if (row[j] === "1") {
          const a = ((j * 360) / row.length - 180) * rad;
          land.push(
            Math.sin(a) * Math.cos(lat),
            Math.sin(lat),
            Math.cos(a) * Math.cos(lat),
            0.77 + random() * 0.25,
          );
        }
    });
    const dots = new Float32Array(land),
      tilt = Math.sin(23 * rad),
      upright = Math.cos(23 * rad);
    const ink = c.createLinearGradient(-152, -120, 140, 155);
    ink.addColorStop(0, "#74f6ff");
    ink.addColorStop(0.48, "#409cff");
    ink.addColorStop(1, "#ae80ff");
    const routes = [
      [0, 51, 125],
      [24, 60, 57],
      [31, 30, 46],
      [104, 1, 52],
      [121, 31, 80],
      [135, 36, 129],
      [18, -34, 134],
      [116, -29, 60],
      [37, -1, 63],
      [88, 55, 49],
    ];
    const orbits = [
      [-0.39, 289, 69, "#60e9ff"],
      [0.66, 269, 90, "#aa94ff"],
    ];
    function orbit(front, ms) {
      orbits.forEach(([angle, rx, ry, color], i) => {
        c.save();
        c.rotate(angle);
        c.beginPath();
        c.ellipse(
          0,
          0,
          rx,
          ry,
          0,
          front ? 0 : Math.PI,
          front ? Math.PI : 2 * Math.PI,
        );
        c.strokeStyle = color + (front ? "83" : "53");
        c.lineWidth = 0.9;
        c.stroke();
        const t = (ms / (i ? 3750 : 2900) + i * 3 + 2.6) % (2 * Math.PI);
        if (front === t < Math.PI) {
          for (let k = 0; k < 22; k++) {
            const a = t - k * 0.009;
            c.globalAlpha = 1 - k / 22;
            circle(
              c,
              rx * Math.cos(a),
              ry * Math.sin(a),
              1.4 - k * 0.05,
              color,
            );
          }
          c.globalAlpha = 1;
          c.shadowBlur = 16;
          c.shadowColor = color;
          circle(c, rx * Math.cos(t), ry * Math.sin(t), 3, "white");
        }
        c.restore();
      });
    }
    function planet(ms) {
      longitude = 60 + 14 * Math.sin(ms / 8700);
      const sn = Math.sin(longitude * rad),
        cs = Math.cos(longitude * rad);
      orbit(false, ms);
      c.drawImage(surface, -300, -300, 600, 600);
      c.fillStyle = ink;
      c.save();
      c.beginPath();
      c.arc(0, 0, R, 0, Math.PI * 2);
      c.clip();
      for (let k = 0; k < dots.length; k += 4) {
        const z = dots[k] * sn + dots[k + 2] * cs,
          depth = z * upright + dots[k + 1] * tilt;
        if (depth <= 0) continue;
        const x = (dots[k] * cs - dots[k + 2] * sn) * R,
          y = (z * tilt - dots[k + 1] * upright) * R;
        const size = (1.15 + 1.73 * Math.sqrt(depth)) * dots[k + 3];
        c.fillRect(x - size / 2, y - size / 2, size, size);
      }
      c.restore();
      const [a, b] = point(76, 23);
      routes.forEach(([lon, lat, lift], i) => {
        const [x, y, z] = point(lon, lat);
        if (z <= 0) return;
        const u = (x + a) / 2 + (x > a ? 1 : -1) * lift * 0.62,
          v = (y + b) / 2 - lift;
        const color = i % 3 === 0 ? "#bf9bff" : "#7dfaff";
        c.globalAlpha = Math.min(1, z * 8);
        c.beginPath();
        c.moveTo(a, b);
        c.quadraticCurveTo(u, v, x, y);
        c.lineWidth = 1.15;
        c.strokeStyle = color + "bd";
        c.stroke();
        circle(
          c,
          x,
          y,
          11,
          grad(c, x, y, 11, [
            [0, color],
            [1, "#177eff00"],
          ]),
        );
        circle(c, x, y, 5.8, null, color);
        circle(c, x, y, 2.5, "white");
        const phase = (ms / (2900 + i * 144) + i * 0.618) % 1;
        for (let j = 0; j < 15; j++) {
          const t = phase - j * 0.005;
          if (t < 0) break;
          const f = 1 - t;
          circle(
            c,
            f * f * a + 2 * f * t * u + t * t * x,
            f * f * b + 2 * f * t * v + t * t * y,
            j ? 1.45 - j * 0.085 : 2.15,
            j ? color : "white",
          );
        }
      });
      c.globalAlpha = 1;
      circle(
        c,
        a,
        b,
        24,
        grad(c, a, b, 24, [
          [0, "#fff"],
          [0.24, "#53ffff"],
          [1, "#12aaff00"],
        ]),
      );
      circle(c, a, b, 4.5, "white");
      const phase = (ms % 2200) / 2200;
      c.globalAlpha = 1 - phase;
      circle(c, a, b, 10 + 22 * phase, null, "#baffff");
      c.globalAlpha = 1;
      orbit(true, ms);
    }
    let frame,
      last = -100,
      visible = true;
    function draw(now) {
      if (!paused && visible) frame = requestAnimationFrame(draw);
      if (now - last < 15) return;
      if (!paused && last >= 0) time.current += Math.min(now - last, 70);
      const ms = time.current;
      last = now;
      c.clearRect(-300, -300, 600, 600);
      c.drawImage(cache, -300, -300, 600, 600);
      planet(ms);
    }
    const obs = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    });
    obs.observe(el);
    draw(0);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [light, paused]);
  return <canvas width="1200" height="1200" aria-hidden="true" ref={canvas} />;
}
// Render two identical groups. The second is purely visual for a seamless loop.
