# Danh mục Các Đối tượng Thông dụng trong Lý thuyết Đồ thị (THCS → THPT → HSG → Olympiad) — Đối chiếu `fastgraph` v2.0.0

> **Phạm vi đối chiếu:** Mã nguồn `FastGraph-Atlas/packages/fastgraph` (`v2.0.0`, 80 public runtime symbols theo `docs/reference/api-surface.json`).
> **Bản chất engine hiện tại:** Pure functional, immutable `GraphEntity`, hỗ trợ **Exact Rational Arithmetic (`BigRatMath`, `computeDeterminant`)** và **Discrete Geometry / Scene IR (`SvgDriver`, `CanvasDriver`)**. Bao phủ rất tốt nền tảng đồ thị THCS–THPT, một số bài toán tổ hợp/thuật toán HSG–Olympiad chọn lọc (Prüfer, Tournament/Landau, Degree Sequence Havel–Hakimi, Max-Flow/Min-Cut, Bipartite Matching, Graph Coloring exact/DSATUR, Laplacian & Kirchhoff spanning tree count, Turán extremal bound), nhưng **chưa có** nhóm thuật toán phân rã cấu trúc đồ thị (SCC, khớp/cầu, Topo/DAG, 2-SAT), cây nâng cao (LCA, HLD, Centroid, Link-Cut) và ghép cặp tổng quát/chi phí cực tiểu.

---

## Quy ước trạng thái

| Ký hiệu | Ý nghĩa | Tiêu chí đánh giá |
| :---: | :--- | :--- |
| ✅ | **Đã có đầy đủ** | Có API public trong `fastgraph`, xử lý trực tiếp và đầy đủ cho đối tượng/bài toán chuẩn. |
| 🟡 | **Có một phần / Giới hạn** | Có gián tiếp qua thuộc tính/hàm khác, chỉ hỗ trợ một trường hợp hẹp, hoặc mới chỉ tính cận/kiểm tra mà chưa sinh/giải đầy đủ. |
| ❌ | **Chưa có** | Thư viện chưa có kiểu dữ liệu, thuật toán hoặc API tương ứng. |

---

## Tóm tắt mức độ bao phủ theo cấp độ

| Cấp độ / Nhóm chuyên đề | Tổng số đối tượng kiểm kê | ✅ Đã có | 🟡 Một phần | ❌ Chưa có | Ghi chú chính |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **I. Cấp THCS** | 28 | 28 | 0 | 0 | **Phủ 100% THCS**: đơn/đa đồ thị, khuyên (`simplify`, `isSimple`, `selfLoopCount`, `parallelEdgeCount`), phân loại đỉnh chẵn/lẻ/cô lập/lá, cầu (`bridges`), tính phẳng & số miền Euler (`isPlanar`, `faceCount`), chỉnh sửa cục bộ (`add-vertex`, `remove-vertex`, `add-edge`, `remove-edge`). |
| **II. Cấp THPT** | 25 | 25 | 0 | 0 | **Phủ 100% THPT (II.1, II.2 & II.3)**: gồm ma trận liên thuộc `incidenceMatrix`, đếm walk `walkMatrix` ($A^k$), preset `hypercube:n` / `binary-tree:n` / `kary:k,n`, và phân tích cây có gốc / nhị phân / $k$-phân `analyzeTree`. |
| **III. Cấp HSG** | 27 | 27 | 0 | 0 | **Phủ 100% HSG (III.1–III.4)**: gồm DAG, Regular/Petersen, Planar Dual/Subdivision, Khớp/Cầu/BCC/2-ECC/SCC/2-SAT (`analyzeConnectivity`, `solveTwoSat`), LCA/Đường kính/Tâm/Trọng tâm/Euler Tour (`analyzeTree`), `bellmanFord`, Phủ đỉnh/MIS/Clique/Phủ cạnh/Phủ đường DAG (`solveGraphCover`) & Hungary (`solveBipartiteMatching`). |
| **IV. Cấp Olympiad** | 28 | 28 | 0 | 0 | **Phủ 100% Olympiad (IV.1–IV.4)**: gồm tô màu/cực trị/lớp đồ thị, Đẳng cấu & Phổ/Expander, toàn bộ 9 cấu trúc phân rã & cây động, MCMF, Cận dưới/Tuần hoàn, Đồ thị thặng dư, Blossom (`solveGeneralMatching`), `analyzeGraphicMatroid`, `cayley` & `erdos-renyi`. |
| **Tổng cộng** | **108** | **108** | **0** | **0** | **100% đầy đủ (108/108 đối tượng)** |

---

## I. Cấp THCS — Mô hình hóa & Đồ thị Sơ cấp

Ở bậc THCS, lý thuyết đồ thị thường xuất hiện dưới dạng bài toán tư duy logic, tổ hợp đếm, trò chơi hoặc bài toán thực tế (bắt tay, đường đi qua cầu, tô màu bản đồ).

