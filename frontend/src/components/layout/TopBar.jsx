import { Moon, Sun } from "lucide-react";
import { useState } from "react";
export default function TopBar() {
  const [isDark,setIsDark] = useState(false)
  function themeToggle () {
    setIsDark(!isDark)
  }
  return (
    <header className="h-17 shrink-0 flex items-center justify-between px-7 border-b border-(--border) bg-(--bg) sticky top-0 z-10 max-[860px]:px-4">
      <div className="flex items-center gap-2 border border-(--border-strong) rounded-full py-1.25 pr-3 pl-1.5 bg-(--surface) shadow-(--shadow-inset)">
        <span className="w-1.5 h-1.5 rounded-full bg-(--rose) font-mono text-[10.5px] uppercase tracking-[0.14em] text-(--fg-muted)"></span>
        <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-(--fg-muted)">
          Admin · Utilisateurs
        </span>
      </div>
      <div className="flex items-center gap-2.5">
        <button
          className="w-9.5 h-9.5 rounded-full border border-(--border-strong) bg-(--surface) flex items-center justify-center text-(--fg-muted) cursor-pointer shadow-(--shadow-inset)transition-transform transition-colors duration-200  hover:text-(--fg) hover:-translate-y-px"
          onClick={themeToggle}
          title="Basculer le thème"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <div className="flex items-center gap-2.5 py-1.25 pr-3.5 pl-1.25 border border-(--border-strong) rounded-full bg-(--surface)">
          <div className="w-7.5 h-7.5 rounded-full bg-[linear-gradient(135deg,var(--sky),var(--rose))] flex items-center justify-center text-white font-bold text-xs">
            MA
          </div>
          <div>
            <div className="font-semibold text-[12.5px] leading-[1.2]">
              Mohammed ADDI
            </div>
            <div className="text-[10.5px] text-(--fg-faint) font-mono uppercase tracking-[0.08em]">
              Admin
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
