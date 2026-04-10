import { useEffect, useRef } from "react";
import { CYAN } from "../../data/static";

export default function CustomCursor() {
  const dotEl   = useRef<HTMLDivElement>(null);
  const ringEl  = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos  = useRef({ x: -100, y: -100 });
  const hovRef   = useRef(false);

  useEffect(() => {
    let animId: number;

    const onMove = (e: MouseEvent) => { mousePos.current = { x: e.clientX, y: e.clientY }; };
    const enter  = () => { hovRef.current = true;  };
    const leave  = () => { hovRef.current = false; };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.querySelectorAll<HTMLElement>("a,button,[data-h]").forEach(el => {
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
    });

    function animate() {
      const { x, y } = mousePos.current;
      ringPos.current.x += (x - ringPos.current.x) * 0.09;
      ringPos.current.y += (y - ringPos.current.y) * 0.09;

      if (dotEl.current) {
        dotEl.current.style.left = x + "px";
        dotEl.current.style.top  = y + "px";
      }
      if (ringEl.current) {
        const hov = hovRef.current;
        ringEl.current.style.left        = ringPos.current.x + "px";
        ringEl.current.style.top         = ringPos.current.y + "px";
        ringEl.current.style.width       = hov ? "56px" : "36px";
        ringEl.current.style.height      = hov ? "56px" : "36px";
        ringEl.current.style.borderColor = `rgba(0,245,255,${hov ? 0.85 : 0.45})`;
        ringEl.current.style.background  = hov ? "rgba(0,245,255,0.06)" : "transparent";
      }
      animId = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  const base: React.CSSProperties = {
    position: "fixed", borderRadius: "50%", pointerEvents: "none",
    transform: "translate(-50%,-50%)", zIndex: 9999,
    transition: "width 0.25s, height 0.25s, border-color 0.25s, background 0.25s",
  };

  return (
    <>
      <div ref={dotEl} style={{ ...base, width: 6, height: 6, background: CYAN, boxShadow: `0 0 8px ${CYAN}, 0 0 20px rgba(0,245,255,0.4)`, transition: "none" }} />
      <div ref={ringEl} style={{ ...base, width: 36, height: 36, border: "1px solid rgba(0,245,255,0.45)", background: "transparent" }} />
    </>
  );
}
