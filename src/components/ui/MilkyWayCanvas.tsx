import { useEffect, useRef } from "react";
import { CYAN, GOLD } from "../../data/static";

interface Star {
  x: number; y: number; sz: number;
  h: number; s: number; l: number;
  tw: number; tws: number;
  k: "halo" | "core" | "arm";
  br: number; hot?: boolean;
}

function buildGalaxy(W: number, H: number): Star[] {
  const cx = W / 2, cy = H / 2;
  const stars: Star[] = [];

  // Outer halo
  for (let i = 0; i < 700; i++) {
    const r = 90 + Math.random() * W * 0.52;
    const θ = Math.random() * Math.PI * 2;
    stars.push({
      x: cx + r * Math.cos(θ), y: cy + r * Math.sin(θ) * 0.72,
      sz: Math.random() * 0.75 + 0.12,
      h: Math.random() > 0.55 ? 215 + Math.random() * 55 : 38 + Math.random() * 28,
      s: 25 + Math.random() * 40, l: 58 + Math.random() * 28,
      tw: Math.random() * Math.PI * 2, tws: 0.4 + Math.random() * 1.4,
      k: "halo", br: 0.5,
    });
  }

  // Galactic core / bulge
  for (let i = 0; i < 900; i++) {
    const r   = Math.pow(Math.random(), 1.6) * 58;
    const θ   = Math.random() * Math.PI * 2;
    const bar = 1 + Math.abs(Math.cos(θ)) * 0.55;
    stars.push({
      x: cx + r * Math.cos(θ) * bar, y: cy + r * Math.sin(θ) * 0.6,
      sz: Math.random() * 2.0 + 0.4,
      h: 32 + Math.random() * 28, s: 55 + Math.random() * 38, l: 80 + Math.random() * 16,
      tw: Math.random() * Math.PI * 2, tws: 0.9 + Math.random() * 2.0,
      k: "core", br: 1,
    });
  }

  // Spiral arms
  const ARMS = [
    { off: 0,               n: 900, major: true,  b: 0.215 },
    { off: Math.PI,         n: 900, major: true,  b: 0.215 },
    { off: Math.PI / 2,     n: 380, major: false, b: 0.245 },
    { off: 3 * Math.PI / 2, n: 380, major: false, b: 0.245 },
  ];

  for (const arm of ARMS) {
    for (let i = 0; i < arm.n; i++) {
      const t       = Math.pow(i / arm.n, 0.88);
      const r       = 28 + t * (W * 0.46 - 28);
      const sθ      = (1 / arm.b) * Math.log(r / 7) + arm.off;
      const scatterW = arm.major
        ? (7 + t * 34) * (0.9 + Math.random() * 0.4)
        : (4 + t * 20) * (0.9 + Math.random() * 0.3);
      const scatter  = (Math.random() - 0.5) * scatterW;
      const finalR   = r + (Math.random() - 0.5) * scatterW * 0.28;
      const finalθ   = sθ + scatter / r;

      let h: number, s: number, l: number, sz: number;
      if (t < 0.22) {
        h = 38 + Math.random() * 28; s = 52 + Math.random() * 38; l = 78 + Math.random() * 16; sz = Math.random() * 1.9 + 0.5;
      } else if (t < 0.55) {
        h = Math.random() > 0.42 ? 215 + Math.random() * 48 : 42 + Math.random() * 36;
        s = 60 + Math.random() * 34; l = 75 + Math.random() * 18; sz = Math.random() * 1.6 + 0.32;
      } else {
        h = 218 + Math.random() * 52; s = 65 + Math.random() * 28; l = 72 + Math.random() * 20; sz = Math.random() * 1.3 + 0.18;
      }
      if (!arm.major) { s -= 14; l -= 8; sz *= 0.72; }

      const hotStar = arm.major && t > 0.3 && t < 0.75 && Math.random() < 0.015;
      if (hotStar) { h = 210 + Math.random() * 30; s = 85; l = 92; sz = 1.8 + Math.random() * 0.8; }

      stars.push({
        x: cx + finalR * Math.cos(finalθ), y: cy + finalR * Math.sin(finalθ) * 0.80,
        sz: Math.max(0.12, sz), h, s, l,
        tw: Math.random() * Math.PI * 2, tws: 0.25 + Math.random() * 1.1,
        k: "arm", br: arm.major ? 1 : 0.68, hot: hotStar,
      });
    }
  }
  return stars;
}

interface Props { mouseX: number; mouseY: number; }

