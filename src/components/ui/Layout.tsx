import React from "react";

interface Props { children: React.ReactNode; style?: React.CSSProperties; }

export const Container = ({ children, style }: Props) => (
  <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 clamp(1.5rem,5vw,5rem)", ...style }}>
    {children}
  </div>
);

export const NebulaSep = () => (
  <div style={{
    height: 1,
    background: "linear-gradient(90deg,transparent,rgba(0,245,255,0.22),rgba(139,92,246,0.15),transparent)",
    position: "relative", zIndex: 10,
  }} />
);
