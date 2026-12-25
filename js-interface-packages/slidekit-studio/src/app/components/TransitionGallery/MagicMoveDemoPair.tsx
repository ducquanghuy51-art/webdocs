import { SlideMathBlock, SlideMorphElement } from '../../../lib';

/**
 * Shared-element 2-slide showcase built specifically for Apple Keynote *Magic Move*
 * and PowerPoint *Morph* demonstrations inside the Transitions Gallery.
 * Shares 5 `<SlideMorphElement morphId="...">` targets: badge, title, KaTeX formula card,
 * SVG complexity diagram card, and KPI metric card.
 */
export function MagicMoveDemoSlideA() {
  return (
    <section
      aria-label="Magic Move Demo — Slide A: Bài toán gốc"
      data-magic-slide="A"
      className="w-full h-full bg-[#FAF8F4] text-[#18181B] relative overflow-hidden flex flex-col justify-between px-[72px] py-[52px]"
    >
      <div className="absolute top-0 inset-x-0 h-[4px] bg-[#1E40AF]" aria-hidden="true" />

      {/* Top Metadata Strip */}
      <header className="flex items-center justify-between">
        <SlideMorphElement
          morphId="mm-badge"
          layoutMode="position"
          className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1E40AF]/10 border border-[#1E40AF]/20 text-[12px] font-mono font-semibold text-[#1E40AF] uppercase tracking-[0.08em]"
        >
          <span>CS305 · Magic Move 01/02</span>
        </SlideMorphElement>

        <SlideMorphElement
          morphId="mm-kpi"
          className="px-4 py-2 rounded-xl bg-white border border-[#DFD8CA] shadow-xs flex items-center gap-3"
        >
          <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#71717A]">
            Độ phức tạp
          </span>
          <span className="text-[18px] font-mono font-bold text-[#1E40AF] tabular-nums">
            Θ(n log n)
          </span>
        </SlideMorphElement>
      </header>

      {/* Main Two-Column Composition */}
      <div className="grid grid-cols-12 gap-10 items-center my-auto">
        <div className="col-span-6 space-y-6">
          <SlideMorphElement morphId="mm-title" layoutMode="position">
            <h1 className="font-serif text-[46px] leading-[1.12] font-bold tracking-[-0.02em] text-[#18181B]">
              Định lý Thợ (Master Theorem) &amp; Cây Đệ quy
            </h1>
          </SlideMorphElement>

          <p className="text-[17px] leading-[1.6] text-[#52525B]">
            Khi chia bài toán kích thước <em className="font-serif">n</em> thành{' '}
            <strong className="text-[#18181B]">a</strong> bài toán con kích thước{' '}
            <em className="font-serif">n/b</em>, chi phí tổng được xác định bởi sự cân bằng giữa số
            nhánh đệ quy và hàm ghép <em className="font-serif">f(n)</em>.
          </p>

          {/* Formula Card starts compact on bottom-left */}
          <SlideMorphElement
            morphId="mm-formula"
            className="p-5 rounded-2xl bg-white border border-[#DFD8CA] shadow-[0_12px_32px_-16px_rgba(24,24,27,0.18)]"
          >
            <div className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#71717A] mb-2">
              Hệ thức truy hồi chuẩn
            </div>
            <div className="text-[22px] text-[#18181B]">
              <SlideMathBlock
                latex="T(n) = a\,T\!\left(\frac{n}{b}\right) + f(n)"
                displayMode={true}
              />
            </div>
          </SlideMorphElement>
        </div>

        {/* Diagram Card starts tall on right */}
        <div className="col-span-6">
          <SlideMorphElement
            morphId="mm-diagram"
            className="p-6 rounded-2xl bg-[#11131A] text-white border border-white/10 shadow-[0_24px_56px_-20px_rgba(17,19,26,0.45)]"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[12px] font-mono uppercase tracking-[0.08em] text-sky-300">
                Cây phân rã · a = 2, b = 2
              </span>
              <span className="text-[11px] font-mono text-zinc-400">Chiều sâu log₂ n</span>
            </div>
            <svg viewBox="0 0 460 270" className="w-full h-[250px]" aria-hidden="true">
              {/* Tree edges */}
              <g stroke="rgba(148,163,184,0.35)" strokeWidth="2">
                <line x1="230" y1="44" x2="125" y2="128" />
                <line x1="230" y1="44" x2="335" y2="128" />
                <line x1="125" y1="128" x2="72" y2="216" />
                <line x1="125" y1="128" x2="178" y2="216" />
                <line x1="335" y1="128" x2="282" y2="216" />
                <line x1="335" y1="128" x2="388" y2="216" />
              </g>
              {/* Level 0 */}
              <rect x="180" y="20" width="100" height="42" rx="10" fill="#1E40AF" />
              <text x="230" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontFamily="monospace">
                c · n
              </text>
              {/* Level 1 */}
              <rect x="78" y="106" width="94" height="40" rx="9" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
              <text x="125" y="131" textAnchor="middle" fill="#E2E8F0" fontSize="14" fontFamily="monospace">
                c · n/2
              </text>
              <rect x="288" y="106" width="94" height="40" rx="9" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
              <text x="335" y="131" textAnchor="middle" fill="#E2E8F0" fontSize="14" fontFamily="monospace">
                c · n/2
              </text>
              {/* Level 2 */}
              {[72, 178, 282, 388].map((cx) => (
                <g key={cx}>
                  <rect x={cx - 42} y="196" width="84" height="36" rx="8" fill="#0F172A" stroke="rgba(148,163,184,0.4)" />
                  <text x={cx} y="219" textAnchor="middle" fill="#94A3B8" fontSize="13" fontFamily="monospace">
                    c · n/4
                  </text>
                </g>
              ))}
            </svg>
          </SlideMorphElement>
        </div>
      </div>

      <footer className="pt-3 border-t border-[#DFD8CA] flex items-center justify-between text-[12.5px] font-mono text-[#71717A]">
        <span>Trạng thái A · Giới thiệu công thức &amp; cấu trúc phân rã</span>
        <span>5 MorphElements đang liên kết</span>
      </footer>
    </section>
  );
}