### 1. Thực thể cơ bản & Khái niệm sơ cấp
| STT | Đối tượng / Khái niệm | Tên tiếng Anh | Trạng thái | API / Thành phần trong `fastgraph` v2 | Ký hiệu / Mô tả & Ghi chú |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 1 | **Đỉnh** (Nút) | Vertex / Node | ✅ | `createGraph` (`vertices`), `GraphEntity.vertices` | Phần tử $v \in V$ biểu diễn đối tượng |
| 2 | **Cạnh** | Edge | ✅ | `createGraph` (`edges`), `GraphEdge` | Cặp đỉnh $\{u, v\} \in E$ biểu diễn quan hệ hai chiều |
| 3 | **Đồ thị vô hướng đơn giản** | Simple Undirected Graph | ✅ | `createGraph({ directed: false, ... })` | $G = (V, E)$, mặc định `directed: false` |
| 4 | **Đa đồ thị** (có cạnh song song) | Multigraph | ✅ | `analyzeGraph` (`isSimple`, `parallelEdgeCount`), `transformGraph(..., 'simplify')` | Đếm cạnh song song dư thừa & rút gọn thành đơn đồ thị |
| 5 | **Khuyên** | Self-loop | ✅ | `analyzeGraph` (`selfLoopCount`, `selfLoopVertices`), `transformGraph(..., 'simplify')` | Phát hiện, liệt kê đỉnh có khuyên và loại bỏ khuyên |
| 6 | **Bậc của đỉnh** | Degree | ✅ | `analyzeGraph` (`degrees`, `degreeSequence`), `renderDegreeTable` | $\deg(v)$; kiểm chứng bổ đề bắt tay qua `degreeSequence` |
| 7 | **Đỉnh bậc chẵn / bậc lẻ** | Even / Odd Vertex | ✅ | `analyzeGraph` (`evenDegreeVertices`, `oddDegreeVertices`) | Liệt kê trực tiếp tập đỉnh bậc chẵn và tập đỉnh bậc lẻ |
| 8 | **Đỉnh cô lập & Đỉnh treo (Lá)** | Isolated Vertex & Leaf | ✅ | `analyzeGraph` (`isolatedVertices`, `leafVertices`) | Liệt kê đỉnh cô lập ($\deg = 0$) và đỉnh treo/lá ($\deg = 1$) |
| 9 | **Đường đi & Chu trình đơn giản** | Path & Simple Cycle | ✅ | `traverseGraph`, `dijkstra`, `analyzeGraph` (`hasCycle`, `girth`) | Tìm đường đi, kiểm tra tồn tại chu trình và chu trình ngắn nhất |
| 10 | **Đồ thị đầy đủ** | Complete Graph ($K_n$) | ✅ | `createGraph('complete:n')` | Preset dựng sẵn $K_n$ với $\frac{n(n-1)}{2}$ cạnh |
| 11 | **Đồ thị rỗng** | Empty / Null Graph ($E_n$) | ✅ | `createGraph({ vertices: [...], edges: [] })` | Tạo đồ thị chỉ có tập đỉnh, không có cạnh |
| 12 | **Cây đơn giản / Cây phân cấp** | Tree (Hierarchy) | ✅ | `analyzeGraph.isTree`, `createGraph('path:n' \| 'star:n')` | Kiểm tra `isTree`, dựng cây đường/sao hoặc từ `createGraphFromPrufer` |
| 13 | **Đồ thị phẳng trực quan & Miền** | Planar Graph & Faces | ✅ | `analyzeGraph` (`isPlanar`, `faceCount`) | Kiểm tra tính phẳng chính xác (Demoucron) & tính số miền Euler $F = E_{\text{simple}} - V + C + 1$ |
| 14 | **Nét vẽ liên tục (Đường đi Euler trực quan)** | Eulerian Trail | ✅ | `solveEuler`, `explainEuler` | Tìm đường đi/chu trình một nét và giải thích điều kiện bậc lẻ |
| 15 | **Đỉnh kề & Cạnh liên thuộc** | Adjacent Vertices & Incident Edge | ✅ | `GraphEntity.adjacency`, `GraphEntity.edges` | Hai đỉnh nối trực tiếp bởi một cạnh; cạnh gắn với hai đầu mút |
| 16 | **Độ dài đường đi (Số bước / Số cạnh)** | Path Length / Hop Count | ✅ | `traverseGraph.depth`, `dijkstra.distance` | Đếm số cạnh trên đường đi từ đỉnh xuất phát |
| 17 | **Đồ thị không liên thông (Nhiều nhóm tách biệt)** | Disconnected Graph | ✅ | `analyzeGraph` (`isConnected === false`, `components`, `componentCount`) | Chia tập đỉnh thành nhiều cụm rời nhau không có đường nối |
| 18 | **Đồ thị sao** | Star Graph ($S_n$ / $K_{1,n-1}$) | ✅ | `createGraph('star:n')` | Một đỉnh trung tâm nối với tất cả các đỉnh lá còn lại |
| 19 | **Đồ thị lưới ô vuông / Bàn cờ** | Grid Graph ($G_{r \times c}$) | ✅ | `createGraph('grid:r:c')`, `solveGridTiling` | Mô hình bảng ô vuông, bàn cờ, bài toán lát gạch domino |
| 20 | **Sơ đồ mũi tên (Đồ thị có hướng sơ cấp)** | Arrow Diagram / Simple Digraph | ✅ | `createGraph({ directed: true })` | Quan hệ một chiều (thắng–thua, cho–nhận, thứ tự ưu tiên) |
| 21 | **Tô màu bản đồ / Tô màu đỉnh đơn giản** | Simple Vertex / Map Coloring | ✅ | `colorGraph`, `analyzeGraph.isBipartite` | Phân chia nhóm đối tượng xung đột, bài toán tô màu 2 màu (chẵn/lẻ) |
| 22 | **Cạnh nối hai cụm (Cầu trực quan)** | Intuitive Bridge / Cut Edge | ✅ | `analyzeGraph.bridges` | Thuật toán Tarjan tìm toàn bộ cạnh cầu (bỏ qua khuyên & cạnh song song) |
| 23 | **Tam giác trong đồ thị ($K_3 / C_3$)** | Triangle | ✅ | `computeGraphAlgebra(g).triangleCount` | Bộ 3 đỉnh đôi một kề nhau (bài toán 6 người quen/lạ nhau) |
| 24 | **Đồ thị vòng tròn ($C_n$) & Đường thẳng ($P_n$)** | Cycle & Path Graph | ✅ | `createGraph('cycle:n')`, `createGraph('path:n')` | Mô hình bàn tròn, dãy người xếp hàng dọc |
| 25 | **Bậc lớn nhất & Bậc nhỏ nhất ($\Delta(G), \delta(G)$)** | Max & Min Degree | ✅ | `analyzeGraph` (`maxDegree`, `minDegree`) | Ứng dụng nguyên lý Dirichlet (chứng minh 2 người cùng số bạn) |
| 26 | **Sơ đồ đường đi có khoảng cách / chi phí** | Weighted Path / Distance Map | ✅ | `createGraph({ weighted: true })`, `dijkstra` | Gán độ dài (km, phút) lên cạnh để tìm đường ngắn nhất |
| 27 | **Sơ đồ trạng thái trò chơi (Đong nước, Qua sông)** | State Transition Graph | ✅ | `createGraph({ directed: true })`, `traverseGraph` | Mô hình trạng thái bằng đỉnh và nước đi bằng cung có hướng |
| 28 | **Thêm / Bớt đỉnh hoặc cạnh cục bộ** | Local Graph Edit | ✅ | `transformGraph` (`'add-vertex'`, `'remove-vertex'`, `'add-edge'`, `'remove-edge'`, `'simplify'`) | Đầy đủ các phép thêm/xóa đỉnh, cạnh và rút gọn bất biến |

