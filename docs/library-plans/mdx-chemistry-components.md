# Danh mục component MDX cho Hóa học

Tài liệu này là phần mở rộng chuyên sâu cho Hóa học, tách riêng khỏi `mdx-component-catalogue.md` để dễ quản lý, cùng khuôn với `mdx-physics-components.md`. Nó bao quát hóa học từ phổ thông đến đại học và Olympic: hóa đại cương, vô cơ, hữu cơ, phân tích, hóa lý, điện hóa, hóa sinh, vật liệu, môi trường và thực hành thí nghiệm.

---

## 0. Cách dùng tài liệu này

**Mã định danh.** Mỗi component có mã theo nhóm, ví dụ `CRX-03`. Mã không đổi khi bạn đổi tên component, nên dùng làm khóa cho bảng theo dõi (mục 26).

**Cột "Tầng"** dùng cùng thang với tài liệu chính:
- **T0**: nền tảng, chốt trước khi viết nội dung.
- **T1**: nên có sau 2 đến 3 chương thật.
- **T2**: tạo khác biệt, giá trị cao.
- **T3**: mở rộng, tinh chỉnh.

**Cột "Props chính"** chỉ liệt kê tham số cốt lõi. Tham số chung (`id`, `title`, `caption`, `fallback`, `lang`) theo mục 17 của tài liệu chính.

**Danh mục các nhóm mã:**

| Mã | Nhóm | Mã | Nhóm |
|---|---|---|---|
| CFN | Công thức, phương trình, đại lượng | CEL | Điện hóa |
| CSM | Khối ngữ nghĩa hóa học | CIN | Hóa vô cơ |
| CPR | Bài toán và lời giải | COR | Hóa hữu cơ |
| CST | Cấu trúc phân tử và tinh thể | CAN | Hóa phân tích và phổ |
| CPT | Nguyên tử và bảng tuần hoàn | CPC | Hóa lý và hóa lượng tử |
| CBD | Liên kết hóa học | CMT | Vật liệu và polime |
| CRX | Phản ứng và cân bằng | CBC | Hóa sinh |
| CSL | Dung dịch, axit–bazơ | CEN | Môi trường, công nghiệp, đời sống |
| CEQ | Cân bằng và động hóa học | CLB | Thí nghiệm và an toàn |
| CTH | Nhiệt hóa học, nhiệt động hóa học | CPD | Sư phạm hóa học |

---

## 1. Nguyên tắc riêng cho component hóa học

1. **Cấu trúc là dữ liệu, không phải hình ảnh.** Phân tử lưu bằng SMILES, InChI hoặc molfile, rồi vẽ ra từ dữ liệu. Nhờ vậy có thể xuất 2D, 3D, tìm kiếm, kiểm tra hóa trị và đổi phong cách vẽ theo chủ đề màu.
2. **Một hợp chất, một nguồn sự thật.** Mọi thông tin về chất (công thức, khối lượng mol, nhiệt độ sôi, độ tan, cảnh báo an toàn) nằm trong một **kho hợp chất** (`compounds.json`) và được gọi bằng `id`, thay vì gõ lại trong từng chương.
3. **Phương trình phải kiểm tra được.** Mỗi phương trình hóa học qua kiểm tra bảo toàn nguyên tố và điện tích lúc build. Lỗi cân bằng là lỗi build.
4. **Phân biệt ba mức mô tả** (vĩ mô, vi mô hạt, ký hiệu): mọi khái niệm quan trọng nên có đủ cả ba (xem `TriplePerspective`, CPD-01).
5. **Danh pháp nhất quán.** Quy ước rõ: tên IUPAC, tên thông thường, tên gốc Việt (nếu theo sách giáo khoa Việt Nam). Mỗi chất ghi tên ở cả ba hệ khi cần.
6. **Đơn vị mol là trung tâm.** Mọi tính toán qua mol; đơn vị, chữ số có nghĩa và nồng độ hiển thị nhất quán.
7. **An toàn là nội dung bắt buộc**: mọi thí nghiệm mô tả có biểu tượng GHS và cảnh báo; không hướng dẫn tổng hợp chất nguy hiểm vượt mức giáo dục.
8. **Mô phỏng đúng trước khi đẹp**: cân bằng, động học, chuẩn độ có đối chiếu nghiệm giải tích.
9. **Có trạng thái tĩnh**: ảnh và bảng số thay thế cho in ấn, tiếp cận và khi tắt JS.
10. **Giảm chuyển động**: hoạt hình phản ứng không tự phát khi `prefers-reduced-motion`.
11. **Nguồn dữ liệu phải ghi rõ** (PubChem, NIST, CRC Handbook, sách giáo khoa) kèm ngày, để kiểm chứng và cập nhật.

---

## 2. Kiến trúc và chuẩn dữ liệu

**Kho hợp chất** (một nguồn, nhiều chương dùng):

```json
// data/compounds/ethanol.json
{
  "id": "ethanol",
  "names": { "vi": "etanol", "iupac": "ethanol", "common": "rượu etylic" },
  "formula": "C2H6O",
  "smiles": "CCO",
  "inchi": "InChI=1S/C2H6O/c1-2-3/h3H,2H2,1H3",
  "molarMass": 46.07,
  "mp": -114.1, "bp": 78.37, "density": 0.789,
  "solubility": { "water": "miscible" },
  "pKa": 15.9,
  "ghs": ["GHS02", "GHS07"],
  "sources": [{ "name": "PubChem", "date": "2026-11-28" }]
}
```

Gọi trong MDX: `<Compound id="ethanol" />`, `<Molecule id="ethanol" view="3d" />`, `<Prop of="ethanol" name="bp" />`.

**Định dạng dữ liệu nên hỗ trợ:**

| Loại dữ liệu | Định dạng |
|---|---|
| Cấu trúc 2D | SMILES, molfile (V2000/V3000), CML |
| Cấu trúc 3D | SDF, XYZ, PDB, mmCIF |
| Tinh thể | CIF |
| Phổ | JCAMP-DX, CSV |
| Phản ứng | Reaction SMILES, RXN |
| Công thức văn bản | `mhchem` (`\ce{...}`) |

**Cấu trúc thư mục gợi ý:**

```
packages/chemkit/src/
  core/        parse, balance, units, stoichiometry, equilibrium, kinetics
  data/        elements.json, compounds/, reactions/, spectra/
  render/      mol2d/, mol3d/, plots/, spectra/
  tests/       balance/, mass-charge/, analytic/
apps/reader/src/components/chemistry/
  foundation/ semantic/ structure/ reactions/ lab/ pedagogy/
```

---

## 3. CFN: Công thức, phương trình và đại lượng

| ID | Component | Hiển thị / chức năng | Props chính | Tầng |
|---|---|---|---|---|
| CFN-01 | `ChemFormula` | Công thức trong dòng, đúng chỉ số trên dưới (`H₂SO₄`, `Fe³⁺`) | `formula` | T0 |
| CFN-02 | `ChemEquation` | Phương trình có điều kiện trên và dưới mũi tên, trạng thái | `eq`, `conditions?`, `number?` | T0 |
| CFN-03 | `IonicEquation` | Phương trình ion đầy đủ và rút gọn | `molecular`, `reduce` | T1 |
| CFN-04 | `StateSymbol` | (r), (l), (k), (dd) hoặc (s), (l), (g), (aq) | `state`, `locale` | T0 |
| CFN-05 | `ReactionArrow` | Mũi tên: thuận, thuận nghịch, cân bằng, cộng hưởng | `kind` | T0 |
| CFN-06 | `BalanceCheck` | Kiểm tra cân bằng nguyên tố và điện tích | `eq` | T0 |
| CFN-07 | `Compound` | Thẻ nhỏ gắn kết với kho hợp chất (tên, công thức, cấu trúc) | `id`, `show[]` | T0 |
| CFN-08 | `Prop` | Một tính chất trích từ kho, có đơn vị và nguồn | `of`, `name`, `unit?` | T0 |
| CFN-09 | `Mole` | Đại lượng theo mol (n, m, M, V, N) | `value`, `unit` | T0 |
| CFN-10 | `MolarMass` | Tính và hiển thị khối lượng mol từ công thức, từng nguyên tố | `formula`, `breakdown` | T0 |
| CFN-11 | `Concentration` | Nồng độ: mol/L, % khối lượng, ppm, molal, phần mol | `value`, `kind` | T0 |
| CFN-12 | `SigFig` | Chữ số có nghĩa, làm tròn | `value`, `n` | T1 |
| CFN-13 | `Quantity` | Đại lượng có đơn vị và sai số | `value`, `unit`, `err?` | T0 |
| CFN-14 | `ChemConstants` | Hằng số: $N_A$, $R$, $F$, $K_w$ | `names[]` | T1 |
| CFN-15 | `OxidationNumber` | Số oxi hóa viết trên nguyên tử | `atom`, `value` | T1 |
| CFN-16 | `Isotope` | Ký hiệu đồng vị $^{A}_{Z}\text{X}$ | `A`, `Z`, `symbol` | T1 |
| CFN-17 | `Nomenclature` | Tên chất theo IUPAC, tên thông thường, tên gốc | `id`, `systems[]` | T1 |
| CFN-18 | `PercentComposition` | Thành phần phần trăm theo khối lượng | `formula` | T1 |
| CFN-19 | `EmpiricalFormula` | Từ thành phần suy công thức đơn giản và phân tử | `data`, `M?` | T1 |
| CFN-20 | `UnitConverterChem` | Đổi mol, gam, lít (đktc), phân tử | `from`, `to` | T2 |
| CFN-21 | `ChemSymbol` | Ký hiệu nguyên tố có màu theo nhóm | `symbol` | T2 |
| CFN-22 | `Charge` | Điện tích ion, điện tích hình thức | `value` | T1 |
| CFN-23 | `Conditions` | Điều kiện phản ứng: nhiệt độ, áp suất, xúc tác, dung môi | `T`, `P`, `catalyst`, `solvent` | T1 |

