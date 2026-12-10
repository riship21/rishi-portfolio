import type { CSSProperties } from "react";

type ArtworkProps = { slug: string; compact?: boolean; className?: string };

const colors: Record<string, [string, string]> = {
  optionsurface: ["#7be5bf", "#3c9cdb"],
  "caida-internet-measurement": ["#78a1ff", "#9b75ee"],
  "extension-security": ["#e9ba72", "#db8569"],
  "gait-recognition": ["#c3a1ff", "#8e80e5"],
  "llm-testing-research": ["#85dddb", "#65a9cf"],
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
    return <polyline key={row} points={points} fill="none" stroke={row > 6 ? "#7cf0c8" : "#65d4fa"} strokeOpacity={0.22 + row * 0.04} strokeWidth="1.6" />;
  });
  const cols = Array.from({ length: 15 }, (_, step) => {
    const t = step / 14;
    const x = 105 + t * 450;
    const hump = Math.exp(-Math.pow((t - 0.47) * 3.2, 2));
    const top = 200 - hump * 100 + Math.sin(t * 7.5) * 11 - 55;
    return <path key={step} d={`M ${x} ${top} L ${x + 37} ${top + 170}`} stroke="#8af5d8" strokeOpacity=".28" strokeWidth="1.4" />;
  });
  return (
    <>
      <g opacity=".45" stroke="#527c88" strokeWidth="1">
        <path d="M62 276 312 334 590 245" fill="none" />
        <path d="M62 276 62 96" />
        <path d="M62 276 590 245" strokeDasharray="4 8" />
        <path d="M62 276 312 334" strokeDasharray="4 8" />
      </g>
      <g>{cols}{rows}</g>
      <circle cx="322" cy="128" r="6" fill="#abffdc" />
      <circle cx="322" cy="128" r="20" fill="none" stroke="#abffdc" strokeOpacity=".35" strokeWidth="1.5" />
      <rect x="345" y="83" width="122" height="54" rx="9" fill="#0b202a" stroke="#4e897b" />
      <text x="359" y="105" fill="#95abaf" fontSize="11">STRIKE 100</text>
      <text x="359" y="124" fill="#b6ffe3" fontSize="14" fontWeight="bold">IV 0.28</text>
      <text x="35" y="93" fill="#547482" fontSize="10">IMPLIED VOLATILITY</text>
      <text x="474" y="323" fill="#547482" fontSize="10">EXPIRATION →</text>
    </>
  );
}

