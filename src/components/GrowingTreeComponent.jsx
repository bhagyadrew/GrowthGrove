export default function GrowingTree({ progress }) {
  // progress: 0 (just started) -> 1 (fully grown)
  const p = Math.max(0, Math.min(1, progress));

  // Trunk grows taller as progress increases
  const trunkHeight = 20 + p * 45; // 20 -> 65
  const trunkY = 115 - trunkHeight;

  // Canopy grows in size
  const canopyRadius = 10 + p * 30; // 10 -> 40
  const canopyY = trunkY - canopyRadius * 0.6;

  // Fruits: appear after 30% progress, grow + ripen (green -> red) after that
  const showFruit = p > 0.3;
  const fruitProgress = showFruit ? (p - 0.3) / 0.7 : 0; // 0 -> 1
  const fruitColor = interpolateColor("#8FBF6B", "#D6423C", fruitProgress);
  const fruitSize = 2 + fruitProgress * 2.5;

  const fruitPositions = [
    { x: -canopyRadius * 0.4, y: canopyY - canopyRadius * 0.2 },
    { x: canopyRadius * 0.35, y: canopyY - canopyRadius * 0.4 },
    { x: 0, y: canopyY - canopyRadius * 0.55 },
    { x: -canopyRadius * 0.15, y: canopyY + canopyRadius * 0.3 },
    { x: canopyRadius * 0.45, y: canopyY + canopyRadius * 0.1 },
  ];

  return (
    <svg viewBox="0 0 100 120" className="w-full h-full">
      <ellipse cx="50" cy="117" rx={18 + p * 10} ry="3" fill="#00000010" />

      <rect
        x={48}
        y={trunkY}
        width={4 + p * 3}
        height={trunkHeight}
        rx="2"
        fill="#7A5230"
        style={{ transition: "all 0.3s ease-out" }}
      />

      {p > 0.15 && (
        <circle
          cx="50"
          cy={canopyY}
          r={canopyRadius}
          fill="#6DBE77"
          style={{ transition: "all 0.3s ease-out" }}
        />
      )}
      {p > 0.4 && (
        <>
          <circle
            cx={50 - canopyRadius * 0.5}
            cy={canopyY + canopyRadius * 0.25}
            r={canopyRadius * 0.6}
            fill="#5CAE68"
          />
          <circle
            cx={50 + canopyRadius * 0.5}
            cy={canopyY + canopyRadius * 0.25}
            r={canopyRadius * 0.6}
            fill="#5CAE68"
          />
        </>
      )}

      {p <= 0.15 && (
        <>
          <ellipse
            cx="46"
            cy={trunkY - 2}
            rx="4"
            ry="2"
            fill="#8FBF6B"
            transform={`rotate(-25 46 ${trunkY - 2})`}
          />
          <ellipse
            cx="54"
            cy={trunkY - 2}
            rx="4"
            ry="2"
            fill="#8FBF6B"
            transform={`rotate(25 54 ${trunkY - 2})`}
          />
        </>
      )}

      {showFruit &&
        fruitPositions.map((pos, i) => (
          <circle
            key={i}
            cx={50 + pos.x}
            cy={pos.y}
            r={fruitSize}
            fill={fruitColor}
            style={{ transition: "all 0.3s ease-out" }}
          />
        ))}
    </svg>
  );
}

function interpolateColor(color1, color2, t) {
  const c1 = hexToRgb(color1);
  const c2 = hexToRgb(color2);
  const r = Math.round(c1.r + (c2.r - c1.r) * t);
  const g = Math.round(c1.g + (c2.g - c1.g) * t);
  const b = Math.round(c1.b + (c2.b - c1.b) * t);
  return `rgb(${r},${g},${b})`;
}

function hexToRgb(hex) {
  const bigint = parseInt(hex.slice(1), 16);
  return { r: (bigint >> 16) & 255, g: (bigint >> 8) & 255, b: bigint & 255 };
}