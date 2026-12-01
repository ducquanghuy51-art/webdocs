import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Mặc định Next.js để một số gói, trong đó có shiki, ngoài bản build và tạo liên kết thư
  // mục tới chúng. Ổ exFAT không tạo được liên kết nên build lỗi. Dòng này bảo Next.js
  // gói shiki vào bản build. Dự án dùng thư viện trên ổ exFAT cũng cần dòng này.
  transpilePackages: ["shiki"],
};

export default nextConfig;
