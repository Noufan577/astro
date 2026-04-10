import { useState, useEffect } from "react";
import { CYAN } from "../../data/static";

interface Shot { id: number; top: number; left: number; angle: number; len: number; }

export default function ShootingStars() {
  const [shots, setShots] = useState<Shot[]>([]);

  useEffect(() => {
    const spawn = () => {
      const id = Date.now() + Math.random();
      const s: Shot = {
        id, top: Math.random() * 58, left: 62 + Math.random() * 32,
        angle: -(14 + Math.random() * 18), len: 80 + Math.random() * 110,
      };
      setShots(p => [...p, s]);
      setTimeout(() => setShots(p => p.filter(x => x.id !== id)), 1100);
    };
    spawn();
    const iv = setInterval(spawn, 3000 + Math.random() * 2000);
    return () => clearInterval(iv);
  }, []);

  return (
    <>
      {shots.map(s => (
        <div key={s.id} style={{
          position: "fixed", zIndex: 2, pointerEvents: "none",
          top: `${s.top}%`, left: `${s.left}%`,
          width: s.len, height: 1,
          background: `linear-gradient(90deg,rgba(0,245,255,0.88),transparent)`,
          transform: `rotate(${s.angle}deg)`,
          boxShadow: `0 0 4px rgba(0,245,255,0.35)`,
          animation: "shootStar 0.95s ease-out forwards",
        }} />
      ))}
    </>
  );
}
