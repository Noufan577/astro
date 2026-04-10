import { CYAN, GOLD, PLASMA, STARWHITE } from "../../data/static";

interface Props {
  label: string;
  title: string;
  accent: string;
  visible: boolean;
  refProp?: React.RefObject<HTMLDivElement | null>;
}

export default function SectionHeader({ label, title, accent, visible, refProp }: Props) {
  return (
    <div
      ref={refProp}
      style={{
        marginBottom: "4rem", textAlign: "center",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      <p style={{
        fontFamily: "'Space Mono',monospace", fontSize: "0.7rem",
        color: CYAN, letterSpacing: "0.35em", textTransform: "uppercase",
        display: "inline-flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem",
      }}>
        <span style={{ display: "inline-block", width: "1.5rem", height: 1, background: CYAN }} />
        {label}
        <span style={{ display: "inline-block", width: "1.5rem", height: 1, background: CYAN }} />
      </p>
      <h2 style={{
        fontFamily: "'Orbitron',sans-serif", fontWeight: 700,
        fontSize: "clamp(1.8rem,4vw,3rem)", letterSpacing: "-0.01em", color: STARWHITE,
      }}>
        {title}{" "}
        <span style={{
          background: `linear-gradient(135deg,${GOLD},${PLASMA})`,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
        }}>
          {accent}
        </span>
      </h2>
    </div>
  );
}
