"use client";

import { useState } from "react";

const DEFAULT_MD = `# MarkdownLive

書いた瞬間にプレビュー。リアルタイムMarkdownエディタ。

## 使い方

左に**Markdown**を書くと、右に即座にプレビューされます。

### 対応する記法

- **太字**テキスト
- *斜体*テキスト
- \`インラインコード\`
- [リンク](https://example.com)

> 引用テキストも使えます

\`\`\`js
// コードブロック
const greeting = "Hello, World!";
console.log(greeting);
\`\`\`

### チェックリスト

1. Markdownを書く
2. リアルタイムで確認
3. そのままコピーして使う

---

*ダークテーマで目に優しい。ブログもREADMEもこれ1つ。*`;

function renderMarkdown(md: string): string {
  return md
    .replace(/```(\w*)\n([\s\S]*?)```/g, '<pre class="bg-[#111] border border-[#1a1a2e] p-4 my-3 text-[#22d3ee] text-xs overflow-x-auto rounded"><code>$2</code></pre>')
    .replace(/^### (.+)$/gm, '<h3 class="text-sm text-white mt-5 mb-2 font-medium">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="text-base text-white mt-6 mb-2 pb-1 border-b border-[#1a1a2e] font-medium">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 class="text-xl text-white mt-6 mb-3 pb-2 border-b border-[#10b981]/30 font-medium">$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
    .replace(/\*(.+?)\*/g, '<em class="text-[#a78bfa] italic">$1</em>')
    .replace(/`([^`]+)`/g, '<code class="bg-[#111] px-1.5 py-0.5 text-[#22d3ee] text-xs rounded">$1</code>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-[#10b981] hover:underline">$1</a>')
    .replace(/^> (.+)$/gm, '<blockquote class="border-l-2 border-[#a855f7] pl-3 my-2 text-[#888] italic">$1</blockquote>')
    .replace(/^---$/gm, '<hr class="border-[#1a1a2e] my-4"/>')
    .replace(/^\d+\. (.+)$/gm, '<li class="text-[#bbb] ml-5 list-decimal">$1</li>')
    .replace(/^- (.+)$/gm, '<li class="text-[#bbb] ml-4 list-disc">$1</li>')
    .replace(/\n\n/g, '<div class="h-3"></div>')
    .replace(/\n/g, '<br/>');
}

export default function MarkdownLive() {
  const [md, setMd] = useState(DEFAULT_MD);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="px-6 py-3 border-b border-[#1a1a2e]/50 flex items-center justify-between bg-[#06060a]/95 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-light">
            <span className="text-[#10b981]" style={{ textShadow: "0 0 15px #10b98140" }}>Markdown</span>
            <span className="text-white">Live</span>
          </h1>
          <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
        </div>
        <span className="text-[#444] text-xs">{md.length}文字 · {md.split("\n").length}行</span>
      </header>

      <div className="flex-1 grid grid-cols-2">
        {/* エディタ */}
        <div className="border-r border-[#1a1a2e]/50">
          <div className="px-4 py-1.5 border-b border-[#1a1a2e]/30 text-[#555] text-[0.65rem] bg-[#08080f]">
            エディタ（Markdown）
          </div>
          <textarea
            value={md}
            onChange={(e) => setMd(e.target.value)}
            className="w-full bg-transparent p-5 text-[#ccc] text-sm resize-none focus:outline-none leading-relaxed"
            style={{ height: "calc(100vh - 80px)" }}
            spellCheck={false}
          />
        </div>

        {/* プレビュー */}
        <div className="overflow-y-auto">
          <div className="px-4 py-1.5 border-b border-[#1a1a2e]/30 text-[#555] text-[0.65rem] bg-[#08080f] flex items-center gap-2 sticky top-0">
            プレビュー
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
            <span className="text-[#10b981]/50 text-[0.55rem]">リアルタイム</span>
          </div>
          <div
            className="p-5 text-sm text-[#aaa] leading-relaxed"
            style={{ height: "calc(100vh - 80px)" }}
            dangerouslySetInnerHTML={{ __html: renderMarkdown(md) }}
          />
        </div>
      </div>
    </div>
  );
}
