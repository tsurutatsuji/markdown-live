import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "MarkdownLive — リアルタイムプレビューエディタ", description: "左に書いて右に即反映。ブログ記事・READMEをダークテーマで快適に執筆。" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ja"><body>{children}</body></html>;
}
