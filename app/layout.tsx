import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Solana 中文开发者学院 | Solana Chinese Developer Academy",
  description: "为中国开发者提供系统化的 Solana 学习资源，包括中文文档、代码示例、AI 学习助手和社区支持",
  keywords: ["Solana", "区块链", "智能合约", "Web3", "中文教程", "Anchor", "Rust"],
  authors: [{ name: "Braden" }],
  openGraph: {
    title: "Solana 中文开发者学院",
    description: "为中国开发者提供系统化的 Solana 学习资源",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}