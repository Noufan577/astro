import { useState } from "react";
import { PLASMA, STARWHITE, COMET, NEWS_DATA } from "../../data/static";
import type { NewsItem } from "../../types";
import { useReveal } from "../../hooks/useReveal";
import { Container } from "../ui/Layout";
import SectionHeader from "../ui/SectionHeader";

function NewsCard({ item, delay }: { item: NewsItem; delay: number }) {
  const [ref, vis] = useReveal();
  const [hov, sHov] = useState(false);

  return (
    <article
      ref={ref as React.RefObject<HTMLDivElement>}
      data-h
      style={{ background:"rgba(10,10,46,0.65)", backdropFilter:"blur(20px)", border:`1px solid ${hov?"rgba(139,92,246,0.32)":"rgba(139,92,246,0.1)"}`, borderRadius:16, overflow:"hidden", opacity:vis?1:0, transform:vis?"translateY(0)":"translateY(44px)", transition:`all 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s`, boxShadow:hov?"0 22px 62px rgba(0,0,0,0.58)":"none" }}
      onMouseEnter={() => sHov(true)}
      onMouseLeave={() => sHov(false)}
    >
      <div style={{ height:180, background:"linear-gradient(135deg,#0A0A2E,rgba(139,92,246,0.22))", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <span style={{ fontSize:"4rem", opacity:0.52 }}>{item.icon}</span>
      </div>
      <div style={{ padding:"1.5rem" }}>
        <p style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.62rem", color:PLASMA, letterSpacing:"0.2em", textTransform:"uppercase", marginBottom:"0.75rem" }}>{item.cat}</p>
        <h3 style={{ fontFamily:"'Orbitron',sans-serif", fontWeight:600, fontSize:"0.92rem", color:hov?PLASMA:STARWHITE, lineHeight:1.4, marginBottom:"0.75rem", transition:"color 0.2s" }}>{item.title}</h3>
        <p style={{ fontSize:"0.85rem", color:COMET, lineHeight:1.7, marginBottom:"1rem" }}>{item.excerpt}</p>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.62rem", color:COMET }}>{item.date}</span>
          <span style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.62rem", color:hov?STARWHITE:PLASMA, letterSpacing:"0.1em", textTransform:"uppercase", transition:"color 0.2s" }}>Read more →</span>
        </div>
      </div>
    </article>
  );
}

export default function NewsSection() {
  const [hRef, hVis] = useReveal();
  return (
    <section id="spacenews" style={{ padding:"6rem 0", position:"relative", zIndex:10 }}>
      <Container>
        <SectionHeader refProp={hRef as React.RefObject<HTMLDivElement>} visible={hVis} label="Signal Received" title="Space" accent="Discoveries" />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,300px),1fr))", gap:"1.5rem" }}>
          {NEWS_DATA.map((n, i) => <NewsCard key={i} item={n} delay={i * 0.08} />)}
        </div>
      </Container>
    </section>
  );
}
