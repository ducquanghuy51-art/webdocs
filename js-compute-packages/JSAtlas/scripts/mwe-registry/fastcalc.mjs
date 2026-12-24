export const FASTCALC_MWES = {
  "createSceneBuilder": {
    "exampleCode": "import { createSceneBuilder } from 'fastcalc/ir';\nreturn createSceneBuilder({ title: 'Builder Demo', width: 400, height: 300 })\n  .setViewport({ x: [-2, 2], y: [-1, 4] })\n  .addPolyline({ id: 'curve', points: [[-2, 4], [-1, 1], [0, 0], [1, 1], [2, 4]], stroke: '#2563eb' })\n  .addLegend([{ label: 'y = x²', color: '#2563eb' }])\n  .build();",
  },
  "buildScene": {
    "exampleCode": "import { buildScene, fitViewport, axesLayer } from 'fastcalc/ir';\nconst viewport = fitViewport({ x: [-3, 3], y: [-3, 7] });\nconst parabola = { kind: 'layer', id: 'parabola', primitives: [{ kind: 'polyline', id: 'p', points: Array.from({ length: 31 }, (_, i) => [-3 + i / 5, (-3 + i / 5) ** 2 - 2]) }] };\nreturn buildScene([parabola], { title: 'y = x² − 2', width: 480, height: 320, bounds: viewport.bounds });",
  },
  hitTestScene: {
    summary: "Tìm primitive dưới con trỏ trên SceneIR.",
    exampleCode: "import { createSceneBuilder, fitViewport, toViewportPoint, hitTestScene } from 'fastcalc/ir';\nconst scene = createSceneBuilder({ width: 400, height: 300 })\n  .setViewport({ x: [0, 4], y: [0, 4] })\n  .addCircle({ id: 'peak', center: [2, 2], radiusPx: 6 })\n  .build();\nconst { x, y, padding } = scene.viewport;\nconst viewport = fitViewport({ x, y }, { width: scene.width, height: scene.height, padding: padding[0] });\nreturn hitTestScene(scene, toViewportPoint(viewport, [2, 2]), 10);",
  },
  CanvasDriver: {
    summary: "Dùng CanvasDriver vẽ SceneIR.",
    exampleCode: "import { createFunction } from 'fastcalc';\nimport { createSceneBuilder } from 'fastcalc/ir';\nimport { CanvasDriver } from 'fastcalc/canvas';\nconst cubic = createFunction('x^3 - x', { id: 'cubic' });\nconst points = Array.from({ length: 41 }, (_, i) => [-2 + i / 10, cubic.evaluate(-2 + i / 10)]);\nconst scene = createSceneBuilder({ title: 'y = x³ − x', width: 480, height: 320 })\n  .setViewport({ x: [-2, 2], y: [-6, 6] })\n  .addPolyline({ id: 'curve', points, stroke: '#2563eb' })\n  .build();\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst driver = new CanvasDriver({ scale: 2 });\nreturn { summary: driver.render(scene, ctx), scene };",
  },
  renderCanvas: {
    summary: "Vẽ SceneIR lên Canvas 2D.",
    exampleCode: "import { createFunction } from 'fastcalc';\nimport { createSceneBuilder } from 'fastcalc/ir';\nimport { renderCanvas } from 'fastcalc/canvas';\nconst cubic = createFunction('x^3 - x', { id: 'cubic' });\nconst points = Array.from({ length: 41 }, (_, i) => [-2 + i / 10, cubic.evaluate(-2 + i / 10)]);\nconst scene = createSceneBuilder({ title: 'y = x³ − x', width: 480, height: 320 })\n  .setViewport({ x: [-2, 2], y: [-6, 6] })\n  .addPolyline({ id: 'curve', points, stroke: '#2563eb' })\n  .build();\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nreturn { summary: renderCanvas(scene, ctx, { themeId: 'nordic-textbook' }), scene };",
  },
  SvgDriver: {
    summary: "Dùng SvgDriver với tùy chọn mặc định cho SceneIR.",
    exampleCode: "import { createFunction } from 'fastcalc';\nimport { createSceneBuilder } from 'fastcalc/ir';\nimport { SvgDriver } from 'fastcalc/svg';\nconst cubic = createFunction('x^3 - x', { id: 'cubic' });\nconst points = Array.from({ length: 41 }, (_, i) => [-2 + i / 10, cubic.evaluate(-2 + i / 10)]);\nconst scene = createSceneBuilder({ title: 'y = x³ − x', width: 480, height: 320 })\n  .setViewport({ x: [-2, 2], y: [-6, 6] })\n  .addPolyline({ id: 'curve', points, stroke: '#2563eb' })\n  .build();\nconst driver = new SvgDriver({ background: '#ffffff' });\nreturn driver.renderToString(scene, { description: 'Kết xuất từ SvgDriver' });",
  },
  FastCalcContext: {
    title: 'Khởi tạo ngữ cảnh giải tích FastCalcContext',
    summary: 'Khởi tạo trực tiếp lớp FastCalcContext độc lập và tính tóm tắt hàm số.',
    signature: 'new FastCalcContext(options?: ContextOptions)',
    exampleCode: `import { FastCalcContext, createFunction, computeSummary } from 'fastcalc';

const isolated = new FastCalcContext({ locale: 'en' });
createFunction('x^3 - 3*x', { id: 'isoCubic', context: isolated });
const summary = computeSummary(isolated.get('isoCubic'), { range: [-2, 2] });
return { stored: isolated.list(), range: summary.range, roots: summary.roots };`,
  },
  renderSvg: {
    title: 'Vẽ đồ thị hàm số ra chuỗi SVG',
    summary: "Dựng SceneIR rồi xuất SVG bằng renderSvg.",
    exampleCode: "import { createFunction } from 'fastcalc';\nimport { createSceneBuilder } from 'fastcalc/ir';\nimport { renderSvg } from 'fastcalc/svg';\nconst cubic = createFunction('x^3 - x', { id: 'cubic' });\nconst points = Array.from({ length: 41 }, (_, i) => [-2 + i / 10, cubic.evaluate(-2 + i / 10)]);\nconst scene = createSceneBuilder({ title: 'y = x³ − x', width: 480, height: 320 })\n  .setViewport({ x: [-2, 2], y: [-6, 6] })\n  .addPolyline({ id: 'curve', points, stroke: '#2563eb' })\n  .build();\nreturn renderSvg(scene, { themeId: 'swiss-editorial' });",
  },
  BigRatMath: {
    title: 'Số học hữu tỉ chính xác BigRatMath',
    summary: 'Không gian tên thao tác phân số chính xác tuyệt đối với BigInt: parse, cộng trừ nhân chia, lũy thừa nguyên, rút gọn, hỗn số, gcd/lcm.',
    signature: 'BigRatMath: { parse, from, add, sub, mul, div, pow, abs, neg, compare, equals, isZero, toNumber, toString, toMixed, gcd, lcm }',
    exampleCode: `import { BigRatMath } from 'fastcalc';

const a = BigRatMath.parse('1/3');
const b = BigRatMath.parse('1/6');
const sum = BigRatMath.add(a, b);
const p = BigRatMath.pow(BigRatMath.parse('2/3'), -2);
return { sum: BigRatMath.toString(sum), pow: BigRatMath.toString(p), mixed: BigRatMath.toMixed(p), gcd: BigRatMath.gcd(24n, 36n).toString() };`,
  },
  classifyNumber: {
    title: 'Phân loại số theo các tập số (N, Z, Q, I, R)',
    summary: 'Xác định tập hợp số nhỏ nhất, toàn bộ tập chứa, tính nguyên tố (Miller-Rabin chính xác), vô tỉ và biểu diễn phân số/LaTeX của một số hoặc biểu thức số.',
    signature: 'classifyNumber(value: NumberInput): NumberClassificationResult',
    exampleCode: `import { classifyNumber } from 'fastcalc';

const seven = classifyNumber(7);
const root2 = classifyNumber('sqrt(2)');
return { sevenSets: seven.sets.join(','), isPrime7: seven.isPrime, root2Irrational: root2.isIrrational, root2Sets: root2.sets.join(',') };`,
  },
  isInNumberSet: {
    title: 'Kiểm tra phần tử thuộc tập hợp số',
    summary: 'Kiểm tra nhanh một số, BigInt, phân số hoặc biểu thức số có thuộc tập N, N*, Z, Z+, Z-, Q, Q+, Q-, I, R, R+ hay R* không.',
    signature: 'isInNumberSet(value: NumberInput, setId: NumberSetId): boolean',
    exampleCode: `import { isInNumberSet } from 'fastcalc';

return {
  zeroInN: isInNumberSet(0, 'N'),
  zeroInNStar: isInNumberSet(0, 'N*'),
  fracInQ: isInNumberSet('-3/4', 'Q'),
  sqrt2InI: isInNumberSet('sqrt(2)', 'I'),
};`,
  },
  simplifyRadical: {
    title: 'Rút gọn căn thức bậc n chính xác',
    summary: 'Đưa thừa số ra ngoài dấu căn và trục căn thức ở mẫu cho căn bậc hai hoặc căn bậc n, trả về dạng chính xác và chuỗi LaTeX.',
    signature: 'simplifyRadical(radicand: NumberInput, options?: SimplifyRadicalOptions): RadicalResult',
    exampleCode: `import { simplifyRadical } from 'fastcalc';

const r2 = simplifyRadical(72);
const rFrac = simplifyRadical('1/2');
const r3 = simplifyRadical(-54, { index: 3 });
return { sqrt72: r2.exact, half: rFrac.latex, cbrtNeg54: r3.exact };`,
  },
  createIntervalSet: {
    title: 'Khởi tạo tập hợp số thực dạng khoảng / hợp khoảng',
    summary: 'Phân tích ký hiệu khoảng/đoạn/nửa khoảng/tập rời rạc (ví dụ [-2, 1) U [1, 3], R \\ {0, 2}), hợp nhất chuẩn hóa và hỗ trợ kiểm tra thuộc tính.',
    signature: 'createIntervalSet(input: RealIntervalInput | RealIntervalInput[] | string, options?: CreateIntervalSetOptions): IntervalSetEntity',
    exampleCode: `import { createIntervalSet } from 'fastcalc';

const dom = createIntervalSet('R \\\\ {0, 2}');
return { notation: dom.notation, latex: dom.latex, has1: dom.contains(1), has0: dom.contains(0) };`,
  },
  computeIntervalOp: {
    title: 'Phép toán tập hợp trên các khoảng số thực',
    summary: 'Thực hiện phép hợp (union), giao (intersection), hiệu (difference), hiệu đối xứng và phần bù (complement) trên các tập khoảng số thực.',
    signature: 'computeIntervalOp(a: IntervalSetInput, op: IntervalOpKind, b?: IntervalSetInput): IntervalSetEntity',
    exampleCode: `import { createIntervalSet, computeIntervalOp } from 'fastcalc';

const a = createIntervalSet('[-2, 3)');
const b = createIntervalSet('(0, 5]');
const inter = computeIntervalOp(a, 'intersection', b);
const diff = computeIntervalOp(a, 'difference', b);
return { intersection: inter.notation, difference: diff.notation };`,
  },
  evaluateExact: {
    title: 'Tính giá trị biểu thức số học chính xác',
    summary: 'Đánh giá biểu thức số học theo phân số hữu tỉ BigRat chính xác (rút gọn lũy thừa hữu tỉ, căn bậc n chính xác) và chuyển dự phòng số thực khi gặp hằng số/hàm siêu việt.',
    signature: 'evaluateExact(expr: string): ExactEvalResult',
    exampleCode: `import { evaluateExact } from 'fastcalc';

const res = evaluateExact('1/3 + 1/6 + (9/4)^(1/2) + cbrt(-8)');
return { isExact: res.isExact, exact: res.exact, value: res.value };`,
  },
  simplifyExpression: {
    title: 'Rút gọn biểu thức đại số & lượng giác cơ bản',
    summary: 'Thu gọn hằng số hữu tỉ, khử phần tử đơn vị/không, gộp các số hạng đồng dạng (kể cả số hạng chứa sin, cos, hàm) và trả về biểu thức + LaTeX.',
    signature: 'simplifyExpression(expr: string): SimplifiedExpressionResult',
    exampleCode: `import { simplifyExpression } from 'fastcalc';

const s = simplifyExpression('1/3*x + 1/6*x + 2*sin(x) + 3*sin(x) - 0*y');
return { expr: s.expr, latex: s.latex, variables: s.variables };`,
  },
  expandExpression: {
    title: 'Khai triển biểu thức đa thức nhiều biến',
    summary: 'Khai triển tích, lũy thừa nguyên không âm và tổ hợp tuyến tính của biểu thức nhiều biến, sau đó thu gọn về dạng chuẩn.',
    signature: 'expandExpression(expr: string): SimplifiedExpressionResult',
    exampleCode: `import { expandExpression } from 'fastcalc';

const e = expandExpression('(x + y)^2 - (x - y)^2');
return { expr: e.expr, latex: e.latex, variables: e.variables };`,
  },
  formatLatex: {
    title: 'Chuyển biểu thức toán học sang chuỗi LaTeX',
    summary: 'Biến đổi chuỗi biểu thức fastcalc (phân thức, căn thức, lũy thừa, hằng số pi/e, hàm lượng giác/log) sang cú pháp LaTeX chuẩn.',
    signature: 'formatLatex(expr: string): string',
    exampleCode: `import { formatLatex } from 'fastcalc';

return {
  rationalExpr: formatLatex('(x^2 + 1)/sqrt(x)'),
  trigExpr: formatLatex('2*sin(x) + cos(pi*x)'),
};`,
  },
  createPolynomial: {
    title: 'Khởi tạo thực thể đa thức một biến chính xác',
    summary: 'Phân tích mảng hệ số hoặc biểu thức đại số một biến (như (x-1)*(2*x-1)) thành thực thể đa thức với hệ số BigRat chính xác, bậc, eval và LaTeX.',
    signature: 'createPolynomial(input: string | readonly NumberInput[], options?: CreatePolynomialOptions): PolynomialEntity',
    exampleCode: `import { createPolynomial } from 'fastcalc';

const p = createPolynomial('(x - 1)*(x - 2)*(2*x - 1)', { id: 'p_cubic' });
return { id: p.id, degree: p.degree, expr: p.expr, latex: p.latex, atHalf: p.evaluate(0.5) };`,
  },
  computePolynomial: {
    title: 'Phân tích đa thức: nghiệm hữu tỉ, Viète, đạo hàm & nguyên hàm',
    summary: 'Tìm toàn bộ nghiệm hữu tỉ theo định lý nghiệm hữu tỉ và bội nghiệm, tách nhân tử tuyến tính, tính tổng/tích Viète, đạo hàm và nguyên hàm chính xác.',
    signature: 'computePolynomial(target: PolynomialInput, options?: ComputePolynomialOptions): PolynomialAnalysisResult',
    exampleCode: `import { createPolynomial, computePolynomial } from 'fastcalc';

const p = createPolynomial('2*x^3 - 7*x^2 + 7*x - 2');
const info = computePolynomial(p, { at: 3 });
return {
  roots: info.rationalRoots.join(', '),
  derivative: info.derivative.expr,
  sumOfRoots: info.vieta?.sumOfRoots,
  atThree: info.valueAt?.exact,
};`,
  },
  computePolynomialOp: {
    title: 'Phép toán đa thức: cộng, trừ, nhân, chia Euclid, UCLN & hợp',
    summary: 'Thực hiện phép cộng, trừ, nhân, chia lấy thương & dư (Euclidean division), tìm UCLN (monic GCD) và hợp hàm P(Q(x)) trên hệ số hữu tỉ chính xác.',
    signature: 'computePolynomialOp(a: PolynomialInput, op: PolynomialOpKind, b: PolynomialInput): PolynomialOpResult',
    exampleCode: `import { createPolynomial, computePolynomialOp } from 'fastcalc';

const a = createPolynomial('x^3 - 1');
const b = createPolynomial('x^2 - 1');
const div = computePolynomialOp(a, 'div', b);
const gcd = computePolynomialOp(a, 'gcd', b);
return { quotient: div.quotient?.expr, remainder: div.remainder?.expr, gcd: gcd.result?.expr };`,
  },
  solveEquation: {
    title: 'Giải phương trình THCS–THPT chính xác',
    summary: 'Giải chính xác phương trình bậc nhất, bậc hai (kèm Δ & Vi-ét), trùng phương, tích, chứa ẩn ở mẫu (tìm ĐKXĐ & loại nghiệm ngoại lai), chứa dấu GTTĐ và phương trình vô tỉ.',
    signature: 'solveEquation(target: string | PolynomialEntity | QuadraticSpec, options?: SolveEquationOptions): EquationSolveResult',
    exampleCode: `import { solveEquation } from 'fastcalc';

const quad = solveEquation('x^2 - 2*x - 1 = 0');
const rad = solveEquation('sqrt(x + 2) = x');
const rat = solveEquation('1/(x - 1) + 2/(x + 1) = 3/(x^2 - 1)');
return {
  quadRoots: quad.solutions.map((s) => s.exact),
  vietaSum: quad.vieta?.sumOfRoots.exact,
  radValid: rad.solutions.map((s) => s.exact),
  radExtraneous: rad.extraneousRoots.map((s) => s.exact),
  ratValid: rat.solutions.map((s) => s.exact),
};`,
    scenarios: [
      {
        id: 'compute',
        label: 'Bậc hai, vô tỉ & phân thức',
        kind: 'compute',
        code: `import { solveEquation } from 'fastcalc';

const quad = solveEquation('x^2 - 2*x - 1 = 0');
const rad = solveEquation('sqrt(x + 2) = x');
return {
  quadRoots: quad.solutions.map((s) => s.exact),
  vietaSum: quad.vieta?.sumOfRoots.exact,
  radValid: rad.solutions.map((s) => s.exact),
  radExtraneous: rad.extraneousRoots.map((s) => s.exact),
};`,
        expectedOutput: 'quadRoots: ["1 - sqrt(2)", "1 + sqrt(2)"], radValid: ["2"], radExtraneous: ["-1"]',
      },
      {
        id: 'visual',
        label: 'Vẽ đồ thị parabol minh họa nghiệm (SVG)',
        kind: 'visual',
        code: "import { solveEquation } from 'fastcalc';\nimport { createSceneBuilder } from 'fastcalc/ir';\nimport { renderSvg } from 'fastcalc/svg';\nconst equation = solveEquation('x^2 - 2*x - 1 = 0');\nconst points = Array.from({ length: 41 }, (_, i) => { const x = -2 + i * 0.15; return [x, x * x - 2 * x - 1]; });\nconst scene = createSceneBuilder({ title: 'x² − 2x − 1 = 0' })\n  .setViewport({ x: [-2, 4], y: [-3, 8] })\n  .addPolyline({ id: 'parabola', points })\n  .build();\nreturn { svg: renderSvg(scene), roots: equation.solutions.map((s) => s.exact) };",
        expectedOutput: 'SVG parabol y = x² - 2x - 1 cắt trục hoành tại 1 ± √2',
      },
      {
        id: 'edge',
        label: 'Phương trình vô nghiệm (Δ < 0)',
        kind: 'edge',
        code: `import { solveEquation } from 'fastcalc';

const res = solveEquation('x^2 + x + 1 = 0');
return { count: res.solutions.length, status: res.status };`,
        expectedOutput: 'count: 0 (vô nghiệm thực)',
      },
    ],
  },
  solveInequality: {
    title: 'Giải bất phương trình & hệ bất phương trình 1 ẩn',
    summary: 'Tìm ĐKXĐ, lập bảng xét dấu và xuất tập nghiệm chuẩn dạng khoảng/hợp khoảng cho BPT bậc nhất, bậc hai, tích/thương, GTTĐ, vô tỉ, BPT kép và hệ BPT.',
    signature: 'solveInequality(input: string | readonly string[], options?: SolveInequalityOptions): InequalitySolveResult',
    exampleCode: `import { solveInequality } from 'fastcalc';

const ratIneq = solveInequality('(x + 1)/(x - 2) >= 0');
const sysIneq = solveInequality(['2*x - 1 > 0', 'x^2 - 9 <= 0']);
const radIneq = solveInequality('sqrt(x + 2) >= x');
return {
  rationalNotation: ratIneq.notation,
  systemNotation: sysIneq.notation,
  radicalNotation: radIneq.notation,
  hasTwoInRad: radIneq.contains(2),
};`,
  },
  solveSystem: {
    title: 'Giải hệ phương trình THCS tuyến tính & phi tuyến',
    summary: 'Giải chính xác hệ bậc nhất 2 ẩn (Cramer D, Dx, Dy), hệ n ẩn (Gauss-Jordan), hệ đặt ẩn phụ, thế bậc nhất–bậc hai, đối xứng loại I–II và hệ đẳng cấp bậc 2.',
    signature: 'solveSystem(equations: readonly string[] | LinearSystemMatrixSpec, options?: SolveSystemOptions): SystemSolveResult',
    exampleCode: `import { solveSystem } from 'fastcalc';

const linear = solveSystem(['2*x + y = 5', 'x - y = 1']);
const sym1 = solveSystem(['x + y = 5', 'x^2 + y^2 = 13']);
const sym2 = solveSystem(['x^2 = 2*x + y', 'y^2 = 2*y + x']);
return {
  linearSol: linear.solutions[0],
  cramerD: linear.determinants?.D.exact,
  sym1Pairs: sym1.tupleValues,
  sym2Count: sym2.solutions.length,
};`,
  },
  computeCoord2D: {
    title: 'Hình học giải tích phẳng Oxy (khoảng cách, trung điểm, vectơ)',
    summary: 'Tính chính xác (dạng phân số & căn thức) khoảng cách 2 điểm, trung điểm, điểm chia đoạn theo tỉ số, phương trình đường thẳng, đường trung trực, trọng tâm, diện tích tam giác và tích vô hướng/góc 2 vectơ.',
    signature: 'computeCoord2D(input: Coord2DInput, options?: ComputeCoord2DOptions): Coord2DResult',
    exampleCode: `import { computeCoord2D } from 'fastcalc';

const seg = computeCoord2D({ A: [1, 2], B: [5, 8], C: [3, 1] });
const vec = computeCoord2D({ u: [2, 3], v: [-3, 2] });
return {
  distanceAB: seg.distance?.exact,
  midpoint: [seg.midpoint?.x.exact, seg.midpoint?.y.exact],
  centroid: [seg.centroid?.x.exact, seg.centroid?.y.exact],
  triangleArea: seg.triangleArea?.exact,
  isPerp: vec.isPerpendicular,
};`,
  },
  computeLineParabola: {
    title: 'Tương giao đường thẳng (d) & Parabol (P) và biện luận tham số m',
    summary: 'Tìm tọa độ giao điểm, tiếp điểm chính xác giữa đường thẳng và Parabol; khi có tham số m tự động biện luận ĐK cắt tại 2 điểm, tiếp xúc, vô giao điểm và giải điều kiện Vi-ét theo tham số m.',
    signature: 'computeLineParabola(spec: LineParabolaInput, options?: LineParabolaOptions): LineParabolaResult',
    exampleCode: `import { computeLineParabola } from 'fastcalc';

const exact = computeLineParabola({ parabola: 'y = x^2', line: 'y = 2*x + 3' });
const param = computeLineParabola(
  { parabola: 'y = x^2', line: 'y = 2*x + m' },
  { vietaCondition: 'x1^2 + x2^2 = 10' },
);
return {
  relation: exact.relation,
  intersections: exact.intersections.map((p) => [p.x.exact, p.y.exact]),
  twoIntersectionsM: param.parametricAnalysis?.twoIntersections.notation,
  tangentM: param.parametricAnalysis?.tangentValues.map((v) => v.exact),
  conditionM: param.parametricAnalysis?.conditionSatisfied,
};`,
  },
  computeAlgebraicExtremum: {
    title: 'Tìm cực trị đại số THCS chính xác (GTNN, GTLN trên R & miền điều kiện)',
    summary: 'Đưa biểu thức về dạng tổng bình phương (hoàn thành bình phương 1 biến hoặc đa biến), áp dụng phương pháp miền giá trị Δx ≥ 0 cho phân thức bậc 2, AM-GM và chia khoảng GTTĐ để tìm GTNN/GTLN chính xác kèm dấu bằng.',
    signature: 'computeAlgebraicExtremum(expr: string, options?: AlgebraicExtremumOptions): AlgebraicExtremumResult',
    exampleCode: `import { computeAlgebraicExtremum } from 'fastcalc';

const mv = computeAlgebraicExtremum('x^2 + 2*y^2 - 2*x*y - 2*x - 4*y + 15');
const rat = computeAlgebraicExtremum('(x^2 + x + 1)/(x^2 + 1)');
const amgm = computeAlgebraicExtremum('x + 4/x', { constraints: ['x > 0'] });
return {
  sosForm: mv.canonicalForm,
  mvMin: mv.min?.value.exact,
  ratMin: rat.min?.value.exact,
  ratMax: rat.max?.value.exact,
  amgmMin: amgm.min?.value.exact,
};`,
  },
  verifyInequality: {
    title: 'Chứng minh & kiểm chứng bất đẳng thức sơ cấp (AM-GM, Bunyakovsky, SOS)',
    summary: 'Hỗ trợ trực tiếp BĐT AM-GM (Cauchy), Cauchy-Schwarz (Bunyakovsky), Engel (Schwarz dạng phân thức), tự động tách tổng bình phương SOS chính xác cho BĐT đại số nhiều biến hoặc tìm phản ví dụ khi BĐT sai.',
    signature: 'verifyInequality(input: string | InequalityTemplateSpec, options?: VerifyInequalityOptions): VerifyInequalityResult',
    exampleCode: `import { verifyInequality } from 'fastcalc';

const sos = verifyInequality('a^2 + b^2 + c^2 >= a*b + b*c + c*a');
const nesbitt = verifyInequality('a/(b + c) + b/(c + a) + c/(a + b) >= 3/2', {
  constraints: ['a > 0', 'b > 0', 'c > 0'],
});
const amgm = verifyInequality({ theorem: 'am-gm', terms: [2, 8] });
return {
  sosHolds: sos.holds,
  sosProof: sos.sosDecomposition,
  nesbittMethod: nesbitt.method,
  amgmBounds: amgm.evaluatedBounds,
};`,
  },
  computeDomain: {
    title: 'Tìm tập xác định giải tích chính xác trên R (computeDomain)',
    summary: 'Tìm tập xác định giải tích chính xác trên toàn trục số thực (phân thức, căn thức, lũy thừa hữu tỉ, lôgarit, lượng giác ngược, tan/cot, hàm nhiều công thức) xuất ký hiệu chuẩn + LaTeX, giữ tương thích dò số trên đoạn.',
    signature: 'computeDomain(target: EvaluableTarget, options?: ComputeDomainOptions): DomainResult',
    exampleCode: `import { computeDomain } from 'fastcalc';

const dom = computeDomain('sqrt(x - 2) / (x - 5)');
return {
  isExact: dom.isExact,
  notation: dom.notation,
  latex: dom.latex,
  hasTwo: dom.contains(2),
  hasFive: dom.contains(5),
  conditions: dom.conditions.map((c) => c.conditionExpr),
};`,
  },
  computeRange: {
    title: 'Tìm tập giá trị chính xác của hàm số (computeRange)',
    summary: 'Tính tập giá trị trên TXĐ tự nhiên hoặc miền ràng buộc cho hàm bậc nhất, bậc hai, phân thức bậc 1/1 & 2/2, căn thức, trị tuyệt đối, mũ/lôgarit, a·sin+b·cos, piecewise và hàm tổng quát.',
    signature: 'computeRange(target: EvaluableTarget, options?: ComputeRangeOptions): RangeResult',
    exampleCode: `import { computeRange } from 'fastcalc';

const rat = computeRange('(x^2 + x + 1)/(x^2 + 1)');
const trig = computeRange('3*sin(2*x) - 4*cos(2*x) + 1');
return {
  ratRange: rat.notation,
  ratMin: rat.min?.exact,
  ratMax: rat.max?.exact,
  trigRange: trig.notation,
  method: trig.method,
};`,
  },
  computeSymmetry: {
    title: 'Xét tính chẵn, lẻ, trục đối xứng x = x₀ & tâm đối xứng I(x₀, y₀)',
    summary: 'Kiểm tra tính đối xứng qua 0 của TXĐ, phân loại even/odd/neither và tự động tìm trục đối xứng x = x₀ (parabol, GTTĐ, lượng giác) hoặc tâm đối xứng I(x₀, y₀) bất kì (bậc 3, phân thức nhất biến/bậc 2/1).',
    signature: 'computeSymmetry(target: EvaluableTarget, options?: ComputeSymmetryOptions): SymmetryResult',
    exampleCode: `import { computeSymmetry } from 'fastcalc';

return {
  cubicOdd: computeSymmetry('x^3 - 5*x').symmetry,
  paraAxis: computeSymmetry('x^2 - 4*x + 5').symmetryAxis?.equation,
  cubicCenter: computeSymmetry('x^3 - 3*x^2 + 2').symmetryCenter?.notation,
  homoCenter: computeSymmetry('(2*x + 1)/(x - 1)').symmetryCenter?.notation,
  semiAxis: computeSymmetry('sqrt(4 - (x - 1)^2)').symmetryAxis?.equation,
};`,
  },
  computeInverse: {
    title: 'Tìm hàm ngược f^-1(x) chính xác & kiểm tra đơn ánh 1-1',
    summary: 'Kiểm tra đơn điệu 1-1, suy ra công thức biểu thức symbolic f^-1(x), miền xác định/giá trị ngược, FunctionEntity mới và bộ đánh giá số chính xác.',
    signature: 'computeInverse(target: EvaluableTarget, options?: ComputeInverseOptions): InverseResult',
    exampleCode: `import { computeInverse } from 'fastcalc';

const inv = computeInverse('2*sqrt(x - 1) + 3');
return {
  isOneToOne: inv.isOneToOne,
  inverseExpr: inv.inverseExpr,
  inverseDomain: inv.inverseDomain?.notation,
  atSeven: inv.evaluateInverse(7),
};`,
  },
  createTransform: {
    title: 'Biến đổi đồ thị (tịnh tiến, co giãn, đối xứng, trị tuyệt đối, chuỗi)',
    summary: 'Tạo thực thể hàm mới từ các phép tịnh tiến f(x-dx)+dy, co giãn ky·f(kx·x), đối xứng Ox/Oy/O, biến đổi affine, absX/absY hoặc pipeline nhiều bước kèm lan truyền expr & domain.',
    signature: 'createTransform(target: EvaluableTarget, transform: TransformInput, options?: CreateTransformOptions): FunctionEntity',
    exampleCode: `import { createTransform, computeRange } from 'fastcalc';

const g = createTransform('x^2', [{ kind: 'translate', dx: 1, dy: -4 }, 'absY']);
return {
  expr: g.expr,
  atZero: g.evaluate(0),
  atOne: g.evaluate(1),
  range: computeRange(g).notation,
};`,
  },
  computeQuadraticSignCondition: {
    title: 'Xét dấu & định tham số m để tam thức bậc hai luôn giữ dấu trên R',
    summary: 'Giải chính xác điều kiện tham số m để a(m)x² + b(m)x + c(m) luôn dương/âm/không âm/không dương ∀x ∈ ℝ, tự động xét trường hợp suy biến a(m) = 0 và tính biệt thức thu gọn.',
    signature: 'computeQuadraticSignCondition(target: QuadraticSignTarget, options?: QuadraticSignConditionOptions): QuadraticSignConditionResult',
    exampleCode: `import { computeQuadraticSignCondition } from 'fastcalc';

const paramSign = computeQuadraticSignCondition('(m - 1)*x^2 + 2*(m - 1)*x + 3 > 0');
const nonParam = computeQuadraticSignCondition('x^2 + x + 1 > 0');
return {
  discriminant: paramSign.discriminantExpr,
  quadraticBranch: paramSign.quadraticCase.notation,
  solution: paramSign.notation,
  degenerateM1Holds: paramSign.degenerateCases[0]?.holdsForAllReal,
  nonParamSatisfied: nonParam.satisfied,
};`,
  },
  computeLinearFeasibleRegion: {
    title: 'Tìm miền nghiệm hệ bất phương trình bậc nhất 2 ẩn (đa giác/tia vô hạn)',
    summary: 'Giải chính xác theo phân số hữu tỉ BigRat miền nghiệm của hệ BPT bậc nhất 2 ẩn: xuất các đỉnh theo thứ tự ngược chiều kim đồng hồ, các cạnh, tia vô hạn (unbounded), diện tích đa giác và hàm kiểm tra thuộc miền.',
    signature: 'computeLinearFeasibleRegion(constraints: readonly LinearConstraintInput[], options?: LinearFeasibleRegionOptions): LinearFeasibleRegionResult',
    exampleCode: `import { computeLinearFeasibleRegion } from 'fastcalc';

const region = computeLinearFeasibleRegion(['x + 2*y <= 8', '2*x + y <= 10', 'x >= 0', 'y >= 0']);
return {
  status: region.status,
  vertices: region.vertices.map((v) => v.coords),
  area: region.area?.exact,
  containsInterior: region.contains(2, 2),
  containsOutside: region.contains(5, 1),
};`,
  },
  solveLinearProgram2D: {
    title: 'Giải bài toán quy hoạch tuyến tính 2 ẩn (tối ưu F = ax + by + c)',
    summary: 'Tìm giá trị lớn nhất / nhỏ nhất chính xác của hàm mục tiêu tuyến tính F = ax + by + c trên miền nghiệm BPT 2 ẩn, liệt kê mọi đỉnh tối ưu, phát hiện vô số nghiệm trên cạnh và trạng thái không bị chặn.',
    signature: 'solveLinearProgram2D(spec: LinearProgram2DSpec, options?: LinearProgram2DOptions): LinearProgram2DResult',
    exampleCode: `import { solveLinearProgram2D } from 'fastcalc';

const lp = solveLinearProgram2D({
  objective: 'F = 3*x + 2*y',
  constraints: ['x + 2*y <= 8', '2*x + y <= 10', 'x >= 0', 'y >= 0'],
});
return {
  status: lp.status,
  maxValue: lp.max?.value.exact,
  maxAt: lp.max?.optimalVertices.map((v) => v.coords),
  minValue: lp.min?.value.exact,
  vertexCount: lp.vertexEvaluations.length,
};`,
  },
  convertAngle: {
    title: 'Đổi đơn vị góc (Radian ↔ Độ ↔ Grad), DMS, góc phần tư & giá trị lượng giác',
    summary: 'Chuyển đổi chính xác giữa Radian (dạng bội số π), Độ (kèm độ–phút–giây DMS) và Grad; chuẩn hóa góc về [0, 2π), xác định cung phần tư và giá trị lượng giác sin/cos/tan/cot đặc biệt.',
    signature: 'convertAngle(input: NumberInput | string, options?: ConvertAngleOptions): ConvertAngleResult',
    exampleCode: `import { convertAngle } from 'fastcalc';

const rad = convertAngle('135°');
const deg = convertAngle('3*pi/4', { to: 'deg' });
return {
  radExact: rad.exact,
  degExact: deg.exact,
  quadrant: rad.quadrant,
  sin135: rad.trigValues.sin.exact,
  cos135: rad.trigValues.cos.exact,
  dms: rad.dms.formatted,
};`,
  },
  computePeriod: {
    title: 'Tìm chu kì tuần hoàn cơ bản T chính xác của hàm lượng giác',
    summary: 'Phân tích chu kì tuần hoàn từng thành phần (sin, cos, tan, cot, bậc chẵn, |·|), tính bội chung nhỏ nhất hữu tỉ chính xác theo π, khử giao thoa điều hòa về chu kì T nhỏ nhất và hỗ trợ dò số.',
    signature: 'computePeriod(target: EvaluableTarget, options?: ComputePeriodOptions): PeriodResult',
    exampleCode: `import { computePeriod } from 'fastcalc';

const sum = computePeriod('sin(2*x) + cos(3*x)');
const pow4 = computePeriod('sin(x)^4 + cos(x)^4');
const linear = computePeriod('x + sin(x)');
return {
  sumPeriodExact: sum.exact,
  pow4PeriodExact: pow4.exact,
  components: sum.componentPeriods.map((c) => c.exact),
  linearPeriodic: linear.isPeriodic,
};`,
  },
  transformTrig: {
    title: 'Rút gọn & biến đổi công thức lượng giác (cộng, nhân đôi, hạ bậc, tích ↔ tổng)',
    summary: 'Hỗ trợ rút gọn biểu thức & đồng nhất thức lượng giác (chuẩn hóa chuỗi điều hòa Fourier chính xác, cung liên kết, góc đặc biệt), công thức cộng/nhân đôi/nhân ba, hạ bậc, biến đổi tích thành tổng và tổng thành tích.',
    signature: 'transformTrig(expr: string, options?: TrigTransformOptions): TrigTransformResult',
    exampleCode: `import { transformTrig } from 'fastcalc';

const simplified = transformTrig('(sin(x) + cos(x))^2 - sin(2*x)');
const reduced = transformTrig('sin(x)^2', { mode: 'reduce-power' });
const sumProd = transformTrig('sin(3*x) + sin(x)', { mode: 'sum-to-product' });
const prodSum = transformTrig('sin(3*x)*cos(x)', { mode: 'product-to-sum' });
return {
  simplified: simplified.expr,
  reduced: reduced.expr,
  sumToProduct: sumProd.expr,
  productToSum: prodSum.expr,
  verified: simplified.verifiedEquivalence,
};`,
  },
  solveTrigEquation: {
    title: 'Giải phương trình lượng giác cơ bản & cổ điển (xuất họ nghiệm kπ / k2π)',
    summary: 'Giải chính xác các PT lượng giác cơ bản (sin, cos, tan, cot), PT tương ứng f(u)=g(v), bậc nhất a·sin u + b·cos u = c, bậc hai/đa thức, đẳng cấp bậc 2, đối xứng sin+cos, tích/phân thức kèm lọc ĐKXĐ và nghiệm trên [a, b].',
    signature: 'solveTrigEquation(target: string, options?: TrigEquationOptions): TrigEquationResult',
    exampleCode: `import { solveTrigEquation } from 'fastcalc';

const basic = solveTrigEquation('sin(2*x - pi/6) = sqrt(3)/2', { range: [0, Math.PI] });
const classic = solveTrigEquation('sin(x) + sqrt(3)*cos(x) = 1');
const homo = solveTrigEquation('sin(x)^2 - 3*sin(x)*cos(x) + 2*cos(x)^2 = 0');
return {
  basicType: basic.equationType,
  basicFamilies: basic.families.map((f) => f.expr),
  rangeRoots: basic.rangeSolutions.map((r) => r.exact),
  classicFamilies: classic.families.map((f) => f.expr),
  homoFamilies: homo.families.map((f) => f.expr),
};`,
  },
  createSequence: {
    title: 'Tạo thực thể dãy số (công thức tổng quát, truy hồi cấp k, CSC/CSN)',
    summary: 'Khởi tạo thực thể dãy số uₙ theo biểu thức tường minh, hàm callback, hệ thức truy hồi cấp 1..k (tự tìm công thức tổng quát tuyến tính/Binet chính xác) hoặc CSC/CSN; tính số hạng & tổng riêng chính xác BigRat.',
    signature: 'createSequence(spec: SequenceSpec, options?: CreateSequenceOptions): SequenceEntity',
    exampleCode: `import { createSequence } from 'fastcalc';

const ratSeq = createSequence('(2*n + 1)/(n + 1)');
const fibSeq = createSequence({ recurrence: 'u1 + u2', initial: [1, 1] });
return {
  ratTermsExact: ratSeq.termsExact(4).map((t) => t.exact),
  ratSum3Exact: ratSeq.partialSumExact(3).exact,
  fibTerms: fibSeq.terms(7),
  fibClosedForm: fibSeq.generalTermExpr,
};`,
  },
  computeSequenceAnalysis: {
    title: 'Khảo sát dãy số: tăng/giảm, bị chặn, sai phân & nhận diện CSC/CSN',
    summary: 'Khảo sát toàn diện tính đơn điệu (tăng ngặt, giảm ngặt, không đổi, đan dấu) & tính bị chặn (trên/dưới) kèm chứng minh giải tích cho dãy hữu tỉ/CSC/CSN, bảng sai phân, tỉ số liên tiếp và gợi ý hội tụ.',
    signature: 'computeSequenceAnalysis(target: SequenceTarget, options?: SequenceAnalysisOptions): SequenceAnalysisResult',
    exampleCode: `import { computeSequenceAnalysis } from 'fastcalc';

const rational = computeSequenceAnalysis('(2*n + 1)/(n + 1)');
const ap = computeSequenceAnalysis('3*n - 2');
return {
  rationalMono: rational.monotonicity,
  rationalProof: rational.monotonicityProof,
  rationalBounds: [rational.lowerBound?.exact, rational.upperBound?.exact],
  rationalBounded: rational.isBounded,
  apDetected: ap.isArithmetic,
  apDiff: ap.arithmeticDiff?.exact,
};`,
  },
  computeProgression: {
    title: 'Tính toán & giải ngược Cấp số cộng, Cấp số nhân & CSN lùi vô hạn',
    summary: 'Giải bài toán thuận & ngược cho Cấp số cộng (u₁, d) và Cấp số nhân (u₁, q) từ các giả thiết số hạng/tổng bất kỳ với phân số/căn bậc hai chính xác, hỗ trợ đa nhánh nghiệm ±q và tổng CSN lùi vô hạn |q| < 1.',
    signature: 'computeProgression(spec: ProgressionSpec, options?: ProgressionOptions): ProgressionResult',
    exampleCode: `import { computeProgression } from 'fastcalc';

const apInv = computeProgression({ type: 'arithmetic', terms: [[3, 7], [7, 19]], n: 10 });
const gpInv = computeProgression({ type: 'geometric', terms: [[2, 6], [4, 54]], n: 5 });
const infGp = computeProgression({ type: 'geometric', u1: '3/2', q: '1/3' });
return {
  apU1: apInv.u1.exact,
  apDiff: apInv.step.exact,
  apSum10: apInv.sumAtN?.exact,
  gpBranches: gpInv.branches.map((b) => ({ u1: b.u1.exact, q: b.step.exact, s5: b.sumAtN?.exact })),
  infSum: infGp.infiniteSum?.exact,
};`,
  },
  computeDerivative: {
    title: 'Đạo hàm symbolic f\'(x) & đạo hàm cấp cao f^(n)(x)',
    summary: 'Tính đạo hàm symbolic (AST + rút gọn phân thức GCD) cho đa thức, phân thức, lượng giác, mũ/lôgarit, căn thức đến cấp 20 (hoặc sai phân số cho callback đến cấp 8), xuất expr, LaTeX, giá trị chính xác tại x₀ và FunctionEntity đạo hàm.',
    signature: 'computeDerivative(target: EvaluableTarget, options?: ComputeDerivativeOptions): DerivativeResult',
    exampleCode: `import { computeDerivative } from 'fastcalc';

const d1 = computeDerivative('(2*x + 1)/(x - 1)', { at: 3 });
const dSin = computeDerivative('sin(2*x)', { at: 0 });
const d5 = computeDerivative('x^5 - 2*x^3', { order: 3, at: 2 });
return {
  ratDerivExpr: d1.expr,
  ratDerivAt3: d1.exactValue?.exact,
  sinDerivExpr: dSin.expr,
  sinDerivAt0: dSin.value,
  order3At2: d5.exactValue?.exact,
};`,
    scenarios: [
      {
        id: 'compute',
        label: 'Đạo hàm cấp 1 và cấp 3 chính xác',
        kind: 'compute',
        code: `import { computeDerivative } from 'fastcalc';

const d1 = computeDerivative('(2*x + 1)/(x - 1)', { at: 3 });
const d5 = computeDerivative('x^5 - 2*x^3', { order: 3, at: 2 });
return { ratDerivExpr: d1.expr, ratDerivAt3: d1.exactValue?.exact, order3At2: d5.exactValue?.exact };`,
        expectedOutput: 'ratDerivAt3: "-3/4", order3At2: "228"',
      },
      {
        id: 'visual',
        label: 'Vẽ đồ thị hàm đạo hàm f\'(x) ra SVG',
        kind: 'visual',
        code: "import { computeDerivative } from 'fastcalc';\nimport { createSceneBuilder } from 'fastcalc/ir';\nimport { renderSvg } from 'fastcalc/svg';\nconst derivative = computeDerivative('x^3 - 3*x', { variable: 'x', at: 2 });\nconst curve = (f) => Array.from({ length: 41 }, (_, i) => [-2 + i / 10, f(-2 + i / 10)]);\nconst scene = createSceneBuilder({ title: 'f và f′' })\n  .setViewport({ x: [-2, 2], y: [-4, 10] })\n  .addPolyline({ id: 'f', points: curve((x) => x ** 3 - 3 * x), stroke: '#2563eb' })\n  .addPolyline({ id: 'df', points: curve((x) => 3 * x * x - 3), stroke: '#dc2626' })\n  .build();\nreturn { svg: renderSvg(scene), derivative };",
        expectedOutput: 'SVG parabol đạo hàm y\' = 3x² - 3',
      },
      {
        id: 'edge',
        label: 'Đạo hàm cấp cao hơn bậc đa thức',
        kind: 'edge',
        code: `import { computeDerivative } from 'fastcalc';

const d = computeDerivative('x^2 + 5*x - 1', { order: 3, at: 10 });
return { expr: d.expr, value: d.value };`,
        expectedOutput: 'expr: "0", value: 0',
      },
    ],
  },
  deriveDerivative: {
    title: 'Sinh thực thể hàm đạo hàm FunctionEntity f^(n)(x)',
    summary: 'Tạo thực thể FunctionEntity bất biến biểu diễn đạo hàm cấp n của hàm số/biểu thức (giữ công thức symbolic khi có AST) và đăng ký tùy chọn vào FastCalcContext.',
    signature: 'deriveDerivative(target: EvaluableTarget, options?: DeriveDerivativeOptions): FunctionEntity',
    exampleCode: `import { deriveDerivative, computeSolutionsAt } from 'fastcalc';

const fPrime = deriveDerivative('x^3 - 3*x + 1');
return {
  derivativeExpr: fPrime.expr,
  atTwo: fPrime.evaluate(2),
  criticalPoints: computeSolutionsAt(fPrime, { range: [-3, 3] }),
};`,
  },
  computeDifferential: {
    title: 'Vi phân dy = f\'(x)dx & xấp xỉ tuyến tính L(x)',
    summary: 'Tính công thức vi phân symbolic dy = f\'(x)dx, giá trị vi phân tại (x₀, dx), phương trình xấp xỉ tuyến tính L(x) = f(x₀) + f\'(x₀)(x - x₀), sai số xấp xỉ và giá trị phân số chính xác.',
    signature: 'computeDifferential(target: EvaluableTarget, options?: ComputeDifferentialOptions): DifferentialResult',
    exampleCode: `import { computeDifferential } from 'fastcalc';

const diff = computeDifferential('sqrt(x)', { at: 4, dx: 0.1 });
return {
  differentialExpr: diff.differentialExpr,
  exactSlope: diff.exactSlope?.exact,
  exactDy: diff.exactDifferential?.exact,
  linearExpr: diff.linearExpr,
  approxSqrt41: diff.linearApproximation,
  actualSqrt41: diff.actualValue,
  error: diff.approximationError,
};`,
  },
  solveTangentLines: {
    title: 'Giải các bài toán tiếp tuyến đồ thị (qua điểm, hệ số góc k, song song, vuông góc)',
    summary: 'Tìm tất cả phương trình tiếp tuyến của y = f(x) tại x₀ (at), tại tung độ y₀ (atY), biết hệ số góc k (slope), song song đường thẳng d (tự loại tiếp tuyến trùng d), vuông góc d, hoặc đi qua điểm A(xₐ, yₐ) ngoài đồ thị.',
    signature: 'solveTangentLines(target: EvaluableTarget, options: SolveTangentLinesOptions): TangentLinesResult',
    exampleCode: `import { solveTangentLines } from 'fastcalc';

const throughA = solveTangentLines('x^2', { through: [0, -4] });
const parallel = solveTangentLines('x^3', { parallelTo: 'y = 3*x - 2' });
const bySlope = solveTangentLines('x^3 - 3*x^2 + 2', { slope: 9 });
return {
  throughZeroNeg4: throughA.tangents.map((t) => t.equation),
  parallelExcludedCoincident: parallel.excludedCoincidentCount,
  parallelTangents: parallel.tangents.map((t) => t.equation),
  slope9Equations: bySlope.tangents.map((t) => t.equation),
};`,
  },
  computeVariationTable: {
    title: 'Lập Bảng biến thiên đầy đủ trên R hoặc đoạn [a, b] (kể cả ±∞ & cột tiệm cận ||)',
    summary: 'Phân tích tập xác định, điểm tới hạn symbolic, khoảng đơn điệu, cực trị, giới hạn tại ±∞ và cột gián đoạn tiệm cận đứng (doubleBar || kèm giới hạn trái/phải) trên toàn trục thực hoặc đoạn [a, b].',
    signature: 'computeVariationTable(target: EvaluableTarget, options?: ComputeVariationTableOptions): VariationTableResult',
    exampleCode: `import { computeVariationTable } from 'fastcalc';

const cubic = computeVariationTable('x^3 - 3*x + 1');
const homo = computeVariationTable('(2*x + 1)/(x - 1)');
return {
  cubicPoints: cubic.points.map((p) => ({ x: p.x, y: p.y, kind: p.kind })),
  cubicTrends: cubic.intervals.map((iv) => iv.trend),
  homoPole: homo.points[1],
  homoSigns: homo.intervals.map((iv) => iv.derivativeSign),
};`,
  },
  buildVariationModel: {
    title: 'Dựng mô hình Bảng biến thiên chuẩn SGK (cột ||, ±∞, Markdown & LaTeX)',
    summary: 'Chuyển kết quả khảo sát biến thiên hoặc hàm số thành mô hình Bảng biến thiên bất biến hỗ trợ ±∞, cột gián đoạn ||, dòng dấu y\', chiều biến thiên và định dạng Markdown/LaTeX.',
    signature: 'buildVariationModel(targetOrTable: VariationTableResult | EvaluableTarget, range?: readonly [number, number]): VariationModel',
    exampleCode: `import { buildVariationModel } from 'fastcalc';

const model = buildVariationModel('(2*x + 1)/(x - 1)');
return {
  xValues: model.xValues,
  derivativeSigns: model.derivativeSigns,
  yValues: model.yValues,
  doubleBarIndices: model.doubleBarIndices,
  markdown: model.markdown,
};`,
  },
  solveParametricCalculus: {
    title: 'Biện luận giải tích bài toán giải tích chứa tham số m (ra tập khoảng liên tục)',
    summary: 'Tìm tập giá trị liên tục chính xác của tham số m (IntervalSetEntity) cho đơn điệu trên R hoặc K, số cực trị / điều kiện Vi-ét nghiệm f\'(x)=0, và biện luận số nghiệm phương trình f(x) = g(m).',
    signature: 'solveParametricCalculus(target: string | ParametricCalculusSpec, options?: SolveParametricCalculusOptions): ParametricCalculusResult',
    exampleCode: `import { solveParametricCalculus } from 'fastcalc';

const monoR = solveParametricCalculus('(1/3)*x^3 - m*x^2 + (m + 2)*x', {
  mode: 'monotonicity',
  direction: 'increasing',
});
const vieta = solveParametricCalculus('x^3 - 3*m*x^2 + 3*(m^2 - 1)*x', {
  mode: 'extremum',
  extremumCondition: 'x1 > 0, x2 > 0',
});
const roots3 = solveParametricCalculus('x^3 - 3*x = m', {
  mode: 'root-count',
  rootCount: 3,
});
return {
  monoR: monoR.notation,
  vietaPositive: vieta.notation,
  threeRoots: roots3.notation,
  allRootCases: roots3.cases.map((c) => ({ count: c.count, m: c.notation })),
};`,
  },
  computeAntiderivative: {
    title: 'Tìm nguyên hàm bất định symbolic ∫ f(x)dx = F(x) + C (hoặc họ số)',
    summary: 'Tính nguyên hàm symbolic qua bảng cơ bản, đổi biến u-substitution, từng phần IBP (lũy thừa·eˣ/lượng giác/ln), phân thức hữu tỉ hệ số phân số, hạ bậc lượng giác, kèm kiểm chứng đạo hàm F\'(x) = f(x), hằng số C từ F(x₀)=y₀ và fallback tích lũy số.',
    signature: 'computeAntiderivative(target: EvaluableTarget, options?: ComputeAntiderivativeOptions): AntiderivativeResult',
    exampleCode: `import { computeAntiderivative } from 'fastcalc';

const poly = computeAntiderivative('3*x^2 - 4*x + 5');
const rat = computeAntiderivative('(2*x + 3)/(x^2 - 3*x + 2)');
const ibp = computeAntiderivative('x * exp(x)');
const ivp = computeAntiderivative('3*x^2 - 2', { at: { x: 1, y: 5 } });
return {
  polyGeneral: poly.generalExpr,
  ratExpr: rat.expr,
  ibpExpr: ibp.expr,
  particularConstant: ivp.exactConstant?.exact,
  particularAt2: ivp.evaluate(2),
};`,
  },
  deriveAntiderivative: {
    title: 'Sinh thực thể hàm nguyên hàm FunctionEntity F(x)',
    summary: 'Tạo thực thể FunctionEntity bất biến biểu diễn nguyên hàm F(x) thỏa mãn hằng số C hoặc điều kiện đầu F(x₀)=y₀ (tự fallback sang tích lũy Simpson khi hàm không có nguyên hàm sơ cấp).',
    signature: 'deriveAntiderivative(target: EvaluableTarget, options?: DeriveAntiderivativeOptions): FunctionEntity',
    exampleCode: `import { deriveAntiderivative } from 'fastcalc';

const F = deriveAntiderivative('cos(x)', { at: [0, 2] });
const G = deriveAntiderivative('exp(-x^2)', { at: { x: 0, y: 0 }, steps: 200 });
return {
  expr: F.expr,
  fAtPiOver2: F.evaluate(Math.PI / 2),
  gaussianAt1: Number(G.evaluate(1).toFixed(5)),
};`,
  },
  computeSolid: {
    title: 'Thể tích khối tròn xoay (1 đường cong hoặc giữa 2 đường cong)',
    summary: 'Tính thể tích khối tròn xoay sinh bởi hình phẳng giới hạn bởi y = f(x) (và tùy chọn đường cong thứ hai y = g(x) theo phương pháp vòng đệm/vỏ trụ) khi quay quanh trục Ox hoặc Oy.',
    signature: 'computeSolid(fn: EvaluableTarget, options: { range: [number, number]; axis?: "x" | "y"; second?: EvaluableTarget; steps?: number }): SolidResult',
    exampleCode: `import { computeSolid } from 'fastcalc';

const cone = computeSolid('0.5*x', { range: [0, 4], axis: 'x' });
const washer = computeSolid('x', { second: 'x^2', range: [0, 1], axis: 'x' });
const shell = computeSolid('x', { second: 'x^2', range: [0, 1], axis: 'y' });
return {
  coneVolume: Number(cone.volume.toFixed(4)),
  washerOx: Number(washer.volume.toFixed(4)),
  shellOy: Number(shell.volume.toFixed(4)),
};`,
  },
  computeCrossSectionVolume: {
    title: 'Thể tích vật thể có thiết diện S(x) vuông góc trục Ox',
    summary: 'Tính V = ∫ₐᵇ S(x) dx với S(x) cho trực tiếp hoặc dựng tự động từ cạnh/đường kính/bán kính cho thiết diện hình vuông, tam giác đều, nửa hình tròn và hình tròn.',
    signature: 'computeCrossSectionVolume(target: EvaluableTarget, options: ComputeCrossSectionVolumeOptions): CrossSectionVolumeResult',
    exampleCode: `import { computeCrossSectionVolume } from 'fastcalc';

const raw = computeCrossSectionVolume('4 - x^2', { range: [-2, 2] });
const squareSec = computeCrossSectionVolume('sqrt(1 - x^2)', { range: [-1, 1], shape: 'square' });
const triSec = computeCrossSectionVolume('2', { range: [0, 3], shape: 'equilateral-triangle' });
return {
  rawVolume: Number(raw.volume.toFixed(4)),
  squareVolume: Number(squareSec.volume.toFixed(4)),
  equilateralTriVolume: Number(triSec.volume.toFixed(4)),
};`,
  },
  solveIntegralEquation: {
    title: 'Giải bài toán hàm ẩn tích phân & phương trình vi phân Lớp 12',
    summary: 'Khôi phục f(x) symbolic hoặc RK4 từ bài toán giá trị ban đầu (IVP), phương trình vi phân tuyến tính cấp 1 (nhân tử tích phân / quy tắc nhân), tách biến, phương trình Fredholm chứa tham số tích phân, Volterra đạo hàm cận biến và phương trình hàm đối xứng.',
    signature: 'solveIntegralEquation(specOrEquation: string | SolveIntegralEquationSpec, options?: SolveIntegralEquationOptions): IntegralEquationResult',
    exampleCode: `import { solveIntegralEquation } from 'fastcalc';

const linear = solveIntegralEquation("x*f'(x) + f(x) = 3*x^2", { at: [1, 2], evaluateAt: 2 });
const fredholm = solveIntegralEquation('f(x) = x + integral(t*f(t), t, 0, 1)', { evaluateAt: 3, integralRange: [0, 3] });
const volterra = solveIntegralEquation('integral(f(t), t, 0, x) = x^3 + 2*x', { evaluateAt: 2 });
const sym = solveIntegralEquation('f(x) + 2*f(-x) = 3*x^2 + x', { evaluateAt: 3 });
return {
  linearExpr: linear.expr,
  linearAt2: linear.evaluatedAt,
  fredholmConst: fredholm.constantValue,
  fredholmIntegral: fredholm.integralValue,
  volterraExpr: volterra.expr,
  symExpr: sym.expr,
};`,
  },
  computeSequenceLimit: {
    title: 'Tính giới hạn dãy số lim(n→∞) uₙ theo ngữ nghĩa rời rạc n ∈ ℕ',
    summary: 'Giải chính xác giới hạn dãy phân thức hữu tỉ, hiệu căn thức liên hợp, tỉ số hàm mũ chủ đạo, dạng Euler (1 + a/n)^(bn), CSC/CSN, dãy đan dấu (-1)ⁿ / sin(kπn), hệ thức truy hồi và định lí kẹp.',
    signature: 'computeSequenceLimit(target: SequenceTarget, options?: ComputeSequenceLimitOptions): SequenceLimitResult',
    exampleCode: `import { computeSequenceLimit, createSequence } from 'fastcalc';

const rat = computeSequenceLimit('(2*n^2 + 3*n - 1)/(5*n^2 + 4)');
const rad = computeSequenceLimit('sqrt(n^2 + 3*n) - n');
const exp = computeSequenceLimit('(3^n + 2*4^n)/(4^(n + 1) - 5*2^n)');
const euler = computeSequenceLimit('(1 + 2/n)^(3*n)');
const rec = createSequence({ recurrence: '0.5*u + 3', initial: [0] });
const osc = computeSequenceLimit('(-1)^n');
return {
  ratExact: rat.exactValue?.exact,
  radValue: rad.value,
  expExact: exp.exactValue?.exact,
  eulerApprox: Number(euler.value?.toFixed(4)),
  recLimit: computeSequenceLimit(rec).value,
  oscStatus: osc.status,
};`,
  },
  computeLimit: {
    title: 'Tính giới hạn hàm số symbolic & khử 7 dạng vô định (L\'Hôpital / liên hợp)',
    summary: 'Tính giới hạn hữu hạn/vô cực tại điểm x₀± hoặc ±∞: rút gọn phân thức, liên hợp căn bậc 2–3, quy tắc L\'Hôpital, thứ tự tăng trưởng eˣ ≫ xᵇ ≫ lnᵃ x, định lí kẹp, phát hiện dao động sin(1/x) và khử cả 7 dạng vô định (0/0, ∞/∞, 0·∞, ∞-∞, 1^∞, 0⁰, ∞⁰).',
    signature: 'computeLimit(target: EvaluableTarget, options: ComputeLimitOptions): LimitResult',
    exampleCode: `import { computeLimit } from 'fastcalc';

const zeroZero = computeLimit('(sqrt(x + 3) - 2)/(x - 1)', { at: 1 });
const trig = computeLimit('(x - sin(x))/x^3', { at: 0 });
const infDom = computeLimit('exp(x)/x^100', { at: Infinity });
const radNegInf = computeLimit('sqrt(4*x^2 + 3*x) + 2*x', { at: -Infinity });
const oneInf = computeLimit('(1 + 3/x)^(2*x)', { at: Infinity });
const osc = computeLimit('sin(1/x)', { at: 0 });
return {
  radicalZeroZero: zeroZero.exactValue?.exact,
  trigLhopital: trig.exactValue?.exact,
  expDominates: infDom.value,
  radNegInf: radNegInf.exactValue?.exact,
  oneInfExact: oneInf.exactValue?.exact,
  oscStatus: osc.status,
};`,
  },
  computeContinuity: {
    title: 'Xét tính liên tục & phân loại điểm gián đoạn tại x₀',
    summary: 'Kiểm tra f(x₀) và giới hạn trái/phải symbolic tại x₀ để kết luận hàm liên tục hay gián đoạn loại khử được (removable), bước nhảy (jump), vô cực (infinite) hoặc thiếu giá trị (missing).',
    signature: 'computeContinuity(target: EvaluableTarget, options: ComputeContinuityOptions): ContinuityResult',
    exampleCode: `import { computeContinuity, createPiecewise } from 'fastcalc';

const removable = computeContinuity('(x^2 - 1)/(x - 1)', { at: 1 });
const pole = computeContinuity('1/(x - 2)', { at: 2 });
const pw = createPiecewise([
  { condition: (x) => x < 1, expr: '2*x' },
  { condition: (x) => x >= 1, expr: 'x + 5' },
]);
const jump = computeContinuity(pw, { at: 1 });
return {
  removableType: removable.discontinuityType,
  removableLimits: [removable.leftLimit, removable.rightLimit],
  poleType: pole.discontinuityType,
  jumpType: jump.discontinuityType,
  jumpLimits: [jump.leftLimit, jump.rightLimit],
};`,
  },
  computeIntervalContinuity: {
    title: 'Xét tính liên tục trên khoảng (a, b) hoặc đoạn [a, b]',
    summary: 'Phân tích tập xác định symbolic, điểm gián đoạn trong (a, b) (lỗ hổng, tiệm cận tan/phân thức, hàm bậc thang floor, ghép nhánh piecewise) và giới hạn một phía tại hai đầu mút [a, b], xuất kèm các khoảng liên tục IntervalSetEntity.',
    signature: 'computeIntervalContinuity(target: ScalarTarget, options: ComputeIntervalContinuityOptions): IntervalContinuityResult',
    exampleCode: `import { computeIntervalContinuity } from 'fastcalc';

const hole = computeIntervalContinuity('(x^2 - 1)/(x - 1)', { range: [0, 2] });
const sqrtClosed = computeIntervalContinuity('sqrt(x)', { range: [0, 4] });
const stepFn = computeIntervalContinuity('floor(x)', { range: [0.2, 2.5] });
return {
  holeContinuous: hole.continuous,
  holeAt: hole.discontinuities[0]?.at,
  holeIntervals: hole.continuousIntervals.notation,
  sqrtClosedContinuous: sqrtClosed.continuous,
  floorJumps: stepFn.discontinuities.map((d) => d.at),
};`,
  },
  verifyIntermediateValue: {
    title: 'Kiểm chứng định lí Giá trị Trung gian (Bolzano–Cauchy) & dò nghiệm',
    summary: 'Kiểm tra tính liên tục trên đoạn đóng [a, b] và điều kiện đổi dấu (f(a) - c)(f(b) - c) ≤ 0 để khẳng định tồn tại nghiệm f(x) = c hoặc f(x) = g(x), đồng thời chia đôi tìm nghiệm minh chứng (witnesses) chính xác.',
    signature: 'verifyIntermediateValue(target: ScalarTarget, options: VerifyIntermediateValueOptions): IntermediateValueResult',
    exampleCode: `import { verifyIntermediateValue } from 'fastcalc';

const cubic = verifyIntermediateValue('x^3 - 3*x + 1', { range: [0, 1] });
const cosEqX = verifyIntermediateValue('cos(x)', { range: [0, 1], rhs: 'x' });
const pole = verifyIntermediateValue('1/(x - 1)', { range: [0, 2] });
return {
  cubicHolds: cubic.holds,
  cubicWitness: Number(cubic.witnesses[0]?.toFixed(6)),
  cosWitness: Number(cosEqX.witnesses[0]?.toFixed(6)),
  poleContinuous: pole.continuousOnClosedInterval,
  poleHolds: pole.holds,
};`,
  },
  solveExpLogEquation: {
    title: 'Giải phương trình Mũ & Lôgarit lớp 11–12 chính xác',
    summary: 'Tìm ĐKXĐ, phân loại phương pháp giải (cùng cơ số, đặt ẩn phụ, đẳng cấp, liên hợp, lôgarit hóa, đổi cơ số logBase(a, x), tính đơn điệu) và xuất nghiệm chính xác kèm loại nghiệm ngoại lai.',
    signature: 'solveExpLogEquation(target: string, options?: ExpLogEquationOptions): ExpLogEquationResult',
    exampleCode: `import { solveExpLogEquation } from 'fastcalc';

const subst = solveExpLogEquation('4^x - 5*2^x + 4 = 0');
const changeBase = solveExpLogEquation('logBase(2, x) + logBase(4, x) = 3');
const conjugate = solveExpLogEquation('(2 + sqrt(3))^x + (2 - sqrt(3))^x = 4');
return {
  substType: subst.equationType,
  substRoots: subst.solutions.map((s) => s.exact),
  changeBaseRoots: changeBase.solutions.map((s) => s.exact),
  conjugateRoots: conjugate.solutions.map((s) => s.exact),
};`,
  },
  solveExpLogInequality: {
    title: 'Giải bất phương trình & hệ BPT Mũ – Lôgarit',
    summary: 'Tìm ĐKXĐ (kể cả cơ số chứa ẩn trong logBase(a(x), u(x))), xét chiều đơn điệu (a > 1 và 0 < a < 1), lập bảng xét dấu và xuất tập nghiệm khoảng/hợp khoảng chuẩn.',
    signature: 'solveExpLogInequality(input: string | readonly string[], options?: ExpLogInequalityOptions): ExpLogInequalityResult',
    exampleCode: `import { solveExpLogInequality } from 'fastcalc';

const decLog = solveExpLogInequality('logBase(0.5, x - 1) >= -2');
const expQuad = solveExpLogInequality('4^x - 5*2^x + 4 < 0');
const varBase = solveExpLogInequality('logBase(x, 2) > 1');
return {
  decLogDomain: decLog.domain.notation,
  decLogNotation: decLog.notation,
  expQuadNotation: expQuad.notation,
  varBaseNotation: varBase.notation,
};`,
  },
  computeComplex: {
    title: 'Số phức z = a + bi, dạng lượng giác, căn bậc n & phương trình phức',
    summary: 'Tính chính xác phép toán số phức (+, -, *, /, lũy thừa, De Moivre), môđun |z|, số phức liên hợp, argument, khai căn bậc n và giải phương trình bậc nhất/bậc hai/đa thức trên tập C.',
    signature: 'computeComplex(target: ComplexInput | number, options?: ComputeComplexOptions): ComplexAnalysisResult',
    exampleCode: `import { computeComplex } from 'fastcalc';

const arith = computeComplex('(1 + 2*i)/(3 - i) + i^2025');
const roots = computeComplex(-16, { op: 'roots', rootOrder: 4 });
const eq = computeComplex('z^2 - 2*z + 5 = 0', { op: 'solve' });
return {
  arithCartesian: arith.value.cartesian,
  modulus: arith.value.modulus,
  polarR: Number(arith.value.polarForm.r.toFixed(4)),
  fourthRoots: roots.roots.map((r) => r.cartesian),
  quadSolutions: eq.solutions.map((s) => s.cartesian),
  vietaSum: eq.vieta?.sum.cartesian,
};`,
  },
  computeComplexLocus: {
    title: 'Quỹ tích điểm biểu diễn số phức & cực trị môđun min/max |z - w|',
    summary: 'Nhận diện tự động quỹ tích số phức (đường tròn, đường thẳng trung trực, đường tròn Apollonius, elip) và giải bài toán cực trị min/max môđun kèm tọa độ điểm z* đạt cực trị.',
    signature: 'computeComplexLocus(locusExpr: string, options?: ComputeComplexLocusOptions): ComplexLocusResult',
    exampleCode: `import { computeComplexLocus } from 'fastcalc';

const circleMin = computeComplexLocus('|z - 3 - 4*i| = 2', { extremum: 'max:|z|' });
const lineMin = computeComplexLocus('|z - 1| = |z + i|', { extremum: 'min:|z - 2 - 2*i|' });
return {
  circleType: circleMin.locusType,
  circleCenter: circleMin.center?.cartesian,
  circleRadius: circleMin.radius,
  maxModulus: circleMin.max?.exact?.exact,
  maxAtZ: circleMin.max?.z.cartesian,
  lineEq: lineMin.line?.equation,
  lineMinDist: lineMin.min?.exact?.exact,
};`,
  },
  computePolarAnalysis: {
    title: 'Khảo sát đường cong tọa độ cực r = r(θ) (độ dài cung, diện tích quạt, tiếp tuyến)',
    summary: 'Tính độ dài cung cực ∫√(r² + r\'²) dθ, diện tích hình quạt ½∫r² dθ, góc qua cực, tính đối xứng, khung bao và phương trình tiếp tuyến ngang/đứng/tại θ₀.',
    signature: 'computePolarAnalysis(polar: PolarEntity, options?: ComputePolarAnalysisOptions): PolarAnalysisResult',
    exampleCode: `import { createPolar, computePolarAnalysis } from 'fastcalc';

const cardioid = createPolar('2*(1 + cos(theta))', { thetaRange: [0, 2 * Math.PI] });
const analysis = computePolarAnalysis(cardioid, { at: Math.PI / 3, steps: 300 });
return {
  arcLength: Number(analysis.arcLength.toFixed(6)),
  sectorArea: Number(analysis.sectorArea.toFixed(6)),
  symXAxis: analysis.symmetry.xAxis,
  tangentAtPiOver3: analysis.tangent?.line.equation,
  horizontalCount: analysis.horizontalTangents.length,
  verticalCount: analysis.verticalTangents.length,
};`,
  },
  computeImplicitAnalysis: {
    title: 'Dựng đường đồng mức Marching Squares & tiếp tuyến đường cong ẩn F(x, y) = 0',
    summary: 'Trích xuất đường cong mức F(x, y) = c bằng thuật toán Marching Squares (khử điểm yên ngựa và nối chuỗi polyline), tính độ dài cung xấp xỉ, vector gradient (Fx, Fy), tiếp tuyến và pháp tuyến.',
    signature: 'computeImplicitAnalysis(target: ImplicitEntity | ((x: number, y: number) => number) | string, options?: ComputeImplicitAnalysisOptions): ImplicitAnalysisResult',
    exampleCode: `import { createImplicit, computeImplicitAnalysis } from 'fastcalc';

const curve = createImplicit('x^2 + y^2 - 25', { bounds: { x: [-6, 6], y: [-6, 6] } });
const info = computeImplicitAnalysis(curve, { resolution: 50, at: [3, 4] });
return {
  contours: info.contours.length,
  arcLength: Number(info.totalArcLength.toFixed(4)),
  gradientAt3_4: info.tangent?.gradient,
  tangentLine: info.tangent?.tangentLine?.equation,
  normalLine: info.tangent?.normalLine?.equation,
};`,
  },
  computeContinuousDistribution: {
    title: 'Phân phối xác suất liên tục (Đều, Mũ, Chuẩn & hàm mật độ f(x) tùy ý)',
    summary: 'Kiểm tra tính hợp lệ và chuẩn hóa hàm mật độ PDF f(x), tính hàm phân phối tích lũy CDF F(x), xác suất P(c ≤ X ≤ d), phân vị quantile(p), kỳ vọng, phương sai, trung vị, mode và độ lệch.',
    signature: 'computeContinuousDistribution(spec: EvaluableTarget | ContinuousDistributionFamilySpec, options?: ComputeContinuousDistributionOptions): ContinuousDistributionResult',
    exampleCode: `import { computeContinuousDistribution } from 'fastcalc';

const normal = computeContinuousDistribution({ family: 'normal', mean: 10, stdDev: 2 }, { interval: [8, 12], quantile: 0.975 });
const custom = computeContinuousDistribution('x', { range: [0, 2], normalize: true, interval: [0, 1] });
return {
  normalProb1Sigma: Number((normal.intervalProbability ?? 0).toFixed(4)),
  normalQuantile975: Number((normal.quantileValue ?? 0).toFixed(4)),
  customMean: Number(custom.mean.toFixed(4)),
  customVar: Number(custom.variance.toFixed(4)),
  customP01: Number((custom.intervalProbability ?? 0).toFixed(4)),
};`,
  },
  welfordStats: {
    title: 'Thống kê mẫu trực tuyến ổn định số theo thuật toán Welford',
    summary: 'Tính trung bình, tổng bình phương độ lệch M2, phương sai tổng thể và phương sai mẫu hiệu chỉnh một lượt duyệt (single-pass) tránh sai số triệt tiêu số thực.',
    signature: 'welfordStats(values: readonly number[]): WelfordStatsResult',
    exampleCode: `import { welfordStats } from 'fastcalc';

const stats = welfordStats([10, 12, 14, 16, 18]);
return {
  n: stats.n,
  mean: stats.mean,
  m2: stats.m2,
  varPop: stats.varPop,
  varSample: stats.varSample,
};`,
  },
  computeRiemann: {
    title: 'Tính tổng Riemann & sai số tích phân',
    summary: 'Tính tổng Riemann (trái, phải, giữa, hình thang) trên [a, b] kèm tích phân chuẩn và sai số.',
    signature: 'computeRiemann(target: EvaluableTarget, options: { range, steps?, method? }): RiemannResult',
    exampleCode: `import { computeRiemann } from 'fastcalc';

const res = computeRiemann('x^2', { range: [0, 2], steps: 4, method: 'midpoint' });
return {
  midpoint: res.midpoint,
  left: res.left,
  right: res.right,
  trapezoid: res.trapezoid,
  exactIntegral: res.exactIntegral,
  error: res.error,
};`,
  },
  computeFiniteDifferences: {
    title: 'Bảng sai phân hữu hạn & đa thức Newton',
    summary: 'Tính bảng sai phân Δ^k u_i và suy ra đa thức nội suy Newton.',
    signature: 'computeFiniteDifferences(targetOrValues, options?): FiniteDifferencesResult',
    exampleCode: `import { computeFiniteDifferences } from 'fastcalc';

const res = computeFiniteDifferences([1, 4, 9, 16, 25], { startIndex: 1 });
return { degree: res.polynomialDegree, u6: res.evaluate(6), u10: res.evaluate(10) };`,
  },
  transformSequence: {
    title: 'Biến đổi dãy số (even, odd, shift, add, mul, map)',
    summary: 'Tạo dãy số mới bằng phép tách chỉ số chẵn/lẻ, dịch chỉ số hoặc biến đổi giá trị.',
    signature: 'transformSequence(seq: SequenceEntity, spec: SequenceTransformSpec): SequenceEntity',
    exampleCode: `import { createSequence, transformSequence } from 'fastcalc';

const seq = createSequence('2*n');
const even = transformSequence(seq, { mode: 'even' });
return { even3: even.term(3), terms: even.terms(4) };`,
  },
  convertRepeatingDecimal: {
    title: 'Đổi số thập phân vô hạn tuần hoàn sang phân số',
    summary: 'Quy đổi chính xác chuỗi như "0.(36)" sang phân số tối giản BigRat.',
    signature: 'convertRepeatingDecimal(input: string): RepeatingDecimalResult',
    exampleCode: `import { convertRepeatingDecimal } from 'fastcalc';

const r = convertRepeatingDecimal('0.(36)');
return { exact: r.exact, latex: r.latex, value: r.value };`,
  },
  checkProgression: {
    title: 'Kiểm tra CSC/CSN & tìm tham số m',
    summary: 'Kiểm chứng mảng số là CSC/CSN hoặc giải tìm m để 3 biểu thức lập thành CSC/CSN.',
    signature: 'checkProgression(items, options?): CheckProgressionResult',
    exampleCode: `import { checkProgression } from 'fastcalc';

return checkProgression(['m + 1', '2*m + 3', '5*m - 1']);`,
  },
  computeSequenceSum: {
    title: 'Tổng hữu hạn đóng (Faulhaber, CSC×CSN, telescoping)',
    summary: 'Tính tổng chính xác BigRat theo công thức đóng Faulhaber, CSC×CSN và sai phân rút gọn.',
    signature: 'computeSequenceSum(spec: SequenceSumSpec): SequenceSumResult',
    exampleCode: `import { computeSequenceSum } from 'fastcalc';

const f2 = computeSequenceSum({ kind: 'faulhaber', power: 2, n: 10 });
const agp = computeSequenceSum({ kind: 'agp', u1: 1, d: 1, q: 2, n: 3 });
return { sumSquares: f2.exact, agp: agp.exact };`,
  },
  findSequenceIndex: {
    title: 'Tìm chỉ số n nhỏ nhất thỏa điều kiện dãy số',
    summary: 'Giải ngược tìm chỉ số n nhỏ nhất thỏa bất đẳng thức trên u_n hoặc S_n.',
    signature: 'findSequenceIndex(seq: SequenceEntity, options: FindSequenceIndexOptions): number | null',
    exampleCode: `import { createSequence, findSequenceIndex } from 'fastcalc';

const seq = createSequence('2*n');
return { firstIndexAbove15: findSequenceIndex(seq, { op: '>', value: 15 }) };`,
  },
  verifyInduction: {
    title: 'Kiểm chứng quy nạp toán học',
    summary: 'Kiểm chứng bước cơ sở và bước quy nạp (sum, div, ineq, strong).',
    signature: 'verifyInduction(spec: InductionSpec): InductionResult',
    exampleCode: `import { verifyInduction } from 'fastcalc';

return verifyInduction({
  kind: 'sum',
  term: (n) => 2 * n - 1,
  formula: (n) => n * n,
  checkUpTo: 20,
});`,
  },
  computeSimpleInterest: {
    title: 'Tính lãi đơn & giải ngược P, r, t',
    summary: 'Tính lãi đơn A = P(1 + rt) và giải ngược biến còn thiếu.',
    signature: 'computeSimpleInterest(options: SimpleInterestOptions): SimpleInterestResult',
    exampleCode: `import { computeSimpleInterest } from 'fastcalc';

return computeSimpleInterest({ principal: 1000, rate: 0.05, time: 3 });`,
  },
  computeCompoundInterest: {
    title: 'Tính lãi kép rời rạc/liên tục, EAR & lạm phát',
    summary: 'Tính lãi kép, lãi suất thực hiệu dụng EAR, sức mua lạm phát và giải ngược P, r, t.',
    signature: 'computeCompoundInterest(options: CompoundInterestOptions): CompoundInterestResult',
    exampleCode: `import { computeCompoundInterest } from 'fastcalc';

return computeCompoundInterest({ principal: 1000, rate: 0.12, time: 2, compoundingPerYear: 12 });`,
  },
  computeSavingsPlan: {
    title: 'Gửi tiết kiệm định kỳ (đầu/cuối kỳ)',
    summary: 'Tính số dư cuối kỳ hoặc giải ngược mức gửi/số kỳ cần thiết.',
    signature: 'computeSavingsPlan(options: SavingsPlanOptions): SavingsPlanResult',
    exampleCode: `import { computeSavingsPlan } from 'fastcalc';

return computeSavingsPlan({ deposit: 100, ratePerPeriod: 0.01, periods: 12 });`,
  },
  computeLoanSchedule: {
    title: 'Lịch trả nợ vay (trả góp đều / gốc đều)',
    summary: 'Lập bảng trả nợ chi tiết từng kỳ với dư nợ cuối kỳ bằng 0.',
    signature: 'computeLoanSchedule(options: LoanScheduleOptions): LoanScheduleResult',
    exampleCode: `import { computeLoanSchedule } from 'fastcalc';

const res = computeLoanSchedule({ principal: 12000, ratePerPeriod: 0.01, periods: 12 });
return { firstPayment: res.firstPayment, totalInterest: res.totalInterest, rows: res.schedule.length };`,
  },
  computeAnnuity: {
    title: 'Quỹ rút tiền định kỳ & hiện giá thuần NPV',
    summary: 'Tính số kỳ tối đa đến khi cạn quỹ, mức rút tối đa hoặc NPV dòng tiền.',
    signature: 'computeAnnuity(options: AnnuityOptions): AnnuityResult',
    exampleCode: `import { computeAnnuity } from 'fastcalc';

return computeAnnuity({ cashFlows: [-1000, 600, 600], ratePerPeriod: 0.1 });`,
  },
  compareFinancialPlans: {
    title: 'So sánh 2 phương án tài chính',
    summary: 'Đối chiếu chênh lệch tổng lãi, số dư cuối kỳ và chọn phương án tối ưu.',
    signature: 'compareFinancialPlans(planA, planB, options?): ComparePlansResult',
    exampleCode: `import { compareFinancialPlans } from 'fastcalc';

return compareFinancialPlans({ name: 'A', finalBalance: 1200 }, { name: 'B', finalBalance: 1150 });`,
  },
  computeIterativeSequence: {
    title: 'Dãy lặp u_{n+1} = f(u_n) & biểu đồ mạng nhện (Cobweb)',
    summary: 'Tính quỹ đạo dãy lặp, đoạn cobweb, điểm bất động và kiểm tra ánh xạ co |f\'(x*)| < 1.',
    signature: 'computeIterativeSequence(fnOrExpr, options: { u0, steps? }): IterativeSequenceResult',
    exampleCode: `import { computeIterativeSequence } from 'fastcalc';

const res = computeIterativeSequence('cos(x)', { u0: 0.5, steps: 20 });
return { fixedPoint: res.fixedPoint, isContraction: res.isContraction, type: res.convergenceType };`,
  },
  solveLinearFractionalSequence: {
    title: 'Giải dãy phân tuyến tính u_{n+1} = (a u_n + b)/(c u_n + d)',
    summary: 'Giải phương trình đặc trưng, tìm công thức đóng và giới hạn dãy phân tuyến tính.',
    signature: 'solveLinearFractionalSequence(spec, options?): LinearFractionalSeqResult',
    exampleCode: `import { solveLinearFractionalSequence } from 'fastcalc';

return solveLinearFractionalSequence({ a: 1, b: 2, c: 1, d: 1, u0: 1 }, { count: 6 });`,
  },
  computeStolzLimit: {
    title: 'Giới hạn dãy qua định lí Stolz–Cesaro',
    summary: 'Tính lim (a_n / b_n) dựa trên tỉ số sai phân (a_{n+1} - a_n) / (b_{n+1} - b_n).',
    signature: 'computeStolzLimit(aSeqOrFn, bSeqOrFn, options?): StolzLimitResult',
    exampleCode: `import { computeStolzLimit } from 'fastcalc';

return computeStolzLimit((n) => n * n, (n) => n * (n + 1));`,
  },
  computeRiemannLimit: {
    title: 'Giới hạn tổng Riemann lim (1/n) Σ f(k/n)',
    summary: 'Quy đổi và tính chính xác giới hạn tổng Riemann về tích phân xác định ∫_a^b f(x) dx.',
    signature: 'computeRiemannLimit(fExprOrFn, options?): RiemannLimitResult',
    exampleCode: `import { computeRiemannLimit } from 'fastcalc';

return computeRiemannLimit('x^2', { range: [0, 1] });`,
  },
  computeSequenceAsymptotic: {
    title: 'Xác định bậc tăng & tiệm cận dãy số u_n ~ c·n^α',
    summary: 'Ước lượng bậc lũy thừa α, hệ số c và phân loại tốc độ tăng trưởng của dãy số.',
    signature: 'computeSequenceAsymptotic(target, options?): SequenceAsymptoticResult',
    exampleCode: `import { computeSequenceAsymptotic } from 'fastcalc';

return computeSequenceAsymptotic('(3*n^2 + 5*n)/(n + 1)');`,
  },
  verifyMeanValueTheorem: {
    title: 'Kiểm chứng định lí Rolle, Lagrange (MVT) & Cauchy',
    summary: 'Tìm các điểm c ∈ (a, b) thỏa mãn định lí giá trị trung bình Rolle, Lagrange hoặc Cauchy.',
    signature: 'verifyMeanValueTheorem(target, options): MeanValueTheoremResult',
    exampleCode: `import { verifyMeanValueTheorem } from 'fastcalc';

return verifyMeanValueTheorem('x^2', { range: [0, 2], type: 'lagrange' });`,
  },
  verifyDarbouxProperty: {
    title: 'Kiểm chứng tính chất giá trị trung gian của đạo hàm (Darboux)',
    summary: 'Kiểm tra hệ số góc k giữa f\'(a) và f\'(b) và tìm điểm c ∈ (a, b) có f\'(c) = k.',
    signature: 'verifyDarbouxProperty(target, options): DarbouxResult',
    exampleCode: `import { verifyDarbouxProperty } from 'fastcalc';

return verifyDarbouxProperty('x^2', { range: [0, 3], targetSlope: 4 });`,
  },
  computeTaylorRemainder: {
    title: 'Khai triển Taylor symbolic & đánh giá phần dư Lagrange/tích phân',
    summary: 'Xuất đa thức Taylor P_n(x), sai số thực, cận trên phần dư Lagrange và phần dư tích phân.',
    signature: 'computeTaylorRemainder(target, options): TaylorRemainderResult',
    exampleCode: `import { computeTaylorRemainder } from 'fastcalc';

return computeTaylorRemainder('exp(x)', { at: 0, x: 0.5, degree: 3 });`,
  },
  computeLhopitalSteps: {
    title: 'Xuất từng bước biến đổi theo quy tắc L\'Hôpital',
    summary: 'Tự động lấy đạo hàm tử/mẫu theo từng bậc qua AST khi gặp 0/0 hoặc ∞/∞.',
    signature: 'computeLhopitalSteps(numExpr, denExpr, options?): LhopitalStepsResult',
    exampleCode: `import { computeLhopitalSteps } from 'fastcalc';

return computeLhopitalSteps('sin(x)', 'x', { at: 0 });`,
  },
  computePolynomialInterpolation: {
    title: 'Đa thức nội suy Lagrange/Newton & Chebyshev/Legendre',
    summary: 'Dựng đa thức nội suy qua tập điểm hoặc sinh đa thức trực giao Chebyshev T_n, U_n, Legendre P_n.',
    signature: 'computePolynomialInterpolation(spec): PolyInterpResult',
    exampleCode: `import { computePolynomialInterpolation } from 'fastcalc';

const p = computePolynomialInterpolation({ family: 'chebyshev-t', degree: 2 });
return { expr: p.expr, coefficients: p.coefficients };`,
  },
  computeSturmRootsCount: {
    title: 'Đếm chính xác số nghiệm thực phân biệt bằng định lí Sturm',
    summary: 'Dựng chuỗi Sturm chính xác BigRat và đếm số nghiệm phân biệt trên (a, b].',
    signature: 'computeSturmRootsCount(coeffsAscending, range): SturmRootsResult',
    exampleCode: `import { computeSturmRootsCount } from 'fastcalc';

return computeSturmRootsCount([-2, 5, -4, 1], [0, 3]);`,
  },
  verifyGaussLucasTheorem: {
    title: 'Kiểm chứng định lí Gauss–Lucas trong mặt phẳng phức',
    summary: 'Tìm nghiệm phức của P(z) và P\'(z) rồi kiểm tra toàn bộ nghiệm P\'(z) nằm trong bao lồi.',
    signature: 'verifyGaussLucasTheorem(coeffsAscending): GaussLucasResult',
    exampleCode: `import { verifyGaussLucasTheorem } from 'fastcalc';

return verifyGaussLucasTheorem([-1, 0, 0, 1]);`,
  },

  computeInfiniteSeries: {
    title: 'Chuỗi số vô hạn & Tiêu chuẩn hội tụ',
    summary: 'Tính tổng riêng, tăng tốc Aitken và kiểm tra các tiêu chuẩn hội tụ (d\'Alembert, Cauchy, Raabe, Leibniz).',
    signature: 'computeInfiniteSeries(termFn, options?): InfiniteSeriesResult',
    exampleCode: `import { computeInfiniteSeries } from 'fastcalc';

return computeInfiniteSeries((n) => 1 / (n * n), { startIndex: 1, partialTerms: 200 });`,
  },

  computePowerSeries: {
    title: 'Chuỗi lũy thừa & Bán kính hội tụ',
    summary: 'Ước lượng bán kính hội tụ R, khoảng hội tụ tại hai đầu mút và giá trị chuỗi tại x.',
    signature: 'computePowerSeries(coeffFn, options?): PowerSeriesResult',
    exampleCode: `import { computePowerSeries } from 'fastcalc';

return computePowerSeries((n) => 1 / (n + 1), { center: 0, x: 0.5 });`,
  },

  computeFourierSeries: {
    title: 'Chuỗi Fourier hàm tuần hoàn',
    summary: 'Tính hệ số Fourier a_0, a_n, b_n và tổng riêng S_N(x) trên chu kì cho trước.',
    signature: 'computeFourierSeries(fn, options?): FourierSeriesResult',
    exampleCode: `import { computeFourierSeries } from 'fastcalc';

const res = computeFourierSeries((x) => x, { range: [-Math.PI, Math.PI], harmonics: 5 });
return res.evaluate(1);`,
  },

  computeInfiniteProduct: {
    title: 'Tích vô hạn & Tích riêng',
    summary: 'Tính tích riêng Π(1 + a_n), kiểm tra hội tụ qua chuỗi logarit và ước lượng giới hạn.',
    signature: 'computeInfiniteProduct(termFn, options?): InfiniteProductResult',
    exampleCode: `import { computeInfiniteProduct } from 'fastcalc';

return computeInfiniteProduct((n) => -1 / (4 * n * n), { startIndex: 1, partialTerms: 200 });`,
  },
};


