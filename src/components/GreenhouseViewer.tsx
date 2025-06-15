import { Canvas } from "@react-three/fiber";
import { Suspense, useState, useCallback } from "react";
import { OrbitControls, Html, useCursor } from "@react-three/drei";
import Pot from "./parts/Pot";
import Pipe from "./parts/Pipe";
import Dripper from "./parts/Dripper";
import Ground from "./parts/Ground";
import CameraController from "./CameraController";
import ViewControlBar from "./ViewControlBar";
import PartTooltip from "./PartTooltip";
import { cn } from "@/lib/utils";
import ErrorBoundary from "./ErrorBoundary";

type PartType = "pot" | "pipe" | "dripper" | "ground";

const partsMeta = {
  pot: { name: "Titan Pot 17cm", desc: "Pastel Pink Pot" },
  pipe: { name: "13mm Black Pipe", desc: "Pastel Blue Pipe" },
  dripper: { name: "Netafim Dripper", desc: "Pastel Yellow Dripper" },
  ground: { name: "Greenhouse Ground", desc: "Pastel Green Platform" },
};

const GreenhouseViewer = () => {
  // View state: 'iso' | 'top' | 'side' | 'front'
  const [view, setView] = useState<"iso" | "top" | "side" | "front">("iso");
  // Hover state: which part is hovered, and at what screen pos
  const [hoveredPart, setHoveredPart] = useState<null | { part: PartType; event: any }>(null);

  // For tooltip position
  const handlePartHover = useCallback(
    (part: PartType, event: any) => setHoveredPart({ part, event }),
    []
  );
  const handlePartOut = useCallback(() => setHoveredPart(null), []);

  // Camera keys for resetting
  const [cameraKey, setCameraKey] = useState(0);

  // For camera reset
  const handleResetCamera = () => setCameraKey(k => k + 1);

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
        <Suspense fallback={null}>
          <ErrorBoundary>
            {/* GROUND */}
            <Ground
              onPointerOver={e => handlePartHover("ground", e)}
              onPointerOut={handlePartOut}
              highlight={hoveredPart?.part === "ground"}
            />
          </ErrorBoundary>
          <ErrorBoundary>
            <Pot
              position={[0, 1.6, 0]}
              onPointerOver={e => handlePartHover("pot", e)}
              onPointerOut={handlePartOut}
              highlight={hoveredPart?.part === "pot"}
            />
          </ErrorBoundary>
          <ErrorBoundary>
            <Pipe
              position={[0, 2.2, 0]}
              onPointerOver={e => handlePartHover("pipe", e)}
              onPointerOut={handlePartOut}
              highlight={hoveredPart?.part === "pipe"}
            />
          </ErrorBoundary>
          <ErrorBoundary>
            <Dripper
              position={[0, 2.33, 0]}
              onPointerOver={e => handlePartHover("dripper", e)}
              onPointerOut={handlePartOut}
              highlight={hoveredPart?.part === "dripper"}
            />
          </ErrorBoundary>
        </Suspense>
        <CameraController
          view={view}
          cameraKey={cameraKey}
        />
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
          // No OrbitControls in top-down
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            enableRotate={false}
            maxPolarAngle={0}
            minPolarAngle={0}
          />
        )}
      </Canvas>
      {hoveredPart && (
        <PartTooltip
          partKey={hoveredPart.part}
          part={partsMeta[hoveredPart.part]}
          event={hoveredPart.event}
        />
      )}
    </div>
  );
};

export default GreenhouseViewer;
