import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "马彬 (Ma Bin) | AI Graphic Designer",
  description:
    "马彬的高级单页作品集，聚焦 AI 绘画、品牌视觉、计算摄影与广告设计。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
