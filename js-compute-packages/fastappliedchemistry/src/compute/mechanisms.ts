import { FastAppliedChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertEntityKind, assertPlainObject, rejectUnknownKeys } from '../internal/validation/index.js';
import type {
  BondCleavageStabilityResult,
  BondCleavageType,
  CarbonDegree,
  MechanismKind,
  MechanismStep,
  OrganicMechanismInput,
  OrganicMechanismResult,
  OrganicSpeciesSpec,
} from '../types/index.js';

const BASE_STABILITY_RADICAL_OR_CATION: Record<CarbonDegree, number> = {
  methyl: 10,
  primary: 24,
  secondary: 42,
  tertiary: 60,
  allylic: 68,
  benzylic: 76,
};

const BASE_STABILITY_CARBANION: Record<CarbonDegree, number> = {
  methyl: 60,
  primary: 44,
  secondary: 28,
  tertiary: 12,
  allylic: 68,
  benzylic: 78,
};

/**
 * Analyzes homolytic vs heterolytic bond cleavage and ranks radical/carbocation/carbanion
 * stability using carbon degree, inductive effects (+I/-I), hyperconjugation, and resonance.
 */
export function analyzeBondCleavageAndStability(
  speciesList: readonly OrganicSpeciesSpec[]
): BondCleavageStabilityResult {
  if (!Array.isArray(speciesList) || speciesList.length === 0) {
    throw new FastAppliedChemistryError(
      'INVALID_INPUT',
      'analyzeBondCleavageAndStability',
      'Cần ít nhất 1 tiểu phân trung gian (gốc tự do, carbocation hoặc carbanion).',
      { field: 'speciesList' }
    );
  }

  const intermediateType = speciesList[0]!.intermediateType;
  const cleavageType: BondCleavageType =
    intermediateType === 'radical' ? 'homolytic' : 'heterolytic';

  const scored = speciesList.map((sp: OrganicSpeciesSpec) => {
    const deg: CarbonDegree = sp.degree;
    const base =
      sp.intermediateType === 'carbanion'
        ? BASE_STABILITY_CARBANION[deg]
        : BASE_STABILITY_RADICAL_OR_CATION[deg];

    const hyper = sp.intermediateType === 'carbanion' ? 0 : Math.max(0, sp.alphaHydrogens) * 3.5;
    const edg = (sp.electronDonatingGroups ?? 0) * (sp.intermediateType === 'carbanion' ? -10 : 12);
    const ewg = (sp.electronWithdrawingGroups ?? 0) * (sp.intermediateType === 'carbanion' ? 14 : -12);
    const resonance = Math.max(0, (sp.resonanceStructures ?? 1) - 1) * 14;
    const score = Number((base + hyper + edg + ewg + resonance).toFixed(1));

    const factors: string[] = [
      `Bậc carbon: ${sp.degree}`,
      ...(sp.intermediateType !== 'carbanion'
        ? [`Số liên kết C–H siêu liên hợp (α-H): ${sp.alphaHydrogens}`]
        : ['Nhóm đẩy electron (+I) làm giảm độ bền carbanion']),
      ...(resonance > 0 ? [`Cộng hưởng giải tỏa điện tích/electron (${sp.resonanceStructures} công thức)`] : []),
    ];

    return {
      label: sp.label,
      formula: sp.formula,
      stabilityScore: score,
      hyperconjugationCount: sp.alphaHydrogens,
      factors,
    };
  });

  scored.sort((a, b) => b.stabilityScore - a.stabilityScore);
  const rankedSpecies = scored.map((item, idx) => ({
    rank: idx + 1,
    ...item,
  }));

  const orderExpression = rankedSpecies.map((r) => r.formula).join(' > ');
  const electronicSummary =
    intermediateType === 'carbocation'
      ? 'Phân cắt dị li tạo carbocation thiếu electron: bền hơn khi bậc C tăng (3° > 2° > 1° > CH₃⁺) nhờ hiệu ứng cảm ứng +I và siêu liên hợp σ–p.'
      : intermediateType === 'radical'
        ? 'Phân cắt đồng li tạo gốc tự do: thứ tự bền tương đồng carbocation (benzylic ≈ allylic > 3° > 2° > 1° > •CH₃) do giải tỏa spin qua cộng hưởng và siêu liên hợp.'
        : 'Phân cắt dị li tạo carbanion giàu electron: bền hơn khi bậc C thấp (CH₃⁻ > 1° > 2° > 3°) hoặc có nhóm hút electron (-I, -C).';

  return deepFreeze({
    kind: 'bond-cleavage-stability',
    cleavageType,
    intermediateType,
    rankedSpecies,
    orderExpression,
    electronicSummary,
  });
}

