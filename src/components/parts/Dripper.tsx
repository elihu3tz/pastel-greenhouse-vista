
import { MeshProps } from "@react-three/fiber";
import React from "react";
import { POT_HEIGHT } from "./Pot";
import { PIPE_HEIGHT } from "./Pipe";

// Small cylinder, like a coin on top of the pipe
export const DRIPPER_HEIGHT = 0.13;
const DRIPPER_RADIUS = 0.27;
const DRIPPER_COLOR = "#ffe9a7"; // Pastel yellow

const Dripper = (props: MeshProps & { highlight?: boolean }) => {
  const { position = [0, POT_HEIGHT + PIPE_HEIGHT + DRIPPER_HEIGHT / 2 + 0.2, 0], highlight = false, ...meshProps } = props;
  React.useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.log("[Dripper] render", { position, highlight, meshProps });
    }
  }, [position, highlight, meshProps]);
  return (
    <mesh
      position={position}
      {...meshProps}
      castShadow
      receiveShadow
    >
      <cylinderGeometry args={[DRIPPER_RADIUS, DRIPPER_RADIUS * 0.93, DRIPPER_HEIGHT, 22]} />
      <meshStandardMaterial
        color={DRIPPER_COLOR}
        transparent
        opacity={highlight ? 1 : 0.96}
        emissive={highlight ? "#fffaa7" : "#000"}
        emissiveIntensity={highlight ? 0.19 : 0}
        roughness={0.21}
        metalness={0.08}
      />
    </mesh>
  );
};

export default Dripper;
