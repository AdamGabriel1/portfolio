import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, formatDate } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Adam Gabriel",
  description: "Notas técnicas sobre Linux, backend, segurança e DevOps.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen bg-void text-white pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <span className="text-neon font-mono text-sm tracking-widest">[BLOG]</span>
        <h1 className="text-5xl md:text-6xl font-bold mt-4 mb-4">Notas técnicas</h1>
        <p className="text-ghost mb-12">{posts.length} posts sobre o que estou aprendendo.</p>

        <ul className="space-y-6">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="block rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-neon/40 transition-colors"
              >
                <div className="flex flex-wrap gap-3 font-mono text-xs text-white/40 mb-3">
                  <span>{formatDate(post.date)}</span>
                  <span>· {post.readingMinutes} min de leitura</span>
                </div>
                <h2 className="text-xl font-semibold text-white mb-2">{post.title}</h2>
                <p className="text-ghost text-sm leading-relaxed mb-4">{post.description}</p>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded-full text-xs font-mono bg-white/5 text-white/60 border border-white/10">
                      #{tag}
                    </span>
                  ))}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
