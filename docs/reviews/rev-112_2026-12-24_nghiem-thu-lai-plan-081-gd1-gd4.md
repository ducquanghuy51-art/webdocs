# Nghiệm thu lại plan-081 GĐ1–GĐ4 và kiểm kê downstream

- **Trạng thái:** ✅ GĐ1–GĐ4 đạt; việc sửa downstream thuộc GĐ6–GĐ7.
- **Ngày:** 2026-12-24
- **Tiền nhiệm (Trước đó):** [rev-111](rev-111_2026-12-21_nghiem-thu-runtime-plan-082.md) · [plan-083](../plans/plan-083_2026-12-21_chuan-hoa-catalog-mwe-outputcontract-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** [plan-081](../plans/plan-081_2026-12-21_chuong-trinh-chuan-hoa-triet-de-jsatlas-12-goi.md) GĐ5

## 1. Cổng kiểm tra chạy lại

Trong `js-compute-packages`, tất cả trả mã 0: `build:all`, `lint:all`, `test:all` (345 đạt, 0 lỗi, 0 skip), `test:runner-smoke`, `api:verify`, `atlas:verify`, `atlas:build`, `guide:verify-order`, `verify:sceneir`, `verify:structure`. Sync catalog lặp lại cho dữ liệu không đổi. Gate `verify:structure` còn mở ở rev-111 nay đã đóng.

## 2. Giới hạn của plan-083 đã đóng

| Giới hạn | Cách đóng | Bằng chứng |
| --- | --- | --- |
| `buildScene(entity)` của fastcalc, fastgraph, faststats chỉ vẽ preview 1D | Vẽ đường cong, đồ thị mạng và biểu đồ thật theo loại đối tượng; loại không vẽ được bị từ chối | Test `wave2-graphics`; 12 catalog đạt |
| `fitViewport`/`setViewport` bỏ qua bounds sai dạng | Ném `INVALID_INPUT` ở fastgeo, fastcalc, fastgraph, faststats | Test ở fastcalc, fastgraph, faststats |
| Lỗi kiểu `unknown` thiếu vị trí source | Thông báo kèm `file:dòng` của declaration | `JSAtlas/scripts/lib/declarations.mjs` |
| Ma trận tải thư viện mới kiểm thủ công | `verify-library-loading.mjs` chạy trong `atlas:verify` | 12/12 id và mô phỏng tải lỗi |
| Chưa audit accessibility | axe-core (WCAG 2.0/2.1 A, AA, best-practice), 7 route × sáng/tối × 1440/390 px; sửa tương phản, tên nút, vùng cuộn | 0 vi phạm; chưa thử screen reader |

Hai test cũ ở fastgraph, faststats và một test ở fastcalc khẳng định đối tượng giả được vẽ thành chấm tròn. Các test này được thay bằng test trên đối tượng thật và kiểm tra đối tượng giả bị từ chối.

## 3. Kiểm kê downstream ở mức symbol (GĐ1)

Chỉ đọc, không sửa dự án nào. Phạm vi: import/export tĩnh trong mã TS/JS (bỏ `node_modules`, `dist`, `build`), 42 import động trong preset snippet (0 symbol thiếu), và khóa tùy chọn viết trực tiếp trong lời gọi `renderSvg`/`renderCanvas`. Chưa typecheck downstream nên chưa xác nhận tương thích chữ ký. `domain-visuals` và `fastdocs` không có import gói.

| Dự án | File import | Symbol | Symbol thiếu | Tùy chọn render bị từ chối |
| --- | ---: | ---: | ---: | ---: |
| `js-interface-packages/remotion-studio` | 120 | 147 | 0 | 0 |
| `js-interface-packages/slidekit-studio` | 19 | 83 | 0 | 13 |
| `js-interface-packages/mdx-book-studio` | 14 | 35 | 0 | 0 |
| `js-interface-packages/scene-renderer` | 6 | 13 | 0 | 0 |
| `js-interface-packages/domain-visuals` | 0 | 0 | 0 | 0 |
| `fastdocs` | 0 | 0 | 0 | 0 |

### Cần sửa trước khi nâng 3.0.0

Runtime mới từ chối khóa lạ, nên 13 chỗ sau sẽ lỗi khi chạy. `theme` đổi thành `themeId`; `includeBackground` đổi thành `background`.

- `js-interface-packages/slidekit-studio/examples/decks/cau-tao-nguyen-tu-bohr/cau-tao-nguyen-tu-bohr.compute.ts:11`: `renderSvg` nhận `includeBackground`
- `js-interface-packages/slidekit-studio/examples/decks/chu-trinh-carnot/chu-trinh-carnot.compute.ts:22`: `renderSvg` nhận `includeBackground`
- `js-interface-packages/slidekit-studio/examples/decks/chuan-do-va-pin-dien-hoa/chuan-do-va-pin-dien-hoa.compute.ts:19`: `renderSvg` nhận `theme`
- `js-interface-packages/slidekit-studio/examples/decks/chuan-do-va-pin-dien-hoa/chuan-do-va-pin-dien-hoa.compute.ts:19`: `renderSvg` nhận `includeBackground`
- `js-interface-packages/slidekit-studio/examples/decks/este-etyl-axetat/este-etyl-axetat.compute.ts:8`: `renderSvg` nhận `theme`
- `js-interface-packages/slidekit-studio/examples/decks/este-etyl-axetat/este-etyl-axetat.compute.ts:8`: `renderSvg` nhận `includeBackground`
- `js-interface-packages/slidekit-studio/examples/decks/imo-2025-p2/imo-2025-p2.compute.ts:113`: `renderSvg` nhận `theme`
- `js-interface-packages/slidekit-studio/examples/decks/imo-2025-p2/imo-2025-p2.compute.ts:114`: `renderSvg` nhận `includeBackground`
- `js-interface-packages/slidekit-studio/examples/decks/nem-xien-co-hoc/nem-xien-co-hoc.compute.ts:21`: `renderSvg` nhận `includeBackground`
- `js-interface-packages/slidekit-studio/examples/decks/phuc-chat-bat-dien/phuc-chat-bat-dien.compute.ts:19`: `renderSvg` nhận `theme`
- `js-interface-packages/slidekit-studio/examples/decks/phuc-chat-bat-dien/phuc-chat-bat-dien.compute.ts:19`: `renderSvg` nhận `includeBackground`
- `js-interface-packages/slidekit-studio/examples/decks/quang-dien-bohr/quang-dien-bohr.compute.ts:35`: `renderSvg` nhận `includeBackground`
- `js-interface-packages/slidekit-studio/examples/decks/song-dien-tu/song-dien-tu.compute.ts:20`: `renderSvg` nhận `includeBackground`

## 4. Còn lại cho GĐ5

Bundle JSAtlas vượt ngân sách GĐ1 (đặc biệt chunk `fastcalc`), thuộc plan-084 GĐ4.

## 5. Phụ lục: file và symbol

### `js-interface-packages/remotion-studio`

- `examples/fast-compute-showcase/FastComputeShowcase.tsx`: `fastcalc` (buildVariationModel); `fastcalc/ir` (createSceneBuilder); `fastgeo` (createPoint, createTriangle, createTriangleCenter); `fastgeo/ir` (createSceneBuilder); `fastgraph` (createGraph, dijkstra); `fastgraph/ir` (buildScene); `faststats` (createRaw, statMean, statMedian); `faststats/ir` (createSceneBuilder); `fastmechanicdynamics` (solveProjectileMotion); `fastmechanicdynamics/ir` (buildProjectileScene); `fastthermodynamics` (createCarnotCycle, solveThermoCycle); `fastthermodynamics/ir` (buildPVDiagramScene); `fastelectromagnetics` (analyzeEmWave, createEmWave); `fastelectromagnetics/ir` (buildEmWaveScene); `fastnuclearquantum` (computeBohrState, createAtomBohr); `fastnuclearquantum/ir` (buildBohrEnergyScene); `fastgeneralchemistry` (computeElectronConfiguration); `fastgeneralchemistry/ir` (buildBohrAtomScene); `fastinorganicchemistry` (analyzeCoordinationComplex, createCoordinationComplex); `fastinorganicchemistry/ir` (buildComplexGeometryScene); `fastorganicchemistry` (createPresetMolecule); `fastorganicchemistry/ir` (buildMoleculeScene); `fastappliedchemistry` (analyzeComplexCFT, createCoordinationComplex); `fastappliedchemistry/ir` (buildCrystalFieldScene)
- `examples/videos/FastAppliedChemistry_01_TachMucNangLuongCFT_buildCrystalFieldScene.tsx`: `fastappliedchemistry` (analyzeComplexCFT, createCoordinationComplex)
- `examples/videos/FastCalc_01_DaoHamTichPhan_computeDerivative.tsx`: `fastcalc` (computeAntiderivative, computeDerivative, computeIntegral, createFunction)
- `examples/videos/FastCalc_02_KhaoSatHamSo_buildVariationModel.tsx`: `fastcalc` (buildVariationModel, computeAsymptotes, createFunction)
- `examples/videos/FastCalc_03_ChuoiFourier_computeFourierSeries.tsx`: `fastcalc` (computeFourierSeries)
- `examples/videos/FastCalc_04_BangBienThienDaThuc_buildVariationModel.tsx`: `fastcalc` (buildVariationModel, createFunction)
- `examples/videos/FastCalc_05_BangBienThienPhanThuc_buildVariationModel.tsx`: `fastcalc` (buildVariationModel, createFunction)
- `examples/videos/FastCalc_06_BangBienThienCanThucLog_VariationTable.tsx`: `fastcalc` (computeDomain)
- `examples/videos/FastCalc_07_BangXetDauTamThuc_buildSignTable.tsx`: `fastcalc` (buildSignTable, createFunction, solveEquation)
- `examples/videos/FastCalc_08_BangXetDauTichThuong_SignTable.tsx`: `fastcalc` (solveEquation)
- `examples/videos/FastCalc_09_BatPhuongTrinhCanThuc_SignTable.tsx`: `fastcalc` (computeDomain)
- `examples/videos/FastCalc_10_TiepTuyenTaiDiem_solveTangentLines.tsx`: `fastcalc` (computeDerivative, createFunction, solveTangentLines)
- `examples/videos/FastCalc_11_TiepTuyenHeSoGoc_solveTangentLines.tsx`: `fastcalc` (computeDerivative, createFunction, solveTangentLines)
- `examples/videos/FastCalc_12_TiepTuyenQuaDiem_solveTangentLines.tsx`: `fastcalc` (computeDerivative, createFunction, solveTangentLines)
- `examples/videos/FastCalc_13_TichPhanXacDinh_computeIntegral.tsx`: `fastcalc` (computeIntegral, createFunction)
- `examples/videos/FastCalc_FastGraph_FastStats_01_ThongKeDoThi_dijkstra.tsx`: `fastcalc` (computeVariationTable, createFunction); `faststats` (createRaw); `fastgraph` (createGraph, dijkstra); `fastgraph/ir` (createSceneBuilder)
- `examples/videos/FastElectromagnetics_01_SongDienTu_buildEmWaveScene.tsx`: `fastelectromagnetics` (analyzeEmWave, createEmWave)
- `examples/videos/FastGeneralChemistry_01_NguyenTuBohr_buildBohrAtomScene.tsx`: `fastgeneralchemistry` (computeElectronConfiguration, locateInPeriodicTable)
- `examples/videos/FastGeo_01_DuongSimson_createTheoremLine.tsx`: `fastgeo` (computeDistance, createLine, createMidpoint, createPoint, createSpecialCircle, createTheoremLine, createTriangle, createTriangleCenter, isCollinear, isConcyclic, isPointOnSegment, projectPointOnLine, rotate, PointEntity)
- `examples/videos/FastGeo_02_DuongEuler_createTheoremLine.tsx`: `fastgeo` (computeDistance, createLine, createMidpoint, createPoint, createSpecialCircle, createTheoremLine, createTriangle, createTriangleCenter, isCollinear, projectPointOnLine)
- `examples/videos/FastGeo_03_DiemMiquel_createMiquelPoint.tsx`: `fastgeo` (createCircleFromPoints, createLine, createMiquelPoint, createPoint, intersectLines, isConcyclic)
- `examples/videos/FastGeo_04_IMO2024_Bai4_isTangent.tsx`: `fastgeo` (computeAngle, computeDistance, computeParallelTangents, createLine, createMidpoint, createPoint, createSpecialCircle, createTriangle, createTriangleCenter, intersectLines, intersectLineCircle, isTangent, projectPointOnLine, CircleEntity)
- `examples/videos/FastGeo_05_IMO2025_Bai2_isTangent.tsx`: `fastgeo` (computeDistance, createCircle, createCircleFromPoints, createLine, createParallelLine, createPoint, createTriangle, createTriangleCenter, intersectCircles, intersectLineCircle, isTangent, projectPointOnLine, CircleEntity)
- `examples/videos/FastGeo_06_HSG_DinhLyCeva_intersectLines.tsx`: `fastgeo` (computeDistance, createLine, createPoint, createTriangle, intersectLines, isCollinear)
- `examples/videos/FastGeo_HSG_01a_DinhLyMenelaus_intersectLines.tsx`: `fastgeo` (computeDistance, createDivideSegment, createLine, createPoint, createTriangle, intersectLines, isCollinear)
- `examples/videos/FastGeo_HSG_01b_DinhLyVanAubel_intersectLines.tsx`: `fastgeo` (computeDistance, createDivideSegment, createLine, createPoint, createTriangle, intersectLines)
- `examples/videos/FastGeo_HSG_01c_DinhLyGergonne_intersectLines.tsx`: `fastgeo` (computeDistance, createDivideSegment, createLine, createPoint, createTriangle, intersectLines)
- `examples/videos/FastGeo_HSG_01d_BoDeHinhThang_intersectLines.tsx`: `fastgeo` (createLine, createMidpoint, createPoint, intersectLines, isCollinear)
- `examples/videos/FastGeo_HSG_01e_DinhLyCarnot_intersectLines.tsx`: `fastgeo` (computeDistance, createLine, createPerpendicularLine, createPoint, createTriangle, intersectLines, projectPointOnLine)
- `examples/videos/FastGeo_HSG_02a_PhuongTichTrucDangPhuong_computeRadicalAxis.tsx`: `fastgeo` (computePower, computeRadicalAxis, createCircle, createLine, createPoint, isPerpendicular)
- `examples/videos/FastGeo_HSG_02b_TamDangPhuong_computeRadicalAxis.tsx`: `fastgeo` (computePower, computeRadicalAxis, computeRadicalCenter, createCircle, createPoint)
- `examples/videos/FastGeo_HSG_02c_DinhLyPtolemy_rotate.tsx`: `fastgeo` (computeDistance, createCircle, createPoint, rotate)
- `examples/videos/FastGeo_HSG_02d_PtolemyMoRong_rotate.tsx`: `fastgeo` (computeDistance, createCircle, createPoint, rotate)
- `examples/videos/FastGeo_HSG_02e_DinhLyCasey_rotate.tsx`: `fastgeo` (computeDistance, createCircle, createPoint, rotate)
- `examples/videos/FastGeo_HSG_02f_BoDeHaruki_rotate.tsx`: `fastgeo` (computeDistance, createCircle, createLine, createPoint, intersectLines, rotate)
- `examples/videos/FastGeo_HSG_03b_DuongTronEuler_createSpecialCircle.tsx`: `fastgeo` (createLine, createMidpoint, createPoint, createSpecialCircle, createTriangle, createTriangleCenter, projectPointOnLine)
- `examples/videos/FastGeo_HSG_03c_DinhLyFeuerbach_createSpecialCircle.tsx`: `fastgeo` (createPoint, createSpecialCircle, createTriangle, isTangent)
- `examples/videos/FastGeo_HSG_03e_DuongThangSteiner_createSpecialCircle.tsx`: `fastgeo` (createLine, createPoint, createSpecialCircle, createTriangle, createTriangleCenter, isCollinear, reflect, rotate)
- `examples/videos/FastGeo_HSG_03g_HeThucEulerOI_createSpecialCircle.tsx`: `fastgeo` (computeDistance, createPoint, createSpecialCircle, createTriangle)
- `examples/videos/FastGeo_HSG_03h_DuongDoiTrungLemoine_createSymmedianFoot.tsx`: `fastgeo` (createPoint, createSymmedianFoot, createTriangle, createTriangleCenter)
- `examples/videos/FastGeo_HSG_03i_SawayamaThebault_createSpecialCircle.tsx`: `fastgeo` (createCircle, createDivideSegment, createLine, createPoint, createSpecialCircle, createTriangle, createTriangleCenter, intersectLines, isCollinear, isTangent)
- `examples/videos/FastGeo_Oly_01a_HangDiemDieuHoa_createPoint.tsx`: `fastgeo` (computeDistance, createMidpoint, createPoint)
- `examples/videos/FastGeo_Oly_01b_TuGiacDieuHoa_intersectLineCircle.tsx`: `fastgeo` (computeDistance, createCircle, createLine, createPerpendicularLine, createPoint, intersectLineCircle, intersectLines, isCollinear)
- `examples/videos/FastGeo_Oly_01c_CucDoiCucLaHire_intersectLineCircle.tsx`: `fastgeo` (computeDistance, createCircle, createLine, createPerpendicularLine, createPoint, intersectLineCircle, intersectLines)
- `examples/videos/FastGeo_Oly_01d_DinhLyBrocard_rotate.tsx`: `fastgeo` (createCircle, createLine, createPoint, createTriangle, createTriangleCenter, intersectLines, rotate)
- `examples/videos/FastGeo_Oly_01e_DinhLyPascal_rotate.tsx`: `fastgeo` (createCircle, createLine, createPoint, intersectLines, isCollinear, rotate)
- `examples/videos/FastGeo_Oly_01f_DinhLyBrianchon_rotate.tsx`: `fastgeo` (createCircle, createLine, createPerpendicularLine, createPoint, intersectLines, isCollinear, rotate)
- `examples/videos/FastGeo_Oly_01g_DinhLyDesargues_intersectLines.tsx`: `fastgeo` (createDivideSegment, createLine, createPoint, createTriangle, intersectLines, isCollinear)
- `examples/videos/FastGeo_Oly_01h_DinhLyPappus_intersectLines.tsx`: `fastgeo` (createLine, createPoint, intersectLines, isCollinear)
- `examples/videos/FastGeo_Oly_02a_DuongThangNewtonGauss_intersectLines.tsx`: `fastgeo` (createLine, createMidpoint, createPoint, intersectLines, isCollinear)
- `examples/videos/FastGeo_Oly_02b_TrucTamTuGiacToanPhan_intersectLines.tsx`: `fastgeo` (createLine, createMidpoint, createPoint, createTriangle, createTriangleCenter, intersectLines, isCollinear, isPerpendicular)
- `examples/videos/FastGeo_Oly_02c_TrucCucOrthopole_createOrthopole.tsx`: `fastgeo` (createLine, createOrthopole, createPerpendicularLine, createPoint, createTriangle, projectPointOnLine)
- `examples/videos/FastGeo_Oly_02d_DinhLyDrozFarny_intersectLines.tsx`: `fastgeo` (createLine, createMidpoint, createPerpendicularLine, createPoint, createTriangle, createTriangleCenter, intersectLines, isCollinear)
- `examples/videos/FastGeo_Oly_02e_DiemHumptyDumpty_isConcyclic.tsx`: `fastgeo` (createCircleFromPoints, createLine, createMidpoint, createPoint, createTriangle, createTriangleCenter, isConcyclic, projectPointOnLine)
- `examples/videos/FastGeo_Oly_03a_PhepNghichDao_invert.tsx`: `fastgeo` (computeDistance, createCircle, createLine, createPoint, invert, isCollinear, rotate, PointEntity)
- `examples/videos/FastGeo_Oly_03b_NghichDaoDoiXung_createSpecialCircle.tsx`: `fastgeo` (computeDistance, createCircle, createLine, createPoint, createSpecialCircle, createTriangle, createTriangleCenter, invert, isCollinear, reflect, PointEntity)
- `examples/videos/FastGeo_Oly_03c_PhepViTuQuay_createCircleFromPoints.tsx`: `fastgeo` (computeDistance, createCircleFromPoints, createLine, createPoint, homothety, intersectCircles, intersectLines, rotate)
- `examples/videos/FastGeo_Oly_03d_MongeDAlembert_createSimilarityCenter.tsx`: `fastgeo` (createCircle, createLine, createPoint, createSimilarityCenter, isCollinear)
- `examples/videos/FastGeo_Oly_03e_BoDeArchimedes_rotate.tsx`: `fastgeo` (computeDistance, createCircle, createPoint, isCollinear, isTangent, rotate)
- `examples/videos/FastGeo_Oly_03f_DuongTronMixtilinear_createSpecialCircle.tsx`: `fastgeo` (createLine, createMidpoint, createPoint, createSpecialCircle, createTriangle, createTriangleCenter, isTangent, projectPointOnLine)
- `examples/videos/FastGeo_Oly_03g_DinhLyConBuom_rotate.tsx`: `fastgeo` (computeDistance, createCircle, createLine, createMidpoint, createPoint, intersectLineCircle, intersectLines, rotate)
- `examples/videos/FastGeo_Oly_03h_DinhLyJacobi_rotate.tsx`: `fastgeo` (createLine, createPoint, createTriangle, intersectLines, isCollinear, rotate)
- `examples/videos/FastGeo_Oly_03i_DinhLyNapoleon_rotate.tsx`: `fastgeo` (computeDistance, createPoint, createTriangle, createTriangleCenter, rotate)
- `examples/videos/FastGeo_Oly_03j_DinhLyMorley_rotate.tsx`: `fastgeo` (computeAngle, computeDistance, createLine, createPoint, createTriangle, intersectLines, rotate)
- `examples/videos/FastGeo_Oly_03k_MannheimSondat_intersectLines.tsx`: `fastgeo` (createLine, createPoint, createTriangle, createTriangleCenter, intersectLines, isCollinear, isPerpendicular, projectPointOnLine)
- `examples/videos/FastGeo_THCS_01_TamGiacTuGiac_createTriangle.tsx`: `fastgeo` (computeAngle, computeDistance, createPoint, createTriangle)
- `examples/videos/FastGeo_THCS_01a_TongBaGocTamGiac_createTriangle.tsx`: `fastgeo` (computeAngle, createParallelLine, createPoint, createTriangle, createLine)
- `examples/videos/FastGeo_THCS_01b_DinhLyThales_createTriangle.tsx`: `fastgeo` (computeDistance, createDivideSegment, createLine, createPoint, createTriangle, isParallel)
- `examples/videos/FastGeo_THCS_01c_BonDuongDongQuy_createSpecialCircle.tsx`: `fastgeo` (createLine, createMidpoint, createPoint, createSpecialCircle, createTriangle, createTriangleCenter, projectPointOnLine)
- `examples/videos/FastGeo_THCS_01d_BatDangThucTamGiac_rotate.tsx`: `fastgeo` (computeDistance, createCircle, createPoint, createTriangle, rotate)
- `examples/videos/FastGeo_THCS_01e_TamGiacDongDang_homothety.tsx`: `fastgeo` (computeDistance, computePolygonArea, createPoint, createTriangle, homothety)
- `examples/videos/FastGeo_THCS_01f_HeThucLuongTamGiacVuong_createTriangle.tsx`: `fastgeo` (computeDistance, createLine, createPoint, createTriangle, projectPointOnLine)
- `examples/videos/FastGeo_THCS_01g_DuongTrungBinh_createLine.tsx`: `fastgeo` (computeDistance, createLine, createMidpoint, createPoint, isParallel)
- `examples/videos/FastGeo_THCS_01h_DuongPhanGiac_intersectLines.tsx`: `fastgeo` (computeAngle, computeDistance, createAngleBisectorFoot, createLine, createPerpendicularLine, createPoint, createTriangle, intersectLines)
- `examples/videos/FastGeo_THCS_02_DuongTron_rotate.tsx`: `fastgeo` (computeAngle, createCircle, createPoint, reflect, rotate)
- `examples/videos/FastGeo_THCS_02a_DuongKinhDayCung_intersectLineCircle.tsx`: `fastgeo` (computeDistance, createCircle, createLine, createPoint, intersectLineCircle, projectPointOnLine)
- `examples/videos/FastGeo_THCS_02b_GocTiepTuyenDayCung_rotate.tsx`: `fastgeo` (computeAngle, createCircle, createPoint, rotate)
- `examples/videos/FastGeo_THCS_02c_GocTrongNgoaiDuongTron_rotate.tsx`: `fastgeo` (computeAngle, createCircle, createLine, createPoint, intersectLines, rotate)
- `examples/videos/FastGeo_THCS_02d_HaiTiepTuyenCatNhau_intersectLines.tsx`: `fastgeo` (computeAngle, computeDistance, createCircle, createLine, createPerpendicularLine, createPoint, intersectLines)
- `examples/videos/FastGeo_THCS_02e_TuGiacNoiTiep_rotate.tsx`: `fastgeo` (computeAngle, createCircle, createPoint, rotate)
- `examples/videos/FastGeo_THCS_02f_CatTuyenTiepTuyen_rotate.tsx`: `fastgeo` (computeDistance, createCircle, createLine, createPerpendicularLine, createPoint, intersectLineCircle, intersectLines, rotate)
- `examples/videos/FastGeo_THPT_01a_DinhLyCosin_rotate.tsx`: `fastgeo` (computeAngle, computeDistance, createPoint, createTriangle, rotate)
- `examples/videos/FastGeo_THPT_01b_DinhLySin_createSpecialCircle.tsx`: `fastgeo` (computeAngle, computeDistance, createPoint, createSpecialCircle, createTriangle)
- `examples/videos/FastGeo_THPT_01c_DuongTrungTuyen_createTriangle.tsx`: `fastgeo` (computeDistance, createMidpoint, createPoint, createTriangle)
- `examples/videos/FastGeo_THPT_01d_DienTichHeron_createSpecialCircle.tsx`: `fastgeo` (computeAngle, computeDistance, computePolygonArea, createPoint, createSpecialCircle, createTriangle)
- `examples/videos/FastGeo_THPT_02a_QuyTacTrongTamVector_createTriangleCenter.tsx`: `fastgeo` (createPoint, createTriangle, createTriangleCenter, createVector)
- `examples/videos/FastGeo_THPT_02b_HeThucEulerVector_createSpecialCircle.tsx`: `fastgeo` (createPoint, createSpecialCircle, createTriangle, createTriangleCenter, createVector)
- `examples/videos/FastGeo_THPT_02c_DinhLyLeibniz_createTriangleCenter.tsx`: `fastgeo` (computeDistance, createPoint, createTriangle, createTriangleCenter)
- `examples/videos/FastGeo_THPT_02d_TichVoHuongChieuVuongGoc_createLine.tsx`: `fastgeo` (computeAngle, computeDotProduct, createLine, createPoint, createVector, projectPointOnLine)
- `examples/videos/FastGeo_THPT_02e_PhepBienHinhPhang_homothety.tsx`: `fastgeo` (createPoint, createTriangle, createVector, homothety, reflect, rotate, translate)
- `examples/videos/FastGeo_THPT_02f_BaDuongConic_createConic.tsx`: `fastgeo` (computeConicFoci, computeFocalRadii, computeLocusSamples, createConic, createPoint)
- `examples/videos/FastGeo_THPT_03a_GiaoTuyenSongSong_createVector.tsx`: `fastgeo` (createPoint, createVector, computeCrossProduct, PointEntity)
- `examples/videos/FastGeo_THPT_03b_BaMatPhangCatNhau_createLine3D.tsx`: `fastgeo` (createPoint, createLine3D, computeDistance, PointEntity)
- `examples/videos/FastGeo_THPT_03c_ThalesKhongGian_createPoint.tsx`: `fastgeo` (computeDistance, createDivideSegment, createPoint, PointEntity)
- `examples/videos/FastGeo_THPT_03d_BaDuongVuongGoc_createPoint.tsx`: `fastgeo` (computeDotProduct, createPoint, createVector, PointEntity)
- `examples/videos/FastGeo_THPT_03e_TiSoTheTich_createPoint.tsx`: `fastgeo` (computeTetrahedronVolume, createDivideSegment, createPoint, PointEntity)
- `examples/videos/FastGeo_THPT_03f_GiaiTichOxyz_createPoint.tsx`: `fastgeo` (computeCrossProduct, computeTetrahedronVolume, computeTripleProduct, createPoint, createVector, PointEntity)
- `examples/videos/FastGeo_Vertical_01_PythagoreShorts_createTriangle.tsx`: `fastgeo` (computeDistance, createPoint, createTriangle)
- `examples/videos/FastInorganicChemistry_01_PhucChatBatDien_buildComplexGeometryScene.tsx`: `fastinorganicchemistry` (createCoordinationComplex)
- `examples/videos/FastMechanicDynamics_01_NemXien_buildProjectileScene.tsx`: `fastmechanicdynamics` (solveProjectileMotion)
- `examples/videos/FastNuclearQuantum_01_QuangDienBohr_buildBohrEnergyScene.tsx`: `fastnuclearquantum` (METAL_WORK_FUNCTIONS, computeBohrState, computePhotoelectricEffect, computeSpectralTransition, createAtomBohr, createPhotocell, createPhoton)
- `examples/videos/FastOrganicChemistry_01_PhanTuHuuCo_buildMoleculeScene.tsx`: `fastorganicchemistry` (createPresetMolecule)
- `examples/videos/FastStats_01_XacSuatThongKe_statSummary.tsx`: `faststats` (createRaw)
- `examples/videos/FastStats_02_KiemDinhGiaThuyet_statHypothesisTest.tsx`: `faststats` (formatSymbolicSteps, statContinuousDist, statHypothesisTest)
- `examples/videos/FastStats_03_PhanPhoiDongThoi_statJointRV.tsx`: `faststats` (createRaw, statEmpiricalProb, statJointRV, statOutliers, statProbBound)
- `examples/videos/FastThermodynamics_01_ChuTrinhCarnot_buildPVDiagramScene.tsx`: `fastthermodynamics` (createCarnotCycle)
- `src/lib/compute/engines/chemistry.ts`: `fastgeo/types` (SceneIR); `fastgeneralchemistry` (computeElectronConfiguration); `fastgeneralchemistry/ir` (buildBohrAtomScene); `fastinorganicchemistry` (createCoordinationComplex); `fastinorganicchemistry/ir` (buildComplexGeometryScene); `fastorganicchemistry` (createPresetMolecule); `fastorganicchemistry/ir` (buildMoleculeScene); `fastappliedchemistry` (analyzeComplexCFT, createCoordinationComplex); `fastappliedchemistry/ir` (buildCrystalFieldScene)
- `src/lib/compute/engines/math/fastcalc.ts`: `fastcalc` (AsymptotesResult, FourierSeriesResult, InfiniteSeriesResult, LinearFeasibleRegionResult, OdeResult, Table, VariationModel, VariationTableResult)
- `src/lib/compute/engines/math/fastgeo.ts`: `fastgeo/types` (Point2D)
- `src/lib/compute/engines/math/fastgraph.ts`: `fastgeo/types` (SceneIR); `fastgraph` (createGraph, dijkstra); `fastgraph/ir` (buildScene)
- `src/lib/compute/engines/math/faststats.ts`: `faststats` (statOutliers, statSummary, statRegression, BivariateDataset, ChiSquareResult, CombinatoricsResult, ContingencyDataset, ContinuousDistKind, ContinuousDistResult, EmpiricalProbResult, GrowthResult, JointRVResult, MarkovChainResult, MonteCarloResult, OutliersResult, ProbBoundResult, RawDataset, StatSummaryResult, SymbolicStepsResult); `faststats/ir` (buildScene, BuildSceneInput); `fastgeo/types` (SceneIR)
- `src/lib/compute/engines/physics.ts`: `fastgeo/types` (SceneIR); `fastmechanicdynamics` (solveProjectileMotion); `fastmechanicdynamics/ir` (buildProjectileScene); `fastthermodynamics` (createCarnotCycle); `fastthermodynamics/ir` (buildPVDiagramScene); `fastelectromagnetics` (analyzeEmWave, createEmWave); `fastelectromagnetics/ir` (buildEmWaveScene); `fastnuclearquantum/ir` (buildBohrEnergyScene)
- `src/lib/compute/views/fast-scene-view.tsx`: `fastcalc/types` (SceneIR)
- `src/lib/domains/charts/faststats/StatContinuousDistExplorer.tsx`: `faststats` (statContinuousDist, ContinuousDistKind)
- `tests/app/showcase/classification.test.ts`: `fastcalc` (*); `fastgeo` (*); `fastgraph` (*); `faststats` (*)
- `tests/lib/compute/jsCompute.test.tsx`: `fastcalc` (buildVariationModel, computeAsymptotes, computeDomain, computeFourierSeries, computeInfiniteSeries, computeLinearFeasibleRegion, computeVariationTable, createFunction, solveOde); `fastgeo` (createPoint, createTriangle); `fastgeo/ir` (buildScene); `fastgraph` (createGraph, dijkstra); `faststats` (createBivariate, createRaw)
- `tests/lib/domains/domainVisuals.test.tsx`: `fastcalc` (buildVariationModel, createFunction); `faststats` (createBivariate, createRaw)
- `tests/lib/geoBounds.test.tsx`: `fastgeo` (createPoint, createSpecialCircle, createTriangle)
- `tests/lib/mathBounds.test.tsx`: `fastcalc` (computeAsymptotes, createFunction)
- `tests/lib/variationTableAudit.test.tsx`: `fastcalc` (buildVariationModel, createFunction)

### `js-interface-packages/slidekit-studio`

- `examples/decks/cau-tao-nguyen-tu-bohr/cau-tao-nguyen-tu-bohr.compute.ts`: `fastgeneralchemistry` (computeElectronConfiguration, locateInPeriodicTable); `fastgeneralchemistry/ir` (buildBohrAtomScene); `fastgeneralchemistry/svg` (renderSvg)
- `examples/decks/chu-trinh-carnot/chu-trinh-carnot.compute.ts`: `fastthermodynamics` (createCarnotCycle, solveThermoCycle); `fastthermodynamics/ir` (buildPVDiagramScene); `fastthermodynamics/svg` (renderSvg)
- `examples/decks/chuan-do-va-pin-dien-hoa/chuan-do-va-pin-dien-hoa.compute.ts`: `fastappliedchemistry` (analyzeComplexCFT, createCoordinationComplex); `fastappliedchemistry/ir` (buildCrystalFieldScene); `fastappliedchemistry/svg` (renderSvg)
- `examples/decks/este-etyl-axetat/este-etyl-axetat.compute.ts`: `fastorganicchemistry` (createPresetMolecule); `fastorganicchemistry/ir` (buildMoleculeScene); `fastorganicchemistry/svg` (renderSvg)
- `examples/decks/imo-2025-p2/imo-2025-p2.compute.ts`: `fastgeo` (createCircle, createCircleFromPoints, createLine, createParallelLine, createPoint, createTriangle, createTriangleCenter, intersectCircles, intersectLineCircle, isTangent); `fastgeo/ir` (createSceneBuilder, shapeLayer); `fastgeo/svg` (renderSvg)
- `examples/decks/nem-xien-co-hoc/nem-xien-co-hoc.compute.ts`: `fastmechanicdynamics` (solveProjectileMotion); `fastmechanicdynamics/ir` (buildProjectileScene); `fastmechanicdynamics/svg` (renderSvg)
- `examples/decks/phuc-chat-bat-dien/phuc-chat-bat-dien.compute.ts`: `fastinorganicchemistry` (analyzeCoordinationComplex, createCoordinationComplex); `fastinorganicchemistry/ir` (buildComplexGeometryScene); `fastinorganicchemistry/svg` (renderSvg)
- `examples/decks/quang-dien-bohr/quang-dien-bohr.compute.ts`: `fastnuclearquantum` (METAL_WORK_FUNCTIONS, computeBohrState, computePhotoelectricEffect, computeSpectralTransition, createAtomBohr, createPhotocell, createPhoton); `fastnuclearquantum/ir` (buildBohrEnergyScene); `fastnuclearquantum/svg` (renderSvg)
- `examples/decks/song-dien-tu/song-dien-tu.compute.ts`: `fastelectromagnetics` (analyzeEmWave, createEmWave); `fastelectromagnetics/ir` (buildEmWaveScene); `fastelectromagnetics/svg` (renderSvg)
- `examples/decks/tich-phan-gauss/tich-phan-gauss.compute.ts`: `fastcalc` (computeIntegral, computeValueTable, createFunction); `faststats` (createRaw, statMean)
- `examples/fast-compute-showcase/fast-compute-showcase.compute.ts`: `fastcalc` (buildVariationModel); `fastcalc/ir` (createSceneBuilder); `fastcalc/svg` (renderSvg); `fastgeo` (createPoint, createTriangle, createTriangleCenter); `fastgeo/ir` (createSceneBuilder); `fastgeo/svg` (renderSvg); `fastgraph` (createGraph, dijkstra); `fastgraph/ir` (buildScene); `fastgraph/svg` (renderSvg); `faststats` (createRaw, statMean, statMedian, statStdDev); `faststats/ir` (createSceneBuilder); `faststats/svg` (renderSvg); `fastmechanicdynamics` (solveProjectileMotion); `fastmechanicdynamics/ir` (buildProjectileScene); `fastmechanicdynamics/svg` (renderSvg); `fastthermodynamics` (createCarnotCycle, solveThermoCycle); `fastthermodynamics/ir` (buildPVDiagramScene); `fastthermodynamics/svg` (renderSvg); `fastelectromagnetics` (analyzeEmWave, createEmWave); `fastelectromagnetics/ir` (buildEmWaveScene); `fastelectromagnetics/svg` (renderSvg); `fastnuclearquantum` (computeBohrState, createAtomBohr); `fastnuclearquantum/ir` (buildBohrEnergyScene); `fastnuclearquantum/svg` (renderSvg); `fastgeneralchemistry` (computeElectronConfiguration); `fastgeneralchemistry/ir` (buildBohrAtomScene); `fastgeneralchemistry/svg` (renderSvg); `fastinorganicchemistry` (analyzeCoordinationComplex, createCoordinationComplex); `fastinorganicchemistry/ir` (buildComplexGeometryScene); `fastinorganicchemistry/svg` (renderSvg); `fastorganicchemistry` (createPresetMolecule); `fastorganicchemistry/ir` (buildMoleculeScene); `fastorganicchemistry/svg` (renderSvg); `fastappliedchemistry` (analyzeComplexCFT, createCoordinationComplex); `fastappliedchemistry/ir` (buildCrystalFieldScene); `fastappliedchemistry/svg` (renderSvg)
- `src/lib/compute/engines/chemistry.ts`: `fastcalc/types` (SceneIR); `fastgeneralchemistry` (computeElectronConfiguration); `fastgeneralchemistry/ir` (buildBohrAtomScene); `fastgeneralchemistry/svg` (renderSvg); `fastinorganicchemistry` (analyzeCoordinationComplex, createCoordinationComplex); `fastinorganicchemistry/ir` (buildComplexGeometryScene); `fastinorganicchemistry/svg` (renderSvg); `fastorganicchemistry` (createPresetMolecule); `fastorganicchemistry/ir` (buildMoleculeScene); `fastorganicchemistry/svg` (renderSvg); `fastappliedchemistry` (analyzeComplexCFT, createCoordinationComplex); `fastappliedchemistry/ir` (buildCrystalFieldScene); `fastappliedchemistry/svg` (renderSvg)
- `src/lib/compute/engines/math.ts`: `fastcalc` (computeDomain, computeIntegral, computeValueTable, createFunction); `fastcalc/ir` (createSceneBuilder); `fastcalc/types` (Point2D, SceneIR); `fastcalc/svg` (renderSvg); `fastgeo` (createCircleFromPoints, createLine, createPoint, createTriangle, createTriangleCenter); `fastgeo/ir` (createProjector3D, createSceneBuilder, fitViewport, project3D, shapeLayer); `fastgeo/svg` (renderSvg); `fastgraph` (createGraph, dijkstra); `fastgraph/ir` (buildScene); `fastgraph/svg` (renderSvg); `faststats` (createCategorical, createRaw, statMean, statMedian, statStdDev); `faststats/ir` (axesLayer, buildScene, chartLayer, fitViewport); `faststats/svg` (renderSvg)
- `src/lib/compute/engines/physics.ts`: `fastcalc/types` (SceneIR); `fastmechanicdynamics` (solveProjectileMotion); `fastmechanicdynamics/ir` (buildProjectileScene); `fastmechanicdynamics/svg` (renderSvg); `fastthermodynamics` (createCarnotCycle, solveThermoCycle); `fastthermodynamics/ir` (buildPVDiagramScene); `fastthermodynamics/svg` (renderSvg); `fastelectromagnetics` (analyzeEmWave, createEmWave); `fastelectromagnetics/ir` (buildEmWaveScene); `fastelectromagnetics/svg` (renderSvg); `fastnuclearquantum` (METAL_WORK_FUNCTIONS, computeBohrState, computePhotoelectricEffect, computeSpectralTransition, createAtomBohr, createPhotocell, createPhoton); `fastnuclearquantum/ir` (buildBohrEnergyScene); `fastnuclearquantum/svg` (renderSvg)
- `src/lib/compute/runtime/scene-helpers.ts`: `fastcalc/ir` (getSceneLatexLabels); `fastcalc/types` (LatexLabel, SceneIR); `faststats/types` (Table)
- `src/lib/compute/theme/theme-mapper.ts`: `fastcalc/themes` (getTheme, THEME_IDS)
- `src/lib/compute/views/fast-scene-view.tsx`: `fastcalc/types` (SceneIR)
- `src/lib/compute/views/fast-table-view.tsx`: `faststats/types` (Table)
- `tests/lib/compute/compute-adapters.test.ts`: `fastcalc/ir` (createSceneBuilder, hitTestScene, toViewportPoint); `fastcalc/canvas` (renderCanvas)

### `js-interface-packages/mdx-book-studio`

- `examples/fast-compute-showcase/ch-01-fast-compute/fast-figures-demo/bohr-atom-mg.fig.ts`: `fastgeneralchemistry/ir` (buildBohrAtomScene)
- `examples/fast-compute-showcase/ch-01-fast-compute/fast-figures-demo/bohr-energy.fig.ts`: `fastnuclearquantum/ir` (buildBohrEnergyScene)
- `examples/fast-compute-showcase/ch-01-fast-compute/fast-figures-demo/bohr-mg-domain.fig.ts`: `fastgeneralchemistry` (computeElectronConfiguration)
- `examples/fast-compute-showcase/ch-01-fast-compute/fast-figures-demo/carnot-cycle.fig.ts`: `fastthermodynamics` (createCarnotCycle); `fastthermodynamics/ir` (buildPVDiagramScene)
- `examples/fast-compute-showcase/ch-01-fast-compute/fast-figures-demo/complex-geometry.fig.ts`: `fastinorganicchemistry` (createCoordinationComplex); `fastinorganicchemistry/ir` (buildComplexGeometryScene)
- `examples/fast-compute-showcase/ch-01-fast-compute/fast-figures-demo/crystal-field.fig.ts`: `fastappliedchemistry` (analyzeComplexCFT, createCoordinationComplex); `fastappliedchemistry/ir` (buildCrystalFieldScene)
- `examples/fast-compute-showcase/ch-01-fast-compute/fast-figures-demo/em-wave.fig.ts`: `fastelectromagnetics` (analyzeEmWave, createEmWave); `fastelectromagnetics/ir` (buildEmWaveScene)
- `examples/fast-compute-showcase/ch-01-fast-compute/fast-figures-demo/ethyl-acetate.fig.ts`: `fastorganicchemistry` (createPresetMolecule); `fastorganicchemistry/ir` (buildMoleculeScene)
- `examples/fast-compute-showcase/ch-01-fast-compute/fast-figures-demo/euler-triangle.fig.ts`: `fastgeo` (createCircleFromPoints, createLine, createPoint, createTriangle, createTriangleCenter); `fastgeo/ir` (createSceneBuilder, shapeLayer)
- `examples/fast-compute-showcase/ch-01-fast-compute/fast-figures-demo/integral-area.fig.ts`: `fastcalc` (computeIntegral, computeValueTable, createFunction); `fastcalc/ir` (createSceneBuilder)
- `examples/fast-compute-showcase/ch-01-fast-compute/fast-figures-demo/projectile-motion.fig.ts`: `fastmechanicdynamics` (solveProjectileMotion); `fastmechanicdynamics/ir` (buildProjectileScene)
- `examples/fast-compute-showcase/ch-01-fast-compute/fast-figures-demo/score-distribution.fig.ts`: `faststats` (createCategorical); `faststats/ir` (axesLayer, buildScene, chartLayer, fitViewport)
- `examples/fast-compute-showcase/ch-01-fast-compute/fast-figures-demo/shortest-path.fig.ts`: `fastgraph` (createGraph); `fastgraph/ir` (buildScene)
- `tests/fast-scene-view.test.tsx`: `fastcalc/ir` (createSceneBuilder); `fastmechanicdynamics` (solveProjectileMotion); `fastmechanicdynamics/ir` (buildProjectileScene); `fastthermodynamics` (createCarnotCycle); `fastthermodynamics/ir` (buildPVDiagramScene); `fastelectromagnetics` (analyzeEmWave, createEmWave); `fastelectromagnetics/ir` (buildEmWaveScene); `fastnuclearquantum/ir` (buildBohrEnergyScene)

### `js-interface-packages/scene-renderer`

- `src/UnifiedSceneView.tsx`: `fastcalc/types` (HitTestResult, ScenePrimitive)
- `src/error-box.tsx`: `fastcalc/errors` (isFastCalcError)
- `src/hit-test.ts`: `fastcalc/types` (ScenePrimitive)
- `src/theme-bridge.ts`: `fastcalc/themes` (THEME_IDS, contrastRatio, getTheme)
- `src/types.ts`: `fastcalc/types` (HitTestResult, LatexLabel, Point2D, SceneIR, ThemeId, ThemeSpec, Viewport)
- `tests/scene-renderer.test.ts`: `fastcalc/ir` (createSceneBuilder)
