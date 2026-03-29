// SVG Diagrams for Physics chapters — minimal, lavender-toned

export function ProjectileDiagram() {
  return (
    <svg viewBox="0 0 280 180" width="280" height="180" role="img">
      <title>Projectile Motion Diagram</title>
      {/* Ground */}
      <line
        x1="20"
        y1="155"
        x2="260"
        y2="155"
        stroke="#c4b5fd"
        strokeWidth="2"
      />
      {/* Parabolic arc */}
      <path
        d="M 30 155 Q 145 20 260 155"
        fill="none"
        stroke="#7c3aed"
        strokeWidth="2.5"
        strokeDasharray="6 3"
      />
      {/* Launch arrow */}
      <line
        x1="30"
        y1="155"
        x2="62"
        y2="110"
        stroke="#6d28d9"
        strokeWidth="2"
      />
      <polygon points="62,110 56,122 68,120" fill="#6d28d9" />
      {/* Velocity label */}
      <text
        x="55"
        y="105"
        fontSize="11"
        fill="#5b21b6"
        fontFamily="serif"
        fontStyle="italic"
      >
        u
      </text>
      {/* θ arc */}
      <path
        d="M 48 155 A 18 18 0 0 1 40 139"
        fill="none"
        stroke="#a78bfa"
        strokeWidth="1.5"
      />
      <text x="50" y="150" fontSize="10" fill="#7c3aed">
        θ
      </text>
      {/* Peak point */}
      <circle cx="145" cy="20" r="3" fill="#7c3aed" />
      <text x="148" y="18" fontSize="10" fill="#5b21b6">
        H (max height)
      </text>
      {/* Range label */}
      <line
        x1="30"
        y1="166"
        x2="260"
        y2="166"
        stroke="#a78bfa"
        strokeWidth="1"
        markerEnd="url(#arrowR)"
        markerStart="url(#arrowL)"
      />
      <text x="118" y="178" fontSize="10" fill="#6d28d9">
        Range R
      </text>
      {/* Dashed lines */}
      <line
        x1="30"
        y1="20"
        x2="145"
        y2="20"
        stroke="#c4b5fd"
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <line
        x1="145"
        y1="155"
        x2="145"
        y2="20"
        stroke="#c4b5fd"
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <defs>
        <marker
          id="arrowR"
          markerWidth="6"
          markerHeight="6"
          refX="3"
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L6,3 L0,6 Z" fill="#a78bfa" />
        </marker>
        <marker
          id="arrowL"
          markerWidth="6"
          markerHeight="6"
          refX="3"
          refY="3"
          orient="auto-start-reverse"
        >
          <path d="M0,0 L6,3 L0,6 Z" fill="#a78bfa" />
        </marker>
      </defs>
    </svg>
  );
}

export function WaveDiagram() {
  return (
    <svg viewBox="0 0 280 140" width="280" height="140" role="img">
      <title>Wave Motion Diagram</title>
      {/* Axis */}
      <line
        x1="10"
        y1="70"
        x2="270"
        y2="70"
        stroke="#c4b5fd"
        strokeWidth="1.5"
      />
      <polygon points="270,70 263,66 263,74" fill="#c4b5fd" />
      <text x="265" y="67" fontSize="10" fill="#7c3aed">
        x
      </text>
      {/* Sine wave */}
      <path
        d="M 20 70 C 40 20, 60 20, 80 70 C 100 120, 120 120, 140 70 C 160 20, 180 20, 200 70 C 220 120, 240 120, 260 70"
        fill="none"
        stroke="#7c3aed"
        strokeWidth="2.5"
      />
      {/* Amplitude */}
      <line
        x1="80"
        y1="70"
        x2="80"
        y2="20"
        stroke="#a78bfa"
        strokeWidth="1.5"
        strokeDasharray="3 2"
      />
      <text x="83" y="45" fontSize="10" fill="#5b21b6">
        A
      </text>
      {/* Wavelength */}
      <line
        x1="20"
        y1="130"
        x2="140"
        y2="130"
        stroke="#a78bfa"
        strokeWidth="1"
      />
      <polygon points="20,130 27,127 27,133" fill="#a78bfa" />
      <polygon points="140,130 133,127 133,133" fill="#a78bfa" />
      <text x="65" y="128" fontSize="10" fill="#6d28d9">
        λ (wavelength)
      </text>
      {/* Labels */}
      <circle cx="80" cy="20" r="2.5" fill="#7c3aed" />
      <text x="85" y="19" fontSize="10" fill="#5b21b6">
        Crest
      </text>
      <circle cx="140" cy="120" r="2.5" fill="#7c3aed" />
      <text x="145" y="124" fontSize="10" fill="#5b21b6">
        Trough
      </text>
      <text x="220" y="50" fontSize="11" fill="#7c3aed">
        → v
      </text>
    </svg>
  );
}

