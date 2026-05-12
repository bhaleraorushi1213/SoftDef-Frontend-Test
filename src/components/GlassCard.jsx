const GlassCard = ({ children, className = "" }) => {
  return (
    <div
      className={`
        relative
        rounded-[55px]
        bg-white/5
        backdrop-blur-xl
        border border-white/20
        shadow-[0_9px_18.4px_0_rgba(0,0,0,0.25)]
        overflow-hidden
        ${className}
      `}
      style={{
        background: `
          linear-gradient(
            to bottom right,
            rgba(255, 255, 255, 0.08) 0%,
            rgba(255, 255, 255, 0.00) 50%,
            rgba(255, 255, 255, 0.08) 100%
          )
        `,
        borderImage: `
          linear-gradient(
            160deg,
            rgba(255,255,255,0.20) 0%,
            rgba(255,255,255,0.00) 52%,
            rgba(255,255,255,0.20) 100%
          ) 1
        `,
      }}
    >
      {/* Gradient border overlay — mimics the SVG linearGradient stroke */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[55px]"
        style={{
          padding: "1px",
          background: `linear-gradient(
            160deg,
            rgba(255,255,255,0.20) 0%,
            rgba(255,255,255,0.00) 52%,
            rgba(255,255,255,0.20) 100%
          )`,
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "destination-out",
          maskComposite: "exclude",
        }}
      />

      {/* Content */}
      <div className="relative z-10 p-8">
        {children}
      </div>
    </div>
  );
};

export default GlassCard;


/* ── Usage example ──────────────────────────────────────────────────────────

import GlassCard from "./GlassCard";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-blue-900 flex items-center justify-center">
      <GlassCard className="w-[549px] min-h-[507px]">
        <h2 className="text-white text-2xl font-semibold mb-2">Card Title</h2>
        <p className="text-white/70">Any content goes here.</p>
      </GlassCard>
    </div>
  );
}

────────────────────────────────────────────────────────────────────────── */