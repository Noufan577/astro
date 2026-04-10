import { useRef, useState, useEffect } from "react";

export function useReveal(threshold = 0.12) {
  const ref     = useRef<HTMLDivElement>(null);
  const [v, sv] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { sv(true); obs.disconnect(); }
    }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, v] as const;
}

export function useCountUp(target: number, active: boolean) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    let cur = 0;
    const step = target / 80;
    const iv = setInterval(() => {
      cur = Math.min(cur + step, target);
      setVal(Math.round(cur));
      if (cur >= target) clearInterval(iv);
    }, 18);
    return () => clearInterval(iv);
  }, [active, target]);

  return val;
}