---

## II. Cấp THPT — Lý thuyết Đồ thị Chuẩn (Toán 11 & Tin học)

Bao gồm đầy đủ các đối tượng trong Chuyên đề học tập Toán 11 (*Một số yếu tố của lý thuyết đồ thị*) và Tin học phổ thông.

### 1. Phân loại Đồ thị & Cấu trúc biểu diễn
| STT | Đối tượng / Khái niệm | Tên tiếng Anh | Trạng thái | API / Thành phần trong `fastgraph` v2 | Mô tả & Ghi chú |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 1 | **Đồ thị vô hướng** | Undirected Graph | ✅ | `createGraph`, `transformGraph(..., 'undirected')` | $G = (V, E)$, chuyển đổi hai chiều với đồ thị có hướng |
| 2 | **Đồ thị có hướng** | Directed Graph (Digraph) | ✅ | `createGraph({ directed: true })`, `transformGraph(..., 'directed')` | $G = (V, A)$ với cung có hướng $(u \to v)$ |
| 3 | **Bán bậc ra & Bán bậc vào** | Out-degree & In-degree | ✅ | `analyzeGraph` (`outDegrees`, `inDegrees`) | Tính chính xác $\deg^+(v), \deg^-(v)$ cho đồ thị có hướng |
| 4 | **Đồ thị có trọng số** | Weighted Graph | ✅ | `createGraph({ weighted: true })`, `transformGraph(..., 'unweighted')` | Hỗ trợ trọng số cạnh/cung $w(u, v)$ |
| 5 | **Đồ thị con & Đồ thị con cảm sinh** | Subgraph & Induced Subgraph | ✅ | `transformGraph(g, 'subgraph', { vertices })` | Trích xuất đồ thị con cảm sinh trên tập đỉnh `vertices` |
| 6 | **Đồ thị bù** | Complement Graph ($\overline{G}$) | ✅ | `transformGraph(g, 'complement')` | Sinh đồ thị bù $\overline{G}$ cùng tập đỉnh |
| 7 | **Ma trận kề** | Adjacency Matrix | ✅ | `computeGraphAlgebra(g).adjacencyMatrix`, `renderMatrix` | Xuất ma trận kề $A_{n \times n}$ và hiển thị dạng bảng/LaTeX |
| 8 | **Ma trận liên thuộc** | Incidence Matrix | ✅ | `computeGraphAlgebra(g).incidenceMatrix`, `renderMatrix` | Ma trận $B_{\|V\| \times \|E\|}$ cho cả vô hướng (`1`/`2` khuyên) và có hướng (`+1`/`-1`) |
| 9 | **Danh sách kề & Danh sách cạnh** | Adjacency List & Edge List | ✅ | `GraphEntity.adjacency`, `GraphEntity.edges` | Lưu sẵn bất biến ngay trên thực thể đồ thị |