const ORTHO_PARA_DIRECTORS = new Set(['-OH', '-NH2', '-OCH3', '-CH3', '-R', '-Cl', '-Br', '-NHCOCH3']);

/**
 * Simulates elementary steps of canonical organic reaction mechanisms:
 * S_R, A_E (Markovnikov), S_N1, S_N2, E1, E2 (Zaitsev), S_EAr (ortho/para vs meta), and A_N.
 */
export function simulateOrganicMechanism(
  mechanismType: MechanismKind,
  input: OrganicMechanismInput
): OrganicMechanismResult {
  const raw = assertPlainObject(input, 'simulateOrganicMechanism', 'input');
  rejectUnknownKeys(raw, ['substrate', 'reagent', 'condition'], 'simulateOrganicMechanism');
  assertEntityKind(input.substrate, 'organic-substrate', 'simulateOrganicMechanism', 'substrate');

  const sub = input.substrate;
  const reagent = String(input.reagent);
  const cond = input.condition ?? 'điều kiện tiêu chuẩn';

  let mechanismName = '';
  let rateLaw = '';
  let stereochemistry = '';
  let selectivityRule = '';
  let majorProduct = '';
  let directingEffect: 'ortho/para' | 'meta' | undefined;
  let steps: MechanismStep[] = [];

  switch (mechanismType) {
    case 'S_R':
      mechanismName = 'Thế gốc tự do (Free-Radical Substitution, S_R)';
      rateLaw = 'Chuỗi gốc tự do (khởi đầu bởi ánh sáng hν hoặc nhiệt)';
      stereochemistry = 'Racemic hóa nếu tạo tâm bất đối xứng (gốc tự do phẳng sp²)';
      selectivityRule = 'Ưu tiên thế H ở carbon bậc cao hơn (3° > 2° > 1°), đặc biệt chọn lọc cao với Br₂.';
      majorProduct = `Dẫn xuất monohalogen thế tại C bậc cao nhất của ${sub.formula}`;
      steps = [
        {
          stepNumber: 1,
          title: 'Khơi mào (Initiation)',
          equation: `${reagent} —(hν)→ 2 X•`,
          rateDetermining: false,
          arrowFlow: 'Hai mũi tên móc đơn (fishhook) tách đồng li liên kết X–X',
          intermediate: 'Gốc tự do halogen X•',
          description: 'Phân cắt đồng li phân tử halogen dưới tác dụng của tia tử ngoại hν tạo 2 gốc tự do.',
        },
        {
          stepNumber: 2,
          title: 'Phát triển mạch (Propagation)',
          equation: `R–H + X• → R• + HX  ;  R• + X₂ → R–X + X•`,
          rateDetermining: true,
          arrowFlow: 'X• tách nguyên tử H tạo gốc alkyl R• bền nhất, sau đó R• tấn công X₂',
          intermediate: `Gốc tự do ${sub.degree} (R•)`,
          description: 'Gốc tự do bậc cao hình thành nhanh hơn nhờ năng lượng hoạt hóa thấp hơn.',
        },
        {
          stepNumber: 3,
          title: 'Tắt mạch (Termination)',
          equation: 'X• + X• → X₂  ;  R• + X• → R–X  ;  R• + R• → R–R',
          rateDetermining: false,
          arrowFlow: 'Hai gốc tự do kết hợp cặp electron độc thân tạo liên kết σ bền',
          intermediate: 'Không còn gốc tự do',
          description: 'Các gốc tự do kết hợp với nhau kết thúc phản ứng dây chuyền.',
        },
      ];
      break;

    case 'A_E':
      mechanismName = 'Cộng Electrophile vào liên kết đôi C=C (A_E)';
      rateLaw = `v = k[${sub.formula}][${reagent}]`;
      stereochemistry = 'Cộng syn/anti qua carbocation phẳng (hoặc cộng anti nếu qua ion bromonium vòng)';
      selectivityRule = 'Quy tắc Markovnikov: H⁺ (electrophile) cộng vào C mang nhiều H hơn để tạo carbocation bậc cao bền hơn.';
      majorProduct = `Sản phẩm cộng Markovnikov từ ${sub.name} + ${reagent}`;
      steps = [
        {
          stepNumber: 1,
          title: 'Tạo carbocation bền (Bước chậm — quyết định tốc độ)',
          equation: `R–CH=CH₂ + H–X → R–CH⁺–CH₃ + X⁻`,
          rateDetermining: true,
          arrowFlow: 'Cặp electron π của C=C tấn công Hδ⁺, liên kết H–X phân cắt dị li về X',
          intermediate: 'Carbocation bậc cao (bền nhờ +I & siêu liên hợp)',
          description: 'Hình thành carbocation bậc 2/bậc 3 bền hơn hẳn carbocation bậc 1.',
        },
        {
          stepNumber: 2,
          title: 'Tấn công nucleophile của anion X⁻ (Bước nhanh)',
          equation: `R–CH⁺–CH₃ + X⁻ → R–CH(X)–CH₃`,
          rateDetermining: false,
          arrowFlow: 'Cặp electron tự do trên X⁻ tấn công vào orbital p trống của C⁺',
          intermediate: 'Sản phẩm cộng bền',
          description: 'Hoàn tất liên kết C–X tạo sản phẩm chính theo Markovnikov.',
        },
      ];
      break;

    case 'S_N1':
      mechanismName = 'Thế Nucleophile đơn phân tử (S_N1)';
      rateLaw = `v = k[${sub.formula}] (bậc 1 — không phụ thuộc nồng độ ${reagent})`;
      stereochemistry = 'Tạo hỗn hợp racemic (50% giữ cấu hình + 50% nghịch đảo)';
      selectivityRule = 'Ưu tiên dẫn xuất halogen bậc 3 (hoặc allylic/benzylic) trong dung môi phân cực protic.';
      majorProduct = `Sản phẩm thế R–Nu từ ${sub.name} (cấu hình racemic)`;
      steps = [
        {
          stepNumber: 1,
          title: 'Ion hóa tạo carbocation (Bước chậm)',
          equation: `R–X —(${sub.solvent ?? 'polar-protic'})→ R⁺ + X⁻`,
          rateDetermining: true,
          arrowFlow: 'Cặp electron liên kết C–X rời đi hoàn toàn theo nhóm xuất X⁻',
          intermediate: `Carbocation phẳng sp² (${sub.degree})`,
          description: 'Phân cắt dị li liên kết C–X quyết định tốc độ toàn phản ứng.',
        },
        {
          stepNumber: 2,
          title: 'Nucleophile tấn công hai phía (Bước nhanh)',
          equation: `R⁺ + ${reagent} → R–Nu`,
          rateDetermining: false,
          arrowFlow: 'Cặp electron của nucleophile tấn công orbital p trống từ cả 2 mặt phẳng',
          intermediate: 'Sản phẩm thế',
          description: 'Tấn công đồng xác suất từ 2 mặt dẫn đến hỗn hợp racemic.',
        },
      ];
      break;

    case 'S_N2':
      mechanismName = 'Thế Nucleophile lưỡng phân tử (S_N2)';
      rateLaw = `v = k[${sub.formula}][${reagent}] (bậc 2)`;
      stereochemistry = 'Nghịch đảo cấu hình hoàn toàn (Walden inversion — như chiếc ô lật ngược)';
      selectivityRule = 'Ưu tiên dẫn xuất bậc thấp (CH₃X > 1° > 2° >> 3°), nucleophile mạnh, dung môi phân cực aprotic (DMSO, acetone).';
      majorProduct = `Sản phẩm thế nghịch đảo cấu hình từ ${sub.name} + ${reagent}`;
      steps = [
        {
          stepNumber: 1,
          title: 'Tấn công đồng thời từ phía sau (1 bước duy nhất)',
          equation: `${reagent} + R–X → [Nu···C···X]‡ → Nu–R + X⁻`,
          rateDetermining: true,
          arrowFlow: 'Nu⁻ tấn công C từ góc 180° đối diện C–X đồng thời đẩy X⁻ tách ra',
          intermediate: 'Trạng thái chuyển tiếp 5 phối trí [Nu···C···X]‡ (không có chất trung gian)',
          description: 'Liên kết C–Nu hình thành đồng thời với sự phá vỡ liên kết C–X.',
        },
      ];
      break;

    case 'E1':
      mechanismName = 'Tách đơn phân tử (E1)';
      rateLaw = `v = k[${sub.formula}]`;
      stereochemistry = 'Không đặc hiệu lập thể (ưu tiên đồng phân trans ít cản trở không gian)';
      selectivityRule = 'Quy tắc Zaitsev: ưu tiên tạo alkene có nhiều nhóm thế alkyl quanh liên kết đôi C=C nhất.';
      majorProduct = `Alkene nhiều nhóm thế hơn (sản phẩm Zaitsev) từ ${sub.name}`;
      steps = [
        {
          stepNumber: 1,
          title: 'Tách nhóm xuất tạo carbocation (Bước chậm)',
          equation: `R–CH₂–CH(X)–R′ → R–CH₂–CH⁺–R′ + X⁻`,
          rateDetermining: true,
          arrowFlow: 'Liên kết C–X phân cắt dị li giải phóng X⁻',
          intermediate: 'Carbocation trung gian',
          description: 'Bước ion hóa giống S_N1, thuận lợi khi đun nóng.',
        },
        {
          stepNumber: 2,
          title: 'Base tách β-H tạo liên kết đôi π (Bước nhanh)',
          equation: `R–CH₂–CH⁺–R′ + B → R–CH=CH–R′ + BH⁺`,
          rateDetermining: false,
          arrowFlow: 'Base lấy H ở C_β có ít H hơn; cặp electron C–H đổ về tạo liên kết π',
          intermediate: 'Alkene Zaitsev bền',
          description: 'Tạo alkene bậc thế cao bền hơn về nhiệt động học.',
        },
      ];
      break;

    case 'E2':
      mechanismName = 'Tách lưỡng phân tử đồng thời (E2)';
      rateLaw = `v = k[${sub.formula}][${reagent}]`;
      stereochemistry = 'Yêu cầu H_β và nhóm xuất X nằm ở cấu dạng đối phẳng (anti-periplanar 180°)';
      selectivityRule = 'Quy tắc Zaitsev (với base nhỏ như EtO⁻/OH⁻) hoặc Hofmann (với base cồng kềnh như t-BuO⁻).';
      majorProduct = `Alkene Zaitsev chính từ ${sub.name} dưới tác dụng của ${reagent} (${cond})`;
      steps = [
        {
          stepNumber: 1,
          title: 'Tách β-H và nhóm xuất X đồng thời (1 bước)',
          equation: `B⁻ + H–C_β–C_α–X → B–H + C=C + X⁻`,
          rateDetermining: true,
          arrowFlow: '3 mũi tên cong đồng bộ: B⁻→H_β, C–H→C=C, C–X→X⁻',
          intermediate: 'Trạng thái chuyển tiếp đồng bộ (không qua carbocation)',
          description: 'Phản ứng tách xảy ra trong một bước duy nhất với base mạnh trong dung môi alcohol/nhiệt.',
        },
      ];
      break;

    case 'S_EAr': {
      const group = sub.substituent ?? '-H';
      const isOrthoPara = group === '-H' || ORTHO_PARA_DIRECTORS.has(group);
      directingEffect = group === '-H' ? 'ortho/para' : isOrthoPara ? 'ortho/para' : 'meta';
      mechanismName = 'Thế Electrophile vào nhân thơm (S_EAr)';
      rateLaw = `v = k[${sub.formula}][E⁺]`;
      stereochemistry = 'Bảo toàn tính thơm phẳng của vòng benzene sau bước tách H⁺';
      selectivityRule =
        group === '-H'
          ? 'Vòng benzene không có nhóm thế: 6 vị trí tương đương.'
          : isOrthoPara
            ? `Nhóm thế ${group} đẩy electron (+C hoặc +I) định hướng vào vị trí ortho và para.`
            : `Nhóm thế ${group} hút electron (-C, -I) làm giảm hoạt hóa vòng và định hướng vào vị trí meta.`;
      majorProduct =
        group === '-H'
          ? `Sản phẩm thế vòng thơm C₆H₅–E từ ${reagent}`
          : `Đồng phân ${directingEffect} của ${sub.name} với ${reagent}`;
      steps = [
        {
          stepNumber: 1,
          title: 'Tạo tác nhân electrophile mạnh E⁺',
          equation: `${reagent} + xúc tác → E⁺ (NO₂⁺ / Br⁺ / R⁺)`,
          rateDetermining: false,
          arrowFlow: 'Xúc tác acid Lewis hoặc H₂SO₄ phân cực mạnh tạo tiểu phân E⁺',
          intermediate: 'Electrophile E⁺',
          description: 'Chuẩn bị tác nhân ái điện tử đủ mạnh để tấn công hệ vòng thơm bền.',
        },
        {
          stepNumber: 2,
          title: 'Tạo phức σ (ion arenium / Wheland) — Bước chậm',
          equation: `Ar–H + E⁺ → [Ar(H)(E)]⁺ (phức σ)`,
          rateDetermining: true,
          arrowFlow: 'Electron π của vòng thơm tấn công E⁺, tạm thời phá vỡ hệ thơm',
          intermediate: `Ion arenium giải tỏa điện tích dương (định hướng ${directingEffect})`,
          description: 'Bước quyết định tốc độ và tính chọn lọc vị trí thế.',
        },
        {
          stepNumber: 3,
          title: 'Tách proton H⁺ khôi phục tính thơm (Bước nhanh)',
          equation: `[Ar(H)(E)]⁺ + Base → Ar–E + H–Base⁺`,
          rateDetermining: false,
          arrowFlow: 'Cặp electron liên kết C–H trả về vòng benzene tái lập hệ 6π thơm bền',
          intermediate: 'Dẫn xuất thơm thế ổn định',
          description: 'Khôi phục năng lượng cộng hưởng thơm rất lớn của vòng benzene.',
        },
      ];
      break;
    }

    case 'A_N':
      mechanismName = 'Cộng Nucleophile vào nhóm Carbonyl C=O (A_N)';
      rateLaw = `v = k[${sub.formula}][${reagent}]`;
      stereochemistry = 'Tấn công vào mặt phẳng C=O sp² (góc Bürgi–Dunitz ~107°) tạo tâm tứ diện sp³';
      selectivityRule = 'Aldehyde phản ứng nhanh hơn ketone do ít cản trở không gian và C=O mang điện tích δ⁺ lớn hơn.';
      majorProduct = `Sản phẩm cộng tứ diện R₂C(OH)–Nu từ ${sub.name} + ${reagent}`;
      steps = [
        {
          stepNumber: 1,
          title: 'Nucleophile tấn công carbon carbonyl Cδ⁺ (Bước chậm)',
          equation: `R₂C=O + Nu⁻ → R₂C(O⁻)–Nu`,
          rateDetermining: true,
          arrowFlow: 'Cặp electron của Nu⁻ tấn công Cδ⁺, cặp electron π của C=O đẩy lên O',
          intermediate: 'Ion alkoxide tứ diện R₂C(O⁻)–Nu',
          description: 'Liên kết đôi C=O phân cực mạnh giúp nucleophile dễ tấn công vào nguyên tử C.',
        },
        {
          stepNumber: 2,
          title: 'Proton hóa nguyên tử Oxygen (Bước nhanh)',
          equation: `R₂C(O⁻)–Nu + H⁺ → R₂C(OH)–Nu`,
          rateDetermining: false,
          arrowFlow: 'Ion alkoxide nhận proton từ dung môi/acid tạo nhóm –OH',
          intermediate: 'Sản phẩm cộng bền (cyanohydrin / alcohol)',
          description: 'Hoàn tất quá trình cộng nucleophile vào nhóm carbonyl.',
        },
      ];
      break;

    default:
      throw new FastAppliedChemistryError(
        'INVALID_OPTION',
        'simulateOrganicMechanism',
        `Cơ chế phản ứng không được hỗ trợ: "${String(mechanismType)}".`,
        { field: 'mechanismType', received: mechanismType }
      );
  }

  return deepFreeze({
    kind: 'organic-mechanism',
    mechanism: mechanismType,
    mechanismName,
    substrateName: sub.name,
    reagent,
    rateLaw,
    stereochemistry,
    selectivityRule,
    majorProduct,
    ...(directingEffect !== undefined ? { directingEffect } : {}),
    steps,
  });
}
