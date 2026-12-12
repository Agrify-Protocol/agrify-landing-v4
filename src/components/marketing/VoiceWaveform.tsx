import type { CSSProperties } from "react";

const heights = [
  0.44, 0.5, 0.62, 0.74, 0.38, 0.48, 0.05, 0.05, 0.26, 0.68, 0.28, 0.42,
  0.62, 0.94, 0.56, 0.59, 0.31, 0.05, 0.05, 0.05, 0.51, 0.89, 0.76, 0.47,
  0.05, 0.05, 0.41, 0.8, 0.76, 0.5, 0.6, 0.42, 0.58, 0.54, 0.05, 0.05,
  0.05, 0.05, 0.25, 0.64, 0.86, 0.48, 0.56, 0.05, 0.05, 0.26, 0.33, 0.5,
];

export function VoiceWaveform({ compact = false }: { compact?: boolean }) {
  const width = compact ? 150 : 170;
  const bars = compact ? heights.slice(0, 44) : heights;
  const style = {
    "--wave-width": `${width}px`,
    "--bar-delay": `${22.4 / width}s`,
  } as CSSProperties;

  return (
    <div className="s-wave" aria-hidden="true" style={style}>
      <span className="s-wave__bars">
        {bars.map((height, index) => (
          <i key={index} style={{ "--k": index, "--h": height } as CSSProperties} />
        ))}
      </span>
      <span className="s-wave__head" />
      <span className="s-wave__rest" />
    </div>
  );
}
