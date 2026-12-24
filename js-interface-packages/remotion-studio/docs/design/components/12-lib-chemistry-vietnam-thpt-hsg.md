# 12. Thiết kế Cải tiến Toàn diện `@lib/chemistry` cho Hóa học & Giao thoa Hóa Lý – Vật lý THPT, HSG Việt Nam

> **Ghi chú phạm vi & Mục tiêu sử dụng:**
> Tài liệu này đánh giá thẳng thắn thực trạng `@lib/chemistry` (`src/libs/chemistry/`) — tương tự cách chúng ta đã rà soát và nâng cấp toàn diện `@lib/math` ([`10-lib-math-vietnam-thpt-hsg.md`](./10-lib-math-vietnam-thpt-hsg.md)) và `@lib/physics` ([`11-lib-physics-vietnam-thpt-hsg.md`](./11-lib-physics-vietnam-thpt-hsg.md)).
> Kiến trúc thiết kế phục vụ **hai mục tiêu song hành**:
> 1. **Trọng tâm chuyên môn Hóa học THPT Việt Nam (GDPT 2018: Lớp 10–12, ôn thi Tốt nghiệp THPT) & Bồi dưỡng HSG (Tỉnh, HSG Quốc gia VChO)**: Cấu tạo chất, bảng tuần hoàn, nhiệt hóa học, động học – cân bằng, chuẩn độ acid–base, pin điện – điện phân, hóa hữu cơ – cơ chế phản ứng và phân tích phổ (IR, MS).
> 2. **Mảng giao thoa trực tiếp Vật lý THPT, HSG & Hóa Lý (Physical Chemistry)**: Nếu dùng `@lib/chemistry` để sản xuất video **Vật lý THPT / HSG hoặc Khoa học Tự nhiên liên môn**, thư viện cung cấp trọn bộ các mô hình vật chất vi mô mà `@lib/physics` không trùng lặp: **Orbital nguyên tử $s, p, d$ & mức năng lượng lượng tử**, **Mạng tinh thể 3D chất rắn (SC, BCC, FCC, Kim cương)**, **Giản đồ pha $(p-T)$ điểm ba & điểm tới hạn**, **Phân bố động năng Maxwell–Boltzmann**, **Định luật Faraday trong bình điện phân**, và **Phổ vạch phát xạ/hấp thụ nguyên tử**. Toàn bộ vẫn tuân thủ tuyệt đối quy tắc DAG (`@lib/chemistry` chỉ import từ `@lib/core`, phối hợp song song với `@lib/physics` và `@lib/math` tại tầng Composition).

---

## 1. Đánh giá thẳng thắn hiện trạng `@lib/chemistry`

### 1.1. Quy mô hiện tại quá mỏng và sơ sài (chỉ có 5 component)
Hiện tại `src/libs/chemistry/` mới chỉ có vỏn vẹn **5 file**: `MoleculeDiagram`, `BohrAtom`, `ReactionEquation`, `EnergyProfile`, `BeakerVessel`. Tập này mới đủ làm vài đoạn clip minh họa rất sơ khai (như phân tử Propen tĩnh 3 đỉnh thẳng hàng, nguyên tử Natri quay vòng tròn, phương trình $2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O}$ đơn giản, đường cong 1 đỉnh và 1 cốc đổi màu hồng). Với bộ công cụ hiện tại, giảng viên **không thể** dựng trọn vẹn các bài giảng trọng tâm trong chương trình GDPT 2018 (Hóa học hay Vật lý chất rắn – Nhiệt – Điện phân – Quang phổ) chứ chưa nói đến đề thi HSG Tỉnh / Quốc gia.

### 1.2. Các giới hạn kỹ thuật ngay trong 5 component hiện có

| Component hiện tại | Giới hạn thực tế khi làm video THPT / HSG (Hóa & Hóa Lý) |
| :--- | :--- |
| `MoleculeDiagram` | • Phải nhập tọa độ `(x, y)` bằng tay cho từng nguyên tử: vẽ một phân tử phổ thông như benzen, este, xiclohexan hay amino acid mất rất nhiều công căn góc $120^\circ/109.5^\circ$.<br>• Chỉ vẽ được liên kết thẳng 1/2/3 nét đều nhau (`order: 1 \| 2 \| 3`): **không có nét đậm/nét đứt lập thể (wedge/dash)** cho đồng phân quang học $R/S$, **không có liên kết phối trí ($\to$)**, **liên kết hydro ($\cdots$)**, **vòng thơm liên hợp**, **cặp electron tự do (lone pairs)**, điện tích hình thức $\delta^+/\delta^-$, hay **mũi tên cong đẩy electron** giảng cơ chế phản ứng HSG.<br>• Không có chế độ công thức khung xương (skeletal formula — ẩn nguyên tử C tại đỉnh gấp khúc). |
| `BohrAtom` | • Khóa cứng trong mô hình hành tinh nguyên tử cổ điển phẳng 2D (chỉ có các chấm tròn quay quanh vòng nét đứt).<br>• Không đánh dấu nổi bật **lớp electron ngoài cùng (lớp hóa trị)**, không mô phỏng được quá trình **nhường/nhận electron tạo ion** ($\text{Na} \to \text{Na}^+ + e$), và thiếu kết nối với **Orbital nguyên tử ($s, p, d$)** hay **chuyển mức lượng tử phát xạ photon** (mảng giao thoa Vật lý 12). |
| `ReactionEquation` | • Chỉ có 1 mũi tên một chiều sang phải: **thiếu mũi tên thuận nghịch ($\rightleftharpoons$)** cho cân bằng hóa học Lớp 11, mũi tên cộng hưởng ($\leftrightarrow$).<br>• Thiếu trường hiển thị **trạng thái chất** `(s), (l), (g), (aq)`, ký hiệu kết tủa $\downarrow$, bay hơi $\uparrow$, và **biến thiên enthalpy $\Delta_r H^\circ_{298}$** ở cuối phương trình (chuẩn SGK GDPT 2018 mới).<br>• Thiếu chế độ **thăng bằng electron / số oxi hóa** (đánh số oxi hóa trên đầu nguyên tố, vẽ vòng móc nhường – nhận $e$ và nhân chéo hệ số). |
| `EnergyProfile` | • Chỉ vẽ được **1 bước (1 trạng thái chuyển tiếp $E_a$)** bằng công thức `sigmoid + gaussian`.<br>• Không thể vẽ đồng thời **đường có chất xúc tác** (nét đứt hạ thấp đỉnh $E_a$ để so sánh trực tiếp), không vẽ được **giản đồ nhiều giai đoạn** (nhiều đỉnh $TS_1, TS_2$ và hõm chất trung gian $I$), và thiếu định lượng số $kJ/mol$ cùng ký hiệu tỏa nhiệt / thu nhiệt. |
| `BeakerVessel` | • Mới chỉ là 1 cốc thủy tinh đơn tĩnh mức nước với hiệu ứng đổi màu tuyến tính.<br>• Thiếu hoàn toàn các hiện tượng thí nghiệm cốt lõi: **sủi bọt khí bay lên** (deterministic theo `random(seed)`), **kết tủa lắng xuống đáy**, **thanh kim loại nhúng vào dung dịch** (ăn mòn điện cực / đổi màu lớp phủ), **đèn cồn đun nóng / máy khuấy từ**, và không ghép nối được thành hệ thí nghiệm nhiều bình. |

