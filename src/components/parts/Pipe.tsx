
import { MeshProps } from "@react-three/fiber";
import React from "react";
import { POT_HEIGHT } from "./Pot";

// Pipe rises above pot, is a slender blue cylinder
export const PIPE_HEIGHT = 1.3;
const PIPE_RADIUS = 0.16;
const PIPE_COLOR = "#b6e4fa"; // Pastel blue

const Pipe = (props: MeshProps & { highlight?: boolean }) => {
  // Calculate Y so bottom touches top of pot
  const { position = [0, POT_HEIGHT + PIPE_HEIGHT / 2 + 0.2, 0], highlight = false, ...meshProps } = props;
  React.useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.log("[Pipe] render", { position, highlight, meshProps });
    }
  }, [position, highlight, meshProps]);
  return (
    <mesh
      position={position}
      {...meshProps}
      castShadow
      receiveShadow
    >
      <cylinderGeometry args={[PIPE_RADIUS, PIPE_RADIUS, PIPE_HEIGHT, 24]} />
      <meshStandardMaterial
        color={PIPE_COLOR}
        transparent
        opacity={highlight ? 1 : 0.9}
        emissive={highlight ? "#b6f0ff" : "#000"}
        emissiveIntensity={highlight ? 0.14 : 0}
        roughness={0.33}
        metalness={0.04}
      />
    </mesh>
  );
};

export default Pipe;
