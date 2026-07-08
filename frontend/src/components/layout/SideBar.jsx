import { ChevronLeft, Car, LayoutDashboard, ChevronRight} from "lucide-react";
import { useState } from "react";
function SideBar() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  function toggleCollapse() {
    setIsCollapsed(!isCollapsed)
  }
  return (
    <aside
      className={`w-62 shrink-0 bg-(--surface) border-r border-(--border) flex flex-col py-5 px-3.5 transition-[width,padding] duration-350 ease-[cubic-bezier(.32,.72,0,1)] relative z-20 max-[860px]:fixed max-[860px]:h-screen max-[860px]:left-0 max-[860px]:top-0 max-[860px]:-translate-x-full ${isCollapsed ? "w-[76px] py-5 px-2.5" : ""}`}
    >
      <button
        className="absolute top-6.5 -right-3 w-6 h-6 rounded-full bg-(--surface) border border-(--border-strong) flex items-center justify-center cursor-pointer text-(--fg-muted) text-[10px] shadow-[0_2px_6px_rgba(0,0,0,.08)] transition-transform duration-300 ease-in-out"
        onClick={toggleCollapse}
        title="Réduire / agrandir"
      >
        {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
      <div className="flex items-center gap-2.5 px-2 pt-1.5 pb-5.5 font-extrabold text-[17px] tracking-[-0.02em] whitespace-nowrap overflow-hidden">
        <div className="w-8.5 h-8.5 rounded-[11px] shrink-0 bg-linear-to-br from-(--sky) to-(--rose) flex items-center justify-center text-white text-[15px] shadow-(--shadow-inset)">
          <Car />
        </div>
        <span className={isCollapsed ? "opacity-0 w-0" : ""}>GaragOS</span>
      </div>

      <div
        className={`font-(--font-mono) text-[10px] uppercase tracking-[0.14em] text-(--fg-faint) pt-3.5 px-2.5 pb-2 whitespace-nowrap overflow-hidden ${isCollapsed ? "opacity-0 h-0 p-0 m-0" : ""}`}
      >
        Menu
      </div>
      <a
        className={`flex items-center gap-3 px-3 py-2.5 mb-0.5 rounded-md text-(--fg-muted) no-underline font-medium text-[13.5px] whitespace-nowrap overflow-hidden transition-colors duration-250 cursor-pointer ${isCollapsed ? "justify-center p-2.5" : ""}`}
        data-page="dashboard"
      >
        <LayoutDashboard size={18} />
        <span className={isCollapsed ? "hidden" : ""}>Tableau de bord</span>
      </a>
      <div
        className={`font-(--font-mono) text-[10px] uppercase tracking-[0.14em] text-(--fg-faint) pt-3.5 px-2.5 pb-2 whitespace-nowrap overflow-hidden ${isCollapsed ? "opacity-0 h-0 p-0 m-0" : ""}`}
      >
        Autre
      </div>
      <a
        className={`flex items-center gap-3 px-3 py-2.5 mb-0.5 rounded-md text-(--fg-muted) no-underline font-medium text-[13.5px] whitespace-nowrap overflow-hidden transition-colors duration-250 cursor-pointer ${isCollapsed ? "justify-center p-2.5" : ""}`}
        data-page="dashboard"
      >
        <LayoutDashboard size={18} />
        <span className={isCollapsed ? "hidden" : ""}>Tableau de bord</span>
      </a>

      <div class="sidebar-footer">
        <a class="nav-item">
          <i class="fa-solid fa-arrow-right-from-bracket"></i>
          <span>Déconnexion</span>
        </a>
      </div>
    </aside>
  );
}

export default SideBar;
