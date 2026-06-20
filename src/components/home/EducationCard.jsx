import { GraduationCap } from "lucide-react";
import { education } from "../../data/homeData";

function formatDateRange(startDate, endDate) {
  return `${startDate.toUpperCase()} — ${endDate.toUpperCase()}`;
}

export default function EducationCard() {
  return (
    <div className="surface-card relative flex flex-col gap-6 overflow-hidden p-7">
      <h2 className="relative z-10 flex items-center gap-2 text-[10px] font-black tracking-[0.25em] text-zinc-500 uppercase md:text-[11px] dark:text-zinc-400">
        <GraduationCap className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
        Education
      </h2>

      <div className="relative z-10 space-y-3">
        <div>
          <h3 className="text-[15px] leading-snug font-bold text-zinc-900 dark:text-white">
            {education.degree}
          </h3>
          <p className="mt-1 text-[13px] font-medium text-zinc-600 dark:text-zinc-400">
            {education.institution}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold tracking-widest text-zinc-400 uppercase tabular-nums dark:text-zinc-500">
          <span>{formatDateRange(education.startDate, education.endDate)}</span>
          <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          <span>Graduation: {education.grade}</span>
        </div>
      </div>
    </div>
  );
}
