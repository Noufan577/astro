import { useState } from "react";
import { CYAN, STARWHITE, COMET, MEMBERS_DATA } from "../../data/static";
import type { MemberItem } from "../../types";
import { useReveal } from "../../hooks/useReveal";
import { Container } from "../ui/Layout";
import SectionHeader from "../ui/SectionHeader";

function MemberCard({ m, delay }: { m: MemberItem; delay: number }) {
  const [ref, vis] = useReveal();
  const [hov, sHov] = useState(false);

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      data-h
      style={{ background:"rgba(10,10,46,0.65)", backdropFilter:"blur(20px)", border:`1px solid ${hov?"rgba(0,245,255,0.22)":"rgba(0,245,255,0.07)"}`, borderRadius:16, padding:"2rem", textAlign:"center", opacity:vis?1:0, transform:vis?"translateY(0)":"translateY(44px)", transition:`all 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s`, boxShadow:hov?"0 20px 58px rgba(0,0,0,0.5)":"none" }}
      onMouseEnter={() => sHov(true)}
      onMouseLeave={() => sHov(false)}
    >
      <div style={{ width:90, height:90, borderRadius:"50%", margin:"0 auto 1.2rem", position:"relative" }}>
        {/* Orbit ring */}
        <div style={{ position:"absolute", inset:-4, borderRadius:"50%", border:`1px solid ${m.tc}40`, animation:"orbitSpin 8s linear infinite" }}>
          <div style={{ position:"absolute", top:2, left:"50%", marginLeft:-2.5, width:5, height:5, borderRadius:"50%", background:m.tc, boxShadow:`0 0 6px ${m.tc}` }} />
        </div>
        <div style={{ width:90, height:90, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.8rem", fontWeight:700, fontFamily:"'Orbitron',sans-serif", background:m.col, color:m.tc, border:`2px solid ${m.tc}45` }}>
          {m.av}
        </div>
      </div>
      <p style={{ fontFamily:"'Orbitron',sans-serif", fontWeight:600, fontSize:"0.95rem", color:STARWHITE, marginBottom:"0.3rem" }}>{m.name}</p>
      <p style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.65rem", color:m.tc, letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:"0.75rem" }}>{m.role}</p>
      <p style={{ fontSize:"0.82rem", color:COMET, marginBottom:"1rem" }}>{m.dept}</p>

      <div style={{ display:"flex", justifyContent:"center", gap:"0.75rem" }}>
        {["in","ig","gh"].map(s => (
          <button
            key={s}
            data-h
            style={{ width:32, height:32, borderRadius:"50%", border:"1px solid rgba(0,245,255,0.15)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.75rem", color:COMET, background:"transparent", transition:"all 0.2s", cursor:"none" }}
            onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor=CYAN; el.style.color=CYAN; el.style.background="rgba(0,245,255,0.08)"; }}
            onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor="rgba(0,245,255,0.15)"; el.style.color=COMET; el.style.background="transparent"; }}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function MembersSection() {
  const [hRef, hVis] = useReveal();
  return (
    <section id="team" style={{ padding:"6rem 0", position:"relative", zIndex:10 }}>
      <Container>
        <SectionHeader refProp={hRef as React.RefObject<HTMLDivElement>} visible={hVis} label="Crew Manifest" title="Our" accent="Core Team" />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,240px),1fr))", gap:"1.5rem" }}>
          {MEMBERS_DATA.map((m, i) => <MemberCard key={i} m={m} delay={i * 0.08} />)}
        </div>
      </Container>
    </section>
  );
}