---

## 4. CSM: Khối ngữ nghĩa hóa học

Dùng chung các props `title`, `id`, `number` với khối toán.

| ID | Component | Mục đích | Props riêng | Tầng |
|---|---|---|---|---|
| CSM-01 | `ChemLaw` | Định luật (bảo toàn khối lượng, Avogadro, Hess…) | `name` | T0 |
| CSM-02 | `ChemPrinciple` | Nguyên lý (Le Chatelier, Pauli, Aufbau…) | `name` | T0 |
| CSM-03 | `ChemDefinition` | Định nghĩa khái niệm hóa học | `term`, `en?` | T0 |
| CSM-04 | `Rule` | Quy tắc (octet, Markovnikov, Zaitsev, Hund…) | `name`, `exceptions?` | T0 |
| CSM-05 | `Model` | Mô hình (Bohr, VSEPR, ...) và giới hạn | `assumptions[]`, `limits` | T1 |
| CSM-06 | `Mechanism` | Cơ chế phản ứng nhiều bước (xem COR) | `steps[]` | T1 |
| CSM-07 | `Reaction` | Một phản ứng cụ thể: phương trình, điều kiện, hiện tượng | `eq`, `observation`, `type` | T0 |
| CSM-08 | `Observation` | Hiện tượng quan sát (màu, kết tủa, khí, nhiệt) | `items[]` | T1 |
| CSM-09 | `Explanation` | Giải thích ở mức hạt | | T1 |
| CSM-10 | `Exception` | Ngoại lệ của quy tắc | `rule` | T1 |
| CSM-11 | `ElementProfile` | Hồ sơ nguyên tố: vị trí, cấu hình, tính chất, ứng dụng | `Z` | T1 |
| CSM-12 | `CompoundProfile` | Hồ sơ hợp chất | `id` | T1 |
| CSM-13 | `Preparation` | Điều chế (trong phòng thí nghiệm, công nghiệp) | `methods[]` | T1 |
| CSM-14 | `Identification` | Nhận biết chất: thuốc thử và hiện tượng | `reagent`, `result` | T1 |
| CSM-15 | `Application` | Ứng dụng | `field` | T2 |
| CSM-16 | `IndustrialProcess` | Quy trình công nghiệp (Haber, tiếp xúc…) | `name` | T2 |
| CSM-17 | `Misconception` | Quan niệm sai và cách sửa | `wrong`, `right` | T1 |
| CSM-18 | `HistoricalNote` | Lịch sử hóa học | `era` | T2 |
| CSM-19 | `RealWorld` | Liên hệ đời sống | `example` | T1 |
| CSM-20 | `Convention` | Quy ước (ký hiệu trạng thái, dấu) | | T1 |
| CSM-21 | `Hazard` | Cảnh báo nguy hiểm (kèm GHS) | `level`, `ghs[]` | T0 |
| CSM-22 | `ChemFact` | Thông tin ngắn, có nguồn | `cite` | T2 |
| CSM-23 | `Comparison` | So sánh hai chất, hai phản ứng, hai cơ chế | `items[]`, `criteria[]` | T1 |
| CSM-24 | `Trend` | Quy luật biến đổi (theo chu kỳ, nhóm, dãy đồng đẳng) | `property`, `direction`, `why` | T1 |

---

## 5. CPR: Bài toán và lời giải

| ID | Component | Mục đích | Props chính | Tầng |
|---|---|---|---|---|
| CPR-01 | `ChemProblem` | Bài toán hóa học chuẩn: Cho biết, Tìm, Giải, Kiểm tra | `given[]`, `find[]`, `level` | T0 |
| CPR-02 | `Given` / `Find` | Khối dữ kiện và yêu cầu có đơn vị | `items[]` | T0 |
| CPR-03 | `Strategy` | Hướng giải (bảo toàn nguyên tố, khối lượng, electron, điện tích) | `method` | T1 |
| CPR-04 | `ChemSolution` | Lời giải thu gọn, mỗi bước có kiểm tra | `steps[]`, `defaultOpen` | T0 |
| CPR-05 | `StoichTable` | Bảng tỉ lệ mol: ban đầu, phản ứng, sau | `eq`, `data` | T0 |
| CPR-06 | `ICETable` | Bảng ICE cho cân bằng | `eq`, `initial` | T1 |
| CPR-07 | `LimitingReagent` | Chất hết trước, chất dư | `reactants[]` | T1 |
| CPR-08 | `Yield` | Hiệu suất lý thuyết, thực tế | `theoretical`, `actual` | T1 |
| CPR-09 | `ConservationMethod` | Bảo toàn khối lượng, nguyên tố, điện tích, electron | `kind` | T1 |
| CPR-10 | `RedoxProblem` | Bài oxi hóa khử: phương pháp thăng bằng electron | `half[]` | T1 |
| CPR-11 | `GasProblem` | Bài về khí: đktc, phương trình khí lý tưởng | `P`, `V`, `T`, `n` | T1 |
| CPR-12 | `TitrationProblem` | Bài chuẩn độ | `titrant`, `analyte` | T2 |
| CPR-13 | `MixtureProblem` | Bài hỗn hợp nhiều chất (hệ phương trình) | `components[]` | T1 |
| CPR-14 | `OrganicProblem` | Bài hữu cơ: xác định công thức, đốt cháy, đồng phân | `data` | T1 |
| CPR-15 | `Estimation` | Bài ước lượng | `steps[]` | T3 |
| CPR-16 | `MultiPart` | Bài nhiều ý | `parts[]` | T1 |
| CPR-17 | `MultipleChoice` | Trắc nghiệm có giải thích từng phương án | `options[]`, `answer` | T1 |
| CPR-18 | `NumericAnswer` | Nhập đáp số, chấm theo dung sai, đơn vị | `answer`, `tol` | T2 |
| CPR-19 | `EquationAnswer` | Nhập phương trình, kiểm tra cân bằng tự động | `expected` | T2 |
| CPR-20 | `StructureAnswer` | Vẽ cấu trúc, so khớp với đáp án (qua InChI) | `expected` | T3 |
| CPR-21 | `AlternativeSolution` | Cách giải khác | `method` | T2 |
| CPR-22 | `CommonError` | Lỗi sai điển hình | `wrong`, `why` | T2 |
| CPR-23 | `OlympiadProblem` | Bài Olympic có nguồn, năm | `source`, `year`, `points` | T2 |
| CPR-24 | `MarkingScheme` | Thang điểm từng ý | `items[]` | T2 |
| CPR-25 | `ProblemSet` | Bộ bài theo mức độ | `problems[]`, `filter` | T1 |
| CPR-26 | `SanityCheck` | Kiểm tra hợp lý (khối lượng mol, dấu, độ lớn) | `items[]` | T1 |

---

## 6. CST: Cấu trúc phân tử và tinh thể

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| CST-01 | `Molecule2D` | Công thức cấu tạo thu gọn hoặc khung xương, vẽ từ SMILES | `smiles` hoặc `id`, `style`, `labels` | T0 |
| CST-02 | `Molecule3D` | Mô hình 3D (que, bi–que, không gian), xoay và phóng to | `id`, `style`, `animate?` | T0 |
| CST-03 | `Lewis` | Công thức Lewis, cặp electron, điện tích hình thức | `formula` | T0 |
| CST-04 | `VSEPR` | Dạng hình học phân tử, góc liên kết | `AXE` | T0 |
| CST-05 | `Hybridization` | Lai hóa sp, sp², sp³ có hình orbital | `atom`, `type` | T1 |
| CST-06 | `Resonance` | Cấu trúc cộng hưởng, mũi tên cong, lai hóa cộng hưởng | `structures[]` | T1 |
| CST-07 | `FormalCharge` | Tính điện tích hình thức từng nguyên tử | `molecule` | T1 |
| CST-08 | `Polarity` | Mô-men lưỡng cực, phân cực liên kết và phân tử | `molecule` | T1 |
| CST-09 | `IMF` | Lực liên kết liên phân tử: Van der Waals, lưỡng cực, liên kết hiđro | `type`, `example` | T1 |
| CST-10 | `HydrogenBond` | Liên kết hiđro trong nước, DNA, protein | `system` | T1 |
| CST-11 | `Isomers` | Các đồng phân cấu tạo, hình học, quang học | `formula` | T1 |
| CST-12 | `IsomerGenerator` | Liệt kê đồng phân của một công thức | `formula` | T3 |
| CST-13 | `Chirality` | Tâm bất đối, cấu hình R/S (CIP) | `molecule` | T1 |
| CST-14 | `Enantiomers` | Đối quang, ảnh gương, quay cực | `id` | T2 |
| CST-15 | `Newman` | Phép chiếu Newman, các cấu dạng | `bond` | T2 |
| CST-16 | `Conformations` | Cấu dạng ghế, thuyền của xiclohexan | `ring` | T2 |
| CST-17 | `FischerProjection` | Công thức chiếu Fischer | `id` | T2 |
| CST-18 | `Haworth` | Công thức Haworth của đường | `id` | T2 |
| CST-19 | `MolecularOrbital` | Giản đồ MO, bậc liên kết, thuận từ, nghịch từ | `molecule` | T2 |
| CST-20 | `OrbitalViewer` | Orbital nguyên tử 3D | `n`, `l`, `m` | T1 |
| CST-21 | `BondLength` | Độ dài, năng lượng liên kết | `bond` | T1 |
| CST-22 | `UnitCell` | Ô mạng cơ sở: lập phương, lục phương | `type` | T1 |
| CST-23 | `IonicLattice` | Mạng ion (NaCl, CsCl, ZnS, CaF₂) | `structure` | T1 |
| CST-24 | `MetallicLattice` | Mạng kim loại, xếp chặt | `packing` | T2 |
| CST-25 | `CovalentNetwork` | Mạng nguyên tử (kim cương, graphit, SiO₂) | `structure` | T1 |
| CST-26 | `PackingEfficiency` | Hiệu suất xếp chặt, số phối trí | `lattice` | T2 |
| CST-27 | `CrystalStructure` | Cấu trúc tinh thể từ CIF | `cif` | T2 |
| CST-28 | `MolecularEditor` | Trình vẽ phân tử cho độc giả | `tools` | T2 |
| CST-29 | `NameToStructure` | Gõ tên, ra cấu trúc (và ngược lại) | `direction` | T3 |
| CST-30 | `ProteinViewer` | Cấu trúc protein từ PDB | `pdb` | T2 |
| CST-31 | `PolymerChain` | Chuỗi polime, mắt xích | `monomer`, `n` | T2 |
| CST-32 | `SurfaceViewer` | Mặt tĩnh điện, bề mặt phân tử | `property` | T3 |
| CST-33 | `Coordination` | Phức chất: số phối trí, hình học | `complex` | T2 |
| CST-34 | `SubstructureHighlight` | Làm nổi nhóm chức, mảnh phân tử | `smarts` | T2 |