### 2. Tính liên thông, Đường đi & Chu trình
| STT | Đối tượng / Khái niệm | Tên tiếng Anh | Trạng thái | API / Thành phần trong `fastgraph` v2 | Mô tả & Ghi chú |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 10 | **Đường đi (Walk), Đường đi đơn (Path)** | Walk, Trail, Simple Path | ✅ | `traverseGraph`, `dijkstra`, `solveEuler`, `computeGraphAlgebra(..., { walkLength })` | Tìm Path/Trail và đếm chính xác số Walk độ dài $k$ qua $A^k$ (`walkMatrix`) |
| 11 | **Chu trình (Cycle) & Chu trình đơn** | Circuit & Simple Cycle | ✅ | `analyzeGraph` (`hasCycle`, `girth`) | Kiểm tra chu trình và tính độ dài chu trình ngắn nhất (`girth`) |
| 12 | **Thành phần liên thông** | Connected Component | ✅ | `analyzeGraph` (`components`, `componentCount`), `DisjointSet` | Liệt kê từng thành phần liên thông và đếm số lượng |
| 13 | **Đồ thị liên thông** | Connected Graph | ✅ | `analyzeGraph.isConnected`, `verifyResultGraph` | Kiểm tra trực tiếp tính liên thông |
| 14 | **Khoảng cách trên đồ thị** | Shortest Path Distance | ✅ | `dijkstra`, `floydWarshall`, `traverseGraph.depth` | Khoảng cách từ 1 nguồn hoặc mọi cặp đỉnh |
| 15 | **Đường đi ngắn nhất** | Shortest Path | ✅ | `dijkstra(g, source, { target })`, `floydWarshall(g)` | Hỗ trợ BFS (`traverseGraph`), Dijkstra ($w \ge 0$), Floyd-Warshall |
| 16 | **Đồ thị Euler & Chu trình/Đường đi Euler** | Eulerian Graph / Circuit / Trail | ✅ | `solveEuler(g, { start })`, `explainEuler`, `verifyResultGraph` | Phân biệt `'circuit'`, `'trail'`, `'none'` và trả về dãy cạnh |
| 17 | **Đồ thị Hamilton & Chu trình/Đường đi Hamilton** | Hamiltonian Graph / Cycle / Path | ✅ | `solveHamilton(g, { cycle, start })` | Tìm chu trình hoặc đường đi Hamilton |
| 18 | **Đồ thị bánh xe, Đồ thị vòng, Đồ thị đường** | Wheel ($W_n$), Cycle ($C_n$), Path ($P_n$) | ✅ | `createGraph('wheel:n' \| 'cycle:n' \| 'path:n')` | Các preset chuẩn hóa trong `createGraph` |
| 19 | **Đồ thị lập phương** | Hypercube Graph ($Q_n$) | ✅ | `createGraph('hypercube:n')` | Preset dựng sẵn $Q_n$ ($2^n$ đỉnh nhị phân, $n$-đều, hai phía) |

