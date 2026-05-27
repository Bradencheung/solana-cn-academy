import Link from "next/link";
import { Home, FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <FileQuestion className="w-24 h-24 mx-auto mb-6 text-solana-purple/50" />
        <h1 className="text-4xl font-bold mb-4 gradient-text">页面未找到</h1>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">
          抱歉，这个页面还不存在。可能正在建设中，或者链接有误。
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="px-6 py-3 bg-gradient-to-r from-solana-purple to-solana-teal rounded-lg font-semibold hover:shadow-lg hover:shadow-solana-purple/30 transition-all flex items-center gap-2"
          >
            <Home className="w-4 h-4" />
            返回首页
          </Link>
          <Link
            href="/docs"
            className="px-6 py-3 border border-solana-purple/50 rounded-lg font-semibold hover:bg-solana-purple/10 transition-colors"
          >
            浏览文档
          </Link>
        </div>
      </div>
    </div>
  );
}