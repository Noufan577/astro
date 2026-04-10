import { useState } from "react";
import { CYAN, GOLD, STARWHITE, COMET, EVENTS_DATA, BADGE } from "../../data/static";
import type { EventItem } from "../../types";
import { useReveal } from "../../hooks/useReveal";
import { Container } from "../ui/Layout";
import SectionHeader from "../ui/SectionHeader";

function EventCard({ ev, delay }: { ev: EventItem; delay: number }) {
  const [ref, vis] = useReveal();
  const [hov, sHov] = useState(false);
  const bs = BADGE[ev.type];

  return (
    <article
      ref={ref as React.RefObject<HTMLDivElement>}
      data-h
      style={{ background:"rgba(10,10,46,0.65)", backdropFilter:"blur(20px)", border:`1px solid ${ev.featured ? "rgba(255,183,0,0.22)" : hov ? "rgba(0,245,255,0.22)" : "rgba(0,245,255,0.08)"}`, borderRadius:16, padding:"2rem", position:"relative", overflow:"hidden", opacity:vis?1:0, transform:vis?"translateY(0)":"translateY(44px)", transition:`all 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s`, boxShadow:hov?"0 22px 64px rgba(0,0,0,0.58),0 0 0 1px rgba(0,245,255,0.1)":"none" }}
      onMouseEnter={() => sHov(true)}
      onMouseLeave={() => sHov(false)}
    >
      {hov && <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at top left,rgba(0,245,255,0.05),transparent 60%)", pointerEvents:"none" }} />}

      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"1.5rem" }}>
        <div style={{ fontFamily:"'Space Mono',monospace" }}>
          <span style={{ fontSize:"2.2rem", fontWeight:700, color:CYAN, lineHeight:1, display:"block" }}>{ev.day}</span>
          <span style={{ fontSize:"0.65rem", color:COMET, letterSpacing:"0.2em", textTransform:"uppercase" }}>{ev.month}</span>
        </div>
        <span style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.6rem", letterSpacing:"0.15em", textTransform:"uppercase", padding:"0.3rem 0.75rem", borderRadius:100, border:`1px solid ${bs.border}`, color:bs.color, background:bs.bg }}>
          {ev.type}
        </span>
      </div>

      <div style={{ height:1, background:"linear-gradient(90deg,transparent,rgba(0,245,255,0.22),transparent)", marginBottom:"1.2rem" }} />

      <h3 style={{ fontFamily:"'Orbitron',sans-serif", fontWeight:600, fontSize:"1rem", color:hov?CYAN:STARWHITE, marginBottom:"0.75rem", lineHeight:1.35, transition:"color 0.2s" }}>
        {ev.title}
      </h3>
      <p style={{ fontSize:"0.88rem", color:COMET, lineHeight:1.7, marginBottom:"1.5rem" }}>{ev.desc}</p>

      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", paddingTop:"1.2rem", borderTop:"1px solid rgba(0,245,255,0.07)" }}>
        <span style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.65rem", color:COMET }}>📍 {ev.location}</span>
        <span style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.65rem", color:GOLD }}>⏱ {ev.countdown}</span>
      </div>
    </article>
  );
}

export default function EventsSection() {
  const [hRef, hVis] = useReveal();
  return (
    <section id="events" style={{ padding:"6rem 0", position:"relative", zIndex:10 }}>
      <Container>
        <SectionHeader refProp={hRef as React.RefObject<HTMLDivElement>} visible={hVis} label="Mission Log" title="Upcoming" accent="Events" />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,340px),1fr))", gap:"1.5rem" }}>
          {EVENTS_DATA.map((ev, i) => <EventCard key={i} ev={ev} delay={i * 0.08} />)}
        </div>
      </Container>
    </section>
  );
}
