
import { ArrowUp, ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import React from "react";

type ViewType = "iso" | "top" | "side" | "front";

const VIEWS: { key: ViewType; label: string; icon?: React.ReactNode }[] = [
  { key: "iso", label: "ISO" },
  { key: "top", label: "TOP", icon: <ArrowUp className="w-4 h-4" /> },
  { key: "side", label: "SIDE", icon: <ArrowLeft className="w-4 h-4" /> },
  { key: "front", label: "FRONT", icon: <ArrowRight className="w-4 h-4" /> },
];

const ViewControlBar = ({
  view,
  onView,
  onReset,
}: {
  view: ViewType;
  onView: (v: ViewType) => void;
  onReset: () => void;
}) => (
  <div className="absolute left-0 top-0 z-10 px-4 py-2 flex gap-2 bg-card shadow rounded-t-xl border-b border-border select-none">
    {VIEWS.map((v) => (
      <button
        key={v.key}
        className={cn(
          "flex items-center gap-1 px-3 py-1.5 rounded font-semibold text-sm transition-all",
          view === v.key
            ? "bg-primary text-primary-foreground shadow"
            : "bg-muted text-foreground hover:bg-accent"
        )}
        onClick={() => onView(v.key)}
        tabIndex={0}
        type="button"
      >
        {v.icon}
        {v.label}
      </button>
    ))}
    <button
      className="ml-4 px-3 py-1.5 rounded bg-secondary hover:bg-accent border text-foreground shadow"
      title="Reset camera"
      onClick={onReset}
      tabIndex={0}
      type="button"
    >
      Reset
    </button>
  </div>
);

export default React.memo(ViewControlBar);
