# Changelog — faststats

## Chưa phát hành

### Thay đổi phá vỡ tương thích

- Tứ phân vị của mẫu số liệu (`raw`, `freq`, `series`, `bivariate`, `categorical`) tính theo trung vị của hai nửa như sách giáo khoa, cỡ mẫu lẻ thì trung vị không thuộc nửa nào; trước đây là nội suy tuyến tính. Áp dụng cho `q1`, `q3`, `iqr` của `statSummary`, `statIQR`, hàng rào và ngoại lai của `statOutliers`, biểu đồ hộp của `faststats/ir`.
- `statOutliers` với mẫu ghép nhóm (`grouped`) và biến ngẫu nhiên (`rv`) dựng hàng rào trên cùng Q1, Q3 với `statSummary` (công thức ghép nhóm, phân vị của phân phối); trước đây nội suy trên giá trị đại diện.
- `statQuantile` là phân vị tổng quát và không đổi: `statQuantile(ds, 0.25)` có thể khác `statSummary(ds).q1`.
