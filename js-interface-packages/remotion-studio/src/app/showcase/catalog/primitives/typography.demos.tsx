import React from 'react';
import {
  useVideoTheme,
  Fade,
} from '@lib/core';
import {
  Latex,
  KineticText,
  VideoKicker,
  VideoHeading,
  VideoBody,
  VideoCaption,
  RichMathText,
  ScientificNumber,
  BulletRevealList,
  AnnotatedEquation,
  KaraokeCaption,
  InlineEmphasisText,
  RotatingText,
  TimecodeCounter,
  AnimatedNumber,
  EquationSweep,
} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const LatexDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={64}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 36,
  alignItems: 'center',
  width: '100%'}}>
        <Fade inFrames={16}>
          <Latex
            latex="\int_0^2 x^2 \,
  dx = \left[ \frac{x^3}{3} \right]_0^2 = \frac{8}{3}"
            displayMode
            fontSize={66}
            color={theme.colors.textPrimary}
            colorMap={{
              'x^2': 0,
  'dx': 1,
  '\\frac{x^3}{3}': 'accent',
  '\\frac{8}{3}': 'success',
  }}
            spokenLabel="Tích phân xác định từ 0 đến 2 của x bình phương dx bằng tám phần ba"
          />
        </Fade>
        <Fade delayFrames={14} inFrames={16}>
          <Latex
            latex="E = m c^2, \quad \vec{F} = m\vec{a}, \quad \Delta H^\circ = -285.8\text{ kJ/mol}"
            fontSize={38}
            color={theme.colors.textSecondary}
            colorMap={{
              E: 0,
  m: 1,
  'c^2': 'warning',
  '\\vec{F}': 0,
  '\\vec{a}': 2,
  '-285.8': 'danger',
  }}
            spokenLabel="Công thức năng lượng Einstein, định luật II Newton và biến thiên enthalpy chuẩn"
          />
        </Fade>
        <Fade delayFrames={26} inFrames={16}>
          <div
            style={{
              display: 'flex',
  gap: 18,
  alignItems: 'center',
  flexWrap: 'wrap',
  justifyContent: 'center',
  padding: '14px 24px',
  borderRadius: theme.layout.radiusMd,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  fontSize: 22,
  fontFamily: theme.typography.monoFamily,
  color: theme.colors.textMuted,
  }}
          >
            <span>colorMap synced to theme.colors.seriesPalette</span>
            <span style={{color: theme.colors.seriesPalette[0],
  fontWeight: 700}}>series:0</span>
            <span style={{color: theme.colors.seriesPalette[1],
  fontWeight: 700}}>series:1</span>
            <span style={{color: theme.colors.success,
  fontWeight: 700}}>success</span>
            <span style={{color: theme.colors.warning,
  fontWeight: 700}}>warning</span>
            <span style={{color: theme.colors.accent,
  fontWeight: 700}}>role=&quot;math&quot; + spokenLabel</span>
          </div>
        </Fade>
      </div>
    </VideoStageLayout>
  );
};

export const KineticTextDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={76}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 28,
  width: '100%',
  maxWidth: 1460}}>
        <KineticText
          text="Đạo hàm & Tích phân xác định — Chuẩn dấu tiếng Việt"
          splitBy="word"
          preset="mask-up"
          totalRevealFrames={28}
          overflowPadding="0.18em"
          style={{fontSize: 54,
  fontWeight: 700,
  color: theme.colors.textPrimary,
  lineHeight: 1.25}}
        />
        <div style={{display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: 24}}>
          {[
            {label: 'blur-fade (splitBy="word")',
  preset: 'blur-fade' as const,
  splitBy: 'word' as const,
  delay: 14,
  text: 'Biến đổi liên tục không làm mất dấu tiếng Việt'},
  {label: 'spring-pop (splitBy="grapheme")',
  preset: 'spring-pop' as const,
  splitBy: 'grapheme' as const,
  delay: 22,
  text: 'Định lý Lagrange: Ước lượng tối ưu'},
  {label: 'wave-rise (order="center-out")',
  preset: 'wave-rise' as const,
  splitBy: 'word' as const,
  delay: 30,
  text: 'Phổ quang học & Bước sóng ánh sáng'},
  {label: 'typewriter (showCursor=true)',
  preset: 'typewriter' as const,
  splitBy: 'grapheme' as const,
  delay: 36,
  text: 'Kết quả hội tụ: I = 8/3 ≈ 2.667'},
  ].map((item) => (
            <div
              key={item.label}
              style={{
                padding: '24px 28px',
  borderRadius: theme.layout.radiusLg,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  }}
            >
              <div style={{fontSize: 19,
  fontFamily: theme.typography.monoFamily,
  color: theme.colors.accent}}>
                {item.label}
              </div>
              <KineticText
                text={item.text}
                preset={item.preset}
                splitBy={item.splitBy}
                order={item.preset === 'wave-rise' ? 'center-out' : 'forward'}
                delayFrames={item.delay}
                totalRevealFrames={34}
                style={{fontSize: 30,
  fontWeight: 600,
  color: theme.colors.textPrimary,
  lineHeight: 1.35}}
              />
            </div>
          ))}
        </div>
      </div>
    </VideoStageLayout>
  );
};

