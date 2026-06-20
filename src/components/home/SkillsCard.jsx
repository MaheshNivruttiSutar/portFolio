import { CodeXml } from "lucide-react";
import Tag from "../ui/Tag";
import { skillGroups } from "../../data/homeData";

export default function SkillsCard() {
  return (
    <div className="surface-card relative flex flex-col gap-8 overflow-hidden p-8">
      <div className="relative z-10 flex flex-col gap-7">
        <h2 className="flex items-center gap-2 text-[10px] font-black tracking-[0.25em] text-zinc-500 uppercase md:text-[11px] dark:text-zinc-400">
          <CodeXml className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
          Technology Stack
        </h2>

        <div className="space-y-7">
          {skillGroups.map((group) => (
            <div key={group.category} className="space-y-3">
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
  );
}
