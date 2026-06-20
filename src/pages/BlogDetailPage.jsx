import { Link, useParams } from "react-router-dom";
import { blogs } from "../data/homeData";

export default function BlogDetailPage() {
  const { slug } = useParams();
  const post = blogs.find((item) => item.slug === slug);

  if (!post) {
    return (
      <div className="surface-card p-8 text-center">
        <h1 className="text-xl font-bold text-zinc-900 dark:text-white">Post not found</h1>
        <Link to="/blog" className="mt-4 inline-block text-sm font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
          Back to blog
        </Link>
      </div>
    );
  }

  return (
    <article className="surface-card mx-auto max-w-3xl p-8 md:p-12">
      <p className="text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase">{post.publishedAt}</p>
      <h1 className="mt-3 text-3xl font-black tracking-tight text-zinc-900 md:text-4xl dark:text-white">
        {post.title}
      </h1>
      {post.excerpt && (
        <p className="mt-4 text-base leading-relaxed font-medium text-zinc-600 dark:text-zinc-400">{post.excerpt}</p>
      )}
      <p className="mt-8 text-sm text-zinc-500 dark:text-zinc-400">
        Full markdown content will go here once the blog system is connected.
      </p>
    </article>
  );
}