export const VideoTypographyDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <div style={{display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 1120}}>
      <VideoKicker animate>Bài giảng Giải tích 12</VideoKicker>
      <VideoHeading animate delayFrames={6}>
        Định lý Giá trị Trung bình Lagrange
      </VideoHeading>
      <VideoBody animate delayFrames={12}>
        Phân cấp chữ chuẩn 16:9 tự động đồng bộ bảng màu sáng/tối từ VideoThemeProvider.
      </VideoBody>
      <VideoCaption animate delayFrames={18}>
        Chú thích hình minh họa — VideoHeading / VideoKicker / VideoBody / VideoCaption
      </VideoCaption>
    </div>
  </VideoStageLayout>
);

export const RichMathTextDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <div style={{maxWidth: 1200}}>
      <RichMathText
        fontSize={38}
        content="Nếu hàm số $f(x)$ liên tục trên $[a,b]$ và khả vi trên $(a,b)$, khi đó tồn tại ==ít nhất một điểm== $c \\in (a,b)$ sao cho **đạo hàm** thỏa mãn: $$f'(c) = \\frac{f(b) - f(a)}{b - a}$$"
      />
    </div>
  </VideoStageLayout>
);

export const ScientificNumberDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <div style={{display: 'flex', flexDirection: 'column', gap: 32, alignItems: 'center'}}>
      <ScientificNumber from={1.0e23} to={6.022e23} mode="scientific" decimals={3} unit="mol^{-1}" fontSize={54} />
      <ScientificNumber from={9.5} to={9.81} uncertaintyFrom={0.12} uncertaintyTo={0.02} mode="uncertainty" decimals={2} unit="m/s^2" fontSize={44} />
      <ScientificNumber to={2.45} rangeEnd={7.85} mode="range" decimals={2} unit="V" fontSize={40} />
    </div>
  </VideoStageLayout>
);

export const BulletRevealListDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <BulletRevealList
      activeIndex={1}
      style={{maxWidth: 1100, width: '100%'}}
      items={[
        {id: '1', title: 'Bước 1: Xác định tập xác định $D$ của hàm số', detail: 'Kiểm tra mẫu số khác $0$ và biểu thức dưới căn không âm.'},
        {id: '2', title: 'Bước 2: Tính đạo hàm $f\'(x)$ và tìm điểm tới hạn', detail: 'Giải $f\'(x) = 0$ hoặc tìm điểm không khả vi.'},
        {id: '3', title: 'Bước 3: Lập bảng biến thiên & kết luận cực trị'},
      ]}
    />
  </VideoStageLayout>
);

export const AnnotatedEquationDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <AnnotatedEquation
      latex="F = G \\frac{m_1 m_2}{r^2}"
      fontSize={64}
      annotations={[
        {id: 'f', label: 'Lực hấp dẫn', sublabel: 'Đơn vị: Newton (N)', offsetPercent: 8, position: 'top'},
        {id: 'g', label: 'Hằng số hấp dẫn', offsetPercent: 32, position: 'bottom'},
        {id: 'm', label: 'Khối lượng 2 vật', offsetPercent: 68, position: 'top'},
        {id: 'r', label: 'Khoảng cách tâm', offsetPercent: 72, position: 'bottom'},
      ]}
    />
  </VideoStageLayout>
);

export const KaraokeCaptionDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <div style={{display: 'flex', justifyContent: 'center', width: '100%'}}>
      <KaraokeCaption
        text="Mỗi từ trên phụ đề sẽ tự động phát sáng đúng nhịp giọng đọc trong video."
        durationFrames={85}
        fontSize={42}
      />
    </div>
  </VideoStageLayout>
);

export const InlineEmphasisTextDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <div style={{display: 'flex', flexDirection: 'column', gap: 28, maxWidth: 1160}}>
      <InlineEmphasisText variant="marker" text="Nhấn mạnh [[từ khóa trọng tâm]] bằng vệt bút dạ tự động." fontSize={38} />
      <InlineEmphasisText variant="underline" text="Hoặc [[gạch chân động]] dưới định lý cốt lõi đúng thời điểm." fontSize={38} delayFrames={12} />
      <InlineEmphasisText variant="glow" text="Và [[phát sáng nổi bật]] khi cần thu hút chú ý." fontSize={38} delayFrames={24} />
    </div>
  </VideoStageLayout>
);

