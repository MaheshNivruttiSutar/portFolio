import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { blogs } from "../data/homeData";

export default function BlogPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white">Blog</h1>
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          Notes on web development, system design, and things I am learning.
        </p>
      </div>

      <div className="space-y-4">
        {blogs.map((post) => (
          <Link
            key={post.id}
            to={`/blog/${post.slug}`}
            className="group surface-card flex items-center justify-between gap-4 p-6 transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
          >
            <div>
              <p className="text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase">
                {post.publishedAt}
              </p>
              <h2 className="mt-1 text-lg font-bold text-zinc-900 transition-colors group-hover:text-zinc-700 dark:text-white dark:group-hover:text-zinc-200">
                {post.title}
              </h2>
              {post.excerpt && (
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{post.excerpt}</p>
              )}
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-700 dark:group-hover:text-zinc-200" />
          </Link>
        ))}
      </div>
    </div>
  );
}
