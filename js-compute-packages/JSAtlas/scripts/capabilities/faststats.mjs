export default {
  supported: [
    {
      id: 'stats-desc',
      title: 'Thống kê mô tả & Dữ liệu ghép nhóm',
      summary: 'Trung bình, trung vị, mốt, tứ phân vị, phương sai, độ lệch chuẩn Welford, bảng tần số.',
      apiIds: ['faststats-createraw', 'faststats-statmean', 'faststats-statsdsample', 'faststats-buildscene'],
      outputs: ['number', 'table', 'svg', 'scene-ir'],
    },
    {
      id: 'stats-infer',
      title: 'Xác suất, Phân phối, Hồi quy & Kiểm định',
      summary: 'Tổ hợp, Bayes, cây xác suất, phân phối chuẩn/Nhị thức/Poisson, hồi quy tuyến tính/đa thức, kiểm định Z/t/Chi2/ANOVA.',
      apiIds: ['faststats-exportforplotengine', 'faststats-exportdelimited'],
      outputs: ['number', 'table', 'svg', 'scene-ir'],
    },
  ],
  constraints: [
    'Hồi quy đa biến và ANOVA thiết kế cho dữ liệu bảng số liệu dạy học/nghiên cứu vừa.',
  ],
  gaps: [
    'Chưa hỗ trợ chuỗi thời gian chuyên sâu (ARIMA/SARIMAX) hay mô hình học máy phi tuyến.',
  ],
  roadmap: [
    'Bổ sung đầy đủ ví dụ SVG cho Histogram, BoxPlot, Scatter Regression và phân phối chuẩn.',
  ],
};
