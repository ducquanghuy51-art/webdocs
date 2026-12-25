import type { Metadata } from "next";
import localFont from "next/font/local";
import { cookies } from "next/headers";
import Script from "next/script";
import { MockRoleSwitcherHost } from "@/components/dev/MockRoleSwitcherHost";
import "./globals.css";

// Fonts live in the repo so builds do not depend on Google's font URLs
// Phông nằm trong kho để bản build không phụ thuộc đường dẫn phông của Google
const ebGaramond = localFont({
  src: [
    { path: "./fonts/eb-garamond.woff2", weight: "500 700", style: "normal" },
    { path: "./fonts/eb-garamond-italic.woff2", weight: "500 700", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const beVietnamPro = localFont({
  src: [
    { path: "./fonts/be-vietnam-pro-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/be-vietnam-pro-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/be-vietnam-pro-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/be-vietnam-pro-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  weight: "400 600",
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
