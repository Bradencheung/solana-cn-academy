"use client";

import { useState } from "react";
import { Bot, Send, Loader2 } from "lucide-react";

export default function AIPage() {
  const [messages, setMessages] = useState<Array<{role: string; content: string}>>([
    {
      role: "assistant",
      content: "你好！我是 Solana 学习助手 🌅\n\n我可以帮你：\n- 理解 Solana 核心概念\n- 解答代码问题\n- 推荐学习路径\n- 帮你调试程序\n\n有什么想问的吗？",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    // 添加用户消息
    const userMessage = { role: "user", content: input };
    setMessages([...messages, userMessage]);
    setInput("");
    setIsLoading(true);

    // 模拟 AI 回复（实际项目中会调用 API）
    setTimeout(() => {
      const aiResponse = { 
        role: "assistant", 
        content: `这是一个模拟回复。在实际项目中，我会调用 OpenAI API 来回答你的问题："${input}"\n\n目前 AI 助手正在开发中，敬请期待！` 
      };
      setMessages([...messages, userMessage, aiResponse]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 页面标题 */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-4">
            <Bot className="inline-block mr-3 w-10 h-10 text-solana-purple" />
            AI 学习助手
          </h1>
          <p className="text-gray-400 text-lg">
            基于 Solana 文档的智能问答系统，帮你理解概念、调试代码
          </p>
        </div>

        {/* 聊天界面 */}
        <div className="bg-solana-dark rounded-lg border border-solana-purple/20 overflow-hidden">
          {/* 消息区域 */}
          <div className="h-[500px] overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <div 
                key={index}
                className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {message.role === "assistant" && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-solana-purple to-solana-teal flex items-center justify-center">
                    <Bot className="w-5 h-5" />
                  </div>
                )}
                <div 
                  className={`max-w-[80%] p-4 rounded-lg ${
                    message.role === "user" 
                      ? "bg-solana-purple/20 text-white" 
                      : "bg-solana-darker text-gray-300"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>
                {message.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-sm">
                    You
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-solana-purple to-solana-teal flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="bg-solana-darker text-gray-300 p-4 rounded-lg flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  思考中...
                </div>
              </div>
            )}
          </div>

          {/* 输入区域 */}
          <form onSubmit={handleSubmit} className="border-t border-solana-purple/20 p-4">
            <div className="flex gap-2">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="输入你的问题，例如：什么是 PDA？"
                className="flex-1 bg-solana-darker border border-solana-purple/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-solana-purple"
                disabled={isLoading}
              />
              <button 
                type="submit"
                disabled={isLoading || !input.trim()}
                className="px-6 py-3 bg-gradient-to-r from-solana-purple to-solana-teal rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-solana-purple/30 transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>

        {/* 提示 */}
        <div className="mt-6 text-center text-gray-400 text-sm">
          <p>💡 提示：AI 助手基于 Solana 文档知识库，擅长回答概念性问题</p>
          <p className="mt-2">建议问题：账户模型、PDA、CPI、Anchor 框架、SPL Token 等</p>
        </div>
      </div>
    </div>
  );
}