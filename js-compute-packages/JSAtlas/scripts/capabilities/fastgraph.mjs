export default {
  supported: [
    {
      id: 'graph-paths',
      title: 'Đồ thị & Thuật toán Đường đi / Cây khung',
      summary: 'BFS, DFS, Dijkstra, Floyd-Warshall, Kruskal/Prim MST, luồng cực đại & cặp ghép.',
      apiIds: ['fastgraph-creategraph', 'fastgraph-dijkstra', 'fastgraph-floydwarshall', 'fastgraph-buildscene'],
      outputs: ['number', 'table', 'svg', 'scene-ir'],
    },
    {
      id: 'graph-discrete',
      title: 'Chu trình Euler/Hamilton, Tô màu & Đồ thị phẳng',
      summary: 'Kiểm tra tính liên thông, bậc đỉnh, tô màu đồ thị, đồ thị phân đôi và sinh đề thi.',
      apiIds: ['fastgraph-colorgraph', 'fastgraph-solveeuler', 'fastgraph-solvehamilton', 'fastgraph-renderdegreetable'],
      outputs: ['number', 'table', 'svg', 'scene-ir'],
    },
  ],
  constraints: [
    'Tối ưu cho đồ thị học thuật quy mô vừa (<= 500 đỉnh) với bố cục lực/vòng tròn xác định.',
  ],
  gaps: [
    'Chưa hỗ trợ đồ thị lớn (large-scale network > 10.000 nút) hoặc bố cục Force-directed bất đồng bộ.',
  ],
  roadmap: [
    'Tăng cường ví dụ minh họa từng bước thuật toán (trace table + highlight cạnh đường đi ngắn nhất trên SceneIR).',
  ],
};