export default function MilkyWayCanvas({ mouseX, mouseY }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef   = useRef<number>(0);
  const timeRef   = useRef(0);
  const rotRef    = useRef(0);

  // Pre-bake nebula background once
  const bgRef  = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const W = canvas.width, H = canvas.height;
    const ctx = canvas.getContext("2d")!;
    const cx = W / 2, cy = H / 2;

    const stars = buildGalaxy(W, H);

    // Pre-render static nebula glows to offscreen canvas
    const off  = document.createElement("canvas");
    off.width  = W; off.height = H;
    bgRef.current = off;
    const oc   = off.getContext("2d")!;

    const halo = oc.createRadialGradient(cx, cy, 20, cx, cy, W * 0.52);
    halo.addColorStop(0,   "rgba(90,45,200,0.11)");
    halo.addColorStop(0.4, "rgba(55,30,160,0.07)");
    halo.addColorStop(0.8, "rgba(20,10,90,0.04)");
    halo.addColorStop(1,   "transparent");
    oc.fillStyle = halo; oc.fillRect(0, 0, W, H);

    const disk = oc.createRadialGradient(cx, cy, 0, cx, cy, W * 0.36);
    disk.addColorStop(0,    "rgba(120,70,240,0.10)");
    disk.addColorStop(0.35, "rgba(70,40,200,0.06)");
    disk.addColorStop(0.7,  "rgba(35,15,130,0.03)");
    disk.addColorStop(1,    "transparent");
    oc.fillStyle = disk; oc.fillRect(0, 0, W, H);

    oc.save(); oc.translate(cx, cy);
    const barG = oc.createRadialGradient(-18, -4, 1, -18, -4, 70);
    barG.addColorStop(0,    "rgba(255,240,165,0.76)");
    barG.addColorStop(0.18, "rgba(255,215,105,0.46)");
    barG.addColorStop(0.42, "rgba(210,150,65,0.20)");
    barG.addColorStop(0.72, "rgba(150,80,220,0.08)");
    barG.addColorStop(1,    "transparent");
    oc.scale(1.52, 0.60);
    oc.fillStyle = barG; oc.fillRect(-W * 0.5, -H * 0.5, W, H);
    oc.restore();

    function frame() {
      timeRef.current += 0.008;
      rotRef.current  += 0.00020;
      const T = timeRef.current;

      ctx.clearRect(0, 0, W, H);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotRef.current);
      ctx.translate(-cx, -cy);

      ctx.drawImage(off, 0, 0);

      for (const s of stars) {
        const twinkle = 0.65 + 0.35 * Math.sin(T * s.tws + s.tw);
        let alpha: number;
        if      (s.k === "halo") alpha = twinkle * 0.50;
        else if (s.k === "core") alpha = twinkle * 0.90;
        else                     alpha = twinkle * s.br * 0.80;

        ctx.globalAlpha = alpha;
        ctx.fillStyle   = `hsl(${s.h},${s.s}%,${s.l}%)`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.sz, 0, Math.PI * 2);
        ctx.fill();

        if ((s.sz > 1.05 && s.k !== "halo") || s.hot) {
          ctx.globalAlpha = alpha * (s.hot ? 0.35 : 0.20);
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.sz * (s.hot ? 4.5 : 3.2), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      ctx.restore();
      animRef.current = requestAnimationFrame(frame);
    }
    frame();
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  const px = (mouseX || 0) * 16;
  const py = (mouseY || 0) * 10;

  return (
    <div style={{ position: "relative", width: 450, height: 450 }}>
      <div style={{ position:"absolute", inset:-28, borderRadius:"50%", border:"1px solid rgba(0,245,255,0.09)", animation:"orbitSpin 24s linear infinite", pointerEvents:"none" }}>
        <div style={{ position:"absolute", top:5, left:"50%", marginLeft:-3, width:6, height:6, borderRadius:"50%", background:CYAN, boxShadow:`0 0 8px ${CYAN}` }} />
      </div>
      <div style={{ position:"absolute", inset:44, borderRadius:"50%", border:"1px solid rgba(255,183,0,0.07)", animation:"orbitSpinRev 42s linear infinite", pointerEvents:"none" }}>
        <div style={{ position:"absolute", bottom:4, right:8, width:4, height:4, borderRadius:"50%", background:GOLD, boxShadow:`0 0 6px ${GOLD}` }} />
      </div>
      <canvas
        ref={canvasRef}
        width={450} height={450}
        style={{
          borderRadius: "50%", position: "relative", zIndex: 2,
          transform: `translate(${px}px,${py}px)`,
          transition: "transform 0.14s ease-out",
          boxShadow: `0 0 70px rgba(80,40,200,0.22), 0 0 140px rgba(0,245,255,0.06)`,
          background: "radial-gradient(circle at center, rgba(3,1,14,0.95) 0%, rgba(3,3,10,1) 100%)",
          willChange: "transform",
        }}
      />
      <span style={{ position:"absolute", top:"9%",   left:"2%",  fontFamily:"'Space Mono',monospace", fontSize:"0.58rem", color:"rgba(0,245,255,0.42)", letterSpacing:"0.08em", zIndex:3 }}>RA 17h 45m 40s</span>
      <span style={{ position:"absolute", bottom:"9%", right:"2%", fontFamily:"'Space Mono',monospace", fontSize:"0.58rem", color:"rgba(0,245,255,0.42)", letterSpacing:"0.08em", textAlign:"right", zIndex:3 }}>DEC −29° 00' 28"</span>
      <span style={{ position:"absolute", bottom:"22%",left:"0%",  fontFamily:"'Space Mono',monospace", fontSize:"0.58rem", color:"rgba(255,183,0,0.45)",  letterSpacing:"0.08em", zIndex:3 }}>GALACTIC CENTER</span>
      <span style={{ position:"absolute", top:"22%",  right:"1%", fontFamily:"'Space Mono',monospace", fontSize:"0.55rem", color:"rgba(139,92,246,0.4)",  letterSpacing:"0.07em", zIndex:3 }}>~26,000 ly</span>
    </div>
  );
}
