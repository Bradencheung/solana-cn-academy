import Link from "next/link";
import { Code2, ExternalLink, Github } from "lucide-react";

// 代码示例数据
const examples = [
  {
    id: "hello-solana",
    title: "Hello Solana",
    description: "最简单的 Solana 程序，了解基本结构",
    category: "基础",
    difficulty: "入门",
    tags: ["Rust", "BPF"],
  },
  {
    id: "counter",
    title: "计数器",
    description: "学习账户存储和状态管理",
    category: "基础",
    difficulty: "入门",
    tags: ["Rust", "账户"],
  },
  {
    id: "todo-list",
    title: "待办事项",
    description: "完整的应用示例，包含 CRUD 操作",
    category: "基础",
    difficulty: "进阶",
    tags: ["Rust", "Anchor"],
  },
  {
    id: "create-token",
    title: "创建代币",
    description: "使用 SPL Token 创建自定义代币",
    category: "代币",
    difficulty: "入门",
    tags: ["SPL Token", "代币"],
  },
  {
    id: "transfer-token",
    title: "代币转账",
    description: "实现代币转账功能",
    category: "代币",
    difficulty: "入门",
    tags: ["SPL Token", "转账"],
  },
  {
    id: "mint-nft",
    title: "铸造 NFT",
    description: "使用 Metaplex 创建和铸造 NFT",
    category: "NFT",
    difficulty: "进阶",
    tags: ["Metaplex", "NFT"],
  },
  {
    id: "simple-swap",
    title: "简单交换",
    description: "实现一个简单的代币交换功能",
    category: "DeFi",
    difficulty: "高级",
    tags: ["AMM", "交换"],
  },
  {
    id: "staking",
    title: "质押合约",
    description: "实现代币质押和奖励机制",
    category: "DeFi",
    difficulty: "高级",
    tags: ["质押", "奖励"],
  },
];

export default function ExamplesPage() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* 页面标题 */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">
            <Code2 className="inline-block mr-3 w-10 h-10 text-solana-teal" />
            代码示例
          </h1>
          <p className="text-gray-400 text-lg">
            完整可运行的示例代码，帮助你快速上手
          </p>
        </div>

        {/* 示例列表 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {examples.map((example) => (
            <div 
              key={example.id}
              className="bg-solana-dark rounded-lg border border-solana-purple/20 p-6 hover:border-solana-teal/50 transition-colors"
            >
              {/* 难度标签 */}
              <div className="flex items-center gap-2 mb-3">
                <span className={`px-2 py-1 rounded text-xs ${
                  example.difficulty === "入门" ? "bg-green-500/20 text-green-400" :
                  example.difficulty === "进阶" ? "bg-yellow-500/20 text-yellow-400" :
                  "bg-red-500/20 text-red-400"
                }`}>
                  {example.difficulty}
                </span>
                <span className="px-2 py-1 rounded text-xs bg-solana-purple/20 text-solana-purple">
                  {example.category}
                </span>
              </div>

              {/* 标题 */}
              <h3 className="text-xl font-semibold mb-2">{example.title}</h3>
              <p className="text-gray-400 mb-4">{example.description}</p>

              {/* 技术标签 */}
              <div className="flex flex-wrap gap-2 mb-4">
                {example.tags.map((tag) => (
                  <span key={tag} className="text-xs text-gray-500 border border-gray-700 rounded px-2 py-1">
                    {tag}
                  </span>
                ))}
              </div>

              {/* 链接 */}
              <div className="flex gap-4">
                <Link 
                  href={`/examples/${example.id}`}
                  className="text-solana-teal hover:underline flex items-center gap-1"
                >
                  查看详情 <ExternalLink className="w-4 h-4" />
                </Link>
                <Link 
                  href={`https://github.com/solana-cn/examples/tree/main/${example.id}`}
                  target="_blank"
                  className="text-gray-400 hover:text-white flex items-center gap-1"
                >
                  <Github className="w-4 h-4" /> 源码
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub 仓库 */}
        <div className="mt-12 text-center">
          <Link 
            href="https://github.com/solana-cn/examples"
            target="_blank"
            className="inline-flex items-center gap-2 px-6 py-3 bg-solana-dark border border-solana-purple/50 rounded-lg hover:bg-solana-purple/10 transition-colors"
          >
            <Github className="w-5 h-5" />
            查看完整代码仓库
          </Link>
        </div>
      </div>
    </div>
  );
}