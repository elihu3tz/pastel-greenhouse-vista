
import { useEffect, useRef, useState } from "react";

/**
 * Shows a floating tooltip above the mouse
 * 
 * Props:
 * - partKey: pot | pipe | dripper | ground
 * - part: { name, desc }
 * - event: pointer event
 */
const PartTooltip = ({
  partKey,
  part,
  event,
}: {
  partKey: string;
  part: { name: string; desc: string };
  event: PointerEvent | MouseEvent;
}) => {
  // Track cursor position
  const [pos, setPos] = useState<[number, number]>(() =>
    event && "clientX" in event && "clientY" in event
      ? [event.clientX, event.clientY]
      : [0, 0]
  );
  const ref = useRef<HTMLDivElement|null>(null);

  useEffect(() => {
    // Set initial location instantly (prevents 1st-frame jump)
    if (event && "clientX" in event && "clientY" in event) {
      setPos([event.clientX, event.clientY]);
    }
    // Listen for mousemove only while component is mounted
    const move = (e: MouseEvent) => {
      setPos([e.clientX, e.clientY]);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [event]);

  return (
    <div
      className="pointer-events-none fixed z-50"
      style={{
        left: pos[0] + 14,
        top: pos[1] + 14,
      }}
      ref={ref}
    >
      <div className="rounded-xl border shadow-lg px-4 py-2 text-sm bg-card text-foreground font-semibold select-none whitespace-nowrap opacity-95"
           style={{ boxShadow: "0 8px 32px 0 rgba(80,100,150,.13)" }}
      >
        <span className="block mb-1 font-bold text-base">{part.name}</span>
        <span className="block text-[13px] text-muted-foreground">{part.desc}</span>
      </div>
    </div>
  );
};

export default PartTooltip;