### 1.3. Các mảng kiến thức THPT (GDPT 2018) & HSG / Hóa Lý hoàn toàn bị bỏ trống
- **Cấu tạo nguyên tử lượng tử, Bảng tuần hoàn & Chất rắn (Hóa 10 + Vật lý Chất rắn)**: Hoàn toàn thiếu **Sơ đồ ô lượng tử (Orbital box diagram)**, **Hình dạng đám mây Orbital $s, p_x, p_y, p_z, d$**, **Bảng tuần hoàn tương tác theo xu hướng tuần hoàn**, và **Ô mạng tinh thể 3D (SC, BCC, FCC, Kim cương, $\text{NaCl}$)** với độ đặc khít.
- **Nhiệt hóa học, Giản đồ pha & Động học phân tử (Hóa 10–11 + Vật lý Nhiệt 12)**: Thiếu **Chu trình Hess / Born–Haber**, **Giản đồ pha $(p - T)$** (điểm ba, điểm tới hạn — dùng chung cho cả Vật lý Nhiệt 12 lẫn Hóa lý HSG), **Đồ thị phân bố Maxwell–Boltzmann vượt ngưỡng $E_a$**, và **Chuyển dịch cân bằng Le Chatelier**.
- **Dung dịch & Điện hóa học (Hóa 11–12 GDPT 2018 + Vật lý 11 Định luật Faraday)**: Chương trình 2018 đưa **Chuẩn độ acid–base** và **Pin điện hóa / Điện phân** lên làm trọng tâm, nhưng chưa có **Bộ Buret chuẩn độ + Đường cong $\text{pH} = f(V)$** hay **Pin Galvani (cầu muối, vôn kế, dòng $e$ chạy)** và **Bình điện phân Faraday**.
- **Hóa Hữu cơ, Cơ chế & Phổ học hiện đại (GDPT 2018 + HSG VChO + Quang phổ Vật lý)**: Thiếu bộ **dựng nhanh khung hữu cơ tự động**, **mũi tên cong cơ chế phản ứng**, và **Trình xem phổ hiện đại** (**Phổ hồng ngoại IR**, **Phổ khối lượng MS** mới đưa vào GDPT 2018, cùng **Phổ vạch quang học nguyên tử $\lambda$** giao thoa trực tiếp với Vật lý 12).
- **Dụng cụ thí nghiệm lắp ghép**: Chưa có bình cầu, ống sinh hàn chưng cất, phễu chiết tách lớp, ống dẫn khí nối sang bình thu khí đẩy nước/đẩy không khí.

---

## 2. Bản đồ Nhu cầu Toàn diện (Hóa học THPT/HSG & Giao thoa Vật lý/Hóa Lý)

| Mảng kiến thức | Nội dung giảng dạy trọng tâm (GDPT 2018 & HSG) | Giao thoa Vật lý THPT / HSG | Component cần bổ sung / nâng cấp |
| :--- | :--- | :--- | :--- |
| **Cấu tạo chất & Chất rắn** | Electron theo lớp, **AO ($s, p, d$)**, quy tắc Hund–Pauli, cấu hình $e$, bảng tuần hoàn, tinh thể ion/kim loại | Cơ học lượng tử sơ khai, liên kết tinh thể & cấu trúc chất rắn (SC/BCC/FCC) | `BohrAtom` (v2), `OrbitalDiagram`, `PeriodicTableHighlight`, `CrystalLattice3D` |
| **Phản ứng & Phương trình** | Cân bằng thăng bằng $e$, phản ứng thuận nghịch, $\Delta_r H^\circ_{298}$, xúc tác, cơ chế nhiều bước | Bảo toàn năng lượng vi mô, năng lượng hoạt hóa & bức xạ nhiệt phản ứng | `ReactionEquation` (v2), `EnergyProfile` (v2), `HessCycleDiagram` |
| **Nhiệt, Khí & Động học** | Tốc độ phản ứng, ảnh hưởng $T, C$, xúc tác, nguyên lý Le Chatelier | **Vật lý Nhiệt 12**: Chuyển thể (nóng chảy, sôi, thăng hoa), **Điểm ba – Điểm tới hạn $(p-T)$**, phân bố tốc độ/năng lượng phân tử | `PhaseDiagramPT`, `ReactionKineticsView`, `EquilibriumShiftLab` |
| **Dung dịch & Điện hóa** | Chuẩn độ acid–base (phenolphtalein, điểm tương đương), Pin Galvani, thế điện cực chuẩn $E^\circ$, Điện phân | **Vật lý 11**: Nguồn điện hóa học (suất điện động), dòng ion trong chất điện phân, **Định luật Faraday** | `BeakerVessel` (v2), `TitrationBench`, `ElectrochemicalCell` |
| **Hữu cơ & Phân tích Phổ** | Công thức khung xương, đồng phân hình học & quang học, cơ chế HSG ($S_N1/2, E1/2, S_E\text{Ar}$), **Phổ IR & MS** | **Quang phổ vạch phát xạ/hấp thụ nguyên tử** theo $\lambda\,(\text{nm})$ | `MoleculeDiagram` (v2), `OrganicStructureBuilder`, `SpectrumAnalyzer` |
| **Thí nghiệm thực hành** | Điều chế este (ống sinh hàn), tách chất (phễu chiết), thu khí $\text{NH}_3, \text{Cl}_2, \text{H}_2$ | Đối lưu nhiệt, áp suất khí đẩy nước trong ống nghiệm | `LabApparatus` |