---

## 7. CPT: Nguyên tử và bảng tuần hoàn

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| CPT-01 | `PeriodicTable` | Bảng tuần hoàn tương tác, tô màu theo tính chất | `colorBy`, `highlight` | T0 |
| CPT-02 | `ElementCard` | Thẻ nguyên tố đầy đủ | `Z` | T0 |
| CPT-03 | `ElectronConfig` | Cấu hình electron, viết gọn | `Z` | T0 |
| CPT-04 | `OrbitalDiagram` | Ô lượng tử, nguyên lý Pauli, quy tắc Hund | `Z` | T1 |
| CPT-05 | `Aufbau` | Thứ tự điền mức năng lượng, ngoại lệ | `Z` | T1 |
| CPT-06 | `QuantumNumbers` | Bộ bốn số lượng tử, tập hợp hợp lệ | `n`, `l`, `ml`, `ms` | T1 |
| CPT-07 | `AtomicModels` | Tiến trình mô hình nguyên tử (Dalton, Thomson, Rutherford, Bohr, lượng tử) | `era` | T1 |
| CPT-08 | `Periodicity` | Xu hướng tuần hoàn: bán kính, năng lượng ion hóa, độ âm điện | `property` | T0 |
| CPT-09 | `IonizationEnergy` | Đồ thị năng lượng ion hóa liên tiếp | `Z` | T1 |
| CPT-10 | `Electronegativity` | Bản đồ độ âm điện, liên kết theo chênh lệch | `scale` | T1 |
| CPT-11 | `AtomicRadius` | Bán kính nguyên tử, ion | `type` | T1 |
| CPT-12 | `Isotopes` | Đồng vị, nguyên tử khối trung bình | `Z` | T1 |
| CPT-13 | `MassSpecAtom` | Khối phổ của nguyên tố | `Z` | T2 |
| CPT-14 | `GroupProfile` | Hồ sơ nhóm: kim loại kiềm, halogen, khí hiếm | `group` | T1 |
| CPT-15 | `BlockMap` | Khối s, p, d, f | | T1 |
| CPT-16 | `PeriodicTrendsGraph` | Đồ thị xu hướng theo chu kỳ, nhóm | `property`, `range` | T1 |
| CPT-17 | `EffectiveNuclearCharge` | Điện tích hạt nhân hiệu dụng (quy tắc Slater) | `Z`, `orbital` | T2 |
| CPT-18 | `ElementTimeline` | Lịch sử khám phá nguyên tố | | T2 |
| CPT-19 | `ElementAbundance` | Độ phổ biến: vỏ Trái Đất, vũ trụ, cơ thể | `scope` | T2 |
| CPT-20 | `Allotropes` | Dạng thù hình (C, S, P, O) | `element` | T1 |
| CPT-21 | `FlameColors` | Màu ngọn lửa của ion kim loại | `ion` | T1 |
| CPT-22 | `EmissionSpectrum` | Quang phổ vạch phát xạ, hấp thụ | `element` | T1 |
| CPT-23 | `RadioactiveDecayChem` | Phân rã phóng xạ trong hóa học hạt nhân | `isotope` | T2 |
| CPT-24 | `PeriodicTableQuiz` | Trò chơi bảng tuần hoàn | `mode` | T2 |

---

## 8. CBD: Liên kết hóa học

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| CBD-01 | `BondTypes` | Ion, cộng hóa trị (phân cực, không phân cực), kim loại: phân loại theo $\Delta\chi$ | `pair` | T0 |
| CBD-02 | `IonicBondFormation` | Hình thành liên kết ion, chuyển electron | `pair` | T1 |
| CBD-03 | `CovalentBondFormation` | Hình thành liên kết, góp chung electron | `pair`, `order` | T1 |
| CBD-04 | `SigmaPi` | Liên kết σ và π | `molecule` | T1 |
| CBD-05 | `BondOrder` | Bậc liên kết | `molecule` | T2 |
| CBD-06 | `Dipole` | Lưỡng cực và vector mô-men | `molecule` | T1 |
| CBD-07 | `BornHaber` | Chu trình Born–Haber, năng lượng mạng | `compound` | T2 |
| CBD-08 | `LatticeEnergy` | Năng lượng mạng và tính chất (nhiệt độ nóng chảy) | `compound` | T2 |
| CBD-09 | `MetallicBonding` | Biển electron, tính dẫn điện, dẻo | | T1 |
| CBD-10 | `BondEnergyTable` | Bảng năng lượng liên kết trung bình | `bonds[]` | T1 |
| CBD-11 | `Electronegativity Difference` | Chênh lệch độ âm điện và loại liên kết | `a`, `b` | T1 |
| CBD-12 | `CoordinateBond` | Liên kết cho nhận | `example` | T1 |
| CBD-13 | `PropertyFromBonding` | Tính chất vật lý suy từ kiểu liên kết | `compound` | T1 |
| CBD-14 | `CrystalFieldTheory` | Thuyết trường tinh thể, tách mức d | `ion`, `ligand` | T3 |
| CBD-15 | `BandTheory` | Thuyết vùng: dẫn, bán dẫn, cách điện | `material` | T3 |

---

## 9. CRX: Phản ứng hóa học và cân bằng phương trình

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| CRX-01 | `BalanceEquation` | Cân bằng phương trình, từng bước, kiểm tra nguyên tố | `unbalanced` | T0 |
| CRX-02 | `EquationBalancerTool` | Công cụ nhập phương trình cho độc giả | `mode` | T2 |
| CRX-03 | `ReactionTypes` | Phân loại: hóa hợp, phân hủy, thế, trao đổi | `eq` | T0 |
| CRX-04 | `OxidationStates` | Xác định số oxi hóa từng nguyên tử | `formula` | T0 |
| CRX-05 | `RedoxBalance` | Cân bằng oxi hóa khử: thăng bằng electron, ion–electron | `eq`, `medium` | T0 |
| CRX-06 | `HalfReactions` | Bán phản ứng oxi hóa, khử | `species` | T1 |
| CRX-07 | `OxidantReductant` | Chất oxi hóa, chất khử, chất bị oxi hóa, bị khử | `eq` | T1 |
| CRX-08 | `ReactionAnimation` | Hoạt hình mức hạt của phản ứng | `eq`, `particles` | T1 |
| CRX-09 | `ReactionSimulator` | Mô phỏng trộn chất theo điều kiện (giới hạn trong giáo dục) | `reagents[]` | T3 |
| CRX-10 | `PrecipitationPredict` | Dự đoán kết tủa từ bảng tan | `ions[]` | T1 |
| CRX-11 | `NeutralizationRxn` | Phản ứng trung hòa | `acid`, `base` | T1 |
| CRX-12 | `CombustionRxn` | Phản ứng cháy: hiđrocacbon, sản phẩm | `fuel` | T1 |
| CRX-13 | `ReactionScheme` | Sơ đồ chuyển hóa nhiều bước | `nodes`, `arrows` | T1 |
| CRX-14 | `ReactionCoordinate` | Giản đồ năng lượng: chất đầu, trạng thái chuyển tiếp, sản phẩm | `Ea`, `dH` | T1 |
| CRX-15 | `StoichiometryCalc` | Tính theo phương trình, tương tác | `eq`, `known` | T1 |
| CRX-16 | `YieldCalculator` | Hiệu suất | `data` | T2 |
| CRX-17 | `ReactivitySeries` | Dãy hoạt động hóa học kim loại, dự đoán phản ứng thế | `metals[]` | T1 |
| CRX-18 | `DisplacementPredict` | Dự đoán phản ứng thế | `a`, `b` | T1 |
| CRX-19 | `GasEvolution` | Phản ứng sinh khí và thu khí | `gas` | T2 |
| CRX-20 | `ReactionDatabase` | Tra cứu phản ứng theo chất | `query` | T3 |
| CRX-21 | `AutoOxidation` | Tự oxi hóa khử, phản ứng dị phân | `species` | T2 |
| CRX-22 | `AtomEconomy` | Hiệu suất nguyên tử | `eq` | T2 |

