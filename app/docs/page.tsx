import Link from "next/link";
import { BookOpen, ChevronRight, Clock } from "lucide-react";

// 文档分类数据 - 标注已实现的文章
const docCategories = [
  {
    id: "getting-started",
    title: "入门教程",
    description: "从零开始学习 Solana 开发",
    icon: "🚀",
    status: "部分可用",
    articles: [
      { slug: "what-is-solana", title: "Solana 是什么", ready: true },
      { slug: "why-solana", title: "为什么选择 Solana", ready: false },
      { slug: "installation", title: "安装开发环境", ready: false },
      { slug: "first-program", title: "第一个 Solana 程序", ready: false },
      { slug: "accounts-model", title: "账户模型详解", ready: false },
    ],
  },
  {
    id: "anchor",
    title: "Anchor 框架",
    description: "使用 Anchor 快速开发智能合约",
    icon: "⚓",
    status: "即将推出",
    articles: [
      { slug: "what-is-anchor", title: "Anchor 是什么", ready: false },
      { slug: "anchor-setup", title: "安装和配置 Anchor", ready: false },
      { slug: "anchor-structure", title: "Anchor 项目结构", ready: false },
      { slug: "anchor-accounts", title: "账户定义", ready: false },
      { slug: "anchor-instructions", title: "指令处理", ready: false },
    ],
  },
  {
    id: "spl-token",
    title: "SPL Token",
    description: "代币创建和管理",
    icon: "🪙",
    status: "即将推出",
    articles: [
      { slug: "spl-token-intro", title: "SPL Token 介绍", ready: false },
      { slug: "create-token", title: "创建代币", ready: false },
      { slug: "token-transfer", title: "代币转账", ready: false },
      { slug: "token-mint", title: "铸造代币", ready: false },
    ],
  },
  {
    id: "nft",
    title: "NFT 开发",
    description: "创建和管理 NFT",
    icon: "🖼️",
    status: "即将推出",
    articles: [
      { slug: "metaplex-intro", title: "Metaplex 介绍", ready: false },
      { slug: "create-nft", title: "创建 NFT", ready: false },
      { slug: "nft-collection", title: "NFT 系列", ready: false },
    ],
  },
  {
    id: "defi",
    title: "DeFi 开发",
    description: "去中心化金融协议开发",
    icon: "💰",
    status: "即将推出",
    articles: [
      { slug: "amm-intro", title: "AMM 原理", ready: false },
      { slug: "liquidity-pool", title: "流动性池", ready: false },
      { slug: "lending", title: "借贷协议", ready: false },
    ],
  },
  {
    id: "advanced",
    title: "高级主题",
    description: "深入理解 Solana 机制",
    icon: "🎓",
    status: "即将推出",
    articles: [
      { slug: "cpi", title: "CPI 调用详解", ready: false },
      { slug: "pda", title: "PDA 详解", ready: false },
      { slug: "security", title: "安全最佳实践", ready: false },
    ],
  },
];

export default function DocsPage() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* 页面标题 */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">
            <BookOpen className="inline-block mr-3 w-10 h-10 text-solana-purple" />
            文档中心
          </h1>
          <p className="text-gray-400 text-lg">
            系统化的 Solana 中文学习资源，从入门到进阶
          </p>
          <p className="text-sm text-gray-500 mt-2">
            🚧 项目正在建设中，更多文档即将推出
          </p>
        </div>

        {/* 文档分类 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {docCategories.map((category) => (
            <div 
              key={category.id}
              className="bg-solana-dark rounded-lg border border-solana-purple/20 p-6 hover:border-solana-purple/50 transition-colors"
            >
              {/* 分类标题 */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{category.icon}</span>
                  <div>
                    <h2 className="text-xl font-semibold">{category.title}</h2>
                    <p className="text-gray-400 text-sm">{category.description}</p>
                  </div>
                </div>
                {/* 状态标签 */}
                {category.status === "部分可用" ? (
                  <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    部分可用
                  </span>
                ) : (
                  <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded text-xs flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    即将推出
                  </span>
                )}
              </div>

              {/* 文章列表 */}
              <ul className="space-y-2">
                {category.articles.map((article) => (
                  <li key={article.slug}>
                    {article.ready ? (
                      <Link 
                        href={`/docs/${category.id}/${article.slug}`}
                        className="flex items-center gap-2 text-gray-300 hover:text-solana-teal transition-colors group"
                      >
                        <ChevronRight className="w-4 h-4 opacity-50 group-hover:opacity-100" />
                        {article.title}
                      </Link>
                    ) : (
                      <span className="flex items-center gap-2 text-gray-500">
                        <ChevronRight className="w-4 h-4 opacity-30" />
                        {article.title}
                        <span className="text-xs text-gray-600">(建设中)</span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 贡献提示 */}
        <div className="mt-12 p-6 bg-solana-dark rounded-lg border border-solana-purple/20 text-center">
          <p className="text-gray-400 mb-4">
            想要帮助完善文档？欢迎参与贡献！
          </p>
          <Link
            href="https://github.com/Bradencheung/solana-cn-academy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-solana-purple/50 rounded-lg hover:bg-solana-purple/10 transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            在 GitHub 上参与贡献
          </Link>
        </div>
      </div>
    </div>
  );
}