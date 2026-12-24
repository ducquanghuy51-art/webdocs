# Core Concepts (`fastmechanicdynamics`)

- **Thực thể bất biến:** Mọi đối tượng (`Body`, `SceneIR`, kết quả tính toán) đều được `deepFreeze` và mang trường phân biệt `kind`.
- **12 mã lỗi chuẩn (`fastmechanicdynamics/errors`):** `FastMechanicDynamicsError`, `isFastMechanicDynamicsError`, `FASTMECHANICDYNAMICS_ERROR_CODES`.
- **12 Theme WCAG AA (`fastmechanicdynamics/themes`):** Hỗ trợ đầy đủ `sgk-vietnam`, `blueprint-cad`, `cinema-dark`...
- **Cấu hình toàn cục & Context:** `VERSION`, `configureGlobal`, `createContext`.
