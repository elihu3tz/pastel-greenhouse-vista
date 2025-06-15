
import { Html } from "@react-three/drei";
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
  event: any;
}) => {
  // Find mouse pos in viewport
  const [pos, setPos] = useState<[number, number]>([0, 0]);
  const ref = useRef<HTMLDivElement|null>(null);

  useEffect(() => {
    if (event && event.clientX != null && event.clientY != null) {
      setPos([event.clientX, event.clientY]);
    }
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
      <div className="rounded-lg border shadow-md px-4 py-2 text-sm bg-card text-foreground font-semibold select-none whitespace-nowrap opacity-95">
        <span className="block mb-1 font-bold text-base">{part.name}</span>
        <span className="block text-[13px] text-muted-foreground">{part.desc}</span>
      </div>
    </div>
  );
};

export default PartTooltip;