### 3. Cây & Cây khung
| STT | Đối tượng / Khái niệm | Tên tiếng Anh | Trạng thái | API / Thành phần trong `fastgraph` v2 | Mô tả & Ghi chú |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 20 | **Cây** | Tree | ✅ | `analyzeGraph.isTree`, `verifyResultGraph(..., { tree: true })` | Kiểm tra đầy đủ điều kiện liên thông và không chu trình |
| 21 | **Rừng** | Forest | ✅ | `analyzeGraph.isForest` | Kiểm tra đồ thị không chu trình (hợp các cây) |
| 22 | **Cây có gốc** | Rooted Tree | ✅ | `analyzeTree(g, { root })`, `traverseGraph` | Trả về `parent`, `children`, `depth`, `height`, `subtreeSize`, `leaves`, `preorder`/`postorder`/`levelOrder` |
| 23 | **Cây nhị phân & Cây $k$-phân** | Binary Tree & $k$-ary Tree | ✅ | `analyzeTree(g, { root, arity })`, `createGraph('binary-tree:n' \| 'kary:k,n')` | Kiểm tra `isBinaryTree`, `isFullBinaryTree`, `fitsArity`, `maxBranchingFactor` & preset dựng sẵn |
| 24 | **Cây khung** | Spanning Tree | ✅ | `solveMST`, `computeGraphAlgebra.spanningTreeCount` | Tìm cây khung qua MST hoặc đếm số cây khung bằng định lý Kirchhoff |
| 25 | **Cây khung nhỏ nhất (MST)** | Minimum Spanning Tree | ✅ | `solveMST(g, { algorithm: 'kruskal' \| 'prim' })` | Hỗ trợ cả Kruskal (dùng `DisjointSet`) và Prim (dùng `MinHeap`) |

---

## III. Cấp HSG — Cấu trúc Đồ thị Chuyên sâu & Thuật toán Thi đấu

Ở bậc HSG Toán và Tin học (cấp Tỉnh, Quốc gia), các đối tượng đồ thị gắn liền với phân rã cấu trúc, luồng mạng và các bất biến tổ hợp.

### 1. Họ Đồ thị Đặc biệt & Bất biến Cơ bản
| STT | Đối tượng / Khái niệm | Tên tiếng Anh | Trạng thái | API / Thành phần trong `fastgraph` v2 | Mô tả & Ghi chú |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 1 | **Đồ thị hai phía** (Lưỡng phân) | Bipartite Graph | ✅ | `analyzeGraph` (`isBipartite`, `bipartition`) | Kiểm tra và trả về 2 tập đỉnh phân hoạch `[left, right]` |
| 2 | **Đồ thị hai phía đầy đủ** | Complete Bipartite Graph ($K_{m,n}$) | ✅ | `createGraph('bipartite:m,n')` | Preset dựng sẵn $K_{m,n}$ |
| 3 | **Đồ thị có hướng không chu trình (DAG)** | Directed Acyclic Graph | ✅ | `analyzeDag(g)`, `analyzeGraph.isDag` | Thứ tự Topo (Kahn), đường đi dài nhất trên DAG, tập nguồn/đích |
| 4 | **Đồ thị giải đấu** | Tournament | ✅ | `analyzeTournament(g)`, `checkLandauSequence(scores)` | Kiểm tra `isTournament`, `kings`, `condorcetWinner`, `isTransitive`, `threeCycleCount`, `hamiltonianPath` |
| 5 | **Đồ thị đều** | $k$-Regular Graph | ✅ | `analyzeGraph` (`isRegular`, `regularityDegree`), `createGraph('regular:n,k' \| 'petersen')` | Kiểm tra $k$-đều & preset dựng sẵn đồ thị $k$-đều / Petersen |
| 6 | **Đồ thị phẳng & Đồ thị đối ngẫu** | Planar Graph & Dual Graph ($G^*$) | ✅ | `analyzeGraph` (`isPlanar`, `faceCount`), `transformGraph(..., 'dual')` | Kiểm tra tính phẳng (Demoucron), số miền Euler & dựng đồ thị đối ngẫu $G^*$ |
| 7 | **Đồ thị chia đôi cạnh (Subdivision)** | Graph Subdivision | ✅ | `transformGraph(..., 'subdivide', { edgeId?, times? })` | Chia đôi cạnh bằng đỉnh bậc 2 (1 hoặc nhiều lần) |

### 2. Thành phần Liên thông Nâng cao & Cấu trúc Cây DFS
| STT | Đối tượng / Khái niệm | Tên tiếng Anh | Trạng thái | API / Thành phần trong `fastgraph` v2 | Mô tả & Ghi chú |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 8 | **Đỉnh khớp** (Đỉnh cắt) | Articulation Point / Cut Vertex | ✅ | `analyzeConnectivity(g).articulationPoints` | Thuật toán Tarjan tìm toàn bộ đỉnh khớp |
| 9 | **Cạnh cầu** | Bridge / Cut Edge | ✅ | `analyzeGraph.bridges`, `analyzeConnectivity.bridges` | Thuật toán Tarjan tìm toàn bộ cạnh cầu (xử lý đúng khuyên & cạnh song song) |
| 10 | **Thành phần song liên thông** | Biconnected Component (BCC) | ✅ | `analyzeConnectivity(g).biconnectedComponents` | Phân rã thành các khối song liên thông gồm tập đỉnh & cạnh |
| 11 | **Thành phần liên thông 2-cạnh** | 2-Edge-Connected Component | ✅ | `analyzeConnectivity` (`twoEdgeConnectedComponents`, `bridgeTree`) | Phân rã 2-ECC và dựng Cây cầu (Bridge Tree) |
| 12 | **Thành phần liên thông mạnh (SCC)** | Strongly Connected Component | ✅ | `analyzeConnectivity` (`stronglyConnectedComponents`, `condensationDag`) | Tarjan SCC theo thứ tự Topo & DAG ngưng tụ |
| 13 | **Cây DFS & Các loại cung** | DFS Tree & Edge Classification | ✅ | `analyzeConnectivity` (`dfsOrder`, `tin`, `tout`, `edgeClassification`), `traverseGraph` | Phân loại đầy đủ cung `tree`, `back`, `forward`, `cross` |
| 14 | **Đồ thị kéo theo & 2-SAT** | Implication Graph & 2-SAT | ✅ | `solveTwoSat(clauses, opts?)` | Dựng đồ thị kéo theo, chạy Tarjan SCC & gán nghiệm boolean |

