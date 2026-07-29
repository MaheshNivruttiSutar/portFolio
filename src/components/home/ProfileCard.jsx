import { Binary, Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/SocialIcons";
import { profile } from "../../data/homeData";

export default function ProfileCard() {
  const { name, title, location, phone, learning, bio, social } = profile;

  return (
    <div className="surface-card relative flex h-full min-h-75 items-center overflow-hidden">
      <div className="relative flex h-full w-full flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 min-h-70 min-w-full opacity-60 dark:opacity-70">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(161,161,170,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(161,161,170,0.15) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent via-transparent to-background/95 dark:to-background" />
        </div>

        <div className="relative z-10 flex flex-col gap-6 p-8 md:p-12 lg:p-14">
          <div className="space-y-2">
            <h1 className="text-3xl leading-[1.1] font-black tracking-tight text-zinc-900 md:text-5xl dark:text-white">
              {name}
            </h1>
            <p className="text-[11px] font-bold tracking-[0.25em] text-zinc-500 uppercase md:text-xs dark:text-zinc-400">
              {title}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5 rounded-full border surface-border-subtle bg-white px-3 py-1.5 shadow-none dark:bg-zinc-900">
              <MapPin className="h-3 w-3 text-zinc-400" />
              <span className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400">{location}</span>
            </div>
            {phone && (
              <a
                href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-1.5 rounded-full border surface-border-subtle bg-white px-3 py-1.5 shadow-none transition-colors hover:border-zinc-300 dark:bg-zinc-900 dark:hover:border-zinc-700"
              >
                <Phone className="h-3 w-3 text-zinc-400" />
                <span className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400">{phone}</span>
              </a>
            )}
            <div className="flex items-center gap-1.5 rounded-full border surface-border-subtle bg-white px-3 py-1.5 shadow-none dark:bg-zinc-900">
              <Binary className="h-3 w-3 text-zinc-500 dark:text-zinc-400" />
              <span className="text-[11px] tracking-tight text-zinc-600 dark:text-zinc-400">
                <span className="mr-1 font-semibold">Learning:</span>
                <span className="font-bold text-zinc-900 dark:text-zinc-200">{learning}</span>
              </span>
            </div>
          </div>

          <p className="max-w-xl text-[15px] leading-[1.7] font-medium text-zinc-600 md:text-base dark:text-zinc-400">
            {bio}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={social.email}
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-[12px] font-bold tracking-wide text-white transition-all hover:bg-zinc-800 active:scale-[0.98] dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              <Mail className="h-3.5 w-3.5" />
              Get in touch
            </a>
            <a
              href={social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full border surface-border bg-zinc-100 text-zinc-500 transition-all hover:scale-110 hover:bg-zinc-200 hover:text-zinc-900 active:scale-95 dark:bg-zinc-900/50 dark:hover:bg-zinc-800/50 dark:hover:text-white"
            >
              <GithubIcon className="h-4.5 w-4.5" />
            </a>
            <a
              href={social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border surface-border bg-zinc-100 text-zinc-500 transition-all hover:scale-110 hover:bg-zinc-200 hover:text-[#0A66C2] active:scale-95 dark:bg-zinc-900/50 dark:hover:bg-zinc-800/50 dark:hover:text-white"
            >
              <LinkedinIcon className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
