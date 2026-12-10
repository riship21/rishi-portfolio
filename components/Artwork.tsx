import type { CSSProperties } from "react";

type ArtworkProps = { slug: string; compact?: boolean; className?: string };

const colors: Record<string, [string, string]> = {
  optionsurface: ["#7be5bf", "#3c9cdb"],
  "caida-internet-measurement": ["#78a1ff", "#9b75ee"],
  "extension-security": ["#e9ba72", "#db8569"],
  "gait-recognition": ["#c3a1ff", "#8e80e5"],
  "llm-testing-research": ["#85dddb", "#65a9cf"],
};

const descriptions: Record<string, string> = {
  optionsurface: "Conceptual wireframe surface with a selected point",
  "caida-internet-measurement": "Conceptual network of connected routing nodes",
  "extension-security": "Conceptual source code and a shield with a permission keyhole",
  "gait-recognition": "Conceptual sequence of walking silhouettes with selected frames",
  "llm-testing-research": "Conceptual workflow from source code to test suites and bug inspection",
};

function SurfaceArt() {
  const rows = Array.from({ length: 11 }, (_, row) => {
    const points = Array.from({ length: 30 }, (_, step) => {
      const t = step / 29;
      const x = 105 + t * 450 + row * 3.2;
      const skew = (row - 5) * 11;
      const hump = Math.exp(-Math.pow((t - 0.47) * 3.2, 2));
      const wave = Math.sin(t * 7.5 + row * 0.23) * 11;
      const y = 200 + row * 10.5 - hump * (100 - row * 2) + wave + skew;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");
    return <polyline key={row} points={points} fill="none" stroke={row > 6 ? "#8df4cd" : "#83ddff"} strokeOpacity={0.4 + row * 0.045} strokeWidth="2.8" />;
  });
  const cols = Array.from({ length: 15 }, (_, step) => {
    const t = step / 14;
    const x = 105 + t * 450;
    const hump = Math.exp(-Math.pow((t - 0.47) * 3.2, 2));
    const top = 200 - hump * 100 + Math.sin(t * 7.5) * 11 - 55;
    return <path key={step} d={`M ${x} ${top} L ${x + 37} ${top + 170}`} stroke="#9af5dc" strokeOpacity=".42" strokeWidth="2.2" />;
  });

  return (
    <>
      <g opacity=".6" stroke="#7ca8b4" strokeWidth="2" fill="none">
        <path d="M62 276 312 334 590 245" />
        <path d="M62 276 62 96" />
        <path d="M62 276 590 245" strokeDasharray="4 8" />
      </g>
      <g>{cols}{rows}</g>
      <circle cx="322" cy="128" r="45" fill="#a9f6d9" fillOpacity=".09" />
      <circle cx="322" cy="128" r="27" fill="#a9f6d9" fillOpacity=".1" stroke="#a9f6d9" strokeWidth="2.5" />
      <circle cx="322" cy="128" r="10" fill="#c9ffe8" />
      <path d="M354 157 365 197 375 181 393 190 399 179 381 170 399 159Z" fill="#a9f6d9" stroke="#0e282b" strokeWidth="3" strokeLinejoin="round" />
    </>
  );
}

function NetworkArt() {
  const nodes = [
    [105, 88], [203, 64], [302, 92], [417, 60], [527, 123],
    [86, 218], [193, 169], [322, 206], [421, 169], [536, 256],
    [191, 302], [320, 293], [438, 319],
  ];
  const edges = [[0, 1], [0, 5], [0, 6], [1, 2], [1, 6], [2, 3], [2, 6], [2, 7], [3, 4], [3, 8], [4, 8], [4, 9], [5, 6], [5, 10], [6, 7], [6, 10], [6, 11], [7, 8], [7, 11], [8, 9], [8, 11], [8, 12], [9, 12], [10, 11], [11, 12]];

  return (
    <>
      <circle cx="193" cy="169" r="66" fill="#91aaff" fillOpacity=".08" />
      <circle cx="193" cy="169" r="43" fill="none" stroke="#a8bfff" strokeOpacity=".2" strokeWidth="2" />
      {edges.map(([a, b], i) => <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#8faeff" strokeOpacity=".42" strokeWidth="2.5" />)}
      <path d="M105 88 193 169 320 293 438 319 536 256" fill="none" stroke="#b5ceff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i === 6 ? 23 : i === 7 ? 16 : 10} fill={i === 6 ? "#8dbbff" : "#294366"} stroke="#b2c9ff" strokeWidth="2.5" />
          <circle cx={x} cy={y} r={i === 6 ? 5 : 3} fill="#e3efff" />
        </g>
      ))}
    </>
  );
}

function SecurityArt() {
  return (
    <>
      <rect x="78" y="53" width="484" height="266" rx="20" fill="#111d26" stroke="#8c959b" strokeOpacity=".65" strokeWidth="2" />
      <path d="M78 98H562" stroke="#74828d" strokeOpacity=".55" strokeWidth="2" />
      {[106, 126, 146].map(x => <circle key={x} cx={x} cy="76" r="5.5" fill="#d5b48c" />)}
      <rect x="104" y="121" width="235" height="170" rx="14" fill="#1b2932" stroke="#b49d80" strokeOpacity=".25" strokeWidth="2" />
      <path d="M182 154 155 180 182 206 M257 154 284 180 257 206 M238 145 204 216" fill="none" stroke="#f0c58c" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M147 248H291 M147 265H247" stroke="#acb7bd" strokeOpacity=".6" strokeWidth="5" strokeLinecap="round" />
      <path d="M349 204H374" stroke="#f0c58c" strokeOpacity=".7" strokeWidth="3" strokeDasharray="3 7" strokeLinecap="round" />
      <path d="M444 118 505 140V191C505 239 479 270 444 289C409 270 383 239 383 191V140Z" fill="#332f29" stroke="#f0c58c" strokeWidth="5" strokeLinejoin="round" />
      <path d="M444 135 488 151V191C488 226 471 251 444 269C417 251 400 226 400 191V151Z" fill="#f0c58c" fillOpacity=".08" />
      <circle cx="444" cy="184" r="15" fill="none" stroke="#f8d8ad" strokeWidth="5" />
      <path d="M444 200V226" stroke="#f8d8ad" strokeWidth="7" strokeLinecap="round" />
    </>
  );
}

function GaitArt() {
  const strides = [24, 8, -20, -8];

  return (
    <>
      <path d="M46 314H594" stroke="#b6a5e9" strokeOpacity=".4" strokeWidth="2" />
      {strides.map((stride, i) => {
        const x = 55 + i * 139;
        const center = x + 56;
        const selected = i === 1 || i === 3;
        return (
          <g key={i} opacity={selected ? 1 : 0.5}>
            <rect x={x} y="66" width="112" height="238" rx="15" fill={selected ? "#30264c" : "#221c36"} stroke="#b9a9ef" strokeWidth={selected ? 3 : 2} strokeDasharray={selected ? undefined : "5 7"} />
            <circle cx={center} cy="112" r="17" fill="#d6c7ff" />
            <path d={`M ${center} 148 L ${center + 3} 210`} stroke="#d6c7ff" strokeWidth="24" strokeLinecap="round" />
            <path d={`M ${center} 153 L ${center - stride - 9} 194 M ${center} 153 L ${center + stride + 9} 193`} stroke="#d6c7ff" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M ${center + 3} 207 L ${center + stride} 272 M ${center + 3} 207 L ${center - stride} 272`} stroke="#d6c7ff" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })}
    </>
  );
}

function ResearchArt() {
  return (
    <>
      <path d="M198 182H237 M397 182H435" stroke="#a8e8e4" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M226 172 237 182 226 192 M424 172 435 182 424 192" fill="none" stroke="#a8e8e4" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="48" y="99" width="150" height="181" rx="16" fill="#142931" stroke="#8dc9d8" strokeWidth="2.5" />
      <path d="M48 135H198" stroke="#8dc9d8" strokeOpacity=".5" strokeWidth="2" />
      {[66, 81, 96].map(x => <circle key={x} cx={x} cy="117" r="4" fill="#a0e0e2" />)}
      <path d="M96 167 75 187 96 207 M151 167 172 187 151 207 M135 160 113 215" fill="none" stroke="#b2eeed" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M78 241H167 M78 255H139" stroke="#90c1cf" strokeOpacity=".65" strokeWidth="4" strokeLinecap="round" />
      <rect x="268" y="85" width="128" height="180" rx="13" fill="#17333c" stroke="#73b4c3" strokeWidth="2.5" />
      <rect x="247" y="104" width="136" height="185" rx="14" fill="#163039" stroke="#a0e0e2" strokeWidth="3" />
      <rect x="287" y="94" width="56" height="23" rx="8" fill="#a0e0e2" />
      {[149, 193, 237].map(y => (
        <g key={y}>
          <rect x="268" y={y} width="18" height="18" rx="4" fill="none" stroke="#b2eeed" strokeWidth="2.5" />
          <path d={`M300 ${y + 9}H361`} stroke="#a0d5db" strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="512" cy="180" r="75" fill="#a0e0e2" fillOpacity=".06" />
      <path d="M557 225 591 259" stroke="#a4dedf" strokeWidth="17" strokeLinecap="round" />
      <circle cx="512" cy="180" r="62" fill="#142c35" stroke="#b2eeed" strokeWidth="5" />
      <path d="M500 157 494 145 M524 157 530 145 M493 169H481 M493 183H477 M493 197 482 205 M531 169H543 M531 183H547 M531 197 542 205" fill="none" stroke="#8fd2d7" strokeWidth="4" strokeLinecap="round" />
      <rect x="493" y="157" width="38" height="51" rx="17" fill="#a0e0e2" fillOpacity=".12" stroke="#a0e0e2" strokeWidth="3.5" />
      <path d="M512 167V198" stroke="#a0e0e2" strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

export default function Artwork({ slug, compact = false, className = "" }: ArtworkProps) {
  const [primary, secondary] = colors[slug] || colors.optionsurface;

  return (
    <div className={`artwork artwork-${slug} ${compact ? "artwork-compact" : ""} ${className}`} style={{ "--art-primary": primary, "--art-secondary": secondary } as CSSProperties}>
      <div className="artwork-glow" aria-hidden="true" />
      <svg viewBox="0 0 640 365" preserveAspectRatio="xMidYMid meet" role="img" aria-label={descriptions[slug] || "Conceptual software development illustration"}>
        {slug === "optionsurface" ? <SurfaceArt /> : slug === "caida-internet-measurement" ? <NetworkArt /> : slug === "extension-security" ? <SecurityArt /> : slug === "gait-recognition" ? <GaitArt /> : <ResearchArt />}
      </svg>
    </div>
  );
}
