import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="border-b px-6 py-3 flex items-center gap-2">
        <span className="text-xl">📄</span>
        <span className="font-bold text-lg">ResumeBuilder</span>
      </nav>

      <main className="flex-1 flex flex-col md:flex-row items-center justify-center gap-12 px-6 py-16 max-w-6xl mx-auto">
        <div className="flex-1 space-y-6">
          <h1 className="text-4xl font-bold tracking-tight">
            专业简历
            <br />
            轻松搞定
          </h1>
          <p className="text-muted-foreground text-lg max-w-md">
            免费在线简历制作工具。选择模板，填写内容，实时预览，一键导出 PDF。
          </p>
          <Link
            href="/editor"
            className="inline-flex h-11 px-8 items-center justify-center rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            立即开始
          </Link>
        </div>

        <div className="flex-1 flex justify-center">
          <div className="w-[280px] bg-white border shadow-lg rounded-sm p-8 text-sm leading-relaxed text-gray-800">
            <div className="text-center mb-4">
              <div className="text-xl font-bold">张三</div>
              <div className="text-xs text-gray-500 mt-1">
                前端工程师 | 138-0000-0000 | zhangsan@email.com
              </div>
            </div>
            <div className="border-t-2 border-black pt-3 mb-3">
              <div className="font-bold text-xs tracking-widest uppercase mb-2">工作经历</div>
              <div className="flex justify-between text-xs">
                <span className="font-semibold">ABC 科技有限公司</span>
                <span className="text-gray-400">2022 - 至今</span>
              </div>
              <div className="text-xs text-gray-500">高级前端工程师</div>
            </div>
            <div className="border-t-2 border-black pt-3 mb-3">
              <div className="font-bold text-xs tracking-widest uppercase mb-2">教育背景</div>
              <div className="flex justify-between text-xs">
                <span className="font-semibold">XX 大学</span>
                <span className="text-gray-400">2018 - 2022</span>
              </div>
              <div className="text-xs text-gray-500">计算机科学与技术 · 本科</div>
            </div>
            <div className="border-t-2 border-black pt-3">
              <div className="font-bold text-xs tracking-widest uppercase mb-2">技能特长</div>
              <div className="flex flex-wrap gap-1">
                {["React", "TypeScript", "Node.js", "Vue"].map((s) => (
                  <span key={s} className="bg-gray-100 text-gray-600 text-[10px] px-2 py-0.5 rounded">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}