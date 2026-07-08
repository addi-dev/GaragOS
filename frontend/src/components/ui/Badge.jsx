import {
  CircleAlert,
  Ban,
  Circle,
  CircleCheck,
  Clock,
  Loader2,
  CircleX,
} from "lucide-react";

function Badge({type}) {
  const STATUS_CONFIG = {
    active: {
      label: "Active",
      color: "var(--emerald)",
      bg: "var(--emerald-bg)",
      icon: CircleCheck,
    },
    inactive: {
      label: "Inactive",
      color: "var(--rose)",
      bg: "var(--rose-bg)",
      icon: Circle,
    },
    pending: { label: "Pending", color: "var(--amber)", bg: "var(--amber-bg)", icon: Clock },
    error: { label: "Error", color: "", bg: "", icon: CircleX },
    processing: { label: "Processing", color: "", bg: "", icon: Loader2 },
    warning: { label: "Warning", color: "", bg: "", icon: CircleAlert },
    cancelled: { label: "Canceled", color: "", bg: "", icon: Ban },
  };
  const {label, color, bg, icon: Icon} = STATUS_CONFIG[type]
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1.25 rounded-full text-[11.5px] font-semibold border border-dashed`}
      style={{ color, backgroundColor :bg}}
    >
      {<Icon />} {label}
    </span>
  );
}

export default Badge;