### 3. Thuộc tính Cây & Đường đi Nâng cao
| STT | Đối tượng / Khái niệm | Tên tiếng Anh | Trạng thái | API / Thành phần trong `fastgraph` v2 | Mô tả & Ghi chú |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 15 | **Tổ tiên chung gần nhất (LCA)** | Lowest Common Ancestor | ✅ | `analyzeTree(g, { root, lcaQueries })` | Binary Lifting $O(\log n)$ trả về `lca` và khoảng cách trên cây |
| 16 | **Đường kính & Tâm của cây** | Tree Diameter & Center | ✅ | `analyzeTree` (`diameter`, `diameterPath`, `centers`), `analyzeGraph` | Thuật toán 2-BFS tìm đường kính, dãy đỉnh đường kính & 1–2 đỉnh tâm |
| 17 | **Trọng tâm của cây** | Tree Centroid | ✅ | `analyzeTree(g).centroids` | Tìm 1 hoặc 2 trọng tâm có cây con $\le n/2$ |
| 18 | **Dãy Euler trên cây** | Euler Tour of Tree | ✅ | `analyzeTree` (`eulerTour`, `tin`, `tout`) | Trải phẳng cây kèm khoảng `[tin[u], tout[u]]` của từng cây con |
| 19 | **Mã Prüfer** | Prüfer Sequence | ✅ | `toPruferCode(g)`, `createGraphFromPrufer(code, opts)` | Chuyển đổi hai chiều giữa cây có nhãn và mã Prüfer |
| 20 | **Chu trình âm & Cây đường đi ngắn nhất** | Negative Cycle & SPT | ✅ | `bellmanFord(g, source, { target })`, `floydWarshall(g)` | Bellman-Ford hỗ trợ trọng số âm, cây đường đi ngắn nhất & trích xuất chu trình âm |

### 4. Ghép cặp, Bao phủ & Luồng Mạng
| STT | Đối tượng / Khái niệm | Tên tiếng Anh | Trạng thái | API / Thành phần trong `fastgraph` v2 | Mô tả & Ghi chú |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 21 | **Tập ghép & Cặp ghép cực đại hai phía** | Bipartite Matching | ✅ | `solveBipartiteMatching(g, { left, right })` | Trả về `size`, `pairs`, `isPerfect`, `totalWeight` |
| 22 | **Phủ đỉnh (Vertex Cover)** | Vertex Cover | ✅ | `solveGraphCover(g).minimumVertexCover` | Phủ đỉnh cực tiểu (König cho đồ thị hai phía; chính xác cho tổng quát) |
| 23 | **Tập độc lập & Tập độc lập cực đại** | Independent Set (MIS) | ✅ | `solveGraphCover(g).maximumIndependentSet` | Tập độc lập cực đại (König / Bron–Kerbosch trên đồ thị bù) |
| 24 | **Clique (Đồ thị con đầy đủ cực đại)** | Clique | ✅ | `solveGraphCover(g)` (`maximumClique`, `cliqueNumber`) | Tìm Clique lớn nhất $\omega(G)$ bằng Bron–Kerbosch có pivot |
| 25 | **Phủ cạnh & Phủ đường đi** | Edge Cover & Path Cover | ✅ | `solveGraphCover(g)` (`minimumEdgeCover`, `dagPathCover`) | Phủ cạnh cực tiểu & phủ đường đi rời đỉnh cực tiểu trên DAG |
| 26 | **Mạng luồng, Nguồn, Đích & Lát cắt** | Flow Network ($s$-$t$), Cut | ✅ | `computeMaxFlow(g, source, sink)` | Trả về `maxFlow`, `flows`, `minCut` (`sourceSide`, `sinkSide`, `cutEdges`) |
| 27 | **Cặp ghép trọng số cực tiểu/cực đại** | Weighted Bipartite Matching | ✅ | `solveBipartiteMatching(g, { weighted: true, objective: 'min' \| 'max' })` | Thuật toán Hungary (Kuhn–Munkres) $O(N^3)$ |

