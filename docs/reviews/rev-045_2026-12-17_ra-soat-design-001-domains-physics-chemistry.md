# Đánh giá Sự Tuân thủ `design-001` — GĐ 5: `domains/physics/` & `domains/chemistry/` (57 tệp)

- **Ngày đánh giá:** 2026-12-17
- **Phạm vi:** Toàn bộ **57 tệp `.tsx`** gồm `domains/physics/` (**33 tệp**: `contexts/` 1, `fastelectromagnetics/` 4, `fastmechanicdynamics/` 12, `fastnuclearquantum/` 2, `fastthermodynamics/` 3, `standalone/` 6, `Video*` 5) và `domains/chemistry/` (**24 tệp**: `fastappliedchemistry/` 1, `fastgeneralchemistry/` 3, `fastinorganicchemistry/` 1, `fastorganicchemistry/` 2, `standalone/` 10, `Video*` 7)
- **Tài liệu chuẩn:** [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) (tiêu chí T1–T7) · [plan-047](../plans/plan-047_2026-12-17_ra-soat-tuan-thu-design-001-tung-component-remotion.md)
- **Tiền nhiệm (Trước đó):** [rev-044](rev-044_2026-12-17_ra-soat-design-001-domains-math.md) *(GĐ 4: `domains/math/` — 76 tệp)*
- **Kế nhiệm (Tiếp theo):** [rev-046](rev-046_2026-12-17_ra-soat-design-001-domains-charts-code.md) *(GĐ 6: `domains/charts/` + `domains/code/` — 49 tệp)*

---

## 1. Tóm tắt Kết quả & Quét tĩnh Tự động (57 tệp)

| Phân khu | Tổng tệp | ✅ Đạt | 🔧 Refine | 🎨 Redesign | Tỷ lệ Đạt |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `domains/physics/` | 33 | 28 | 5 | 0 | 84.8% |
| `domains/chemistry/` | 24 | 15 | 9 | 0 | 62.5% |
| **Tổng GĐ 5** | **57** | **43** | **14** | **0** | **75.4%** |

### Kết quả Quét tĩnh Tự động
- **0 lỗi `boxShadow`, `blur`, hoặc cắt cứng mảng dữ liệu:** `ThermoCycleDiagram.tsx:191` dùng `.slice(0, -1)` để khép kín vòng nhiệt động (hợp lệ).
- **Phân tách màu khoa học chuẩn vs màu hardcode cần chuyển token (T1):**
  - *Màu khoa học hợp lệ (được phép giữ):* Vạch quang phổ Balmer/Lyman (`QuantumEnergyLevelDiagram.tsx:44–60`), dải đổi màu chất chỉ thị pH Methyl Orange / Bromothymol Blue / Phenolphthalein (`ChemTitrationBench.tsx:75,82,88`), dải quang phổ khả kiến 380–700nm và ánh xạ bước sóng sang RGB (`WaveYoungSlitPattern.tsx:119–149`, `ChemSpectrumAnalyzer.tsx:238–244,423,471–472`).
  - *6 tệp có màu hardcode UI/vật liệu cần chuyển token `VideoTheme`:* `WaveYoungSlitPattern.tsx:249`, `AppChemElectrochemicalCell.tsx:48–49,212,218,231,300,310`, `InorgChemCrystalLattice3D.tsx:438–445`, `ChemBeakerVessel.tsx:52`, `ChemLabApparatus.tsx:165–166`, `ChemSpectrumAnalyzer.tsx:464,472`.
- **8 tệp dùng `spring()` thô chưa qua `useMotionProgress()` / `reducedMotion` (T5):** `EmFieldLines2D.tsx:108`, `MechForceVector.tsx:63`, `MechInclinedPlaneRig.tsx:129`, `MechVectorSumDiagram.tsx:128,133,208`, `GenChemBohrAtom.tsx:67`, `GenChemPeriodicTable.tsx:110`, `OrgChemMoleculeDiagram.tsx:290`, `ChemReactionEquation.tsx:65`.

---

## 2. Bảng Đánh giá Chi tiết Theo Từng Tệp (57 tệp)

