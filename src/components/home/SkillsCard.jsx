import { useState } from "react";
import { ChevronDown, CodeXml } from "lucide-react";
import Tag from "../ui/Tag";
import { primarySkills, skillGroups } from "../../data/homeData";

const primarySkillSet = new Set(primarySkills.map((skill) => skill.toLowerCase()));

function getSecondaryGroups() {
  return skillGroups
    .map((group) => ({
      ...group,
      skills: group.skills.filter((skill) => !primarySkillSet.has(skill.toLowerCase())),
    }))
    .filter((group) => group.skills.length > 0);
}

export default function SkillsCard() {
  const [expanded, setExpanded] = useState(false);
  const secondaryGroups = getSecondaryGroups();

  return (
    <div className="surface-card relative flex flex-col gap-6 overflow-hidden p-8">
      <div className="relative z-10 flex flex-col gap-5">
        <h2 className="flex items-center gap-2 text-[10px] font-black tracking-[0.25em] text-zinc-500 uppercase md:text-[11px] dark:text-zinc-400">
          <CodeXml className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
          Technology Stack
        </h2>

        <div className="space-y-3">
          <h3 className="text-[10px] font-bold tracking-[0.2em] text-zinc-400 uppercase dark:text-zinc-500">
            Primary stack
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {primarySkills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center rounded-full border border-zinc-300 bg-zinc-900 px-2.5 py-1 text-[10px] font-semibold tracking-[0.02em] text-white dark:border-zinc-600 dark:bg-white dark:text-zinc-900"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
            expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="space-y-5 pt-1">
              {secondaryGroups.map((group) => (
                <div key={group.category} className="space-y-2.5">
                  <h3 className="text-[10px] font-bold tracking-[0.2em] text-zinc-400 uppercase dark:text-zinc-500">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <Tag key={skill} label={skill} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex items-center gap-1.5 self-start text-[10px] font-bold tracking-[0.16em] text-zinc-400 uppercase transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-white"
        >
          {expanded ? "Show less" : "Show full stack"}
          <ChevronDown
            className={`h-3 w-3 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      </div>
    </div>
  );
}