---

## 3. Kiến trúc Mở rộng & Bổ sung tại `@lib/core`

Theo quy tắc DAG bắt buộc trong [`README.md`](./README.md) và [`AGENTS.md`](../../../AGENTS.md), `@lib/chemistry` **chỉ được import từ `@lib/core`** và `remotion`, tuyệt đối không import chéo từ `@lib/physics` hay `@lib/math`.

### 3.1. Tái sử dụng & Bổ sung hàm thuần trong `src/libs/core/geometry.ts`
- **Tái sử dụng trực tiếp các hàm đã có trong `@lib/core`**:
  - `projectOrbit3D`: dùng cho `CrystalLattice3D` (xoay ô mạng lập phương 3D theo góc $\text{yaw}, \text{pitch}$) và hình học không gian VSEPR ($sp^3$ tứ diện, $sp^2$).
  - `niceTickValues`, `mapDomainToSvg`, `computePolylineLength`: dùng cho trục đồ thị của `TitrationBench`, `SpectrumAnalyzer`, `PhaseDiagramPT`, `EquilibriumShiftLab`, `ReactionKineticsView`.
  - `solveOdeRK4`: có thể dùng cho động học phản ứng nối tiếp $A \xrightarrow{k_1} B \xrightarrow{k_2} C$ hoặc đường cong chuẩn độ động trong `EquilibriumShiftLab`.
- **Đề xuất bổ sung thêm 2 hàm thuần gọn nhẹ tại `src/libs/core/geometry.ts`**:
  1. `generatePolygonVertices(cx, cy, sides, radius, rotationDeg)`: Sinh nhanh tọa độ đỉnh đa giác đều $3, 4, 5, 6$ cạnh chuẩn pixel cho `OrganicStructureBuilder` (vòng benzen, xiclopentan, xiclohexan).
  2. `sampleSpectralCurve(peaks, domain, samples, profile)`: Tổng hợp đường cong phổ trơn liên tục (dạng `'lorentzian'` cho phổ IR hoặc `'gaussian'` cho UV-Vis / phân bố năng lượng) từ danh sách các peak `{ center, intensity, width }`.

### 3.2. Tổ chức file trong `src/libs/chemistry/`
> **Lưu ý kiến trúc repo:** Giữ các file component **nằm phẳng trực tiếp trong `src/libs/chemistry/<ComponentName>.tsx`** và export tập trung qua `src/libs/chemistry/index.ts`, tương tự `src/libs/physics/`, để tương thích trực tiếp với trình quét DAG trong `src/libs/__tests__/contracts.test.tsx` và script build `scripts/build-libs.mjs`.

```text
src/libs/chemistry/
├── index.ts                      # Public API export toàn bộ @lib/chemistry
├── package.json
├── MoleculeDiagram.tsx           # [v2] Thêm wedge/dash, coordinate, hbond, aromatic, lonePairs, curvedArrows
├── BohrAtom.tsx                  # [v2] Thêm valenceHighlight, ionCharge, photonJump
├── ReactionEquation.tsx          # [v2] Thêm reversible (⇌), states, deltaH, oxidationSteps (thăng bằng e)
├── EnergyProfile.tsx             # [v2] Thêm catalystActivationPeak, multiStepPeaks, kJ/mol readouts
├── BeakerVessel.tsx              # [v2] Thêm bubbles, precipitate, electrodeStrip, heating
├── OrbitalDiagram.tsx            # [Mới] Ô lượng tử (Hund–Pauli) + Hình học đám mây AO s, p, d
├── PeriodicTableHighlight.tsx    # [Mới] Bảng tuần hoàn chọn lọc/full + Zoom ô nguyên tố + Xu hướng
├── CrystalLattice3D.tsx          # [Mới] Mạng tinh thể 3D (SC, BCC, FCC, NaCl, Kim cương) xoay Orbit 3D
├── HessCycleDiagram.tsx          # [Mới] Chu trình Hess / Born–Haber tính ΔH
├── PhaseDiagramPT.tsx            # [Mới] Giản đồ pha P-T (Điểm ba, Điểm tới hạn, ranh giới chuyển thể)
├── ReactionKineticsView.tsx      # [Mới] Va chạm phân tử + Đường Maxwell–Boltzmann vượt ngưỡng Ea
├── EquilibriumShiftLab.tsx       # [Mới] Cân bằng Le Chatelier + Đồ thị nhiễu loạn nồng độ theo t
├── TitrationBench.tsx            # [Mới] Buret chuẩn độ đổi màu chỉ thị đồng bộ đường cong pH = f(V)
├── ElectrochemicalCell.tsx       # [Mới] Pin Galvani (cầu muối, dòng e) & Bình điện phân Faraday
├── OrganicStructureBuilder.tsx   # [Mới] Dựng tự động vòng thơm, mạch xương, nhóm chức theo DSL gọn
├── SpectrumAnalyzer.tsx          # [Mới] Phổ hồng ngoại (IR), Phổ khối (MS) & Phổ vạch nguyên tử (λ)
└── LabApparatus.tsx              # [Mới] Bình cầu – Sinh hàn – Phễu chiết – Ống thu khí có dòng khí chảy
```

