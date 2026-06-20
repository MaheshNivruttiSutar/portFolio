export default function Tag({ label }) {
  return (
    <span className="inline-flex cursor-default items-center rounded-full border surface-border-subtle bg-zinc-100/80 px-2.5 py-1 text-[10px] font-medium tracking-[0.01em] text-zinc-600 backdrop-blur-sm transition-colors hover:border-zinc-300 hover:bg-zinc-200/50 dark:bg-zinc-900/50 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/50">
      {label}
    </span>
  );
}
