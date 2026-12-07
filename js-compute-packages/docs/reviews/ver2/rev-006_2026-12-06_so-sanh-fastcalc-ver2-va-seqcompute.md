# Đối chiếu Lệnh Tính toán: `fastcalc-ver-2` vs `SeqCompute` (`fastseq.sty`)

- **Ngày lập:** 2026-12-06
- **Phạm vi:** Chỉ đối chiếu các **lệnh tính toán Dãy số & Tài chính** (Nhóm 2, 3, 4 và Phần I trong `SeqCompute`), bỏ qua macro cấu hình TeX, payload traversal, in bảng/đề thi và vẽ TikZ.

---

## 1. Bảng Đối chiếu Trực tiếp (Phần Dãy số & Tài chính)

| Chuyên đề / Bài toán | Lệnh `SeqCompute` | Trạng thái ở `fastcalc-ver-2` | Chi tiết trong `fastcalc-ver-2` & Khoảng trống |
| :--- | :--- | :---: | :--- |
| **Dãy số tổng quát $u_n = f(n)$** | `\SeqFormula` | ✅ | `createSequence` + `computeSequenceAnalysis` (tăng/giảm, bị chặn, tính số hạng & tổng riêng `BigRat`). |
| **Dãy truy hồi tuyến tính & phi tuyến** | `\SeqRecurrence` | ✅ | `createSequence` (`SequenceRecurrenceSpec`, truy hồi bậc $k$, giải PT đặc trưng tuyến tính & công thức kín căn thức Binet). |
| **Cấp số cộng (CSC)** | `\SeqAP` | ✅ | `computeProgression` (`type: 'arithmetic'`) giải thuận, ngược từ `given`, và chèn $k$ số hạng (`insertBetween`). |
| **Cấp số nhân (CSN) & tổng vô hạn** | `\SeqGP` | ✅ | `computeProgression` (`type: 'geometric'`) xử lý $\pm q$, tổng vô hạn, chèn $k$ số (`insertBetween`) và bóng nảy (`bouncing`). |
| **Giới hạn dãy số & mốc $N_0(\varepsilon)$** | `\SeqLimit` | ✅ | `computeSequenceLimit` giải 6+ dạng giới hạn dãy kèm tùy chọn `epsilon` trả về mốc hội tụ `convergenceIndex` $N_0(\varepsilon)$. |
| **Sai phân hữu hạn & đa thức Newton** | `\SeqDiff` | ✅ | `computeFiniteDifferences` lập bảng sai phân bậc $k$ ($\Delta^k u_i$), phát hiện bậc đa thức và dựng đa thức nội suy Newton. |
| **Kiểm tra CSC/CSN & tìm tham số $m$** | `\SeqCheck` | ✅ | `checkProgression` kiểm chứng CSC/CSN cho dãy số và giải tìm tham số $m$ cho 3 biểu thức chứa tham số. |
| **Biến đổi dãy số** | `\SeqTransform` | ✅ | `transformSequence` (`even`, `odd`, `shift`, `add`, `mul`, `map`) trả về `SequenceEntity` bất biến mới. |
| **Đổi số thập phân vô hạn tuần hoàn** | `\SeqRepeatDecimal` | ✅ | `convertRepeatingDecimal` quy đổi `'0.(36)'` $\to$ phân số tối giản `BigRat` (`4/11`). |
| **Tổng hữu hạn chính xác (đóng)** | `\SeqSum` | ✅ | `computeSequenceSum` hỗ trợ Faulhaber ($\sum k^p, p=0..5$), tổng tích CSC $\times$ CSN (`agp`), và `telescoping` chính xác `BigRat`. |
| **Giải ngược tìm chỉ số $n$** | `\SeqFindIndex` | ✅ | `findSequenceIndex` tìm chỉ số $n$ nhỏ nhất thỏa điều kiện trên `term` hoặc `sum`. |
| **Chứng minh quy nạp toán học** | `\SeqInduction` | ✅ | `verifyInduction` kiểm chứng quy nạp (`sum`, `div`, `ineq`, `strong`). |
| **Lãi đơn & lãi kép** | `\FinSimple`, `\FinCompound` | ✅ | `computeSimpleInterest`, `computeCompoundInterest` (rời rạc/liên tục $Pe^{rt}$, EAR, sức mua lạm phát & giải ngược $P, r, t$). |
| **Gửi tiết kiệm định kỳ** | `\FinSavings` | ✅ | `computeSavingsPlan` (đầu kỳ `begin` / cuối kỳ `end`, giải ngược `deposit` hoặc `periods`). |
| **Vay trả nợ & lịch trả nợ** | `\FinLoan` | ✅ | `computeLoanSchedule` (`equal-payment` / `equal-principal`, kỳ cuối `endingBalance === 0`). |
| **Quỹ rút tiền định kỳ (Annuity) & NPV** | `\FinAnnuity` | ✅ | `computeAnnuity` (số dư cuối kỳ, số kỳ tối đa cạn quỹ `maxPeriods`, mức rút tối đa & `npv`). |
| **So sánh 2 phương án tài chính** | `\FinCompare` | ✅ | `compareFinancialPlans` (đối chiếu tổng lãi, số dư cuối kỳ, tổng thanh toán & `betterPlan`). |

---

## 2. Tổng kết Ngắn gọn

- **Đã hoàn thành 100% cả hai nửa — Dãy số & Toán Tài chính (✅):** Toàn bộ 12 chuyên đề Dãy số và toàn bộ 6 nhóm lệnh Toán Tài chính của `SeqCompute` đều đã có mặt đầy đủ trong `fastcalc-ver-2`.
