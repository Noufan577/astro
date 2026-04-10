import { CYAN, PLASMA, COMET, STATS_DATA } from "../../data/static";
import { useReveal, useCountUp } from "../../hooks/useReveal";
import { Container } from "../ui/Layout";

function StatCard({ icon, num, label, last }: { icon:string; num:number; label:string; last:boolean }) {
  const [ref, vis] = useReveal(0.5);
  const val = useCountUp(num, vis);

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      data-h
      style={{ padding:"2.5rem 2rem", textAlign:"center", borderRight: last ? "none" : "1px solid rgba(0,245,255,0.07)", position:"relative", overflow:"hidden", transition:"background 0.4s" }}
      onMouseEnter={e => (e.currentTarget.style.background = "rgba(0,245,255,0.025)")}
      onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
    >
      <span style={{ fontSize:"1.5rem", marginBottom:"1rem", display:"block" }}>{icon}</span>
      <span style={{ fontFamily:"'Space Mono',monospace", fontWeight:700, fontSize:"clamp(2rem,4vw,3rem)", display:"block", marginBottom:"0.5rem", background:`linear-gradient(135deg,${CYAN},${PLASMA})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
        {val}+
      </span>
      <span style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.65rem", color:COMET, letterSpacing:"0.2em", textTransform:"uppercase" }}>{label}</span>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section style={{ padding:"0 0 6rem", position:"relative", zIndex:10 }}>
      <Container>
        <div className="stats-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", border:"1px solid rgba(0,245,255,0.07)", borderRadius:16, overflow:"hidden" }}>
          {STATS_DATA.map((s, i) => (
            <StatCard key={i} {...s} last={i === STATS_DATA.length - 1} />
          ))}
        </div>
      </Container>
    </section>
  );
}