### 2.1. `domains/physics/` (33 tệp)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 1 | `physics/contexts/PhysicsContext.tsx` | 22 | ✅ Đạt | — | Context dùng chung cho khung mô phỏng Vật lý. |
| 2 | `physics/fastelectromagnetics/EmElectricCircuit.tsx` | 462 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 3 | `physics/fastelectromagnetics/EmFieldLines2D.tsx` | 522 | 🔧 Refine | `harden` | Dùng `spring()` thô ở L108; chuyển sang `useMotionProgress()` cho `reducedMotion`. |
| 4 | `physics/fastelectromagnetics/EmInduction.tsx` | 322 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 5 | `physics/fastelectromagnetics/EmRlcPhasor.tsx` | 356 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 6 | `physics/fastmechanicdynamics/MechCircularMotionRig.tsx` | 229 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 7 | `physics/fastmechanicdynamics/MechCollisionTrack.tsx` | 245 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 8 | `physics/fastmechanicdynamics/MechForceVector.tsx` | 227 | 🔧 Refine | `harden` | Dùng `spring()` thô ở L63; chuyển sang `useMotionProgress()`. |
| 9 | `physics/fastmechanicdynamics/MechInclinedPlaneRig.tsx` | 470 | 🔧 Refine | `harden` | Dùng `spring()` thô ở L129; chuyển sang `useMotionProgress()`. |
| 10 | `physics/fastmechanicdynamics/MechKeplerOrbit.tsx` | 337 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 11 | `physics/fastmechanicdynamics/MechPendulumRig.tsx` | 211 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 12 | `physics/fastmechanicdynamics/MechPulleySystem.tsx` | 311 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 13 | `physics/fastmechanicdynamics/MechRigidBodyPivot.tsx` | 230 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 14 | `physics/fastmechanicdynamics/MechSpringOscillator.tsx` | 227 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 15 | `physics/fastmechanicdynamics/MechTrajectoryMotion.tsx` | 246 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 16 | `physics/fastmechanicdynamics/MechVectorSumDiagram.tsx` | 301 | 🔧 Refine | `harden` | Dùng 3 `spring()` thô ở L128, L133, L208; chuyển sang `useMotionProgress()`. |
| 17 | `physics/fastmechanicdynamics/PhysicsStage.tsx` | 303 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 18 | `physics/fastnuclearquantum/QuantumEnergyLevelDiagram.tsx` | 279 | ✅ Đạt | — | Hex ở L44–60 là màu vạch quang phổ Balmer/Lyman chuẩn khoa học. |
| 19 | `physics/fastnuclearquantum/QuantumNuclearDecayView.tsx` | 367 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 20 | `physics/fastthermodynamics/ThermoCycleDiagram.tsx` | 430 | ✅ Đạt | — | `slice(0, -1)` ở L191 dùng khép kín chu trình nhiệt động. |
| 21 | `physics/fastthermodynamics/ThermoEnergyBarGauge.tsx` | 182 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 22 | `physics/fastthermodynamics/ThermoGasPistonChamber.tsx` | 366 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 23 | `physics/standalone/OpticsRayBench.tsx` | 394 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 24 | `physics/standalone/WaveInterference2D.tsx` | 347 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 25 | `physics/standalone/WavePhasorDiagram.tsx` | 385 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 26 | `physics/standalone/WaveStanding.tsx` | 388 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 27 | `physics/standalone/WaveVisualizer.tsx` | 105 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 28 | `physics/standalone/WaveYoungSlitPattern.tsx` | 315 | 🔧 Refine | `colorize` | Hardcode nền buồng tối `#050811` ở L249 (giữ nguyên ánh xạ RGB bước sóng L119–149). |
| 29 | `physics/VideoElectricCircuit.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `EmElectricCircuit`. |
| 30 | `physics/VideoEnergyLevel.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `QuantumEnergyLevelDiagram`. |
| 31 | `physics/VideoForceVector.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `MechForceVector`. |
| 32 | `physics/VideoRayOpticsBench.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `OpticsRayBench`. |
| 33 | `physics/VideoThermoCycleDiagram.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `ThermoCycleDiagram`. |

### 2.2. `domains/chemistry/` (24 tệp)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 34 | `chemistry/fastappliedchemistry/AppChemElectrochemicalCell.tsx` | 370 | 🔧 Refine | `colorize` · `design-system` | Hardcode `#0ea5e9` (L218, L300) và fallback `#94a3b8` / `#d97706` (L48–49, L212, L231, L310). |
| 35 | `chemistry/fastgeneralchemistry/GenChemBohrAtom.tsx` | 287 | 🔧 Refine | `harden` | Dùng `spring()` thô ở L67; chuyển sang `useMotionProgress()`. |
| 36 | `chemistry/fastgeneralchemistry/GenChemOrbitalDiagram.tsx` | 355 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 37 | `chemistry/fastgeneralchemistry/GenChemPeriodicTable.tsx` | 347 | 🔧 Refine | `harden` | Dùng `spring()` thô ở L110; chuyển sang `useMotionProgress()`. |
| 38 | `chemistry/fastinorganicchemistry/InorgChemCrystalLattice3D.tsx` | 609 | 🔧 Refine | `colorize` · `design-system` | Hardcode 4 stop gradient `#bae6fd`, `#0369a1`, `#fef08a`, `#b45309` ở L438–445. |
| 39 | `chemistry/fastorganicchemistry/OrgChemMoleculeDiagram.tsx` | 447 | 🔧 Refine | `harden` | Dùng `spring()` thô ở L290; chuyển sang `useMotionProgress()`. |
| 40 | `chemistry/fastorganicchemistry/OrgChemStructureBuilder.tsx` | 351 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 41 | `chemistry/standalone/ChemBeakerVessel.tsx` | 300 | 🔧 Refine | `colorize` · `design-system` | Prop mặc định `endColor = '#ec4899'` ở L52 nên fallback `theme.colors.accent`. |
| 42 | `chemistry/standalone/ChemEnergyProfile.tsx` | 459 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 43 | `chemistry/standalone/ChemEquilibriumShiftLab.tsx` | 589 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 44 | `chemistry/standalone/ChemHessCycleDiagram.tsx` | 440 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 45 | `chemistry/standalone/ChemLabApparatus.tsx` | 919 | 🔧 Refine | `colorize` · `design-system` | Hardcode màu dung dịch `#f59e0b`, `#0284c7` ở L165–166. |
| 46 | `chemistry/standalone/ChemPhaseDiagramPT.tsx` | 774 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 47 | `chemistry/standalone/ChemReactionEquation.tsx` | 314 | 🔧 Refine | `harden` | Dùng `spring()` thô ở L65; chuyển sang `useMotionProgress()`. |
| 48 | `chemistry/standalone/ChemReactionKineticsView.tsx` | 665 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 49 | `chemistry/standalone/ChemSpectrumAnalyzer.tsx` | 589 | 🔧 Refine | `colorize` | Hardcode nền tối `#060913` (L464) và vạch hấp thụ `#050811` (L472); giữ nguyên dải quang phổ khả kiến L238–244. |
| 50 | `chemistry/standalone/ChemTitrationBench.tsx` | 369 | ✅ Đạt | — | Hex ở L75, L82, L88 là dải đổi màu chất chỉ thị pH chuẩn hóa học. |
| 51 | `chemistry/VideoBohrAtom.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `GenChemBohrAtom`. |
| 52 | `chemistry/VideoElectrochemicalCell.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `AppChemElectrochemicalCell`. |
| 53 | `chemistry/VideoEnergyProfile.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `ChemEnergyProfile`. |
| 54 | `chemistry/VideoMoleculeDiagram.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `OrgChemMoleculeDiagram`. |
| 55 | `chemistry/VideoOrbitalBox.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `GenChemOrbitalDiagram`. |
| 56 | `chemistry/VideoPeriodicTableHighlight.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `GenChemPeriodicTable`. |
| 57 | `chemistry/VideoTitrationBench.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `ChemTitrationBench`. |

---

## 3. Danh sách Khuyến nghị Hành động (`🔧 Refine` — 14 mục)

### Nhóm A — Chuyển 8 tệp dùng `spring()` thô sang `useMotionProgress()` (`harden`)
1. `physics/fastelectromagnetics/EmFieldLines2D.tsx` (dòng 108)
2. `physics/fastmechanicdynamics/MechForceVector.tsx` (dòng 63)
3. `physics/fastmechanicdynamics/MechInclinedPlaneRig.tsx` (dòng 129)
4. `physics/fastmechanicdynamics/MechVectorSumDiagram.tsx` (dòng 128, 133, 208)
5. `chemistry/fastgeneralchemistry/GenChemBohrAtom.tsx` (dòng 67)
6. `chemistry/fastgeneralchemistry/GenChemPeriodicTable.tsx` (dòng 110)
7. `chemistry/fastorganicchemistry/OrgChemMoleculeDiagram.tsx` (dòng 290)
8. `chemistry/standalone/ChemReactionEquation.tsx` (dòng 65)

### Nhóm B — Chuẩn hóa 6 tệp có màu hardcode UI/vật liệu sang `VideoTheme` (`colorize` · `design-system`)
9. `physics/standalone/WaveYoungSlitPattern.tsx`: Chuyển `#050811` (dòng 249) sang token nền tối từ `VideoTheme` (giữ nguyên ánh xạ RGB bước sóng).
10. `chemistry/fastappliedchemistry/AppChemElectrochemicalCell.tsx`: Thay `#0ea5e9` (dòng 218, 300) bằng `theme.colors.info` / `toRgba(...)` và lấy màu fallback điện cực từ `VideoTheme`.
11. `chemistry/fastinorganicchemistry/InorgChemCrystalLattice3D.tsx`: Dẫn xuất 4 stop gradient tinh thể (dòng 438–445) từ `theme.colors.info` / `theme.colors.warning` hoặc `scaleColorAlpha`.
12. `chemistry/standalone/ChemBeakerVessel.tsx`: Đổi `endColor = '#ec4899'` (dòng 52) sang fallback `theme.colors.accent`.
13. `chemistry/standalone/ChemLabApparatus.tsx`: Thay `#f59e0b`, `#0284c7` (dòng 165–166) bằng `theme.colors.warning` / `theme.colors.info`.
14. `chemistry/standalone/ChemSpectrumAnalyzer.tsx`: Chuyển `#060913` (dòng 464) và `#050811` (dòng 472) sang token nền tối từ `VideoTheme` (giữ nguyên dải quang phổ khả kiến).
