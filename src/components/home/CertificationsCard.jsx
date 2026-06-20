import { Award } from "lucide-react";
import { certifications } from "../../data/homeData";

export default function CertificationsCard() {
  const featured = certifications.find((cert) => cert.featured) ?? certifications[0];
  const others = certifications.filter((cert) => cert.id !== featured.id).slice(0, 3);

  return (
    <div className="surface-card relative flex flex-col gap-6 overflow-hidden p-7">
      <h2 className="relative z-10 flex items-center gap-2 text-[10px] font-black tracking-[0.25em] text-zinc-500 uppercase md:text-[11px] dark:text-zinc-400">
        <Award className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
        Certifications
      </h2>

      <div className="surface-nested relative z-10 flex flex-col gap-2 p-5">
        <div className="flex items-center justify-between gap-3 text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase">
          <span>{featured.date}</span>
          <span className="text-zinc-400 dark:text-zinc-500">{featured.issuer}</span>
        </div>
        <h3 className="text-[15px] leading-snug font-bold text-zinc-900 dark:text-white">
          {featured.title}
        </h3>
      </div>

      <div className="relative z-10 overflow-hidden rounded-[18px] border surface-border-subtle bg-white divide-y divide-zinc-200/50 dark:bg-zinc-900 dark:divide-zinc-800">
        {others.map((cert) => (
          <div key={cert.id} className="flex items-start justify-between gap-4 px-5 py-3.5">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase">
                {cert.date} · {cert.issuer}
              </p>
              <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-zinc-900 dark:text-white">
                {cert.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {certifications.length > 4 && (
        <p className="relative z-10 text-center text-[10px] font-bold tracking-[0.16em] text-zinc-400 uppercase dark:text-zinc-500">
          +{certifications.length - 4} more certifications
        </p>
      )}
    </div>
  );
}