---

## 10. CSL: Dung dịch, axit–bazơ, độ tan

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| CSL-01 | `Dissolution` | Quá trình hòa tan ở mức hạt (ion, phân tử) | `solute`, `solvent` | T1 |
| CSL-02 | `Solubility` | Độ tan, đồ thị độ tan theo nhiệt độ | `compound` | T1 |
| CSL-03 | `SolubilityRules` | Bảng tan của axit, bazơ, muối | `highlight` | T0 |
| CSL-04 | `Dilution` | Pha loãng, $C_1V_1=C_2V_2$ | `C1`, `V1`, `C2` | T1 |
| CSL-05 | `Molarity` | Pha dung dịch theo nồng độ | `n`, `V` | T1 |
| CSL-06 | `AcidBase` | Axit, bazơ theo Arrhenius, Brønsted–Lowry, Lewis | `theory` | T0 |
| CSL-07 | `ConjugatePairs` | Cặp axit–bazơ liên hợp | `acid` | T1 |
| CSL-08 | `pHScale` | Thang pH với chỉ thị, dung dịch thường gặp | `value` | T0 |
| CSL-09 | `pHCalculator` | Tính pH của axit mạnh, yếu, bazơ, muối | `species`, `C` | T1 |
| CSL-10 | `StrongWeak` | So sánh axit mạnh và yếu ở mức hạt | `acid` | T1 |
| CSL-11 | `Ka_Kb` | Hằng số điện li, quan hệ $K_aK_b=K_w$ | `acid` | T1 |
| CSL-12 | `Buffer` | Dung dịch đệm, Henderson–Hasselbalch | `acid`, `base`, `ratio` | T1 |
| CSL-13 | `Indicator` | Chỉ thị: khoảng đổi màu, màu theo pH | `name` | T1 |
| CSL-14 | `TitrationCurve` | Đường cong chuẩn độ (axit mạnh–bazơ mạnh, yếu...), điểm tương đương | `acid`, `base`, `C`, `V` | T0 |
| CSL-15 | `TitrationSimulator` | Mô phỏng chuẩn độ có burette, chỉ thị | `analyte`, `titrant` | T2 |
| CSL-16 | `Polyprotic` | Phân bố dạng tồn tại theo pH (H₃PO₄, H₂CO₃) | `acid` | T2 |
| CSL-17 | `Ksp` | Tích số tan, kết tủa, ion chung | `salt` | T1 |
| CSL-18 | `CommonIon` | Hiệu ứng ion chung | `salt`, `ion` | T2 |
| CSL-19 | `Hydrolysis` | Thủy phân muối, pH dung dịch muối | `salt` | T1 |
| CSL-20 | `Colligative` | Tính chất tập hợp: hạ băng điểm, tăng sôi, thẩm thấu | `solute`, `m` | T2 |
| CSL-21 | `RaoultLaw` | Định luật Raoult, dung dịch lý tưởng | `x` | T2 |
| CSL-22 | `Osmosis` | Thẩm thấu, áp suất thẩm thấu | `C` | T2 |
| CSL-23 | `Electrolytes` | Chất điện li mạnh, yếu, không điện li, độ dẫn | `species` | T1 |
| CSL-24 | `DegreeIonization` | Độ điện li, hằng số điện li | `acid`, `C` | T1 |
| CSL-25 | `Complexation` | Hằng số tạo phức | `ligand`, `metal` | T3 |
| CSL-26 | `SolubilityCurveChart` | Đồ thị độ tan của nhiều muối | `salts[]` | T1 |
| CSL-27 | `Water` | Nước: cấu trúc, tích số ion $K_w$, độ cứng | | T1 |
| CSL-28 | `Colloids` | Hệ keo, hiệu ứng Tyndall | | T2 |
| CSL-29 | `ExtractionPartition` | Chiết, hệ số phân bố | `K`, `V` | T3 |

---