export const RotatingTextDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <RotatingText
      prefix="FastGeo trực quan hóa"
      words={['Đường tròn Ngoại tiếp', 'Đường thẳng Euler', 'Tứ giác Nội tiếp', 'Quỹ tích Hình học']}
      suffix="trong vài dòng code."
      holdFrames={28}
      fontSize={44}
    />
  </VideoStageLayout>
);

export const TimecodeCounterDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <div style={{display: 'flex', gap: 36}}>
      <TimecodeCounter mode="stopwatch" label="Thời gian thí nghiệm" durationFrames={90} />
      <TimecodeCounter mode="countdown" startSeconds={15} label="Đếm ngược" durationFrames={90} />
      <TimecodeCounter mode="step" totalSteps={8} label="Tiến độ bài học" durationFrames={90} />
    </div>
  </VideoStageLayout>
);

export const AnimatedNumberDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={84}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 36,
  width: '100%',
  maxWidth: 1440}}>
        <div style={{fontSize: 40,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
          AnimatedNumber — Tabular Precision,
  Scientific LaTeX &amp; Mechanical Odometer
        </div>
        <div style={{display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: 28}}>
          <div style={{padding: 36,
  borderRadius: theme.layout.radiusLg,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.accent}`,
  display: 'flex',
  flexDirection: 'column',
  gap: 14}}>
            <div style={{fontSize: 21,
  fontFamily: theme.typography.monoFamily,
  color: theme.colors.accent}}>
              mode=&quot;odometer&quot;
            </div>
            <AnimatedNumber
              from={0}
              to={2847}
              mode="odometer"
              delayFrames={6}
              durationFrames={48}
              style={{fontSize: 74,
  fontWeight: 700,
  color: theme.colors.textPrimary}}
            />
            <div style={{fontSize: 20,
  color: theme.colors.textMuted}}>Rolling digit drums with tabular-nums</div>
          </div>

          <div style={{padding: 36,
  borderRadius: theme.layout.radiusLg,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.success}`,
  display: 'flex',
  flexDirection: 'column',
  gap: 14}}>
            <div style={{fontSize: 21,
  fontFamily: theme.typography.monoFamily,
  color: theme.colors.success}}>
              mode=&quot;interpolate&quot; · locale=&quot;vi-VN&quot;
            </div>
            <AnimatedNumber
              from={0}
              to={98.45}
              decimals={2}
              suffix="%"
              locale="vi-VN"
              delayFrames={12}
              durationFrames={44}
              style={{fontSize: 70,
  fontWeight: 700,
  color: theme.colors.success}}
            />
            <div style={{fontSize: 20,
  color: theme.colors.textMuted}}>Zero horizontal jitter across digits</div>
          </div>

          <div style={{padding: 36,
  borderRadius: theme.layout.radiusLg,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.warning}`,
  display: 'flex',
  flexDirection: 'column',
  gap: 14}}>
            <div style={{fontSize: 21,
  fontFamily: theme.typography.monoFamily,
  color: theme.colors.warning}}>
              formatLatex (Riemann → 8/3)
            </div>
            <AnimatedNumber
              from={1.85}
              to={2.667}
              delayFrames={16}
              durationFrames={50}
              latexFontSize={48}
              formatLatex={(v) => `S \\approx ${v.toFixed(3)}`}
              style={{color: theme.colors.textPrimary}}
            />
            <div style={{fontSize: 20,
  color: theme.colors.textMuted}}>Seamless KaTeX math rendering</div>
          </div>
        </div>
      </div>
    </VideoStageLayout>
  );
};

export const EquationSweepDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={90}>
      <div
        style={{
          display: 'flex',
  flexDirection: 'column',
  gap: 54,
  alignItems: 'center',
  }}
      >
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: 22,
  color: theme.colors.textMuted,
  marginBottom: 14}}>
            mode=&quot;reveal&quot; (Tia sáng bộc lộ công thức KaTeX)
          </div>
          <EquationSweep
            latex="\int_0^2 x^2 \,
  dx = \left[\frac{x^3}{3}\right]_0^2 = \frac{8}{3}"
            displayMode
            fontSize={56}
            mode="reveal"
            delayFrames={4}
            durationFrames={42}
            beamColor={theme.colors.accent}
          />
        </div>

        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: 22,
  color: theme.colors.textMuted,
  marginBottom: 14}}>
            mode=&quot;sweep-highlight&quot; (Dẫn mắt đọc theo từng hạng tử)
          </div>
          <EquationSweep
            latex="e^{i\pi} + 1 = 0 \quad \Longleftrightarrow \quad \nabla \times \mathbf{E} = -\frac{\partial \mathbf{B}}{\partial t}"
            displayMode
            fontSize={48}
            mode="sweep-highlight"
            dimBaseOpacity={0.28}
            delayFrames={36}
            durationFrames={50}
            beamColor={theme.colors.warning}
          />
        </div>
      </div>
    </VideoStageLayout>
  );
};
