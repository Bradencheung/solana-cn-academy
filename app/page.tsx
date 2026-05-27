import Link from "next/link";
import { ArrowRight, BookOpen, Code2, Bot } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        {/* 背景渐变 */}
        <div className="absolute inset-0 bg-gradient-to-br from-solana-purple/20 via-transparent to-solana-teal/20" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
        
        <div className="relative max-w-6xl mx-auto text-center">
          {/* Logo */}
          <div className="mb-8">
            <span className="text-6xl">🌅</span>
          </div>
          
          {/* 标题 */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Solana 中文开发者学院</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-4">
            Solana Chinese Developer Academy
          </p>
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            为中国开发者提供系统化的 Solana 学习资源<br />
            中文文档 · 代码示例 · AI 助手 · 社区支持
          </p>
          
          {/* CTA 按钮 */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <Link
              href="/docs/getting-started/what-is-solana"
              className="group px-8 py-4 bg-gradient-to-r from-solana-purple to-solana-purple/80 rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-solana-purple/30 transition-all"
            >
              开始学习
              <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/docs"
              className="px-8 py-4 border border-solana-purple/50 rounded-lg font-semibold text-lg hover:bg-solana-purple/10 transition-all"
            >
              浏览文档
            </Link>
          </div>
          
          {/* 统计数据 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="p-4 bg-solana-dark/50 rounded-lg border border-solana-purple/20">
              <div className="text-3xl font-bold gradient-text">100+</div>
              <div className="text-gray-400">中文文档</div>
            </div>
            <div className="p-4 bg-solana-dark/50 rounded-lg border border-solana-purple/20">
              <div className="text-3xl font-bold gradient-text">20+</div>
              <div className="text-gray-400">代码示例</div>
            </div>
            <div className="p-4 bg-solana-dark/50 rounded-lg border border-solana-purple/20">
              <div className="text-3xl font-bold gradient-text">AI</div>
              <div className="text-gray-400">学习助手</div>
            </div>
            <div className="p-4 bg-solana-dark/50 rounded-lg border border-solana-purple/20">
              <div className="text-3xl font-bold gradient-text">开源</div>
              <div className="text-gray-400">免费学习</div>
            </div>
          </div>
        </div>
      </section>

      {/* 功能介绍 */}
      <section className="py-20 px-4 bg-solana-dark/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            你将学到什么
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 入门基础 */}
            <div className="p-6 bg-solana-darker rounded-lg border border-solana-purple/20 hover:border-solana-purple/50 transition-colors">
              <BookOpen className="w-10 h-10 text-solana-purple mb-4" />
              <h3 className="text-xl font-semibold mb-2">入门基础</h3>
              <p className="text-gray-400">
                Solana 核心概念、开发环境搭建、第一个程序
              </p>
            </div>
            
            {/* Anchor 框架 */}
            <div className="p-6 bg-solana-darker rounded-lg border border-solana-purple/20 hover:border-solana-purple/50 transition-colors">
              <Code2 className="w-10 h-10 text-solana-teal mb-4" />
              <h3 className="text-xl font-semibold mb-2">Anchor 框架</h3>
              <p className="text-gray-400">
                使用 Anchor 快速开发 Solana 智能合约
              </p>
            </div>
            
            {/* NFT & 代币 */}
            <div className="p-6 bg-solana-darker rounded-lg border border-solana-purple/20 hover:border-solana-purple/50 transition-colors">
              <span className="text-4xl mb-4 block">🖼️</span>
              <h3 className="text-xl font-semibold mb-2">NFT & 代币</h3>
              <p className="text-gray-400">
                SPL Token、Metaplex、创建和铸造 NFT
              </p>
            </div>
            
            {/* DeFi 开发 */}
            <div className="p-6 bg-solana-darker rounded-lg border border-solana-purple/20 hover:border-solana-purple/50 transition-colors">
              <span className="text-4xl mb-4 block">💰</span>
              <h3 className="text-xl font-semibold mb-2">DeFi 开发</h3>
              <p className="text-gray-400">
                AMM、流动性池、借贷协议开发
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 特色功能 */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            为什么选择我们
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* 中文优先 */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-solana-purple to-solana-teal rounded-full flex items-center justify-center text-3xl">
                🇨🇳
              </div>
              <h3 className="text-xl font-semibold mb-2">中文优先</h3>
              <p className="text-gray-400">
                所有文档均为中文，无需翻墙查资料，学习更高效
              </p>
            </div>
            
            {/* AI 助手 */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-solana-purple to-solana-teal rounded-full flex items-center justify-center">
                <Bot className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">AI 学习助手</h3>
              <p className="text-gray-400">
                遇到问题？AI 助手 24/7 帮你解答，理解概念、调试代码
              </p>
            </div>
            
            {/* 实战代码 */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-solana-purple to-solana-teal rounded-full flex items-center justify-center">
                <Code2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">实战代码</h3>
              <p className="text-gray-400">
                每篇教程配套完整代码示例，可运行、可修改、可部署
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-br from-solana-purple/20 to-solana-teal/10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">准备好开始了吗？</h2>
          <p className="text-gray-300 mb-8">
            从零开始，系统学习 Solana 开发
          </p>
          <Link
            href="/docs/getting-started/what-is-solana"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-solana-purple to-solana-teal rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-solana-purple/30 transition-all"
          >
            立即开始
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}