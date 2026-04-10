import { useState } from "react";
import { CYAN, VOID, COMET } from "../../data/static";
import { Container } from "../ui/Layout";

interface Props { scrollY: number; }

export default function NavBar({ scrollY }: Props) {
  const sc = scrollY > 60;
  const [hov, sHov] = useState<string | null>(null);

  return (
    <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"1.2rem clamp(1.5rem,5vw,5rem)", background:sc?"rgba(3,3,10,0.88)":"transparent", backdropFilter:sc?"blur(22px)":"none", borderBottom:sc?"1px solid rgba(0,245,255,0.07)":"none", transition:"all 0.4s ease" }}>
      <a href="#" style={{ fontFamily:"'Orbitron',sans-serif", fontWeight:900, fontSize:"1.1rem", letterSpacing:"0.15em", textDecoration:"none", background:`linear-gradient(135deg,${CYAN},#8B5CF6)`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
        ASTRO<span style={{ WebkitTextFillColor:"#FFB700" }}>CET</span>
      </a>

      <ul className="nav-links" style={{ display:"flex", gap:"2.5rem", listStyle:"none", margin:0, padding:0 }}>
        {([["#events","Events"],["#spacenews","Space News"],["#team","Team"],["#join","Join"]] as [string, string][]).map(([href, label]) => (
          <li key={label}>
            <a href={href} style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.72rem", color:hov===label?CYAN:COMET, textDecoration:"none", letterSpacing:"0.15em", textTransform:"uppercase", transition:"color 0.2s" }}
              onMouseEnter={() => sHov(label)}
              onMouseLeave={() => sHov(null)}>
              {label}
            </a>
          </li>
        ))}
      </ul>

      <a href="#join" data-h style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"0.68rem", fontWeight:600, letterSpacing:"0.15em", textTransform:"uppercase", color:VOID, background:CYAN, padding:"0.6rem 1.4rem", borderRadius:4, textDecoration:"none", boxShadow:"0 0 16px rgba(0,245,255,0.35)", transition:"all 0.3s ease" }}
        onMouseEnter={e => { const el = e.currentTarget; el.style.boxShadow="0 0 36px rgba(0,245,255,0.7),0 0 70px rgba(0,245,255,0.2)"; el.style.transform="scale(1.05)"; }}
        onMouseLeave={e => { const el = e.currentTarget; el.style.boxShadow="0 0 16px rgba(0,245,255,0.35)"; el.style.transform="scale(1)"; }}>
        Join Now
      </a>
    </nav>
  );
}