---

## 4. Đặc tả Chi tiết Các Component Trọng tâm

### Nhóm A — Nâng cấp 5 Component Hiện có (Tương thích ngược 100%)

#### A.1. `MoleculeDiagram` (v2)
Mở rộng `MoleculeBond` và `MoleculeDiagramProps` (tất cả prop cũ giữ nguyên mặc định):
```ts
export interface MoleculeBond {
  from: string;
  to: string;
  order?: 1 | 2 | 3;
  stereo?: 'none' | 'wedge' | 'dash';     // Liên kết đậm hướng ra / nét đứt hướng vào (đồng phân quang học)
  kind?: 'covalent' | 'coordinate' | 'hbond'; // Mũi tên cho-nhận hoặc chấm thưa liên kết hydro
  state?: 'intact' | 'breaking' | 'forming';  // Giảng cơ chế bẻ/tạo liên kết
}

export interface MoleculeCurvedArrow {
  id?: string;
  from: [number, number] | string;        // Từ tọa độ hoặc id nguyên tử/liên kết
  to: [number, number] | string;
  electrons?: 1 | 2;                      // 2e đầu mũi tên đầy, 1e đầu nửa (gốc tự do)
  bendPx?: number;
  color?: string;
  delayFrames?: number;
}
```
- Bổ sung trên `MoleculeAtom`: `lonePairs?: number` (vẽ các cặp dấu chấm electron quanh nguyên tử), `formalCharge?: string` (`'\delta^+'`, `'\delta^-'`, `'+'`, `'-'`), và `skeletalCarbon?: boolean` (ẩn chữ C ở đỉnh gấp khúc cho công thức khung xương).
- Bổ sung `aromaticRings?: Array<{ atomIds: string[]; radius?: number }>` để tự động tính tâm đa giác và vẽ vòng tròn liên hợp bên trong vòng benzen.

#### A.2. `BohrAtom` (v2)
```ts
export interface BohrAtomV2Props extends BohrAtomProps {
  highlightValenceShell?: boolean;        // Tô màu nổi bật lớp electron ngoài cùng (lớp hóa trị)
  ionCharge?: number;                     // VD: +1 (mất 1e bay ra ngoài), -1 (nhận thêm 1e từ ngoài bay vào)
  electronTransition?: {                  // Giao thoa Vật lý 12: e nhảy từ lớp n_from -> n_to kèm photon
    fromShell: number;                    // 1-based
    toShell: number;
    delayFrames?: number;
  };
}
```

#### A.3. `ReactionEquation` (v2)
```ts
export interface ReactionSpeciesV2 extends ReactionSpecies {
  state?: 's' | 'l' | 'g' | 'aq';         // Chỉ số trạng thái chất (s), (l), (g), (aq)
  precipitate?: boolean;                  // Mũi tên kết tủa ↓
  gas?: boolean;                          // Mũi tên bay hơi ↑
  oxidationNumber?: string;               // Số oxi hóa hiển thị phía trên (VD: "+2", "0", "+5")
}

export interface OxidationStep {
  fromSpeciesIdx: number;                 // Chỉ số chất bên reactants
  toSpeciesIdx: number;                   // Chỉ số chất bên products
  electronDeltaLabel: string;             // VD: "-2e" hoặc "+5e"
  multiplier?: string;                    // Hệ số nhân chéo (VD: "\\times 3")
}
```
- Bổ sung `arrowType?: 'forward' | 'reversible' | 'equilibrium' | 'resonance'` (mũi tên 1 chiều $\to$, thuận nghịch $\rightleftharpoons$ với 2 nửa mũi tên ngược chiều vẽ SVG sắc nét, cộng hưởng $\leftrightarrow$).
- Bổ sung `enthalpyLatex?: string` (VD: `\Delta_r H^\circ_{298} = -571.6\text{ kJ}`) gắn gọn bên phải phương trình với màu cam/đỏ nếu tỏa nhiệt và xanh nếu thu nhiệt.

#### A.4. `EnergyProfile` (v2)
- Bổ sung `catalystActivationPeak?: number` + `catalystLabel?: string`: Tự động vẽ đường cong nét đứt hạ thấp năng lượng hoạt hóa $E_a' < E_a$ ngay trên cùng giản đồ.
- Bổ sung `intermediates?: Array<{ energy: number; peakBefore: number; label?: string }>`: Chuyển từ đường 1 đỉnh sang giản đồ **đa giai đoạn** (chất đầu $\to TS_1 \to \text{Trung gian } I \to TS_2 \to \text{Sản phẩm}$) phục vụ cơ chế $S_N1$, cộng HBr, v.v.
- Bổ sung `unit?: string` (mặc định `'kJ/mol'`) và nhãn định lượng tự động $\Delta_r H = E_P - E_R$ kèm chỉ dấu **Tỏa nhiệt ($\Delta H < 0$)** / **Thu nhiệt ($\Delta H > 0$)**.

#### A.5. `BeakerVessel` (v2)
- Bổ sung `effervescence?: boolean` + `bubbleColor?: string` (sinh 14–24 bọt khí đi lên deterministic theo `random(seed)` trong `<clipPath>` lòng cốc).
- Bổ sung `precipitate?: { color: string; heightRatio: number; label?: string }` (vẽ lớp kết tủa lắng tụ đáy bình tăng dần độ dày theo `frame`).
- Bổ sung `electrodeStrip?: { label?: string; color: string; coatingColor?: string }` (thanh kim loại cắm nghiêng vào dung dịch có lớp đồng/bạc bám dần lên bề mặt theo thời gian — bài toán tăng giảm khối lượng thanh kim loại cực kinh điển!).
- Bổ sung `heating?: boolean` (đèn cồn/ngọn lửa bên dưới bình).