function NetworkArt() {
  const nodes = [
    [105, 88], [203, 64], [302, 92], [417, 60], [527, 123],
    [86, 218], [193, 169], [322, 206], [421, 169], [536, 256],
    [191, 302], [320, 293], [438, 319],
  ];
  const edges = [[0,1],[0,5],[0,6],[1,2],[1,6],[2,3],[2,6],[2,7],[3,4],[3,8],[4,8],[4,9],[5,6],[5,10],[6,7],[6,10],[6,11],[7,8],[7,11],[8,9],[8,11],[8,12],[9,12],[10,11],[11,12]];
  return (
    <>
      {edges.map(([a,b],i)=><line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#7798eb" strokeOpacity=".25" strokeWidth="1.8" />)}
      {nodes.map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={i===6?18:i===7?13:7} fill={i===6?"#7fb5fc":"#294366"} stroke="#9ab7ff" strokeWidth="1.3" /><circle cx={x} cy={y} r="2.4" fill="#ddf0ff" /></g>)}
      <rect x="240" y="114" width="158" height="39" rx="8" fill="#13253f" stroke="#526ea1"/>
      <text x="254" y="138" fill="#d0ddff" fontSize="12">AS64500 | RPKI VALID</text>
      <text x="42" y="333" fill="#647da5" fontSize="11">ROUTING | ASNs | PREFIXES</text>
    </>
  );
}

function SecurityArt() {
  return (
    <>
      <rect x="96" y="51" width="452" height="263" rx="16" fill="#101a25" stroke="#5f7388" strokeOpacity=".65"/>
      <path d="M96 93H548" stroke="#36495a"/>
      <circle cx="122" cy="73" r="5" fill="#e9a977"/><circle cx="140" cy="73" r="5" fill="#e6d082"/><circle cx="158" cy="73" r="5" fill="#8ccca3"/>
      <text x="195" y="78" fontSize="12" fill="#8b9da8">extension-permissions / audit</text>
      {[0,1,2].map(i=><g key={i}>
        <rect x="121" y={114+i*54} width="397" height="42" rx="8" fill="#192734" />
        <rect x="137" y={126+i*54} width="91" height="18" rx="6" fill={i===1?"#534332":"#263a43"}/>
        <text x="145" y={139+i*54} fontSize="11" fill={i===1?"#ffcd89":"#b8d5da"}>{["storage","tabs","scripting"][i]}</text>
        <text x="268" y={139+i*54} fontSize="11" fill="#899bab">{["permission checked","review access","static evidence"][i]}</text>
        <circle cx="489" cy={135+i*54} r="7" fill={i===1?"#ffb45f":"#7bd5ae"}/>
      </g>)}
      <text x="130" y="291" fill="#9eacc4" fontSize="12">3 declarations   |   1 flagged for review</text>
    </>
  );
}

function GaitArt() {
  const frames = [0,1,2,3,4,5];
  return (
    <>
      <text x="43" y="62" fill="#9181c3" fontSize="12">15-FRAME SELECTION</text>
      {frames.map((i)=>{
        const x=66+i*100; const y=96+(i%2)*8; const arm=i%2===0?12:-12;
        return <g key={i} opacity={i===1||i===4?".40":".94"}>
          <rect x={x-21} y="82" width="76" height="214" rx="9" fill={i===1||i===4?"#231d39":"#2b2146"} stroke={i===1||i===4?"#49415d":"#a695e8"} strokeOpacity=".7" strokeDasharray={i===1||i===4?"5 5":"none"}/>
          <circle cx={x+18} cy={y+30} r="17" fill="#bdb0fb" />
          <rect x={x+7} y={y+49} width="23" height="82" rx="10" fill="#bdb0fb" />
          <path d={`M ${x+15} ${y+130} l ${arm} 62 M ${x+22} ${y+130} l ${-arm} 62 M ${x+14} ${y+65} l ${-arm} 55 M ${x+26} ${y+65} l ${arm} 48`} fill="none" stroke="#bdb0fb" strokeWidth="11" strokeLinecap="round" />
          <text x={x} y="313" fontSize="10" fill="#aaa0d9">F{i+1}</text>
        </g>;
      })}
    </>
  );
}

function ResearchArt() {
  const a=[50,78,110,136,176,220]; const b=[64,91,143,173,198,264];
  return (
    <>
      <rect x="65" y="74" width="518" height="240" rx="13" fill="#10222a" stroke="#3f6973"/>
      <text x="96" y="104" fill="#95bdc5" fontSize="12">FAULT DETECTION | STUDY OVERVIEW</text>
      {a.map((_,i)=><g key={i}><path d={`M ${95+i*78} 280 V ${280-a[i]}`} stroke="#78b4cd" strokeWidth="22" strokeLinecap="round"/><path d={`M ${126+i*78} 280 V ${280-b[i]}`} stroke="#6de8bc" strokeWidth="22" strokeLinecap="round"/></g>)}
      <path d="M96 282H548" stroke="#6b8792"/>
      <circle cx="110" cy="331" r="6" fill="#78b4cd"/><text x="126" y="335" fill="#99b3bc" fontSize="11">Existing tests</text>
      <circle cx="286" cy="331" r="6" fill="#6de8bc"/><text x="303" y="335" fill="#99b3bc" fontSize="11">Context-assisted LLM</text>
    </>
  );
}

export default function Artwork({ slug, compact=false, className="" }: ArtworkProps) {
  const [primary, secondary]= colors[slug] || colors.optionsurface;
  return <div className={`artwork artwork-${slug} ${compact?"artwork-compact":""} ${className}`} style={{"--art-primary":primary,"--art-secondary":secondary} as CSSProperties}>
    <div className="artwork-glow" aria-hidden="true" />
    <svg viewBox="0 0 640 365" preserveAspectRatio="xMidYMid meet" role="img" aria-label={`Abstract technical illustration for ${slug.replaceAll("-"," ")}`}>
      {slug==="optionsurface"?<SurfaceArt/>:slug==="caida-internet-measurement"?<NetworkArt/>:slug==="extension-security"?<SecurityArt/>:slug==="gait-recognition"?<GaitArt/>:<ResearchArt/>}
    </svg>
    <div className="artwork-corner">RP <span> / </span> BUILD 0{Object.keys(colors).indexOf(slug)+1}</div>
  </div>;
}
