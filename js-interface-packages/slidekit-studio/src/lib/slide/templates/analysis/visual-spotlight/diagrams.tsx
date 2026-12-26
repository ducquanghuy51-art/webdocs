'use client';

export type VisualDiagramPreset = 'vector-projection' | 'gradient-descent' | 'dp-dag';

export interface DiagramPalette {
  grid: string;
  axis: string;
  ink: string;
  muted: string;
  primary: string;
  secondary: string;
  surface: string;
}

export function SpotlightDiagramSvg({
  preset,
  palette,
}: {
  preset: VisualDiagramPreset;
  palette: DiagramPalette;
}) {
  if (preset === 'gradient-descent') {
    return (
      <svg
        viewBox="0 0 640 400"
        className="w-full h-full"
        role="img"
        aria-label="Đồ thị hội tụ Gradient Descent trên hàm lồi"
      >
        <defs>
          <pattern id={`gd-grid-${preset}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke={palette.grid} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="640" height="400" fill="url(#gd-grid-gradient-descent)" />
        {/* Axes */}
        <line x1="64" y1="340" x2="588" y2="340" stroke={palette.axis} strokeWidth="1.6" />
        <line x1="64" y1="340" x2="64" y2="42" stroke={palette.axis} strokeWidth="1.6" />
        {/* Convex parabola f(x) */}
        <path
          d="M 110 74 Q 332 478 554 74"
          fill="none"
          stroke={palette.primary}
          strokeWidth="3"
        />
        {/* Tangent line at x_0 */}
        <line
          x1="120"
          y1="100"
          x2="275"
          y2="294"
          stroke={palette.secondary}
          strokeWidth="1.8"
          strokeDasharray="6 5"
        />
        {/* Step arrows x_0 -> x_1 -> x_2 -> x* */}
        <path
          d="M 176 170 L 238 232 L 290 264 L 332 276"
          fill="none"
          stroke={palette.secondary}
          strokeWidth="2.5"
        />
        {[
          { x: 176, y: 170, label: 'x₀' },
          { x: 238, y: 232, label: 'x₁' },
          { x: 290, y: 264, label: 'x₂' },
          { x: 332, y: 276, label: 'x*' },
        ].map((pt, idx) => (
          <g key={pt.label}>
            <line
              x1={pt.x}
              y1={pt.y}
              x2={pt.x}
              y2="340"
              stroke={palette.axis}
              strokeWidth="1"
              strokeDasharray="3 4"
            />
            <circle
              cx={pt.x}
              cy={pt.y}
              r={idx === 3 ? 6.5 : 5}
              fill={idx === 3 ? palette.secondary : palette.primary}
              stroke={palette.surface}
              strokeWidth="2"
            />
            <text
              x={pt.x}
              y="362"
              textAnchor="middle"
              fill={idx === 3 ? palette.secondary : palette.ink}
              fontSize="17"
              fontWeight="600"
              fontFamily="var(--theme-font-mono)"
            >
              {pt.label}
            </text>
          </g>
        ))}
        <text
          x="520"
          y="74"
          fill={palette.primary}
          fontSize="18"
          fontWeight="600"
          fontFamily="var(--theme-font-mono)"
        >
          f(x)
        </text>
        <text
          x="356"
          y="272"
          fill={palette.secondary}
          fontSize="16"
          fontWeight="600"
          fontFamily="var(--theme-font-mono)"
        >
          ∇f(x*) = 0
        </text>
        <text
          x="78"
          y="58"
          fill={palette.muted}
          fontSize="15.5"
          fontFamily="var(--theme-font-mono)"
        >
          Loss L(θ)
        </text>
      </svg>
    );
  }

  if (preset === 'dp-dag') {
    const nodes = [
      { id: '0,0', x: 112, y: 110, active: false },
      { id: '0,1', x: 248, y: 110, active: false },
      { id: '0,2', x: 384, y: 110, active: false },
      { id: '0,3', x: 520, y: 110, active: false },
      { id: '1,0', x: 112, y: 210, active: false },
      { id: '1,1', x: 248, y: 210, active: true },
      { id: '1,2', x: 384, y: 210, active: true },
      { id: '1,3', x: 520, y: 210, active: false },
      { id: '2,0', x: 112, y: 310, active: false },
      { id: '2,1', x: 248, y: 310, active: false },
      { id: '2,2', x: 384, y: 310, active: true },
      { id: '2,3', x: 520, y: 310, active: true },
    ];
    return (
      <svg
        viewBox="0 0 640 400"
        className="w-full h-full"
        role="img"
        aria-label="Đồ thị DAG chuyển tiếp trạng thái Quy hoạch Động"
      >
        <rect width="640" height="400" fill={palette.surface} />
        {/* Rolling array band highlight on row 1 and row 2 */}
        <rect
          x="56"
          y="174"
          width="528"
          height="72"
          rx="8"
          fill={palette.primary}
          fillOpacity="0.08"
          stroke={palette.primary}
          strokeOpacity="0.35"
          strokeDasharray="5 4"
        />
        <rect
          x="56"
          y="274"
          width="528"
          height="72"
          rx="8"
          fill={palette.secondary}
          fillOpacity="0.08"
          stroke={palette.secondary}
          strokeOpacity="0.4"
        />
        <text x="64" y="164" fill={palette.primary} fontSize="15" fontWeight="600" fontFamily="var(--theme-font-mono)">
          prev[j] — Hàng i−1
        </text>
        <text x="64" y="264" fill={palette.secondary} fontSize="15" fontWeight="600" fontFamily="var(--theme-font-mono)">
          curr[j] — Hàng i (đang tính)
        </text>

        {/* Transition arrows into (2,2) */}
        <line x1="248" y1="210" x2="362" y2="296" stroke={palette.secondary} strokeWidth="2.5" />
        <line x1="384" y1="210" x2="384" y2="282" stroke={palette.secondary} strokeWidth="2.5" />
        <line x1="384" y1="310" x2="492" y2="310" stroke={palette.primary} strokeWidth="2.2" />

        {nodes.map((n) => (
          <g key={n.id}>
            <rect
              x={n.x - 36}
              y={n.y - 20}
              width="72"
              height="40"
              rx="6"
              fill={n.id === '2,2' ? palette.secondary : palette.surface}
              stroke={n.active ? palette.primary : palette.axis}
              strokeWidth={n.active ? 2.2 : 1.3}
            />
            <text
              x={n.x}
              y={n.y + 5}
              textAnchor="middle"
              fill={n.id === '2,2' ? '#FFFFFF' : palette.ink}
              fontSize="15.5"
              fontWeight="600"
              fontFamily="var(--theme-font-mono)"
            >
              dp[{n.id}]
            </text>
          </g>
        ))}

        <text textAnchor="middle" fill={palette.muted} fontSize="15.5" fontFamily="var(--theme-font-mono)">
          <tspan x="320" y="40">dp[i][j] chỉ phụ thuộc vào prev[j] và prev[j−w]</tspan>
          <tspan x="320" y="64">⇒ Khử chiều bộ nhớ O(W)</tspan>
        </text>
      </svg>
    );
  }

  // Default: vector-projection
  return (
    <svg
      viewBox="0 0 640 400"
      className="w-full h-full"
      role="img"
      aria-label="Sơ đồ phép chiếu trực giao và phân rã không gian con"
    >
      <defs>
        <pattern id="vp-grid-main" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke={palette.grid} strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="400" fill="url(#vp-grid-main)" />
      {/* Axes */}
      <line x1="76" y1="322" x2="582" y2="322" stroke={palette.axis} strokeWidth="1.6" />
      <line x1="76" y1="322" x2="76" y2="48" stroke={palette.axis} strokeWidth="1.6" />
      {/* Orthogonal error vector */}
      <line
        x1="418"
        y1="108"
        x2="418"
        y2="322"
        stroke={palette.secondary}
        strokeWidth="2.2"
        strokeDasharray="6 5"
      />
      {/* Right angle symbol */}
      <path d="M 398 322 L 398 302 L 418 302" fill="none" stroke={palette.secondary} strokeWidth="1.8" />
      {/* Base vector v */}
      <line x1="76" y1="322" x2="536" y2="322" stroke={palette.ink} strokeWidth="2.6" />
      {/* Projected vector */}
      <line x1="76" y1="322" x2="418" y2="322" stroke={palette.secondary} strokeWidth="5" />
      {/* Vector u */}
      <line x1="76" y1="322" x2="418" y2="108" stroke={palette.primary} strokeWidth="3.2" />
      {/* Endpoints */}
      <circle cx="76" cy="322" r="5" fill={palette.ink} />
      <circle cx="418" cy="108" r="6" fill={palette.primary} />
      <circle cx="418" cy="322" r="6" fill={palette.secondary} />
      {/* Labels */}
      <text x="230" y="196" fill={palette.primary} fontSize="18" fontWeight="700" fontFamily="var(--theme-font-mono)">
        u
      </text>
      <text x="434" y="218" fill={palette.secondary} fontSize="18" fontWeight="600" fontFamily="var(--theme-font-mono)">
        e = u − proj_v(u)
      </text>
      <text x="434" y="242" fill={palette.secondary} fontSize="18" fontWeight="600" fontFamily="var(--theme-font-mono)">
        e ⊥ v
      </text>
      <text x="218" y="356" fill={palette.secondary} fontSize="18" fontWeight="700" fontFamily="var(--theme-font-mono)">
        proj_v(u) = (u·v / ‖v‖²) v
      </text>
      <text x="550" y="328" fill={palette.ink} fontSize="16" fontWeight="600" fontFamily="var(--theme-font-mono)">
        v
      </text>
      <text x="58" y="346" fill={palette.muted} fontSize="17" fontFamily="var(--theme-font-mono)">
        O
      </text>
    </svg>
  );
}
