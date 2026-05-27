"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-solana-darker/80 backdrop-blur-md border-b border-solana-purple/20">
      <nav className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🌅</span>
            <span className="font-bold text-lg gradient-text">Solana 中文学院</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/docs" className="text-gray-300 hover:text-white transition-colors">
              文档
            </Link>
            <Link href="/examples" className="text-gray-300 hover:text-white transition-colors">
              代码示例
            </Link>
            <Link href="/ai" className="text-gray-300 hover:text-white transition-colors">
              AI 助手
            </Link>
            <Link 
              href="https://github.com/Bradencheung/solana-cn-academy" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 border border-solana-purple/50 rounded-lg text-solana-purple hover:bg-solana-purple/10 transition-colors"
            >
              GitHub
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "关闭菜单" : "打开菜单"}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="mt-4 pb-4 flex flex-col gap-4 md:hidden">
            <Link 
              href="/docs" 
              className="text-gray-300 hover:text-white transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              文档
            </Link>
            <Link 
              href="/examples" 
              className="text-gray-300 hover:text-white transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              代码示例
            </Link>
            <Link 
              href="/ai" 
              className="text-gray-300 hover:text-white transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              AI 助手
            </Link>
            <Link 
              href="https://github.com/Bradencheung/solana-cn-academy" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 border border-solana-purple/50 rounded-lg text-solana-purple hover:bg-solana-purple/10 transition-colors text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              GitHub
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}