---

### Nhóm B — Cấu tạo Chất, Bảng Tuần hoàn & Tinh thể (`atomic-solid/`)

#### B.1. `OrbitalDiagram` (Hóa 10 GDPT 2018 + Vật lý Nguyên tử)
```ts
export interface OrbitalSubshell {
  label: string;        // VD: "1s", "2s", "2p", "3d"
  boxes: Array<'empty' | 'up' | 'down' | 'paired'>; // Số ô: s=1, p=3, d=5, f=7
  highlight?: boolean;
}

export interface OrbitalDiagramProps {
  mode?: 'boxes' | 'shapes' | 'both';
  subshells?: OrbitalSubshell[];
  aoShape?: 's' | 'px' | 'py' | 'pz' | 'dz2' | 'dx2y2'; // Vẽ đám mây xác suất 2 thùy/hình cầu +/- pha
  elementLabel?: string;                  // VD: "_{7}\\text{N}:\\; 1s^2 2s^2 2p^3"
  showRulesCheck?: boolean;               // Gắn chú thích quy tắc Hund / nguyên lý Pauli
  delayFrames?: number;
}
```
- **Điểm đắt giá**: Vừa dạy được quy tắc **Hund & Pauli** trong Hóa 10 (mỗi ô xuất hiện tuần tự, mũi tên spin $\uparrow$ điền hết các ô cùng phân lớp trước khi ghép đôi $\downarrow$), vừa vẽ được hình dạng **hàm sóng orbital $s, p, d$** với hai màu phân biệt dấu hàm sóng $(+, -)$ — dùng rất đẹp cho cả bài giảng Vật lý lượng tử!

#### B.2. `PeriodicTableHighlight` (Hóa 10 & Tổng ôn THPT)
- Hỗ trợ 2 chế độ: `'compact'` (Chu kỳ 1–4, 18 nhóm — cực gọn cho khung hình 16:9 mà chữ rõ nét) hoặc `'full'` (cả 7 chu kỳ + họ Lantan/Actini).
- Cho phép `highlightElements: Array<{ z: number; color?: string; badge?: string }>` để tô sáng nhóm IA, VIIA, kim loại chuyển tiếp, hoặc vùng $s, p, d, f$.
- Có **Zoom Card** phóng to 1 ô nguyên tố (`zoomAtomicNumber?: number`) hiển thị đầy đủ: $Z$, Ký hiệu, Nguyên tử khối, Độ âm điện Pauling $\chi$, Cấu hình electron rút gọn `[Ne] 3s^1`.
- Có **Mũi tên xu hướng tuần hoàn** (`trendOverlay?: 'radius' | 'electronegativity' | 'metallic'`) đặt ở cạnh trên và cạnh trái bảng.

#### B.3. `CrystalLattice3D` (HSG Hóa Vô cơ & Vật lý Chất rắn)
```ts
export type LatticeType = 'sc' | 'bcc' | 'fcc' | 'nacl' | 'diamond';

export interface CrystalLattice3DProps {
  latticeType: LatticeType;
  yawDeg?: number | ((t: number) => number); // Mặc định xoay chậm deterministic để thấy rõ không gian 3D
  pitchDeg?: number;
  highlightUnitSlice?: boolean;           // Tô mặt chéo (110)/(111) hoặc tâm bát diện/tứ diện
  showPackingInfo?: boolean;              // Hiển thị số nguyên tử Z/ô, số phối trí, độ đặc khít (VD: 74%)
  atomRadiiMode?: 'ball-and-stick' | 'space-filling';
}
```
- **Cơ chế kỹ thuật**: Sử dụng `projectOrbit3D` của `@lib/core`, tự động sắp xếp độ sâu (`painter's algorithm` theo `depth`) trước khi vẽ từng ion/nguyên tử và cạnh nối — hoàn toàn bằng **inline SVG 100% deterministic**, không cần WebGL nặng nề. Có thể dùng trực tiếp trong bài giảng **Vật lý Chất rắn (mạng lập phương tâm khối/tâm mặt, bán kính nguyên tử, khối lượng riêng)** và **HSG Hóa học**.

---

### Nhóm C — Nhiệt học, Giản đồ Pha, Động học & Cân bằng (`thermo-kinetics/`)

#### C.1. `HessCycleDiagram` (Hóa 10 GDPT 2018 & HSG Nhiệt hóa học)
- Vẽ chu trình nhiệt khép kín nhiều đỉnh (`states`: trạng thái đầu, trạng thái nguyên tử tự do / ion khí, trạng thái cuối) nối bằng các mũi tên thẳng có hướng (`steps`) kèm giá trị $\Delta H_1, \Delta H_2, \Delta H_3$.
- Animate tô sáng **Đường trực tiếp ($\Delta_r H$)** đối chiếu với tổng **Đường gián tiếp ($\sum \Delta H_i$)** theo Định luật Hess. Hỗ trợ biến thể **Chu trình Born–Haber** cho hợp chất ion ($\text{NaCl}$).

