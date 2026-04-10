import { useState } from "react";
import { CYAN, VOID, STARWHITE, COMET } from "../../data/static";
import { useReveal } from "../../hooks/useReveal";
import { Container } from "../ui/Layout";

export default function JoinSection() {
  const [ref, vis] = useReveal();
  const [email, setEmail] = useState("");
  const [sent, setSent]   = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) { setSent(true); setEmail(""); }
  };

  return (
    <section id="join" style={{ padding:"8rem 0", textAlign:"center", position:"relative", zIndex:10 }}>
      <Container>
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          style={{ maxWidth:620, margin:"0 auto", background:"rgba(10,10,46,0.62)", backdropFilter:"blur(22px)", border:"1px solid rgba(0,245,255,0.10)", borderRadius:24, padding:"4rem 3rem", position:"relative", overflow:"hidden", opacity:vis?1:0, transform:vis?"translateY(0)":"translateY(44px)", transition:"all 0.8s cubic-bezier(0.16,1,0.3,1)" }}
        >
          {/* Decoration rings */}
          <div style={{ position:"absolute", width:320, height:320, borderRadius:"50%", border:"1px solid rgba(0,245,255,0.05)", top:"50%", left:"50%", transform:"translate(-50%,-50%)", animation:"orbitSpin 28s linear infinite", pointerEvents:"none" }} />
          <div style={{ position:"absolute", width:200, height:200, borderRadius:"50%", border:"1px solid rgba(139,92,246,0.05)", top:"50%", left:"50%", transform:"translate(-50%,-50%)", animation:"orbitSpinRev 18s linear infinite", pointerEvents:"none" }} />
          <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at top,rgba(0,245,255,0.07),transparent 60%)", pointerEvents:"none" }} />

          <h2 style={{ fontFamily:"'Orbitron',sans-serif", fontWeight:700, fontSize:"clamp(1.6rem,3vw,2.2rem)", color:STARWHITE, marginBottom:"1rem", position:"relative" }}>
            Ready to Launch? 🚀
          </h2>
          <p style={{ fontSize:"0.95rem", color:COMET, lineHeight:1.7, marginBottom:"2rem", position:"relative" }}>
            Join 142 fellow astronomers. Get access to our observatory, equipment, events, and a community that looks up.
          </p>

          {sent ? (
            <div style={{ position:"relative", padding:"1.5rem", borderRadius:8, border:"1px solid rgba(0,245,255,0.3)", background:"rgba(0,245,255,0.05)" }}>
              <p style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"1rem", color:CYAN }}>🎉 Access Requested!</p>
              <p style={{ fontSize:"0.88rem", color:COMET, marginTop:"0.5rem" }}>Check your inbox — we'll reach out soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display:"flex", gap:"0.75rem", flexWrap:"wrap", justifyContent:"center", position:"relative" }}>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email address" required
                style={{ flex:1, minWidth:220, background:"rgba(0,245,255,0.04)", border:"1px solid rgba(0,245,255,0.15)", borderRadius:6, padding:"0.9rem 1.2rem", color:STARWHITE, fontFamily:"'Exo 2',sans-serif", fontSize:"0.95rem", outline:"none", cursor:"none" }}
                onFocus={e  => { e.target.style.borderColor="rgba(0,245,255,0.45)"; e.target.style.boxShadow="0 0 16px rgba(0,245,255,0.1)"; }}
                onBlur={e   => { e.target.style.borderColor="rgba(0,245,255,0.15)"; e.target.style.boxShadow="none"; }}
              />
              <button
                type="submit"
                data-h
                style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"0.72rem", fontWeight:600, letterSpacing:"0.12em", textTransform:"uppercase", color:VOID, background:CYAN, padding:"0.9rem 2rem", borderRadius:6, border:"none", boxShadow:"0 0 22px rgba(0,245,255,0.32)", transition:"all 0.3s ease", cursor:"none" }}
                onMouseEnter={e => { const el = e.currentTarget; el.style.boxShadow="0 0 44px rgba(0,245,255,0.55)"; el.style.transform="scale(1.05)"; }}
                onMouseLeave={e => { const el = e.currentTarget; el.style.boxShadow="0 0 22px rgba(0,245,255,0.32)"; el.style.transform="scale(1)"; }}
              >
                Request Access
              </button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
