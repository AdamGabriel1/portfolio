import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getAllPosts, getPost, formatDate } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Blog" };
  return { title: `${post.title} | Adam Gabriel`, description: post.description };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main className="min-h-screen bg-void text-white pt-32 pb-24 px-6">
      <article className="max-w-3xl mx-auto">
        <Link href="/blog" className="font-mono text-sm text-neon hover:underline">← voltar ao blog</Link>

        <header className="mt-8 mb-12">
          <div className="flex flex-wrap gap-3 font-mono text-xs text-white/40 mb-4">
            <span>{formatDate(post.date)}</span>
            <span>· {post.readingMinutes} min de leitura</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>
          <p className="text-ghost text-lg">{post.description}</p>
        </header>

        <div className="text-ghost leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white [&_h2]:mt-12 [&_h2]:mb-4 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-white [&_h3]:mt-8 [&_h3]:mb-3 [&_p]:mb-5 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-5 [&_li]:mb-1 [&_strong]:text-white [&_a]:text-neon [&_a]:underline [&_code]:text-electric [&_code]:font-mono [&_code]:text-sm [&_pre]:bg-white/5 [&_pre]:border [&_pre]:border-white/10 [&_pre]:rounded-xl [&_pre]:p-4 [&_pre]:overflow-x-auto [&_pre]:mb-6 [&_blockquote]:border-l-2 [&_blockquote]:border-neon/40 [&_blockquote]:pl-4 [&_blockquote]:italic [&_table]:w-full [&_th]:text-left [&_th]:text-white [&_td]:py-1">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
        </div>
      </article>
    </main>
  );
}
