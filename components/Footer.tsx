import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-solana-dark border-t border-solana-purple/20 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* 品牌 */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🌅</span>
              <span className="font-bold gradient-text">Solana 中文学院</span>
            </div>
            <p className="text-gray-400 text-sm">
              为中国开发者提供系统化的 Solana 学习资源
            </p>
          </div>

          {/* 文档 */}
          <div>
            <h4 className="font-semibold mb-4">文档</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="/docs/getting-started" className="hover:text-white">入门教程</Link></li>
              <li><Link href="/docs/anchor" className="hover:text-white">Anchor 框架</Link></li>
              <li><Link href="/docs/spl-token" className="hover:text-white">SPL Token</Link></li>
              <li><Link href="/docs/nft" className="hover:text-white">NFT 开发</Link></li>
            </ul>
          </div>

          {/* 资源 */}
          <div>
            <h4 className="font-semibold mb-4">资源</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="/examples" className="hover:text-white">代码示例</Link></li>
              <li><Link href="/ai" className="hover:text-white">AI 助手</Link></li>
              <li><Link href="https://github.com/Bradencheung/solana-cn-academy" className="hover:text-white" target="_blank" rel="noopener noreferrer">GitHub</Link></li>
            </ul>
          </div>

          {/* 社区 */}
          <div>
            <h4 className="font-semibold mb-4">社区</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="#" className="hover:text-white">Telegram 群组</Link></li>
              <li><Link href="#" className="hover:text-white">Twitter</Link></li>
              <li><Link href="https://discord.gg/clawd" className="hover:text-white" target="_blank">Discord</Link></li>
            </ul>
          </div>
        </div>

        {/* 底部 */}
        <div className="border-t border-solana-purple/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2024 Solana 中文开发者学院. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm">
            Powered by Solana Foundation Grant
          </p>
        </div>
      </div>
    </footer>
  );
}