## 11. CEQ: Cân bằng hóa học và động hóa học

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| CEQ-01 | `EquilibriumSim` | Mô phỏng phản ứng thuận nghịch tới cân bằng, hạt | `eq`, `K` | T0 |
| CEQ-02 | `EquilibriumConstant` | Hằng số cân bằng $K_c$, $K_p$, biểu thức | `eq` | T0 |
| CEQ-03 | `ReactionQuotient` | So sánh $Q$ và $K$, chiều phản ứng | `eq`, `conc` | T1 |
| CEQ-04 | `LeChatelier` | Tác động nồng độ, nhiệt độ, áp suất lên cân bằng | `eq`, `stress` | T0 |
| CEQ-05 | `ICECalc` | Giải cân bằng bằng bảng ICE | `eq`, `K` | T1 |
| CEQ-06 | `HaberCase` | Ví dụ tổng hợp NH₃: điều kiện tối ưu | | T2 |
| CEQ-07 | `ReactionRate` | Tốc độ phản ứng, đồ thị nồng độ theo thời gian | `species`, `k` | T0 |
| CEQ-08 | `RateLaw` | Định luật tốc độ, bậc phản ứng | `order` | T1 |
| CEQ-09 | `IntegratedRate` | Đồ thị bậc 0, 1, 2 và phép tuyến tính hóa | `order`, `k` | T2 |
| CEQ-10 | `HalfLifeChem` | Chu kỳ bán hủy | `order`, `k` | T2 |
| CEQ-11 | `CollisionTheory` | Thuyết va chạm, hướng và năng lượng | `T`, `Ea` | T1 |
| CEQ-12 | `Arrhenius` | Phương trình Arrhenius, đồ thị $\ln k$ theo $1/T$ | `A`, `Ea` | T1 |
| CEQ-13 | `Catalyst` | Xúc tác hạ năng lượng hoạt hóa | `Ea`, `Ea_cat` | T1 |
| CEQ-14 | `EnergyProfile` | Giản đồ năng lượng nhiều bước | `steps[]` | T1 |
| CEQ-15 | `MechanismKinetics` | Cơ chế nhiều bước, bước quyết định tốc độ | `steps[]` | T3 |
| CEQ-16 | `ConcentrationTime` | Đồ thị nồng độ theo thời gian của nhiều chất | `species[]` | T1 |
| CEQ-17 | `RateFactors` | Yếu tố ảnh hưởng tốc độ (nồng độ, nhiệt độ, diện tích bề mặt, xúc tác) | `factor` | T0 |
| CEQ-18 | `SteadyState` | Gần đúng trạng thái dừng | `mechanism` | T3 |
| CEQ-19 | `OscillatingReaction` | Phản ứng dao động (Belousov–Zhabotinsky) | `params` | T3 |
| CEQ-20 | `EquilibriumGraph` | Đồ thị nồng độ và $K$ theo nhiệt độ (Van 't Hoff) | `dH` | T2 |

---

## 12. CTH: Nhiệt hóa học và nhiệt động hóa học

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| CTH-01 | `Enthalpy` | Biến thiên enthalpy, phản ứng tỏa nhiệt, thu nhiệt | `dH` | T0 |
| CTH-02 | `EnthalpyDiagram` | Giản đồ mức năng lượng | `reactants`, `products` | T0 |
| CTH-03 | `HessLaw` | Định luật Hess, tổ hợp phương trình | `steps[]` | T1 |
| CTH-04 | `StandardFormation` | Enthalpy tạo thành chuẩn, bảng tra | `compounds[]` | T1 |
| CTH-05 | `BondEnthalpyCalc` | Tính $\Delta H$ từ năng lượng liên kết | `eq` | T1 |
| CTH-06 | `Calorimetry` | Nhiệt lượng kế, $q=mc\Delta T$ | `m`, `c`, `dT` | T1 |
| CTH-07 | `BombCalorimeter` | Nhiệt lượng kế bom | `sample` | T3 |
| CTH-08 | `Entropy` | Entropy, độ hỗn loạn, so sánh trạng thái | `substance` | T1 |
| CTH-09 | `GibbsEnergy` | $\Delta G=\Delta H-T\Delta S$, tự diễn biến | `dH`, `dS` | T1 |
| CTH-10 | `SpontaneityMap` | Bản đồ bốn trường hợp theo dấu $\Delta H$, $\Delta S$ | | T1 |
| CTH-11 | `GibbsEquilibrium` | $\Delta G^\circ=-RT\ln K$ | `K`, `T` | T2 |
| CTH-12 | `VanHoff` | Phụ thuộc $K$ vào nhiệt độ | `dH` | T2 |
| CTH-13 | `PhaseDiagram` | Giản đồ pha (nước, CO₂) | `substance` | T1 |
| CTH-14 | `ClausiusClapeyron` | Áp suất hơi theo nhiệt độ | `dHvap` | T2 |
| CTH-15 | `HeatingCurve` | Đường nóng chảy, sôi | `substance`, `m` | T1 |
| CTH-16 | `FuelEnergy` | So sánh nhiên liệu: năng lượng, phát thải | `fuels[]` | T2 |
| CTH-17 | `StateFunctions` | Hàm trạng thái và hàm quá trình | | T2 |
| CTH-18 | `BornHaberCycle` | Chu trình nhiệt hóa học | `compound` | T2 |
| CTH-19 | `MixingThermo` | Entropy trộn lẫn | `x` | T3 |

---

## 13. CEL: Điện hóa

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| CEL-01 | `GalvanicCell` | Pin điện hóa: điện cực, cầu muối, dòng electron | `anode`, `cathode` | T0 |
| CEL-02 | `CellNotation` | Ký hiệu pin `Zn|Zn²⁺||Cu²⁺|Cu` | `anode`, `cathode` | T0 |
| CEL-03 | `StandardPotentials` | Bảng thế điện cực chuẩn, dãy điện hóa | `species[]` | T0 |
| CEL-04 | `EMFCalc` | Tính suất điện động của pin | `half1`, `half2` | T1 |
| CEL-05 | `Nernst` | Phương trình Nernst, $E$ theo nồng độ | `E0`, `Q`, `n` | T1 |
| CEL-06 | `Electrolysis` | Điện phân: catot, anot, sản phẩm theo thứ tự | `electrolyte`, `electrodes` | T0 |
| CEL-07 | `ElectrolysisOrder` | Thứ tự điện phân ion | `ions[]` | T1 |
| CEL-08 | `Faraday` | Định luật Faraday: khối lượng chất theo điện lượng | `I`, `t`, `M`, `n` | T1 |
| CEL-09 | `Battery` | Pin thương mại: Zn–C, kiềm, Li-ion, axit–chì | `type` | T1 |
| CEL-10 | `LithiumIon` | Pin Li-ion: sạc, xả, cấu trúc | `state` | T2 |
| CEL-11 | `FuelCell` | Pin nhiên liệu hiđro | | T2 |
| CEL-12 | `Corrosion` | Ăn mòn điện hóa, ăn mòn sắt | `metal`, `env` | T1 |
| CEL-13 | `CorrosionProtection` | Chống ăn mòn: mạ, anot hy sinh, sơn | `method` | T2 |
| CEL-14 | `Electroplating` | Mạ điện | `metal` | T2 |
| CEL-15 | `Conductivity` | Độ dẫn điện dung dịch | `C`, `electrolyte` | T2 |
| CEL-16 | `Pourbaix` | Giản đồ Pourbaix | `element` | T3 |
| CEL-17 | `GibbsEMF` | Quan hệ $\Delta G$ và $E$ | `E0`, `n` | T2 |
| CEL-18 | `CellSimulator` | Mô phỏng pin có thể chọn điện cực và nồng độ | `half[]` | T2 |
| CEL-19 | `ElectrodeKinetics` | Butler–Volmer, quá thế | `params` | T3 |
| CEL-20 | `ElectrochemSensor` | Cảm biến điện hóa (điện cực pH, glucose) | `type` | T3 |
| CEL-21 | `IndustrialElectrolysis` | Điện phân công nghiệp: NaCl, Al | `process` | T2 |

---

## 14. CIN: Hóa vô cơ

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| CIN-01 | `InorganicFamily` | Oxit, axit, bazơ, muối: phân loại, tính chất chung | `class` | T0 |
| CIN-02 | `OxideClassifier` | Oxit axit, bazơ, lưỡng tính, trung tính | `oxide` | T1 |
| CIN-03 | `SaltTypes` | Muối trung hòa, axit, bazơ, kép, phức | | T1 |
| CIN-04 | `MetalProperties` | Tính chất vật lý, hóa học chung của kim loại | `metal` | T0 |
| CIN-05 | `AlkaliMetals` | Kim loại kiềm (Li, Na, K): phản ứng với nước | `metal` | T1 |
| CIN-06 | `AlkalineEarth` | Kim loại kiềm thổ, hợp chất của canxi, magie | | T1 |
| CIN-07 | `Aluminium` | Nhôm, hợp chất lưỡng tính, sản xuất | | T1 |
| CIN-08 | `IronChem` | Sắt, thép, gang, luyện kim | | T1 |
| CIN-09 | `CopperZinc` | Đồng, kẽm và hợp kim | | T2 |
| CIN-10 | `TransitionMetals` | Kim loại chuyển tiếp, số oxi hóa, màu ion | `metal` | T2 |
| CIN-11 | `Halogens` | Halogen: tính chất, so sánh độ hoạt động | `halogen` | T0 |
| CIN-12 | `HydrogenHalides` | Hiđro halogenua, axit HX | `X` | T1 |
| CIN-13 | `Chalcogens` | Oxi, lưu huỳnh, hợp chất | | T1 |
| CIN-14 | `SulfurChem` | SO₂, H₂SO₄, SO₃, sản xuất axit sunfuric | | T1 |
| CIN-15 | `NitrogenChem` | N₂, NH₃, HNO₃, nitrat, chu trình nitơ | | T1 |
| CIN-16 | `PhosphorusChem` | Photpho, H₃PO₄, phân lân | | T1 |
| CIN-17 | `CarbonChem` | Cacbon, CO, CO₂, muối cacbonat | | T1 |
| CIN-18 | `SiliconChem` | Silic, silicat, thủy tinh, xi măng | | T2 |
| CIN-19 | `NobleGases` | Khí hiếm | | T2 |
| CIN-20 | `Hydrogen` | Hiđro: tính chất, điều chế, năng lượng | | T1 |
| CIN-21 | `CoordinationChem` | Phức chất: danh pháp, phối tử, số phối trí | `complex` | T2 |
| CIN-22 | `ComplexColor` | Màu phức chất, tách mức d | `complex` | T3 |
| CIN-23 | `QualitativeFlow` | Sơ đồ nhận biết ion, tách chất | `ions[]` | T1 |
| CIN-24 | `IonTests` | Thuốc thử nhận biết cation, anion | `ion` | T1 |
| CIN-25 | `GasTests` | Nhận biết khí | `gas` | T1 |
| CIN-26 | `Metallurgy` | Luyện kim: nhiệt, điện phân, thủy luyện | `metal` | T2 |
| CIN-27 | `HaberProcess` | Quy trình Haber–Bosch | | T2 |
| CIN-28 | `ContactProcess` | Quy trình tiếp xúc sản xuất H₂SO₄ | | T2 |
| CIN-29 | `OstwaldProcess` | Sản xuất axit nitric | | T2 |
| CIN-30 | `SolvayProcess` | Sản xuất soda | | T3 |
| CIN-31 | `ChloralkaliProcess` | Điện phân dung dịch NaCl | | T2 |
| CIN-32 | `Fertilizers` | Phân bón: N, P, K, vi lượng | | T1 |
| CIN-33 | `WaterHardness` | Độ cứng của nước, làm mềm | | T1 |
| CIN-34 | `Alloys` | Hợp kim | `alloy` | T2 |
| CIN-35 | `InorganicReactionMap` | Sơ đồ chuyển hóa các hợp chất của một nguyên tố | `element` | T1 |
| CIN-36 | `SolidStateChem` | Hóa học chất rắn, spinel, perovskite | `structure` | T3 |

---

## 15. COR: Hóa hữu cơ

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| COR-01 | `FunctionalGroups` | Nhóm chức: nhận diện và tính chất | `group` | T0 |
| COR-02 | `IUPACNaming` | Danh pháp IUPAC từng bước (mạch chính, nhánh, vị trí) | `smiles` | T0 |
| COR-03 | `NamingTrainer` | Luyện đọc tên và vẽ cấu trúc | `level` | T2 |
| COR-04 | `HomologousSeries` | Dãy đồng đẳng, quy luật biến đổi tính chất | `series` | T0 |
| COR-05 | `AlkaneChem` | Ankan: thế, cracking, cháy | | T1 |
| COR-06 | `AlkeneChem` | Anken: cộng, trùng hợp, quy tắc Markovnikov | | T1 |
| COR-07 | `AlkyneChem` | Ankin: cộng, ankin đầu mạch | | T1 |
| COR-08 | `AreneChem` | Aren: benzen, thế electrophin | | T1 |
| COR-09 | `Aromaticity` | Tính thơm, quy tắc Hückel | `ring` | T2 |
| COR-10 | `HaloalkaneChem` | Dẫn xuất halogen: SN, E | | T1 |
| COR-11 | `AlcoholChem` | Ancol: bậc, oxi hóa, tách nước, este hóa | | T1 |
| COR-12 | `PhenolChem` | Phenol, so sánh tính axit với ancol | | T1 |
| COR-13 | `EtherChem` | Ete | | T2 |
| COR-14 | `AldehydeKetone` | Anđehit, xeton: cộng nucleophin, nhận biết | | T1 |
| COR-15 | `CarboxylicAcids` | Axit cacboxylic: tính axit, dẫn xuất | | T1 |
| COR-16 | `Esters` | Este: este hóa, thủy phân, xà phòng hóa | | T1 |
| COR-17 | `Amines` | Amin: tính bazơ, bậc | | T1 |
| COR-18 | `AminoAcids` | Amino axit, lưỡng tính, điểm đẳng điện | `acid` | T1 |
| COR-19 | `Peptides` | Peptit, protein: liên kết peptit | `sequence` | T1 |
| COR-20 | `Carbohydrates` | Cacbohiđrat: glucozơ, saccarozơ, tinh bột, xenlulozơ | `sugar` | T1 |
| COR-21 | `Lipids` | Chất béo, xà phòng | | T1 |
| COR-22 | `Polymers` | Polime: trùng hợp, trùng ngưng, vật liệu | `type` | T1 |
| COR-23 | `Mechanism` | Cơ chế phản ứng với mũi tên cong, từng bước | `steps[]` | T0 |
| COR-24 | `SN1SN2` | So sánh SN1, SN2 (dung môi, nhóm rời, lập thể) | `substrate`, `nuc` | T2 |
| COR-25 | `E1E2` | Phản ứng tách, quy tắc Zaitsev | `substrate`, `base` | T2 |
| COR-26 | `AdditionRxn` | Phản ứng cộng: electrophin, gốc | `alkene`, `reagent` | T1 |
| COR-27 | `SubstitutionAromatic` | Thế electrophin vào vòng thơm, hướng thế | `ring`, `E` | T2 |
| COR-28 | `CarbonylAddition` | Cộng nucleophin vào nhóm cacbonyl | `carbonyl`, `Nu` | T2 |
| COR-29 | `RadicalRxn` | Phản ứng gốc tự do | `steps[]` | T2 |
| COR-30 | `Stereochemistry` | Lập thể trong phản ứng (retention, inversion) | `rxn` | T2 |
| COR-31 | `ReactionMap` | Bản đồ chuyển hóa giữa các lớp chất hữu cơ | `from`, `to` | T0 |
| COR-32 | `Retrosynthesis` | Phân tích ngược, cây tổng hợp | `target` | T3 |
| COR-33 | `SynthesisRoute` | Dựng sơ đồ tổng hợp nhiều bước | `steps[]` | T2 |
| COR-34 | `NamedReactions` | Phản ứng mang tên (Grignard, Diels–Alder, Wittig…) | `name` | T2 |
| COR-35 | `Protecting` | Nhóm bảo vệ | `group` | T3 |
| COR-36 | `OrganometallicChem` | Hóa học cơ kim: Grignard, organolithium | | T3 |
| COR-37 | `Acidity` | So sánh tính axit và bazơ của hợp chất hữu cơ | `compounds[]` | T2 |
| COR-38 | `InductiveResonance` | Hiệu ứng cảm ứng, liên hợp | `molecule` | T2 |
| COR-39 | `Intermediates` | Trung gian: cacbocation, cacbanion, gốc, độ bền | `type` | T2 |
| COR-40 | `OrganicProblemSolver` | Xác định công thức qua đốt cháy, phổ, tính chất | `data` | T2 |
| COR-41 | `BiomoleculesBridge` | Cầu nối hữu cơ–sinh hóa | | T3 |
| COR-42 | `HeterocyclesChem` | Dị vòng (pyridin, furan, imidazol) | `ring` | T3 |
| COR-43 | `Pericyclic` | Phản ứng pericyclic, quy tắc Woodward–Hoffmann | `rxn` | T3 |

---

## 16. CAN: Hóa phân tích và phổ

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| CAN-01 | `SpectrumViewer` | Trình xem phổ chung (phóng to, đánh dấu đỉnh) | `data`, `type` | T1 |
| CAN-02 | `IRSpectrum` | Phổ IR, bảng tần số nhóm chức | `compound` | T1 |
| CAN-03 | `NMRSpectrum` | Phổ ¹H và ¹³C NMR: dịch chuyển hóa học, tách vạch, tích phân | `compound`, `nucleus` | T1 |
| CAN-04 | `NMRSplitting` | Quy tắc $n+1$, giản đồ tách vạch | `neighbors` | T2 |
| CAN-05 | `MassSpectrum` | Khối phổ: đỉnh ion phân tử, mảnh vỡ | `compound` | T1 |
| CAN-06 | `UVVis` | Phổ UV–Vis, Beer–Lambert | `compound` | T2 |
| CAN-07 | `BeerLambert` | $A=\varepsilon bc$, đường chuẩn | `eps`, `b` | T1 |
| CAN-08 | `CalibrationCurve` | Đường chuẩn, nội suy nồng độ | `data` | T1 |
| CAN-09 | `Chromatography` | Sắc ký: giấy, cột, TLC, hệ số Rf | `type`, `mixture` | T1 |
| CAN-10 | `GCHPLC` | Sắc ký khí, lỏng hiệu năng cao, chromatogram | `sample` | T2 |
| CAN-11 | `SpectraPuzzle` | Giải cấu trúc từ phổ (IR, NMR, MS) | `spectra[]` | T2 |
| CAN-12 | `Gravimetric` | Phân tích khối lượng | `sample` | T2 |
| CAN-13 | `VolumetricAnalysis` | Phân tích thể tích, chất chỉ thị, chuẩn độ | `method` | T1 |
| CAN-14 | `RedoxTitration` | Chuẩn độ oxi hóa khử (KMnO₄, I₂) | `titrant` | T2 |
| CAN-15 | `ComplexometricTitration` | Chuẩn độ complexon (EDTA) | `metal` | T3 |
| CAN-16 | `AtomicSpectroscopy` | AAS, ICP, phổ nguyên tử | `element` | T3 |
| CAN-17 | `XRayDiffraction` | Nhiễu xạ tia X, định luật Bragg | `crystal` | T3 |
| CAN-18 | `ErrorAnalysis` | Sai số, độ chính xác, độ lặp lại | `data` | T1 |
| CAN-19 | `Statistics` | Trung bình, độ lệch chuẩn, khoảng tin cậy | `data` | T2 |
| CAN-20 | `LimitDetection` | Giới hạn phát hiện, định lượng | `data` | T3 |
| CAN-21 | `SamplePrep` | Chuẩn bị mẫu | `method` | T3 |
| CAN-22 | `FlameTest` | Thử màu ngọn lửa | `ion` | T1 |
| CAN-23 | `QualitativeAnalysis` | Nhận biết chất vô cơ theo quy trình | `unknown` | T2 |
| CAN-24 | `IRTable` | Bảng tần số hấp thụ IR | `range` | T1 |
| CAN-25 | `NMRTable` | Bảng dịch chuyển hóa học | `nucleus` | T1 |
| CAN-26 | `IsotopePattern` | Mẫu đồng vị trong khối phổ | `formula` | T3 |
| CAN-27 | `DegreesUnsaturation` | Độ bất bão hòa | `formula` | T1 |

---

## 17. CPC: Hóa lý và hóa lượng tử

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| CPC-01 | `GasLaws` | Định luật khí, đường đẳng nhiệt, đẳng áp, đẳng tích | `process` | T0 |
| CPC-02 | `IdealGasChem` | Khí lý tưởng, $PV=nRT$ với đơn vị hóa học | `P`, `V`, `n`, `T` | T0 |
| CPC-03 | `KineticTheory` | Thuyết động học phân tử, phân bố tốc độ | `T` | T1 |
| CPC-04 | `RealGas` | Khí thực, van der Waals | `a`, `b` | T2 |
| CPC-05 | `Diffusion` | Khuếch tán, định luật Graham | `M1`, `M2` | T2 |
| CPC-06 | `SurfaceChem` | Hấp phụ, đẳng nhiệt Langmuir | `K` | T3 |
| CPC-07 | `PhaseRule` | Quy tắc pha, hệ hai cấu tử | `system` | T3 |
| CPC-08 | `BinaryPhase` | Giản đồ pha hệ hai cấu tử (lỏng–hơi, rắn–lỏng) | `system` | T3 |
| CPC-09 | `QuantumChemistry` | Mô hình lượng tử của nguyên tử và phân tử | `model` | T2 |
| CPC-10 | `HydrogenAtomWF` | Hàm sóng nguyên tử hydro | `n`, `l`, `m` | T2 |
| CPC-11 | `HartreeFock` | Giới thiệu phương pháp tính (minh họa) | `molecule` | T3 |
| CPC-12 | `PotentialEnergySurface` | Bề mặt thế năng của phản ứng | `rxn` | T3 |
| CPC-13 | `MolecularDynamics` | Mô phỏng động lực học phân tử đơn giản | `system` | T3 |
| CPC-14 | `StatThermoChem` | Hàm phân hoạch và nhiệt động học | `levels`, `T` | T3 |
| CPC-15 | `Spectroscopy` | Quang phổ phân tử: quay, dao động, điện tử | `type` | T2 |
| CPC-16 | `VibrationModes` | Các mode dao động của phân tử (hoạt hình) | `molecule` | T2 |
| CPC-17 | `TransitionState` | Lý thuyết trạng thái chuyển tiếp | `rxn` | T3 |
| CPC-18 | `Photochemistry` | Quang hóa, hiệu suất lượng tử | `rxn` | T3 |
| CPC-19 | `Viscosity` | Độ nhớt, sức căng bề mặt | `liquid` | T3 |
| CPC-20 | `ColloidalChem` | Keo, nhũ tương | `system` | T3 |

---

## 18. CMT: Vật liệu và polime

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| CMT-01 | `PolymerTypes` | Nhiệt dẻo, nhiệt rắn, đàn hồi | `type` | T1 |
| CMT-02 | `Polymerization` | Trùng hợp, trùng ngưng: hoạt hình chuỗi | `monomer`, `type` | T1 |
| CMT-03 | `CommonPolymers` | Nhựa phổ biến: PE, PVC, PS, PET, nylon | `polymer` | T1 |
| CMT-04 | `PolymerProperties` | Cấu trúc và tính chất (Tg, độ kết tinh) | `polymer` | T3 |
| CMT-05 | `Rubber` | Cao su thiên nhiên, lưu hóa | | T2 |
| CMT-06 | `Fibers` | Sợi tự nhiên và nhân tạo | `type` | T2 |
| CMT-07 | `Ceramics` | Gốm, thủy tinh | | T2 |
| CMT-08 | `Cement` | Xi măng, bê tông | | T2 |
| CMT-09 | `AlloysPhase` | Giản đồ pha hợp kim | `alloy` | T3 |
| CMT-10 | `Nanomaterials` | Vật liệu nano: fullerene, ống nano, graphen | `material` | T2 |
| CMT-11 | `Semiconductors` | Chất bán dẫn, pha tạp | `type` | T3 |
| CMT-12 | `Catalysts` | Xúc tác dị thể, đồng thể, enzyme | `type` | T2 |
| CMT-13 | `Composites` | Vật liệu composite | | T3 |
| CMT-14 | `LiquidCrystals` | Tinh thể lỏng | | T3 |
| CMT-15 | `Batteries Materials` | Vật liệu điện cực | `battery` | T3 |
| CMT-16 | `SolarCells` | Pin mặt trời (silic, perovskite) | | T3 |
| CMT-17 | `MOF` | Khung kim loại–hữu cơ | `structure` | T3 |
| CMT-18 | `Biomaterials` | Vật liệu sinh học | | T3 |
| CMT-19 | `Recycling` | Tái chế vật liệu | `material` | T2 |

---

## 19. CBC: Hóa sinh

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| CBC-01 | `AminoAcidTable` | 20 amino axit chuẩn, tính chất | `highlight` | T1 |
| CBC-02 | `ProteinStructure` | Cấu trúc bậc 1, 2, 3, 4 | `level`, `pdb?` | T1 |
| CBC-03 | `PeptideBuilder` | Dựng chuỗi peptit từ trình tự | `sequence` | T2 |
| CBC-04 | `Enzyme` | Enzyme, vị trí hoạt động, cơ chế khóa–chìa | `enzyme` | T1 |
| CBC-05 | `MichaelisMenten` | Động học enzyme, đồ thị Lineweaver–Burk | `Vmax`, `Km` | T2 |
| CBC-06 | `EnzymeInhibition` | Ức chế cạnh tranh, không cạnh tranh | `type` | T3 |
| CBC-07 | `Nucleotides` | Nucleotit, DNA, RNA | | T1 |
| CBC-08 | `DNAStructure` | Xoắn kép, ghép cặp bazơ | `seq` | T1 |
| CBC-09 | `CentralDogma` | Sao chép, phiên mã, dịch mã | | T1 |
| CBC-10 | `CarbohydrateBio` | Đường trong cơ thể | | T2 |
| CBC-11 | `LipidMembrane` | Màng lipit, lớp kép phospholipid | | T2 |
| CBC-12 | `ATPEnergy` | ATP và chuyển hóa năng lượng | | T1 |
| CBC-13 | `Glycolysis` | Đường phân (sơ đồ có tương tác) | | T2 |
| CBC-14 | `KrebsCycle` | Chu trình Krebs | | T2 |
| CBC-15 | `OxidativePhosph` | Phosphoryl hóa oxi hóa | | T3 |
| CBC-16 | `Photosynthesis` | Quang hợp: pha sáng, pha tối | | T2 |
| CBC-17 | `Metabolism Map` | Bản đồ chuyển hóa | `pathway` | T3 |
| CBC-18 | `Vitamins` | Vitamin, vai trò | | T2 |
| CBC-19 | `Hormones` | Hormone, cấu trúc | | T3 |
| CBC-20 | `DrugAction` | Thuốc và đích tác dụng | `drug` | T3 |
| CBC-21 | `BufferBiology` | Hệ đệm máu | | T2 |

---

## 20. CEN: Môi trường, công nghiệp và đời sống

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| CEN-01 | `AirPollution` | Ô nhiễm không khí: SO₂, NOx, CO, PM | `pollutant` | T2 |
| CEN-02 | `AcidRain` | Mưa axit, cơ chế | | T2 |
| CEN-03 | `GreenhouseEffect` | Hiệu ứng nhà kính, khí nhà kính | `gas` | T2 |
| CEN-04 | `OzoneLayer` | Tầng ozon, CFC | | T2 |
| CEN-05 | `WaterQuality` | Chất lượng nước: pH, DO, BOD, COD | `param` | T2 |
| CEN-06 | `WaterTreatment` | Xử lý nước: keo tụ, lọc, khử trùng | `stage` | T2 |
| CEN-07 | `SoilChem` | Hóa học đất, bón phân | | T3 |
| CEN-08 | `GreenChemistry` | 12 nguyên tắc hóa học xanh | | T2 |
| CEN-09 | `EFactor` | Hệ số E, hiệu quả nguyên tử | `process` | T3 |
| CEN-10 | `CarbonCycle` | Chu trình cacbon, nitơ | | T2 |
| CEN-11 | `Fuels` | Nhiên liệu: dầu mỏ, khí, than, sinh học | `fuel` | T1 |
| CEN-12 | `Petroleum` | Chưng cất phân đoạn dầu mỏ, cracking | | T1 |
| CEN-13 | `RenewableEnergy` | Năng lượng tái tạo, hiđro xanh | | T2 |
| CEN-14 | `FoodChem` | Hóa học thực phẩm: chất bảo quản, phụ gia, phản ứng Maillard | `topic` | T2 |
| CEN-15 | `Cosmetics` | Hóa học mỹ phẩm, xà phòng, chất tẩy rửa | | T3 |
| CEN-16 | `Pharmaceutical` | Hóa dược: tổng hợp thuốc, Lipinski | `drug` | T3 |
| CEN-17 | `Pesticides` | Thuốc bảo vệ thực vật, an toàn | | T3 |
| CEN-18 | `Plastics Pollution` | Rác thải nhựa | | T3 |
| CEN-19 | `ToxicityScale` | Thang độc tính LD50 | `substance` | T3 |
| CEN-20 | `LifeCycle` | Phân tích vòng đời | `product` | T3 |
| CEN-21 | `ChemicalIndustryMap` | Bản đồ công nghiệp hóa chất cơ bản | | T3 |
| CEN-22 | `PeriodicInEveryday` | Nguyên tố trong đời sống | `Z` | T2 |

---

## 21. CLB: Thí nghiệm và an toàn

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| CLB-01 | `GHSPictogram` | Biểu tượng cảnh báo GHS có chú thích | `codes[]` | T0 |
| CLB-02 | `SafetyCard` | Thẻ an toàn hóa chất (nguy hiểm, sơ cứu, xử lý) | `id` | T0 |
| CLB-03 | `LabSafetyRules` | Nội quy phòng thí nghiệm | | T1 |
| CLB-04 | `WasteDisposal` | Xử lý chất thải | `substance` | T1 |
| CLB-05 | `Apparatus` | Dụng cụ thí nghiệm: tên, công dụng, cách dùng | `item` | T1 |
| CLB-06 | `ApparatusSetup` | Sơ đồ lắp dụng cụ (chưng cất, thu khí, lọc) | `setup` | T1 |
| CLB-07 | `Technique` | Kỹ thuật cơ bản: lọc, chưng cất, kết tinh, chiết | `name` | T1 |
| CLB-08 | `Protocol` | Quy trình thí nghiệm từng bước | `steps[]` | T0 |
| CLB-09 | `VirtualLab` | Phòng thí nghiệm ảo | `apparatus[]`, `reagents[]` | T2 |
| CLB-10 | `ColorChange` | Thay đổi màu quan sát được (chỉ thị, phản ứng) | `from`, `to` | T1 |
| CLB-11 | `PrecipitateTable` | Bảng màu kết tủa | `ions[]` | T1 |
| CLB-12 | `ObservationLog` | Bảng ghi hiện tượng | `columns` | T1 |
| CLB-13 | `LabDataTable` | Bảng số liệu có sai số | `columns`, `rows` | T1 |
| CLB-14 | `LabReport` | Khung báo cáo thí nghiệm | `sections` | T3 |
| CLB-15 | `Burette` / `Pipette` | Dụng cụ đo thể tích: cách đọc vạch | `reading` | T2 |
| CLB-16 | `Balance` | Cân phân tích, độ chính xác | `resolution` | T3 |
| CLB-17 | `Distillation` | Chưng cất, sơ đồ, đường nhiệt độ | `mixture` | T2 |
| CLB-18 | `Recrystallization` | Kết tinh lại | `solute` | T3 |
| CLB-19 | `TLCSimulator` | Mô phỏng sắc ký lớp mỏng | `mixture`, `solvent` | T2 |
| CLB-20 | `LabQuiz` | Câu hỏi an toàn và dụng cụ | `questions[]` | T1 |
| CLB-21 | `DemoVideo` | Video thí nghiệm có phụ đề | `src` | T2 |
| CLB-22 | `HomeExperiment` | Thí nghiệm an toàn tại nhà (giới hạn) | `materials[]` | T2 |

---

## 22. CPD: Sư phạm hóa học

| ID | Component | Nội dung | Props chính | Tầng |
|---|---|---|---|---|
| CPD-01 | `TriplePerspective` | Ba mức: vĩ mô (quan sát), vi mô (hạt), ký hiệu (công thức) | `macro`, `submicro`, `symbolic` | T0 |
| CPD-02 | `PredictObserveExplain` | Dự đoán, quan sát, giải thích | `question`, `sim` | T1 |
| CPD-03 | `ConceptQuestion` | Câu hỏi khái niệm | `q`, `options`, `why` | T1 |
| CPD-04 | `PredictThenReveal` | Che đáp án đến khi người đọc đoán | `prompt`, `answer` | T1 |
| CPD-05 | `ParticleView` | Chế độ xem hạt cho mọi phản ứng, trạng thái | `system` | T1 |
| CPD-06 | `Mnemonic` | Mẹo nhớ (dãy hoạt động, quy tắc) | `text` | T2 |
| CPD-07 | `FormulaFlashcards` | Thẻ công thức, ion, tên chất | `deck` | T2 |
| CPD-08 | `NamingQuiz` | Trắc nghiệm danh pháp | `level` | T2 |
| CPD-09 | `EquationQuiz` | Hoàn thành, cân bằng phương trình | `level` | T2 |
| CPD-10 | `ReactionPrediction` | Dự đoán sản phẩm | `reactants` | T2 |
| CPD-11 | `ConceptMapChem` | Bản đồ khái niệm | `nodes`, `edges` | T2 |
| CPD-12 | `StepByStep` | Ví dụ giải từng bước, hiện dần | `steps[]` | T1 |
| CPD-13 | `SimExplore` | Bài khám phá có hướng dẫn | `tasks[]` | T2 |
| CPD-14 | `WhatIf` | "Điều gì xảy ra nếu…" | `scenarios[]` | T2 |
| CPD-15 | `Checkpoint` | Điểm tự kiểm tra | `items[]` | T1 |
| CPD-16 | `ReviewSheet` | Tổng kết kiến thức, bảng công thức | `topic` | T2 |
| CPD-17 | `KeyReactions` | Danh sách phản ứng cần nhớ theo chương | `chapter` | T1 |
| CPD-18 | `ExamStyle` | Câu hỏi kiểu đề thi (THPT, Olympic) | `exam` | T2 |
| CPD-19 | `ChemGame` | Trò chơi (ghép ion, bảng tuần hoàn, cân bằng) | `type` | T3 |
| CPD-20 | `ProgressionPath` | Lộ trình học theo mức độ | `levels` | T3 |

---

## 23. Ví dụ MDX hoàn chỉnh

```mdx
import {
  ChemDefinition, ChemLaw, ChemEquation, BalanceCheck, Molecule3D, Compound,
  TriplePerspective, ChemProblem, Given, Find, ChemSolution, StoichTable,
  Hazard, Misconception, TitrationCurve
} from '@/components/chemistry';

<ChemDefinition term="Axit (Brønsted–Lowry)">

Axit là chất cho proton $\ce{H+}$; bazơ là chất nhận proton.

</ChemDefinition>

<TriplePerspective
  macro="Dây magie cháy với ngọn lửa trắng chói, tạo bột trắng."
  submicro="Mỗi nguyên tử Mg nhường 2 electron cho nguyên tử O."
  symbolic={<ChemEquation eq="2Mg + O2 -> 2MgO" conditions="t°" />}
/>

<ChemEquation id="rx-burn" eq="2Mg(s) + O2(g) -> 2MgO(s)" conditions="t°" />

<BalanceCheck of="rx-burn" />

<Compound id="ethanol" show={["name","formula","molarMass","bp"]} />
<Molecule3D id="ethanol" style="ball-stick" client:visible />

<Hazard level="cao" ghs={["GHS02","GHS07"]}>
Etanol dễ cháy. Làm việc xa ngọn lửa trần.
</Hazard>

<ChemProblem level="cơ bản">
<Given items={[{ sym: "m(Mg)", val: 4.8, unit: "g" }]} />
<Find items={["V(O2) ở đktc"]} />

<ChemSolution>

$n(\ce{Mg})=\dfrac{4{,}8}{24}=0{,}2\ \text{mol}$. Theo phương trình, $n(\ce{O2})=0{,}1\ \text{mol}$, nên $V=0{,}1\times22{,}4=2{,}24\ \text{L}$.

</ChemSolution>
</ChemProblem>

<TitrationCurve acid="CH3COOH" base="NaOH" C={0.1} V={25} client:visible />

<Misconception wrong="Dung dịch axit mạnh nào cũng có pH rất thấp bất kể nồng độ." right="pH phụ thuộc nồng độ ion $\ce{H+}$; axit mạnh nồng độ rất loãng vẫn có pH gần 7.">

</Misconception>
```

---

## 24. Kiểm thử và đảm bảo chất lượng cho hóa học

| Loại kiểm thử | Mô tả | Ví dụ |
|---|---|---|
| Cân bằng nguyên tố | Mọi phương trình cân bằng | `BalanceCheck` chạy lúc build |
| Bảo toàn điện tích | Tổng điện tích hai vế bằng nhau | Phương trình ion |
| Hóa trị hợp lệ | Cấu trúc SMILES có hóa trị hợp lệ | Kiểm tra bằng RDKit |
| Khối lượng mol | Tính tự động khớp với kho dữ liệu | So với giá trị chuẩn |
| Tên và cấu trúc | Tên IUPAC khớp cấu trúc | Tên → cấu trúc → tên |
| Đối chiếu giải tích | Cân bằng, pH, chuẩn độ so công thức | Đường cong chuẩn độ |
| Đơn vị | Nhất quán mol, L, g | Kiểm tra thứ nguyên |
| Nguồn dữ liệu | Mỗi thuộc tính có nguồn, ngày | Cảnh báo khi thiếu |
| An toàn | Mọi thí nghiệm có `Hazard` và GHS | Quy tắc lint |
| Hình ảnh | Chụp trạng thái tĩnh, so sánh | Kiểm thử hồi quy |
| Sư phạm | Người học thật thử, ghi chỗ hiểu sai | Phỏng vấn nhanh |
| Nội dung | Chuyên gia hóa học rà soát | Bắt buộc trước khi xuất bản |

---

## 25. Thư viện hỗ trợ gợi ý

Danh sách chỉ để định hướng; hãy kiểm tra phiên bản, giấy phép và mức duy trì trước khi chọn.

| Mục đích | Gợi ý |
|---|---|
| Công thức hóa học | `KaTeX` + `mhchem` (`\ce{...}`) |
| Xử lý hóa tin học (SMILES, hóa trị, tìm kiếm) | `RDKit.js` (RDKit biên dịch WebAssembly), `OpenChemLib` |
| Vẽ phân tử 2D | `SmilesDrawer`, `Kekule.js`, `RDKit.js` |
| Trình vẽ phân tử cho độc giả | `JSME`, `Ketcher`, `Kekule.js` |
| Xem 3D | `3Dmol.js`, `NGL`, `Mol*` (Molstar), `JSmol` |
| Tinh thể | `3Dmol.js`, `Mol*`, CIF parser |
| Phổ | `nmrium`, `jcampconverter`, `Plotly`, `D3` |
| Dữ liệu hóa chất | PubChem (PUG REST), NIST WebBook, ChEMBL, CRC Handbook (bản quyền) |
| Bảng tuần hoàn | dữ liệu nguyên tố mở (JSON), tự thiết kế giao diện |
| Đồ thị | `Plotly`, `Observable Plot`, `D3`, `Mafs` |
| Mô phỏng hạt | Canvas 2D, `matter-js`, WebGL |
| Python trong trình duyệt | Pyodide (NumPy, SciPy, RDKit nếu có bản phù hợp) |
| Giải cân bằng, ODE | tự viết hoặc `mathjs`, solver Newton |
| Tính lượng tử nhẹ | tự viết, hoặc dùng trình tính phía máy chủ |

---

## 26. Bảng theo dõi tiến độ

Sao chép mẫu vào bảng tính hoặc Notion, mỗi dòng ứng với một mã component.

| ID | Component | Nhóm | Tầng | Trạng thái | Dữ liệu | Trình vẽ | Kiểm thử | A11y | In ấn | Rà soát chuyên gia | Phụ trách | Ghi chú |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| CFN-02 | `ChemEquation` | CFN | T0 | `design` | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | | |

**Giá trị Trạng thái:** `idea` → `spec` → `design` → `data` → `render` → `tested` → `reviewed` → `docs` → `published` (hoặc `deprecated`).

**Định nghĩa "xong" cho component hóa học:**
1. Dữ liệu lấy từ kho hợp chất, có nguồn và ngày.
2. Phương trình, cấu trúc, tên qua kiểm thử tự động.
3. Có `StaticFallback` và bản in.
4. Điều khiển bằng bàn phím, có nhãn cho trình đọc màn hình.
5. Tôn trọng giảm chuyển động.
6. Có `Hazard` và GHS nếu liên quan thí nghiệm hoặc chất nguy hiểm.
7. Có trang tài liệu: mục đích, mô hình, giả thiết, ví dụ MDX, ảnh chụp.
8. Đã được người có chuyên môn hóa học rà soát.

---

## 27. Gợi ý kế hoạch triển khai

**Giai đoạn A (nền tảng):** CFN-01…10, 13; CSM-01…04, 07, 21; CPR-01, 02, 04, 05; CLB-01, 02; CPD-01.
**Giai đoạn B (đại cương):** CPT-01…03, 08; CBD-01; CRX-01, 03…05; CSL-03, 06, 08, 14; CEQ-01, 02, 04, 07; CTH-01…02; CEL-01, 03, 06.
**Giai đoạn C (vô cơ và hữu cơ cốt lõi):** CIN-01, 04, 11; COR-01, 02, 04, 23, 31; CST-01…04.
**Giai đoạn D (phân tích, hóa lý, thực hành):** CAN-01…03, 07, 09; CPC-01, 02; CLB-05…08.
**Giai đoạn E (nâng cao, Olympic, liên ngành):** các mục T2, T3 theo nhu cầu từng khóa.

Một chương hóa học điển hình nên có: `LearningObjectives` → `PredictObserveExplain` → `TriplePerspective` → `ChemLaw` + `ChemEquation` + `BalanceCheck` → mô phỏng chính → `ChemProblem` với `ChemSolution` → `Misconception` + `SanityCheck` → `ConceptQuestion` → `ProblemSet`.

---

## 28. Cập nhật về sau

- Khi thêm component mới, cấp mã mới theo nhóm (ví dụ `COR-44`), không dùng lại mã đã bỏ.
- Khi bỏ component, đánh dấu `deprecated` trong bảng theo dõi.
- Các tên và props ở đây là **đề xuất**; hãy chốt bản cuối trong tài liệu thiết kế của bạn trước khi viết nội dung hàng loạt.
- Nội dung hóa học dùng để dạy học nên được người có chuyên môn rà soát, nhất là danh pháp, số liệu, thí nghiệm và cảnh báo an toàn.
