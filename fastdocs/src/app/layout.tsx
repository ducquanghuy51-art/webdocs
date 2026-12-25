import type { Metadata } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import { cookies } from "next/headers";
import Script from "next/script";
import { MockRoleSwitcherHost } from "@/components/dev/MockRoleSwitcherHost";
import "./globals.css";

// EB Garamond lives in the repo so builds do not depend on Google's font URLs
// EB Garamond nằm trong kho để bản build không phụ thuộc đường dẫn phông của Google
const ebGaramond = localFont({
  src: [
    { path: "./fonts/eb-garamond.woff2", weight: "500 700", style: "normal" },
    { path: "./fonts/eb-garamond-italic.woff2", weight: "500 700", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

// Self-hosted Google fonts via next/font / Nạp phông chữ chuẩn Editorial Spark
const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "FastDocs — Thư viện Chuyên khảo Toán Olympic & STEM",
  description:
    "Nền tảng sách điện tử tương tác chuẩn Editorial Spark dành cho học sinh chuyên Toán, Olympic và STEM.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const rawTheme = cookieStore.get("fd_store_theme")?.value;
  const storeTheme = rawTheme === "dark" ? "dark" : "light";

  return (
    <html
      lang="vi"
      data-store-theme={storeTheme}
      className={`${ebGaramond.variable} ${beVietnamPro.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased">
        {children}
        <MockRoleSwitcherHost />
        {process.env.VERCEL === "1" && (
          <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
        )}
      </body>
    </html>
  );
}
