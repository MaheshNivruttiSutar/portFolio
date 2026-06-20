import { useState } from "react";
import { BriefcaseBusiness, ChevronDown } from "lucide-react";
import { experiences } from "../../data/homeData";

function formatDateRange(startDate, endDate) {
  const start = startDate.toUpperCase();
  const end = endDate ? endDate.toUpperCase() : "PRESENT";
  return `${start} — ${end}`;
}

function ExperienceRole({ role, startDate, endDate, highlights, defaultOpen = false, isLast = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="group/role relative pb-6 last:pb-0">
      <div
        className={`absolute top-[10px] left-[-25px] z-10 h-2 w-2 rounded-full border-[1.5px] border-zinc-300 bg-white transition-colors group-hover/role:border-zinc-900 dark:border-zinc-600 dark:bg-zinc-950 dark:group-hover/role:border-white`}
      />

      <div className="flex flex-col gap-1">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="group-hover/role:opacity-80 flex w-full cursor-pointer flex-col justify-between gap-1 text-left transition-all sm:flex-row sm:items-center sm:gap-4"
        >
          <span className="text-[15px] leading-tight font-bold text-zinc-900 dark:text-white">{role}</span>
          <div className="flex shrink-0 items-center gap-2">
            <span className="text-[10px] font-bold tracking-widest whitespace-nowrap text-zinc-400 uppercase tabular-nums dark:text-zinc-500">
              {formatDateRange(startDate, endDate)}
            </span>
            <div className="flex h-5 w-5 items-center justify-center rounded-full border surface-border-subtle bg-zinc-100 transition-colors dark:bg-zinc-900/50">
              <ChevronDown
                className={`h-3 w-3 text-zinc-400 transition-transform duration-300 dark:text-zinc-500 ${
                  open ? "rotate-180" : ""
                }`}
              />
            </div>
          </div>
        </button>

        <div
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="mt-3 space-y-2.5">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-[13px] leading-relaxed font-medium text-zinc-600 md:text-[14px] dark:text-zinc-400"
                >
                  <span className="mt-px shrink-0 font-mono text-[11px] text-zinc-400 dark:text-zinc-600">
                    &gt;_
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {!isLast && (
        <div className="pointer-events-none absolute top-[14px] bottom-0 left-[-21px] w-px bg-zinc-200/60 dark:bg-zinc-800/60" />
      )}
    </div>
  );
}

export default function ExperienceCard() {
  const grouped = experiences.reduce((acc, item) => {
    if (!acc[item.company]) acc[item.company] = [];
    acc[item.company].push(item);
    return acc;
  }, {});

  return (
    <div className="surface-card relative flex flex-col gap-8 overflow-hidden p-8">
      <h2 className="relative z-10 flex items-center gap-2 text-[10px] font-black tracking-[0.25em] text-zinc-500 uppercase md:text-[11px] dark:text-zinc-400">
        <BriefcaseBusiness className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
        Experience
      </h2>

      <div className="relative z-10 space-y-8">
        {Object.entries(grouped).map(([company, roles]) => (
          <div key={company} className="relative">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border surface-border bg-white dark:bg-zinc-950">
                <span className="text-xs font-black text-zinc-500 dark:text-zinc-400">
                  {company.charAt(0)}
                </span>
              </div>
              <h3 className="text-[13px] font-black tracking-[0.2em] text-zinc-900 uppercase dark:text-white">
                {company}
              </h3>
            </div>

            <div className="relative ml-5 border-l border-zinc-200/60 pl-6 dark:border-zinc-800/60">
              {roles.map((role, index) => (
                <ExperienceRole
                  key={role.id}
                  role={role.role}
                  startDate={role.startDate}
                  endDate={role.endDate}
                  highlights={role.highlights}
                  defaultOpen={index === 0}
                  isLast={index === roles.length - 1}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
