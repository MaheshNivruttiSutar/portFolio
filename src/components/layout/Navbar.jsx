import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { profile } from "../../data/homeData";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Projects", path: "/projects" },
  { label: "Blog", path: "/blog" },
];

function NavLink({ to, label, isActive }) {
  return (
    <Link
      to={to}
      className="relative px-4 py-2 text-[12px] font-black uppercase tracking-[0.2em]"
    >
      <span
        className={`relative z-10 transition-colors duration-200 ${
          isActive
            ? "text-zinc-900 dark:text-white"
            : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        }`}
      >
        {label}
      </span>
      {isActive && (
        <span className="absolute inset-0 z-0 rounded-full border border-zinc-200/70 bg-zinc-100/90 shadow-none dark:border-zinc-800 dark:bg-zinc-800/50" />
      )}
    </Link>
  );
}

function MobileNavDrawer({ navLinks, pathname }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        onClick={() => setMenuOpen(true)}
        className="flex h-10 w-10 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-100 md:hidden dark:text-zinc-300 dark:hover:bg-white/10"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div
        className={`fixed inset-0 z-60 md:hidden ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          aria-label="Close menu overlay"
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-black/30 transition-opacity duration-200 dark:bg-black/60 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          className={`absolute top-0 right-0 h-full w-[280px] border-l border-zinc-200 bg-white transition-transform duration-300 ease-out will-change-transform sm:w-[320px] dark:border-zinc-800 dark:bg-zinc-950 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="absolute top-5 right-5 rounded-full p-2 text-zinc-500 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            <X className="h-5 w-5" />
          </button>

          <nav className="mt-20 flex flex-col gap-8 px-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={`text-2xl font-black uppercase tracking-[0.2em] transition-all duration-200 ${
                    isActive
                      ? "translate-x-3 text-zinc-900 dark:text-white"
                      : "text-zinc-500 hover:translate-x-2 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </aside>
      </div>
    </>
  );
}

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  return (
    <>
      <div className="pointer-events-none fixed top-0 right-0 left-0 z-40 h-24 bg-linear-to-b from-white via-white/60 to-transparent dark:from-black dark:via-black/50" />

      <header className="pointer-events-none fixed top-6 right-0 left-0 z-50 flex justify-center px-4">
        <div className="pointer-events-auto flex w-full max-w-2xl items-center justify-between rounded-full border surface-border bg-white px-2.5 py-2.5 shadow-none transition-colors duration-300 hover:border-zinc-300 dark:bg-zinc-950 dark:hover:border-zinc-700">
          <Link
            to="/"
            className="ml-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-[13px] font-black tracking-tighter text-white transition-transform hover:scale-105 active:scale-95 dark:bg-white dark:text-black"
          >
            {profile.initials}
          </Link>

          <nav className="hidden items-center gap-1.5 px-4 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                label={link.label}
                isActive={location.pathname === link.path}
              />
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="mx-2 hidden h-5 w-px bg-zinc-200 md:block dark:bg-zinc-800" />

            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={theme === "dark"}
              aria-label="Toggle theme"
              className="relative h-10 w-10 overflow-hidden rounded-full border surface-border bg-zinc-100/70 transition-all hover:scale-105 hover:bg-zinc-200/80 active:scale-95 dark:bg-zinc-900/50 dark:hover:bg-zinc-800/50"
            >
              <div
                className={`absolute inset-0 flex items-center justify-center transition-transform duration-500 ${
                  theme === "dark" ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                }`}
              >
                <Moon className="h-4 w-4 fill-zinc-200 text-zinc-200" />
              </div>
              <div
                className={`absolute inset-0 flex items-center justify-center transition-transform duration-500 ${
                  theme === "light" ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                }`}
              >
                <Sun className="h-4 w-4 fill-zinc-500 text-zinc-500" />
              </div>
            </button>

            <MobileNavDrawer key={location.pathname} navLinks={navLinks} pathname={location.pathname} />
          </div>
        </div>
      </header>
    </>
  );
}
