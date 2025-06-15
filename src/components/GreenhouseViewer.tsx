
import { Canvas, ThreeEvent } from "@react-three/fiber";
import { Suspense, useState, useCallback, useMemo, useRef, useEffect } from "react";
import { OrbitControls } from "@react-three/drei";
import Pot, { POT_HEIGHT } from "./parts/Pot";
import Pipe, { PIPE_HEIGHT } from "./parts/Pipe";
import Dripper, { DRIPPER_HEIGHT } from "./parts/Dripper";
import Ground from "./parts/Ground";
import CameraController from "./CameraController";
import ViewControlBar from "./ViewControlBar";
import PartTooltip from "./PartTooltip";
import Spinner from "./Spinner";
import { cn } from "@/lib/utils";
import ErrorBoundary from "./ErrorBoundary";

// Debounce hook (custom for hover)
function useDebouncedValue(value: any, delay = 30) {
  const [debounced, setDebounced] = useState(value);
  const timeoutRef = useRef<NodeJS.Timeout|null>(null);
  const valueRef = useRef(value);

  useEffect(() => {
    valueRef.current = value;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setDebounced(valueRef.current);
    }, delay);
    return () => timeoutRef.current && clearTimeout(timeoutRef.current);
  }, [value, delay]);

  return debounced;
}

type PartType = "pot" | "pipe" | "dripper" | "ground";

const partsMeta = [
  { key: "pot", name: "Titan Pot 17cm", desc: "Pastel Pink Pot" },
  { key: "pipe", name: "13mm Black Pipe", desc: "Pastel Blue Pipe" },
  { key: "dripper", name: "Netafim Dripper", desc: "Pastel Yellow Dripper" },
  { key: "ground", name: "Greenhouse Ground", desc: "Pastel Green Platform" },
] as const;

const partsMetaMap = Object.fromEntries(partsMeta.map(p => [p.key, { name: p.name, desc: p.desc }]));

const GreenhouseViewer = () => {
  // View state: 'iso' | 'top' | 'side' | 'front'
  const [view, setView] = useState<"iso" | "top" | "side" | "front">("iso");
  // Hover state: which part is hovered, and at what screen pos
  const [hoveredPart, setHoveredPart] = useState<null | { part: PartType; event: PointerEvent }>(null);
  const debouncedHoveredPart = useDebouncedValue(hoveredPart, 36);

  // For tooltip position
  const handlePartHover = useCallback(
    (part: PartType, event: ThreeEvent<PointerEvent>) => setHoveredPart({ part, event: event.pointerEvent }),
    []
  );
  const handlePartOut = useCallback(() => setHoveredPart(null), []);

  // Camera keys for resetting
  const [cameraKey, setCameraKey] = useState(0);

  // For camera reset
  const handleResetCamera = () => setCameraKey(k => k + 1);

  // Precompute part positions (ensure [n, n, n])
  const potPosition: [number, number, number] = useMemo(() => [0, POT_HEIGHT / 2 + 0.2, 0], []);
  const pipePosition: [number, number, number] = useMemo(() => [0, POT_HEIGHT + PIPE_HEIGHT / 2 + 0.2, 0], []);
  const dripperPosition: [number, number, number] = useMemo(
    () => [0, POT_HEIGHT + PIPE_HEIGHT + DRIPPER_HEIGHT / 2 + 0.2, 0],
    []
  );

  return (
    <div className="relative w-full h-[600px] rounded-xl shadow-lg border border-border bg-card">
      <ViewControlBar view={view} onView={setView} onReset={handleResetCamera} />
      <Canvas
        camera={{ position: [6, 6, 6], fov: 40 }}
        className="rounded-b-xl select-none"
        shadows
        style={{ width: "100%", height: "100%" }}
      >
        {/* Soft light, simple pale background */}
        <ambientLight intensity={0.55} />
        <directionalLight position={[10, 16, 10]} intensity={0.85} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
        <Suspense fallback={<Spinner />}>
          <ErrorBoundary>
            {/* GROUND */}
            <Ground
              onPointerOver={(e: ThreeEvent<PointerEvent>) => handlePartHover("ground", e)}
              onPointerOut={handlePartOut}
              highlight={debouncedHoveredPart?.part === "ground"}
            />
          </ErrorBoundary>
          <ErrorBoundary>
            <Pot
              position={potPosition}
              onPointerOver={(e: ThreeEvent<PointerEvent>) => handlePartHover("pot", e)}
              onPointerOut={handlePartOut}
              highlight={debouncedHoveredPart?.part === "pot"}
            />
          </ErrorBoundary>
          <ErrorBoundary>
            <Pipe
              position={pipePosition}
              onPointerOver={(e: ThreeEvent<PointerEvent>) => handlePartHover("pipe", e)}
              onPointerOut={handlePartOut}
              highlight={debouncedHoveredPart?.part === "pipe"}
            />
          </ErrorBoundary>
          <ErrorBoundary>
            <Dripper
              position={dripperPosition}
              onPointerOver={(e: ThreeEvent<PointerEvent>) => handlePartHover("dripper", e)}
              onPointerOut={handlePartOut}
              highlight={debouncedHoveredPart?.part === "dripper"}
            />
          </ErrorBoundary>
        </Suspense>
        <CameraController
          view={view}
          cameraKey={cameraKey}
        />
        {/* OrbitControls: safer config for top view */}
        {view !== "top" && (
          <OrbitControls
            enablePan={false}
            maxPolarAngle={view === "side" || view === "front" ? Math.PI / 2 : Math.PI}
            minPolarAngle={0}
            enableZoom={true}
            enableRotate={true}
          />
        )}
        {view === "top" && (
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            enableRotate={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
        )}
      </Canvas>
      {debouncedHoveredPart && (
        <PartTooltip
          partKey={debouncedHoveredPart.part}
          part={partsMetaMap[debouncedHoveredPart.part]}
          event={debouncedHoveredPart.event}
        />
      )}
    </div>
  );
};

export default GreenhouseViewer;
