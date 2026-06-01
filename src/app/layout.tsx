import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yutaro Maeno — Portfolio",
  description:
    "前野勇太朗のポートフォリオサイト。VR・HCI領域の研究とWebエンジニアリングの実績を紹介します。",
  keywords: ["Yutaro Maeno", "前野勇太朗", "VR", "HCI", "React", "Next.js", "Portfolio"],
  openGraph: {
    title: "Yutaro Maeno — Portfolio",
    description: "空間と知覚の境界を、エンジニアリングで再定義する。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