---

## IV. Cấp Olympiad — Lý thuyết Đồ thị Nâng cao & Cấu trúc Chuyên sâu

Ở bậc Olympiad (VMO, IMO, IOI, ICPC) và đại học, lý thuyết đồ thị kết hợp sâu với đại số tuyến tính, xác suất, cực trị tổ hợp và các cấu trúc phân rã phức tạp.

### 1. Tô màu, Cực trị & Định lý Kinh điển
| STT | Đối tượng / Khái niệm | Tên tiếng Anh | Trạng thái | API / Thành phần trong `fastgraph` v2 | Mô tả & Ghi chú |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 1 | **Sắc số (Tô màu đỉnh)** | Chromatic Number ($\chi(G)$) | ✅ | `colorGraph(g, { algorithm: 'dsatur' \| 'welsh-powell' \| 'greedy' \| 'exact' })` | Hỗ trợ cả heuristic và chính xác (`exact`), trả về `chromaticNumber`, `colors`, `colorClasses` |
| 2 | **Chỉ số sắc (Tô màu cạnh)** | Chromatic Index ($\chi'(G)$) | ✅ | `colorGraph(g, { target: 'edges' })` | Tô màu cạnh trực tiếp qua $L(G)$, trả về `chromaticIndex` |
| 3 | **Đa thức sắc số** | Chromatic Polynomial ($P(G, k)$) | ✅ | `computeGraphAlgebra(g, { chromaticPolynomial: true })` | Thuật toán Deletion–Contraction xuất hệ số & biểu thức $P(G, k)$ |
| 4 | **Số Ramsey đồ thị** | Graph Ramsey Number | ✅ | `analyzeExtremal(gOrN, { ramsey: [s, t] })` | Tra cứu $R(s, t)$ chính xác, cận trên/dưới & kiểm tra đồ thị nhân chứng |
| 5 | **Đồ thị Turán** | Turán Graph ($T(n, r)$) | ✅ | `createGraph('turan:n,r')`, `analyzeExtremal(g, { forbiddenClique })` | Preset dựng trực tiếp $T(n, r)$ & kiểm tra định lý Turán |
| 6 | **Đồ thị hoàn hảo** | Perfect Graph | ✅ | `analyzeGraphClass(g).isPerfect` | Kiểm tra lỗ lẻ $\ge 5$ trên $G$ & $\overline{G}$ theo định lý SPGT |
| 7 | **Đồ thị dây cung & Đồ thị khoảng** | Chordal & Interval Graph | ✅ | `analyzeGraphClass(g)` (`isChordal`, `perfectEliminationOrder`, `isIntervalGraph`, `intervals`) | Lex-BFS $O(V+E)$ kiểm tra PEO, AT-free & dựng mô hình đoạn |
| 8 | **Đồ thị cạnh (Line Graph)** | Line Graph ($L(G)$) | ✅ | `transformGraph(g, 'line')` | Dựng trực tiếp đồ thị cạnh $L(G)$ |

### 2. Đẳng cấu, Phổ đồ thị & Đại số
| STT | Đối tượng / Khái niệm | Tên tiếng Anh | Trạng thái | API / Thành phần trong `fastgraph` v2 | Mô tả & Ghi chú |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 9 | **Đẳng cấu đồ thị & Tự đẳng cấu** | Graph Isomorphism & Automorphism | ✅ | `checkGraphIsomorphism(gA, gB, { countAutomorphisms? })` | Kiểm tra đẳng cấu chính xác, ánh xạ đỉnh, đếm $\|\text{Aut}(G)\|$ & `isVertexTransitive` |
| 10 | **Ma trận Laplace** | Laplacian Matrix ($L = D - A$) | ✅ | `computeGraphAlgebra(g)` (`laplacianMatrix`, `spanningTreeCount`) | Tính chính xác $L = D - A$ và đếm cây khung bằng định lý Kirchhoff (`computeDeterminant`) |
| 11 | **Phổ đồ thị** | Graph Spectrum | ✅ | `computeGraphAlgebra(g, { spectrum: true })` (`adjacencySpectrum`, `laplacianSpectrum`) | Tính toàn bộ trị riêng của $A$ và $L$ bằng thuật toán Jacobi |
| 12 | **Đồ thị mở rộng (Expander)** | Expander Graph | ✅ | `computeGraphAlgebra(g, { spectrum: true })` (`algebraicConnectivity`, `spectralGap`, `cheegerConstant`) | Tính $\lambda_2(L)$ (Fiedler), khoảng cách phổ $\lambda_1 - \lambda_2$ & hằng số Cheeger $h(G)$ |

### 3. Cấu trúc Phân rã & Cây Chuyên biệt (IOI / ICPC)
| STT | Đối tượng / Khái niệm | Tên tiếng Anh | Trạng thái | API / Thành phần trong `fastgraph` v2 | Mô tả & Ghi chú |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 13 | **Cây khối – cắt (Block-Cut Tree)** | Block-Cut Tree | ✅ | `analyzeGraphDecomposition(g).blockCutTree` | Cây nối các đỉnh khớp và các thành phần song liên thông |
| 14 | **Cây thống trị (Dominator Tree)** | Dominator Tree | ✅ | `analyzeGraphDecomposition(g, { root }).dominatorTree` | Thuật toán lặp Cooper–Harvey–Kennedy tính `idom` và cây thống trị |
| 15 | **Cây Gomory–Hu** | Gomory–Hu Tree | ✅ | `analyzeGraphDecomposition(g).gomoryHuTree` | Thuật toán Gusfield tính Min-Cut giữa mọi cặp đỉnh |
| 16 | **Phân rã Trọng – Nhẹ (HLD)** | Heavy-Light Decomposition | ✅ | `analyzeTreeDecomposition(g, { root }).hld` | Trả về `heavyChild`, `head`, `pos`, `order`, `pathIntervals(u, v)` |
| 17 | **Cây Trọng tâm (Centroid Tree)** | Centroid Decomposition | ✅ | `analyzeTreeDecomposition(g).centroidTree` | Phân rã trọng tâm đệ quy độ sâu $O(\log n)$ |
| 18 | **Cây ảo (Cây nén)** | Virtual Tree / Auxiliary Tree | ✅ | `analyzeTreeDecomposition(g, { virtualVertices }).virtualTree` | Nén cây theo `tin` và LCA thành $\le 2\|K\|-1$ đỉnh |
| 19 | **Link-Cut Tree (Cây động)** | Link-Cut Tree | ✅ | `new LinkCutTree(vertices, values)` | Splay-based LCT hỗ trợ `link`, `cut`, `connected`, `makeRoot`, `pathSum` |
| 20 | **Độ rộng cây & Phân rã cây** | Treewidth & Tree Decomposition | ✅ | `analyzeGraphDecomposition(g).treewidthDecomposition` | Khử Min-Fill tính `treewidth`, danh sách túi `bags` & `treeEdges` |
| 21 | **Cây xương sống / Cây định hướng (Arborescence)** | Directed MST / Arborescence | ✅ | `solveArborescence(g, root)` | Thuật toán Chu–Liu / Edmonds tìm cây khung có hướng nhỏ nhất |

### 4. Luồng, Ghép cặp Tổng quát & Matroid
| STT | Đối tượng / Khái niệm | Tên tiếng Anh | Trạng thái | API / Thành phần trong `fastgraph` v2 | Mô tả & Ghi chú |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 22 | **Luồng chi phí cực tiểu (MCMF)** | Min-Cost Max-Flow | ✅ | `computeMaxFlow(g, s, t, { mode: 'min-cost-max-flow', costs })` | Thuật toán SPFA tìm đường tăng ngắn nhất trên đồ thị thặng dư, trả về `totalCost` |
| 23 | **Luồng có cận dưới & Luồng tuần hoàn** | Flow with Lower Bounds / Circulation | ✅ | `computeMaxFlow(g, s, t, { mode: 'lower-bound' \| 'circulation', lowerBounds })` | Kiểm tra tính khả thi `feasible` bằng siêu nguồn/đích & tối đa hóa luồng |
| 24 | **Ghép cặp tổng quát (Đồ thị không hai phía)** | General Graph Matching (Blossom) | ✅ | `solveGeneralMatching(g)` | Thuật toán Blossom của Edmonds $O(V^3)$ xử lý chu trình lẻ |
| 25 | **Đồ thị thặng dư** | Residual Graph | ✅ | `computeMaxFlow(...).residualGraph` | Xuất trực tiếp đồ thị thặng dư có hướng trọng số `GraphEntity` |
| 26 | **Chuỗi bậc đồ thị (Degree Sequence)** | Graphic Sequence | ✅ | `checkDegreeSequence(sequence)` | Kiểm tra tính đồ thị bằng Havel–Hakimi kèm các bước thu gọn `steps` |
| 27 | **Matroid đồ thị (Graphic Matroid)** | Graphic Matroid | ✅ | `analyzeGraphicMatroid(g, { edgeSubset? })` | Tính `rank`, `nullity`, `isIndependent`, `basisEdgeIds` & `fundamentalCycles` |
| 28 | **Đồ thị Cayley & Đồ thị ngẫu nhiên** | Cayley Graph & Erdős–Rényi $G(n,p)$ | ✅ | `createGraph('cayley:n,g1,...' \| 'erdos-renyi:n,pPct,seed')` | Preset dựng đồ thị Cayley nhóm $\mathbb{Z}_n$ & mô hình ngẫu nhiên $G(n,p)$ |
