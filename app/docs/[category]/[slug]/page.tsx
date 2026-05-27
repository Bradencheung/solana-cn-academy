import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import gfm from "remark-gfm";

// 文档元数据 - 只包含已存在的文档
const existingDocs = {
  "getting-started": {
    title: "入门教程",
    articles: [
      { slug: "what-is-solana", title: "Solana 是什么" },
    ],
  },
};

// 获取文档内容
async function getDocContent(category: string, slug: string) {
  try {
    const filePath = path.join(process.cwd(), "content/docs", category, `${slug}.mdx`);
    
    if (!fs.existsSync(filePath)) {
      return null;
    }
    
    const fileContent = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(fileContent);
    
    // 转换 Markdown 到 HTML
    const processedContent = await remark()
      .use(gfm)
      .use(html, { sanitize: false })
      .process(content);
    
    const contentHtml = processedContent.toString();
    
    return {
      frontMatter: data,
      content: contentHtml,
    };
  } catch (error) {
    console.error(`Error reading doc ${category}/${slug}:`, error);
    return null;
  }
}

// 生成静态参数 - 只返回实际存在的文档
export async function generateStaticParams() {
  const params: Array<{ category: string; slug: string }> = [];
  
  // 扫描 content/docs 目录，只添加实际存在的文件
  const docsPath = path.join(process.cwd(), "content/docs");
  
  if (fs.existsSync(docsPath)) {
    const categories = fs.readdirSync(docsPath);
    
    for (const category of categories) {
      const categoryPath = path.join(docsPath, category);
      if (fs.statSync(categoryPath).isDirectory()) {
        const files = fs.readdirSync(categoryPath);
        
        for (const file of files) {
          if (file.endsWith(".mdx")) {
            const slug = file.replace(".mdx", "");
            params.push({ category, slug });
          }
        }
      }
    }
  }
  
  return params;
}

// 获取文章导航信息
function getArticleNav(category: string, slug: string) {
  const categoryInfo = existingDocs[category as keyof typeof existingDocs];
  if (!categoryInfo) return { prev: null, next: null };
  
  const articleIndex = categoryInfo.articles.findIndex((a) => a.slug === slug);
  
  const prev = articleIndex > 0 ? categoryInfo.articles[articleIndex - 1] : null;
  const next = articleIndex < categoryInfo.articles.length - 1 
    ? categoryInfo.articles[articleIndex + 1] 
    : null;
  
  return { prev, next, categoryTitle: categoryInfo.title };
}

// 文档详情页
export default async function DocPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const doc = await getDocContent(category, slug);
  
  if (!doc) {
    notFound();
  }
  
  const { prev, next, categoryTitle } = getArticleNav(category, slug);
  
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 面包屑导航 */}
        <div className="mb-8">
          <Link 
            href="/docs" 
            className="text-gray-400 hover:text-white transition-colors flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            返回文档中心
          </Link>
        </div>
        
        {/* 分类标签 */}
        <div className="mb-4">
          <span className="px-3 py-1 bg-solana-purple/20 text-solana-purple rounded-full text-sm">
            {categoryTitle || category}
          </span>
        </div>
        
        {/* 文档内容 */}
        <article className="prose prose-invert prose-purple max-w-none">
          <div 
            dangerouslySetInnerHTML={{ __html: doc.content }}
            className="doc-content"
          />
        </article>
        
        {/* 导航 */}
        <div className="mt-12 flex justify-between items-center border-t border-solana-purple/20 pt-8">
          {prev ? (
            <Link 
              href={`/docs/${category}/${prev.slug}`}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
            >
              <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <div>
                <div className="text-xs text-gray-500">上一篇</div>
                <div>{prev.title}</div>
              </div>
            </Link>
          ) : (
            <div />
          )}
          
          {next ? (
            <Link 
              href={`/docs/${category}/${next.slug}`}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group text-right"
            >
              <div>
                <div className="text-xs text-gray-500">下一篇</div>
                <div>{next.title}</div>
              </div>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
}