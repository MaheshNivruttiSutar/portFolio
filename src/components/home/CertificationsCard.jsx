import { useState } from "react";
import { ArrowUpRight, Award, ChevronDown } from "lucide-react";
import { certifications } from "../../data/homeData";

const PREVIEW_COUNT = 3;

function CertRow({ cert }) {
  const content = (
    <>
      <div className="min-w-0">
        <p className="text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase">
          {cert.date} · {cert.issuer}
        </p>
        <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-zinc-900 dark:text-white">
          {cert.title}
        </h3>
      </div>
      {cert.credentialUrl && (
        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform group-hover/cert:-translate-y-0.5 group-hover/cert:translate-x-0.5 dark:text-zinc-500" />
      )}
    </>
  );

  if (cert.credentialUrl) {
    return (
      <a
        href={cert.credentialUrl}
        target="_blank"
        rel="noreferrer"
        className="group/cert flex items-start justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900/60"
      >
        {content}
      </a>
    );
  }

  return <div className="flex items-start justify-between gap-4 px-5 py-3.5">{content}</div>;
}

export default function CertificationsCard() {
  const [expanded, setExpanded] = useState(false);
  const featured = certifications.find((cert) => cert.featured) ?? certifications[0];
  const others = certifications.filter((cert) => cert.id !== featured.id);
  const visibleOthers = expanded ? others : others.slice(0, PREVIEW_COUNT);
  const hiddenCount = others.length - PREVIEW_COUNT;

  return (
    <div className="surface-card relative flex flex-col gap-6 overflow-hidden p-7">
      <h2 className="relative z-10 flex items-center gap-2 text-[10px] font-black tracking-[0.25em] text-zinc-500 uppercase md:text-[11px] dark:text-zinc-400">
        <Award className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
        Certifications
      </h2>

      {featured.credentialUrl ? (
        <a
          href={featured.credentialUrl}
          target="_blank"
          rel="noreferrer"
          className="group/featured surface-nested relative z-10 flex flex-col gap-2 p-5 transition-colors hover:border-zinc-300 hover:bg-white/80 dark:hover:border-zinc-700 dark:hover:bg-zinc-900/50"
        >
          <div className="flex items-center justify-between gap-3 text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase">
            <span>{featured.date}</span>
            <span className="inline-flex items-center gap-1 text-zinc-400 dark:text-zinc-500">
              {featured.issuer}
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover/featured:-translate-y-0.5 group-hover/featured:translate-x-0.5" />
            </span>
          </div>
          <h3 className="text-[15px] leading-snug font-bold text-zinc-900 dark:text-white">
            {featured.title}
          </h3>
        </a>
      ) : (
        <div className="surface-nested relative z-10 flex flex-col gap-2 p-5">
          <div className="flex items-center justify-between gap-3 text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase">
            <span>{featured.date}</span>
            <span className="text-zinc-400 dark:text-zinc-500">{featured.issuer}</span>
          </div>
          <h3 className="text-[15px] leading-snug font-bold text-zinc-900 dark:text-white">
            {featured.title}
          </h3>
        </div>
      )}

      <div className="relative z-10 overflow-hidden rounded-[18px] border surface-border-subtle bg-white divide-y divide-zinc-200/50 dark:bg-zinc-900 dark:divide-zinc-800">
        {visibleOthers.map((cert) => (
          <CertRow key={cert.id} cert={cert} />
        ))}
      </div>

      {hiddenCount > 0 && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="relative z-10 mx-auto flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] text-zinc-400 uppercase transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-white"
        >
          {expanded ? "Show less" : `+${hiddenCount} more certifications`}
          <ChevronDown
            className={`h-3 w-3 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      )}
    </div>
  );
}
