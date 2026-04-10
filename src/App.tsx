import { useState, useEffect } from "react";
import "./styles/globals.css";

import StarfieldBG    from "./components/ui/StarfieldBG";
import CustomCursor   from "./components/ui/CustomCursor";
import ShootingStars  from "./components/ui/ShootingStars";
import { NebulaSep }  from "./components/ui/Layout";
import NavBar         from "./components/layout/NavBar";
import HeroSection    from "./components/sections/HeroSection";
import StatsSection   from "./components/sections/StatsSection";
import EventsSection  from "./components/sections/EventsSection";
import NewsSection    from "./components/sections/NewsSection";
import MembersSection from "./components/sections/MembersSection";
import JoinSection    from "./components/sections/JoinSection";
import FooterSection  from "./components/sections/FooterSection";

import { CYAN, PLASMA, GOLD } from "./data/static";

export default function App() {
  const [scrollY,  setSY]   = useState(0);
  const [progress, setProg] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      setSY(window.scrollY);
      const max = document.body.scrollHeight - window.innerHeight;
      setProg(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener("scroll",    onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll",    onScroll);
    };
  }, []);

  return (
    <div style={{ background: "#03030A", minHeight: "100vh", overflowX: "hidden" }}>
      {/* Scroll progress bar */}
      <div style={{ position:"fixed", top:0, left:0, height:2, width:`${progress}%`, background:`linear-gradient(90deg,${PLASMA},${CYAN},${GOLD})`, zIndex:1000, boxShadow:"0 0 8px rgba(0,245,255,0.6)", transition:"width 0.1s" }} />

      <StarfieldBG />
      <CustomCursor />
      <ShootingStars />

      {/* Scroll vignette */}
      <div style={{ position:"fixed", inset:0, zIndex:5, pointerEvents:"none", background:"radial-gradient(ellipse at center,transparent 28%,rgba(3,3,10,0.55) 100%)", opacity: Math.min(scrollY / 280 * 0.42, 0.42), transition:"opacity 0.1s" }} />

      <NavBar scrollY={scrollY} />
      <HeroSection />
      <NebulaSep />
      <StatsSection />
      <NebulaSep />
      <EventsSection />
      <NebulaSep />
      <NewsSection />
      <NebulaSep />
      <MembersSection />
      <NebulaSep />
      <JoinSection />
      <FooterSection />
    </div>
  );
}