export function MagicMoveDemoSlideB() {
  return (
    <section
      aria-label="Magic Move Demo — Slide B: Khai triển & Kết luận"
      data-magic-slide="B"
      className="w-full h-full bg-[#090C14] text-white relative overflow-hidden flex flex-col justify-between px-[72px] py-[52px]"
    >
      <div
        className="absolute inset-0 obsidian-dot-grid opacity-45 pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute top-0 inset-x-0 h-[4px] bg-sky-400" aria-hidden="true" />

      {/* Top Row: Title glides up-left while Badge moves to top-right */}
      <header className="relative z-10 flex items-start justify-between gap-6">
        <SlideMorphElement morphId="mm-title" layoutMode="position" className="max-w-[780px]">
          <h1 className="font-serif text-[34px] leading-[1.16] font-bold tracking-[-0.02em] text-white">
            Định lý Thợ (Master Theorem) &amp; Cây Đệ quy
          </h1>
        </SlideMorphElement>

        <SlideMorphElement
          morphId="mm-badge"
          layoutMode="position"
          className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-400/15 border border-sky-400/30 text-[12px] font-mono font-semibold text-sky-300 uppercase tracking-[0.08em] shrink-0"
        >
          <span>CS305 · Magic Move 02/02</span>
        </SlideMorphElement>
      </header>

      {/* Main Re-Arranged Layout: Formula expands top-wide, Diagram slides bottom-left, KPI anchors bottom-right */}
      <div className="relative z-10 grid grid-cols-12 gap-7 items-stretch my-auto">
        {/* Formula Card morphs & expands into wide focal proof block across top */}
        <div className="col-span-12">
          <SlideMorphElement
            morphId="mm-formula"
            className="px-8 py-6 rounded-2xl bg-white/[0.06] border border-sky-400/30 backdrop-blur-md flex items-center justify-between gap-8 shadow-[0_20px_50px_-24px_rgba(56,189,248,0.45)]"
          >
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-sky-300 mb-2">
                Trường hợp cân bằng (Case 2 · Tổng mỗi tầng bằng nhau)
              </div>
              <div className="text-[26px] text-white">
                <SlideMathBlock
                  latex="T(n) = 2\,T\!\left(\frac{n}{2}\right) + c\,n \;=\; \sum_{k=0}^{\log_2 n - 1} c\,n \;=\; \Theta(n \log n)"
                  displayMode={true}
                />
              </div>
            </div>
          </SlideMorphElement>
        </div>

        {/* Diagram Card morphs to bottom-left horizontal strip */}
        <div className="col-span-7">
          <SlideMorphElement
            morphId="mm-diagram"
            className="h-full p-5 rounded-2xl bg-[#111624] text-white border border-white/10 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[12px] font-mono uppercase tracking-[0.08em] text-sky-300">
                Tổng chi phí từng tầng · Mỗi tầng = c·n
              </span>
              <span className="text-[11px] font-mono text-zinc-400">Merge Sort / FFT</span>
            </div>
            <div className="space-y-2.5">
              {[
                { label: 'Tầng 0 (1 nút)', width: '100%', val: 'c · n' },
                { label: 'Tầng 1 (2 nút)', width: '100%', val: '2 × (c·n/2) = c · n' },
                { label: 'Tầng 2 (4 nút)', width: '100%', val: '4 × (c·n/4) = c · n' },
              ].map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex justify-between text-[11.5px] font-mono text-zinc-300">
                    <span>{row.label}</span>
                    <span className="text-sky-300">{row.val}</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      style={{ width: row.width }}
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-sky-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </SlideMorphElement>
        </div>

        {/* KPI Card morphs from small top-right pill into bold bottom-right focal conclusion card */}
        <div className="col-span-5">
          <SlideMorphElement
            morphId="mm-kpi"
            className="h-full p-6 rounded-2xl bg-gradient-to-br from-[#1E3A8A] to-[#0F172A] border border-sky-400/35 flex flex-col justify-between"
          >
            <span className="text-[11.5px] font-mono uppercase tracking-[0.1em] text-sky-200">
              Kết luận tiệm cận
            </span>
            <div>
              <div className="text-[44px] font-mono font-bold tracking-tight text-white tabular-nums">
                Θ(n log n)
              </div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-sky-100/80">
                Khi <code className="font-mono text-white">f(n) = Θ(n^(log_b a))</code>, mọi tầng
                cây đóng góp đồng đều qua <code className="font-mono text-white">log₂ n</code> tầng.
              </p>
            </div>
          </SlideMorphElement>
        </div>
      </div>

      <footer className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between text-[12.5px] font-mono text-zinc-400">
        <span>Trạng thái B · Phân tích tổng tầng &amp; hội tụ tiệm cận</span>
        <span className="text-sky-300">Shared layoutId: mm-title · mm-formula · mm-diagram · mm-kpi</span>
      </footer>
    </section>
  );
}
