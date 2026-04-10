import { CYAN, PLASMA, COMET, STARWHITE } from "../../data/static";
import { Container } from "../ui/Layout";

export default function FooterSection() {
  return (
    <footer style={{ padding:"4rem 0 2rem", borderTop:"1px solid rgba(0,245,255,0.07)", position:"relative", zIndex:10 }}>
      <Container>
        <div className="footer-grid" style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr", gap:"4rem", marginBottom:"3rem" }}>
          <div>
            <span style={{ fontFamily:"'Orbitron',sans-serif", fontWeight:900, fontSize:"1.2rem", letterSpacing:"0.15em", background:`linear-gradient(135deg,${CYAN},${PLASMA})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text", marginBottom:"1rem", display:"block" }}>
              ASTRO CET
            </span>
            <p style={{ fontSize:"0.88rem", color:COMET, lineHeight:1.7, marginBottom:"1.5rem" }}>
              College of Engineering Trivandrum's Astronomical Society — dedicated to exploring, learning, and photographing the universe.
            </p>
            <p style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.62rem", color:"rgba(0,245,255,0.35)", letterSpacing:"0.1em" }}>
              📡 8°32'N 76°54'E · Rooftop Observatory · Active since 2004
            </p>
          </div>

          {([
            ["Navigate", [["#events","Events"],["#spacenews","Space News"],["#team","Team"],["#join","Join Us"]]],
            ["Connect",  [["#","Instagram"],["#","LinkedIn"],["#","Discord"],["#","GitHub"]]],
          ] as [string, [string, string][]][]).map(([title, links]) => (
            <div key={title}>
              <p style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.65rem", color:CYAN, letterSpacing:"0.2em", textTransform:"uppercase", marginBottom:"1.2rem" }}>{title}</p>
              <ul style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:"0.6rem", padding:0 }}>
                {links.map(([href, label]) => (
                  <li key={label}>
                    <a href={href} style={{ fontSize:"0.88rem", color:COMET, textDecoration:"none", transition:"color 0.2s" }}
                      onMouseEnter={e => (e.currentTarget.style.color = STARWHITE)}
                      onMouseLeave={e => (e.currentTarget.style.color = COMET)}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ paddingTop:"2rem", borderTop:"1px solid rgba(0,245,255,0.05)", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"1rem" }}>
          <p style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.65rem", color:COMET }}>
            © 2025 Astro CET — College of Engineering Trivandrum
          </p>
          <p style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.62rem", color:"rgba(0,245,255,0.32)", display:"flex", alignItems:"center", gap:"0.5rem" }}>
            <span style={{ width:6, height:6, borderRadius:"50%", background:CYAN, animation:"signalBlink 2s ease-in-out infinite", display:"inline-block", flexShrink:0 }} />
            Transmitting from Earth · Signal strength 100%
          </p>
        </div>
      </Container>
    </footer>
  );
}
