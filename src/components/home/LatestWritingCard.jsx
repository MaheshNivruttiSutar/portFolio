import { Link } from "react-router-dom";
import { ArrowUpRight, Bookmark, Clock } from "lucide-react";
import { blogs } from "../../data/homeData";

export default function LatestWritingCard() {
  const featured = blogs.find((post) => post.featured) ?? blogs[0];
  const others = blogs.filter((post) => post.id !== featured.id).slice(0, 2);

  return (
    <div className="surface-card relative flex flex-col gap-6 overflow-hidden p-7">
      <div className="relative z-10 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-[10px] font-black tracking-[0.25em] text-zinc-500 uppercase md:text-[11px] dark:text-zinc-400">
          <Bookmark className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
          Latest Writing
        </h2>
        <Link
          to="/blog"
          className="group/link flex items-center gap-1 text-[10px] font-black tracking-[0.2em] text-zinc-400 uppercase transition-colors hover:text-zinc-900 dark:hover:text-white"
        >
          Full Archive
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        </Link>
      </div>

      <Link
        to={`/blog/${featured.slug}`}
        className="group/item surface-nested flex flex-col gap-3 p-5 hover:border-zinc-300 hover:bg-white/80 dark:hover:border-zinc-700 dark:hover:bg-zinc-900/50"
      >
        <div className="flex items-center justify-between gap-4 text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase">
          <div className="flex items-center gap-2">
            <span>{featured.publishedAt}</span>
            {featured.readTimeMinutes && (
              <>
                <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-2.5 w-2.5" />
                  {featured.readTimeMinutes} min
                </span>
              </>
            )}
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-zinc-600 dark:text-zinc-300">
            Read
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5" />
          </span>
        </div>
        <div className="space-y-2">
          <h3 className="text-[17px] leading-snug font-bold tracking-[-0.02em] text-zinc-900 transition-colors group-hover/item:text-zinc-700 dark:text-white dark:group-hover/item:text-zinc-200">
            {featured.title}
          </h3>
          {featured.excerpt && (
            <p className="line-clamp-2 text-sm leading-relaxed font-medium text-zinc-500 dark:text-zinc-400">
              {featured.excerpt}
            </p>
          )}
        </div>
      </Link>

      <div className="overflow-hidden rounded-[22px] border surface-border-subtle bg-white divide-y divide-zinc-200/50 dark:bg-zinc-900 dark:divide-zinc-800">
        {others.map((post) => (
          <Link
            key={post.id}
            to={`/blog/${post.slug}`}
            className="group/post flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-white/70 dark:hover:bg-zinc-900/50"
          >
            <div className="min-w-0">
              <p className="text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase">
                {post.publishedAt}
              </p>
              <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-zinc-900 transition-colors group-hover/post:text-zinc-700 dark:text-white dark:group-hover/post:text-zinc-200">
                {post.title}
              </h3>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-all group-hover/post:-translate-y-0.5 group-hover/post:translate-x-0.5 group-hover/post:text-zinc-700 dark:text-zinc-500 dark:group-hover/post:text-zinc-200" />
          </Link>
        ))}
      </div>
    </div>
  );
}