export function FreeBodyDiagram() {
  return (
    <svg viewBox="0 0 200 220" width="200" height="220" role="img">
      <title>Free Body Diagram showing Newton&apos;s Laws of Motion</title>
      {/* Ground */}
      <line
        x1="40"
        y1="170"
        x2="160"
        y2="170"
        stroke="#c4b5fd"
        strokeWidth="2"
      />
      {[50, 65, 80, 95, 110, 125, 140].map((x) => (
        <line
          key={x}
          x1={x}
          y1="170"
          x2={x - 8}
          y2="182"
          stroke="#c4b5fd"
          strokeWidth="1"
        />
      ))}
      {/* Block */}
      <rect
        x="80"
        y="120"
        width="40"
        height="40"
        fill="#ede9fe"
        stroke="#7c3aed"
        strokeWidth="2"
        rx="3"
      />
      <text x="90" y="145" fontSize="11" fill="#5b21b6" fontWeight="600">
        m
      </text>
      {/* Weight */}
      <line
        x1="100"
        y1="160"
        x2="100"
        y2="195"
        stroke="#6d28d9"
        strokeWidth="2"
      />
      <polygon points="100,200 96,190 104,190" fill="#6d28d9" />
      <text x="105" y="195" fontSize="11" fill="#5b21b6" fontStyle="italic">
        mg
      </text>
      {/* Normal */}
      <line
        x1="100"
        y1="120"
        x2="100"
        y2="85"
        stroke="#6d28d9"
        strokeWidth="2"
      />
      <polygon points="100,80 96,90 104,90" fill="#6d28d9" />
      <text x="104" y="85" fontSize="11" fill="#5b21b6">
        N
      </text>
      {/* Applied force */}
      <line
        x1="120"
        y1="140"
        x2="155"
        y2="140"
        stroke="#059669"
        strokeWidth="2"
      />
      <polygon points="160,140 150,136 150,144" fill="#059669" />
      <text x="158" y="145" fontSize="11" fill="#059669">
        F
      </text>
      {/* Friction */}
      <line
        x1="80"
        y1="140"
        x2="45"
        y2="140"
        stroke="#dc2626"
        strokeWidth="2"
      />
      <polygon points="40,140 50,136 50,144" fill="#dc2626" />
      <text x="24" y="145" fontSize="11" fill="#dc2626">
        f
      </text>
      <text x="55" y="115" fontSize="9" fill="#7c3aed">
        Free Body Diagram
      </text>
    </svg>
  );
}

export function GravitationDiagram() {
  return (
    <svg viewBox="0 0 280 130" width="280" height="130" role="img">
      <title>Gravitational Force between Two Masses</title>
      {/* Mass 1 */}
      <circle
        cx="55"
        cy="65"
        r="28"
        fill="#ede9fe"
        stroke="#7c3aed"
        strokeWidth="2"
      />
      <text x="42" y="62" fontSize="11" fill="#5b21b6" fontWeight="600">
        M₁
      </text>
      <text x="39" y="74" fontSize="9" fill="#7c3aed">
        (mass 1)
      </text>
      {/* Mass 2 */}
      <circle
        cx="225"
        cy="65"
        r="20"
        fill="#ede9fe"
        stroke="#7c3aed"
        strokeWidth="2"
      />
      <text x="215" y="62" fontSize="11" fill="#5b21b6" fontWeight="600">
        M₂
      </text>
      <text x="211" y="74" fontSize="9" fill="#7c3aed">
        (mass 2)
      </text>
      {/* Force arrows */}
      <line x1="83" y1="65" x2="115" y2="65" stroke="#6d28d9" strokeWidth="2" />
      <polygon points="115,65 105,61 105,69" fill="#6d28d9" />
      <text x="89" y="58" fontSize="10" fill="#5b21b6">
        F
      </text>
      <line
        x1="205"
        y1="65"
        x2="173"
        y2="65"
        stroke="#6d28d9"
        strokeWidth="2"
      />
      <polygon points="173,65 183,61 183,69" fill="#6d28d9" />
      <text x="188" y="58" fontSize="10" fill="#5b21b6">
        F
      </text>
      {/* Distance r */}
      <line
        x1="55"
        y1="100"
        x2="225"
        y2="100"
        stroke="#a78bfa"
        strokeWidth="1"
      />
      <polygon points="55,100 65,96 65,104" fill="#a78bfa" />
      <polygon points="225,100 215,96 215,104" fill="#a78bfa" />
      <text x="127" y="115" fontSize="11" fill="#6d28d9" fontStyle="italic">
        r
      </text>
      {/* Formula */}
      <text x="95" y="30" fontSize="11" fill="#4c1d95" fontFamily="monospace">
        F = GM₁M₂ / r²
      </text>
    </svg>
  );
}