#### C.2. `PhaseDiagramPT` *(Cầu nối Vật lý Nhiệt 12 & Hóa Lý HSG)*
```ts
export interface PhaseDiagramPTProps {
  substance?: 'H2O' | 'CO2' | 'custom';   // Nổi bật bất thường đường nóng chảy âm của H2O vs dương của CO2!
  showRegions?: boolean;                  // Rắn (Solid), Lỏng (Liquid), Khí/Hơi (Gas), Siêu tới hạn
  showSpecialPoints?: boolean;            // Điểm ba (Triple point O) & Điểm tới hạn (Critical point C)
  stateTrajectory?: Array<{ p: number; t: number; label?: string }>; // Chấm trạng thái đi qua ranh giới chuyển pha
  animateTracer?: boolean;
}
```
- **Giá trị liên môn**: Trong Vật lý Nhiệt 12 (GDPT 2018) và Hóa Lý HSG, học sinh rất khó phân biệt điểm ba, điểm tới hạn và lý do nước đá tan dưới áp suất cao (độ dốc đường rắn–lỏng của $\text{H}_2\text{O}$ ngả về trái). `PhaseDiagramPT` giải quyết trực quan câu chuyện này chỉ trong 1 scene!

#### C.3. `ReactionKineticsView` (Động học Hóa học & Vật lý Nhiệt phân tử)
- Bố cục 2 phần đồng bộ:
  - **Bên trái**: Buồng va chạm 2D deterministic (`random(seed)` + phản xạ biên) gồm 2 loại phân tử $A + B \to C$ với tốc độ tỉ lệ $\sqrt{T}$; va chạm nào có động năng tương đối vượt ngưỡng $E_a$ sẽ tóe tia sáng tạo thành sản phẩm mới $C$!
  - **Bên phải**: **Đồ thị phân bố năng lượng Maxwell–Boltzmann** $f(E)$ ứng với hai nhiệt độ $T_1 < T_2$, kẻ vạch đứng $E_a$ (và $E_a'$ khi có xúc tác), tô đậm diện tích phần đuôi $E \ge E_a$ tăng vọt khi tăng nhiệt độ hoặc thêm xúc tác.

#### C.4. `EquilibriumShiftLab` (Cân bằng Hóa học & Nguyên lý Le Chatelier)
- Hiển thị đồng thời phương trình thuận nghịch $aA + bB \rightleftharpoons cC + dD$ (kèm thanh tỉ lệ mol) và **đồ thị nồng độ $C_M(t)$** của từng chất theo thời gian:
  - Giai đoạn 1 ($t < t_1$): Các đường tiến về trạng thái cân bằng đầu tiên ($v_t = v_n$).
  - Tại $t = t_1$: Tạo nhiễu loạn (`disturbance: 'add-reactant' | 'increase-pressure' | 'increase-temp' | 'catalyst'`) — đồ thị xuất hiện **bước nhảy thẳng đứng** (khi thêm chất hoặc nén áp suất) hoặc gãy góc (khi đổi nhiệt độ), rồi chuyển dịch mượt theo hàm mũ về trạng thái cân bằng mới!

---

### Nhóm D — Dung dịch, Chuẩn độ & Điện hóa học (`electro-solution/`)

#### D.1. `TitrationBench` (Hóa 11–12 GDPT 2018)
```ts
export interface TitrationBenchProps {
  analyteFormula?: string;                // VD: "\\text{HCl } 0.1\\text{ M}"
  titrantFormula?: string;                // VD: "\\text{NaOH } 0.1\\text{ M}"
  mode?: 'strong-acid-strong-base' | 'weak-acid-strong-base' | 'polyprotic';
  indicator?: 'phenolphthalein' | 'methyl-orange' | 'bromothymol-blue';
  volumeAddedAt?: number | ((t: number) => number); // mL chuẩn độ từ buret
  equivalenceVolume?: number;             // V_eq (mL), mặc định 25 mL
  pKa?: number;                           // Nếu là acid yếu (VD: CH3COOH pKa = 4.76) -> hiện vùng đệm!
}
```
- **Đồng bộ toán – hóa từng frame**: Giải phương trình cân bằng điện tích $[H^+] + [\text{Na}^+] = [\text{OH}^-] + [A^-]$ để ra chính xác giá trị $\text{pH}(V)$ tại mỗi khung hình. Bên trái là Buret nhỏ từng giọt xuống bình tam giác có chất chỉ thị tự đổi màu đúng khoảng $\text{pH}$ chuyển màu (VD phenolphthalein chuyển từ không màu sang hồng nhạt tại $\text{pH} \approx 8.2\text{–}10.0$); bên phải vẽ đồng thời đường cong $\text{pH}(V)$ và đánh dấu chấm **Điểm tương đương**.

#### D.2. `ElectrochemicalCell` *(Pin Galvani & Bình Điện phân Faraday — Hóa 12 & Vật lý 11)*
- Hỗ trợ `cellType: 'galvanic' | 'electrolysis'`:
  - **`'galvanic'` (Pin điện hóa)**: Hai bán pin $(M_1 / M_1^{n+})$ và $(M_2 / M_2^{m+})$, cầu muối có mũi tên cation/anion di chuyển trung hòa điện tích, **điện cực Anode (-) mỏng dần** vì bị oxi hóa tan vào dung dịch, **điện cực Cathode (+) dày lên** nhờ kim loại bám, dây dẫn phía trên gắn đồng hồ Vôn kế hiển thị $E^\circ_{\text{pin}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$ cùng các hạt electron chạy từ $(-)\to(+)$.
  - **`'electrolysis'` (Bình điện phân)**: Nguồn điện một chiều $(+, -)$ cấp dòng cường độ $I$ qua 2 điện cực nhúng trong dung dịch điện li (1 ngăn hoặc có màng ngăn xốp), sủi bọt khí $\text{H}_2$ ở Cathode / $\text{Cl}_2, \text{O}_2$ ở Anode, hiển thị phương trình bán phản ứng tại từng cực và công thức định lượng Faraday $m = \frac{A \cdot I \cdot t}{n \cdot F}$ (liên kết trực tiếp giữa Hóa học 12 và Vật lý 11).

---

### Nhóm E — Hóa Hữu cơ Tự động & Phổ học Hiện đại (`organic-spectroscopy/`)

#### E.1. `OrganicStructureBuilder`
Thay vì tự tính toán tọa độ pixel như `MoleculeDiagram`, `OrganicStructureBuilder` nhận mô tả cấu trúc bán tự động gọn nhẹ:
```ts
export interface OrganicStructureBuilderProps {
  template: 'benzene' | 'naphthalene' | 'cyclohexane' | 'cyclopentane' | 'zigzag-chain';
  chainLength?: number;                   // Số nguyên tử C nếu là mạch zig-zag
  substituents?: Array<{                  // Gắn nhóm thế tự động vào đúng vị trí vòng/mạch!
    position: number;                     // 1..6 trên vòng hoặc 1..chainLength trên mạch
    groupLatex: string;                   // VD: "OH", "COOH", "NO_2", "NH_2"
    bondOrder?: 1 | 2 | 3;
    highlight?: boolean;
  }>;
  doubleBonds?: number[];                 // Vị trí nối đôi trên mạch zig-zag hoặc vòng
  showNumbering?: boolean;                // Đánh số thứ tự C (1, 2, 3...) chuẩn danh pháp IUPAC
  skeletal?: boolean;                     // Ẩn ký hiệu C trên khung xương
}
```
- **Giá trị thực tế**: Viết `<OrganicStructureBuilder template="benzene" substituents={[{position: 1, groupLatex: 'OH'}, {position: 2, groupLatex: 'NO_2'}, {position: 4, groupLatex: 'NO_2'}, {position: 6, groupLatex: 'NO_2'}]} />` là có ngay phân tử Axit picric cân đối hoàn hảo trong 3 giây, không cần tính tay `cos(60°), sin(60°)`!

#### E.2. `SpectrumAnalyzer` *(Phổ IR, MS Hóa 12 GDPT 2018 & Phổ vạch Quang học Vật lý 12)*
```ts
export type SpectrumMode = 'ir' | 'ms' | 'atomic-line';

export interface SpectralPeak {
  position: number;                       // cm^-1 (IR), m/z (MS), hoặc bước sóng nm (atomic-line)
  intensity: number;                      // 0..100 (%)
  width?: number;                         // Độ rộng peak (tù rộng cho O-H, nhọn sắc cho C=O)
  labelLatex?: string;                    // VD: "\\text{O-H}\\,(3300)", "M^+ = 60", "H_\\alpha\\,(656\\text{ nm})"
  highlight?: boolean;
}
```
- **Chế độ `'ir'` (Phổ Hồng ngoại)**: Trục hoành đảo ngược chuẩn hóa học từ `4000 cm^-1` bên trái sang `400 cm^-1` bên phải; trục tung độ truyền qua `%T` (`0..100%`) nên peak chúc từ trên xuống; tự động tô dải đặc trưng (vùng $\text{O-H}$ `3200-3600`, $\text{C=O}$ `1680-1750`).
- **Chế độ `'ms'` (Phổ Khối lượng)**: Vẽ biểu đồ vạch dọc $m/z$, tự động làm nổi bật mảnh ion phân tử $[M]^+$ và mảnh cơ bản `100%`.
- **Chế độ `'atomic-line'` *(Giao thoa trực tiếp Vật lý 12!)*:** Hiển thị dải nền đen quang phổ từ $380\text{ nm}$ (tím) đến $760\text{ nm}$ (đỏ), chuyển bước sóng $\lambda$ sang màu sắc quang phổ thực tế và dựng các vạch phát xạ (hoặc khe vạch tối hấp thụ) rực rỡ!

---

### Nhóm F — Dụng cụ Thí nghiệm Lắp ghép (`LabApparatus`)
Hỗ trợ dựng nhanh bộ thí nghiệm tổng hợp (chưng cất, điều chế khí, chiết lỏng–lỏng) bằng SVG chuẩn phòng thí nghiệm:
- Các module dựng hình có cổng nối tọa độ sẵn: `'round-flask'` (bình cầu có nhánh hoặc 2 cổ + bếp/đèn cồn), `'condenser'` (ống sinh hàn nghiêng có mũi tên nước làm lạnh vào dưới – ra trên), `'separatory-funnel'` (phễu chiết hiển thị 2 lớp chất lỏng không tan tách nhau theo tỉ trọng + khóa mở nhỏ giọt), `'delivery-tube'` (ống dẫn khí cong nối 2 bình có chấm khí chuyển động), `'gas-jar'` (bình thu khí kiểu đẩy nước úp ngược hoặc đẩy không khí ngửa/úp bình).

---

## 5. Ví dụ Kịch bản Ghép nối Thực tế (Video Giáo dục THPT & HSG)

### Kịch bản 1 — Hóa học 12 (GDPT 2018): Phản ứng Pin điện hóa $\text{Zn–Cu}$ & Định lượng Phổ / Chuẩn độ
> Ghép `@lib/chemistry` với `@lib/general` (`<SplitFrame>`) và `@lib/math` (`<StepDerivation>`):
```tsx
<SplitFrame ratio={[1.15, 1]} gap={28}>
  <ElectrochemicalCell
    cellType="galvanic"
    anode={{metal: 'Zn', ion: 'Zn^{2+}', standardPotential: -0.76}}
    cathode={{metal: 'Cu', ion: 'Cu^{2+}', standardPotential: 0.34}}
    saltBridge="KCl"
    showElectronFlow
    showVoltmeter
  />
  <div style={{display: 'flex', flexDirection: 'column', gap: 24}}>
    <ReactionEquation
      reactants={[{latex: '\\text{Zn}'}, {latex: '\\text{Cu}^{2+}'}]}
      products={[{latex: '\\text{Zn}^{2+}'}, {latex: '\\text{Cu}'}]}
      arrowType="forward"
      oxidationSteps={[
        {fromSpeciesIdx: 0, toSpeciesIdx: 0, electronDeltaLabel: '-2e'},
        {fromSpeciesIdx: 1, toSpeciesIdx: 1, electronDeltaLabel: '+2e'},
      ]}
    />
    <StepDerivation
      steps={[
        {id: '1', left: 'E^\\circ_{\\text{pin}}', relation: '=', right: 'E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} - E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}}'},
        {id: '2', left: 'E^\\circ_{\\text{pin}}', relation: '=', right: '0.34 - (-0.76) = 1.10\\text{ V}', accent: 'result'},
      ]}
    />
  </div>
</SplitFrame>
```

### Kịch bản 2 — Liên môn Vật lý 12 (Nhiệt & Quang phổ) + Hóa Lý HSG
> Phối hợp `@lib/chemistry` (`PhaseDiagramPT`, `SpectrumAnalyzer`) cùng `@lib/physics` (`GasPistonChamber`, `EnergyLevelDiagram`):
```tsx
<SplitFrame ratio={[1, 1]} gap={28}>
  {/* Bên trái: Giản đồ pha P-T của nước hoặc phân bố Maxwell-Boltzmann */}
  <PhaseDiagramPT
    substance="H2O"
    showRegions
    showSpecialPoints
    stateTrajectory={[
      {p: 0.004, t: 260, label: 'A'},
      {p: 1.0, t: 273, label: 'B'},
      {p: 1.0, t: 373, label: 'C'},
    ]}
    animateTracer
  />
  {/* Bên phải: Phổ vạch nguyên tử Hydro đồng bộ dãy Balmer (từ EnergyLevelDiagram bên @lib/physics) */}
  <SpectrumAnalyzer
    mode="atomic-line"
    peaks={[
      {position: 656.3, intensity: 95, labelLatex: 'H_\\alpha'},
      {position: 486.1, intensity: 78, labelLatex: 'H_\\beta'},
      {position: 434.0, intensity: 62, labelLatex: 'H_\\gamma'},
      {position: 410.2, intensity: 48, labelLatex: 'H_\\delta'},
    ]}
  />
</SplitFrame>
```

---

## 6. Lộ trình Triển khai Đề xuất (P0 → P3)

| Giai đoạn | Hạng mục triển khai | Giá trị mở khóa ngay |
| :--- | :--- | :--- |
| **P0 — Nâng cấp lõi & Bộ 5 Component nền tảng** | 1. Thêm `generatePolygonVertices` và `sampleSpectralCurve` ở `@lib/core/geometry.ts`.<br>2. Nâng cấp **5 component cũ** (tương thích ngược 100%): `MoleculeDiagram` (wedge/dash, lone pairs, aromatic, curvedArrows), `BohrAtom` (valence, ionCharge, photonJump), `ReactionEquation` ($\rightleftharpoons$, trạng thái, $\Delta H$, thăng bằng $e$), `EnergyProfile` (xúc tác + đa bước), `BeakerVessel` (bọt khí, kết tủa, thanh kim loại).<br>3. Xây mới: **`OrganicStructureBuilder`**. | Mở khóa ngay **~70% bài giảng Hóa học 10–12 phổ thông** (Liên kết hóa học, Oxi hóa–khử, Nhiệt hóa học, Thí nghiệm vô cơ, Công thức hữu cơ nhanh). |
| **P1 — Cấu tạo Lượng tử, Chuẩn độ & Điện hóa GDPT 2018** | Xây mới: **`OrbitalDiagram`**, **`PeriodicTableHighlight`**, **`TitrationBench`**, **`ElectrochemicalCell`** (Pin Galvani & Bình điện phân Faraday). | Phủ trọn bộ chuyên đề **mới & khó nhất của SGK GDPT 2018** (AO & Ô lượng tử, Chuẩn độ pH, Pin điện, Điện phân Faraday giao thoa Vật lý 11). |
| **P2 — Động học, Giản đồ Pha & Phổ học (Giao thoa Vật lý – Hóa Lý)** | Xây mới: **`PhaseDiagramPT`**, **`ReactionKineticsView`** (Va chạm + Maxwell–Boltzmann), **`EquilibriumShiftLab`** (Le Chatelier), **`SpectrumAnalyzer`** (IR, MS, và Phổ vạch nguyên tử $\lambda$). | Phục vụ mạnh cả **Hóa 11–12 mới (Phổ IR/MS)** lẫn **Vật lý Nhiệt & Quang phổ Vật lý 12**. |
| **P3 — Chuyên đề HSG VChO & Thực hành Lắp ghép** | Xây mới: **`CrystalLattice3D`** (SC/BCC/FCC/NaCl/Kim cương xoay Orbit 3D), **`HessCycleDiagram`** (Chu trình Hess / Born–Haber), **`LabApparatus`** (Bình cầu, sinh hàn, phễu chiết, thu khí). | Hoàn chỉnh toàn bộ hệ thống cho **bồi dưỡng HSG Tỉnh / Quốc gia** và **Vật lý Chất rắn**. |

### Quy chuẩn bắt buộc khi hiện thực hóa từng pha
1. **Contract `@lib/core`**: Chỉ dùng `useSafeFrame()`, `useSafeVideoConfig()`, `useVideoTheme()`, `React.useId()`, và `random(seed)` của Remotion nếu cần bọt khí/hạt va chạm (tuyệt đối cấm `Math.random()` hay CSS animation).
2. **An toàn Render Tĩnh & Đa nền tảng**: Tại mặc định `frame = 120` (`4s` ở `30fps`), mọi phản ứng, đường chuẩn độ, hay giản đồ đều hiển thị trạng thái khoa học rõ ràng, không bị ẩn hay biến mất.
3. **Cập nhật Liên tục Showcase & Contract Tests**: Sau mỗi pha, bắt buộc cập nhật `src/libs/chemistry/index.ts`, đăng ký demo + bảng props tại `src/showcase/registry.tsx` và bổ sung test tương ứng trong `src/libs/__tests__/contracts.test.tsx`.
