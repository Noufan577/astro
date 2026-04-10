import { useState, useEffect } from "react";
import { CYAN, GOLD, PLASMA, VOID, STARWHITE, COMET } from "../../data/static";
import SolarSystem from "../ui/SolarSystem";
import { Container } from "../ui/Layout";

export default function HeroSection() {
  const [vis, setVis] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVis(true), 280); return () => clearTimeout(t); }, []);

  const fade = (delay: number, extra: React.CSSProperties = {}): React.CSSProperties => ({
    opacity: vis ? 1 : 0,
    transform: vis ? "translateY(0)" : "translateY(28px)",
    transition: `all 0.82s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
    ...extra,
  });

  return (
    <section id="hero" style={{ position:"relative", zIndex:10, minHeight:"100vh", display:"flex", alignItems:"center", padding:"8rem 0 4rem" }}>
      <Container>
        <div className="hero-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"4rem", alignItems:"center" }}>
          {/* LEFT */}
          <div>
            <p style={{ ...fade(0.08), fontFamily:"'Space Mono',monospace", fontSize:"0.72rem", color:CYAN, letterSpacing:"0.3em", textTransform:"uppercase", display:"flex", alignItems:"center", gap:"0.75rem", marginBottom:"1.5rem" }}>
              <span style={{ display:"inline-block", width:"2rem", height:1, background:CYAN }} />
               College of Engineering Trivandrum — Est. 1939
            </p>
            <h1 style={{ fontFamily:"'Orbitron',sans-serif", fontWeight:900, fontSize:"clamp(2.8rem,7vw,5.5rem)", lineHeight:1.02, letterSpacing:"-0.02em", marginBottom:"1.5rem" }}>
              <span style={{ ...fade(0.18), display:"block", color:STARWHITE }}>EXPLORE</span>
              <span style={{ ...fade(0.32), display:"block", background:`linear-gradient(135deg,${CYAN} 0%,${PLASMA} 60%,${GOLD} 100%)`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                THE COSMOS
              </span>
            </h1>
            <p style={{ ...fade(0.46), fontSize:"1.1rem", color:COMET, lineHeight:1.8, maxWidth:"26rem", marginBottom:"2.5rem" }}>
              AstroCET is CET's official astronomy club — a community of stargazers, astrophotographers, and space dreamers exploring the cosmos from Trivandrum.
            </p>
            <div style={{ ...fade(0.6), display:"flex", gap:"1rem", flexWrap:"wrap" }}>
              <a href="#join" data-h style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"0.72rem", fontWeight:600, letterSpacing:"0.15em", textTransform:"uppercase", color:VOID, background:CYAN, padding:"1rem 2rem", borderRadius:4, textDecoration:"none", boxShadow:`0 0 22px rgba(0,245,255,0.36)`, transition:"all 0.3s ease", display:"inline-block" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform="scale(1.05)"; (e.currentTarget as HTMLElement).style.boxShadow="0 0 44px rgba(0,245,255,0.65),0 0 80px rgba(0,245,255,0.18)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform="scale(1)";    (e.currentTarget as HTMLElement).style.boxShadow="0 0 22px rgba(0,245,255,0.36)"; }}>
                Join the Club →
              </a>
              <a href="#events" data-h style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"0.72rem", fontWeight:600, letterSpacing:"0.15em", textTransform:"uppercase", color:CYAN, background:"transparent", padding:"1rem 2rem", borderRadius:4, border:"1px solid rgba(0,245,255,0.3)", textDecoration:"none", transition:"all 0.3s ease", display:"inline-block" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background="rgba(0,245,255,0.06)"; (e.currentTarget as HTMLElement).style.borderColor=CYAN; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background="transparent";           (e.currentTarget as HTMLElement).style.borderColor="rgba(0,245,255,0.3)"; }}>
                View Events
              </a>
            </div>
          </div>

          {/* RIGHT — 3D Solar System */}
          <div className="galaxy-col" style={{ ...fade(0.24), width:"100%", height:520, position:"relative" }}>
            <SolarSystem />
          </div>
        </div>
      </Container>

      {/* Scroll hint */}
      <div style={{ position:"absolute", bottom:"2rem", left:"50%", display:"flex", flexDirection:"column", alignItems:"center", gap:"0.5rem", opacity:vis?1:0, transition:"opacity 1s 1.6s", animation:"bounceHint 2.2s ease-in-out 1.8s infinite" }}>
        <span style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.6rem", color:COMET, letterSpacing:"0.2em", textTransform:"uppercase" }}>Scroll to explore</span>
        <div style={{ width:1, height:40, background:"linear-gradient(180deg,rgba(0,245,255,0.55),transparent)" }} />
      </div>
    </section>
  );
}