export function WorkEnergyDiagram() {
  return (
    <svg viewBox="0 0 260 190" width="260" height="190" role="img">
      <title>Work and Energy on an Inclined Plane</title>
      {/* Inclined plane */}
      <polygon
        points="20,170 220,170 220,60"
        fill="#f5f3ff"
        stroke="#c4b5fd"
        strokeWidth="2"
      />
      {/* Ground */}
      <line
        x1="10"
        y1="170"
        x2="240"
        y2="170"
        stroke="#c4b5fd"
        strokeWidth="2"
      />
      {/* Block on slope */}
      <g transform="rotate(-27, 145, 115)">
        <rect
          x="125"
          y="100"
          width="40"
          height="30"
          fill="#ede9fe"
          stroke="#7c3aed"
          strokeWidth="2"
          rx="2"
        />
        <text x="135" y="119" fontSize="11" fill="#5b21b6" fontWeight="600">
          m
        </text>
      </g>
      {/* Weight */}
      <line
        x1="145"
        y1="130"
        x2="145"
        y2="168"
        stroke="#6d28d9"
        strokeWidth="2"
      />
      <polygon points="145,172 141,162 149,162" fill="#6d28d9" />
      <text x="150" y="162" fontSize="11" fill="#5b21b6" fontStyle="italic">
        mg
      </text>
      {/* Parallel component */}
      <line
        x1="145"
        y1="115"
        x2="183"
        y2="95"
        stroke="#059669"
        strokeWidth="2"
      />
      <polygon points="185,94 175,98 177,88" fill="#059669" />
      <text x="186" y="92" fontSize="10" fill="#059669">
        mg sinθ
      </text>
      {/* Normal component */}
      <line
        x1="145"
        y1="115"
        x2="125"
        y2="90"
        stroke="#dc2626"
        strokeWidth="2"
      />
      <polygon points="123,88 130,96 122,100" fill="#dc2626" />
      <text x="88" y="87" fontSize="10" fill="#dc2626">
        mg cosθ
      </text>
      {/* Angle */}
      <path
        d="M 200 170 A 20 20 0 0 0 195 151"
        fill="none"
        stroke="#a78bfa"
        strokeWidth="1.5"
      />
      <text x="205" y="162" fontSize="11" fill="#7c3aed">
        θ
      </text>
      {/* Height */}
      <line
        x1="228"
        y1="60"
        x2="228"
        y2="170"
        stroke="#a78bfa"
        strokeWidth="1"
        strokeDasharray="4 2"
      />
      <text x="232" y="120" fontSize="10" fill="#6d28d9">
        h
      </text>
    </svg>
  );
}

export function SHMDiagram() {
  return (
    <svg viewBox="0 0 280 160" width="280" height="160" role="img">
      <title>Simple Harmonic Motion Spring-Mass System</title>
      {/* Spring line */}
      <line x1="20" y1="60" x2="50" y2="60" stroke="#c4b5fd" strokeWidth="2" />
      {/* Spring coils */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path
          key={i}
          d={`M ${50 + i * 12} 60 C ${56 + i * 12} 45, ${56 + i * 12} 75, ${62 + i * 12} 60`}
          fill="none"
          stroke="#7c3aed"
          strokeWidth="2"
        />
      ))}
      <line
        x1="134"
        y1="60"
        x2="154"
        y2="60"
        stroke="#c4b5fd"
        strokeWidth="2"
      />
      {/* Block */}
      <rect
        x="154"
        y="40"
        width="40"
        height="40"
        fill="#ede9fe"
        stroke="#7c3aed"
        strokeWidth="2"
        rx="3"
      />
      <text x="164" y="65" fontSize="12" fill="#5b21b6" fontWeight="600">
        m
      </text>
      {/* Wall */}
      <rect x="10" y="40" width="10" height="40" fill="#ddd6fe" />
      {[45, 52, 59, 66, 72].map((y) => (
        <line
          key={y}
          x1="10"
          y1={y}
          x2="4"
          y2={y + 5}
          stroke="#a78bfa"
          strokeWidth="1"
        />
      ))}
      {/* Equilibrium */}
      <line
        x1="174"
        y1="90"
        x2="174"
        y2="130"
        stroke="#a78bfa"
        strokeWidth="1"
        strokeDasharray="4 2"
      />
      <text x="167" y="142" fontSize="9" fill="#7c3aed">
        x = 0
      </text>
      {/* Displacement */}
      <line
        x1="174"
        y1="100"
        x2="210"
        y2="100"
        stroke="#6d28d9"
        strokeWidth="2"
      />
      <polygon points="215,100 205,96 205,104" fill="#6d28d9" />
      <text x="218" y="104" fontSize="11" fill="#5b21b6" fontStyle="italic">
        x
      </text>
      {/* Restoring force */}
      <line
        x1="194"
        y1="115"
        x2="158"
        y2="115"
        stroke="#dc2626"
        strokeWidth="2"
      />
      <polygon points="153,115 163,111 163,119" fill="#dc2626" />
      <text x="166" y="130" fontSize="10" fill="#dc2626">
        F = −kx
      </text>
      {/* Labels */}
      <text x="50" y="140" fontSize="10" fill="#4c1d95" fontFamily="monospace">
        T = 2π√(m/k)
      </text>
      <text x="50" y="155" fontSize="9" fill="#7c3aed">
        E = ½kA² = constant
      </text>
    </svg>
  );
}

import type { ReactElement } from "react";
export const chapterDiagrams: Record<string, () => ReactElement> = {
  "motion-plane": ProjectileDiagram,
  waves: WaveDiagram,
  "laws-of-motion": FreeBodyDiagram,
  gravitation: GravitationDiagram,
  "work-energy-power": WorkEnergyDiagram,
  oscillations: SHMDiagram,
};
