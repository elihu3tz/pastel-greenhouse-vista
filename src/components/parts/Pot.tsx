
import { MeshProps } from "@react-three/fiber";
import React from "react";

export const POT_HEIGHT = 1.2;
export const POT_RADIUS = 0.85;
const POT_COLOR = "#fcbed4"; // Pastel pink

const Pot = (props: MeshProps & { highlight?: boolean }) => {
  const { position = [0, POT_HEIGHT / 2 + 0.2, 0], highlight = false, ...meshProps } = props;
  React.useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.log("[Pot] render", { position, highlight, meshProps });
    }
  }, [position, highlight, meshProps]);
  return (
    <mesh
      position={position}
      {...meshProps}
      castShadow
      receiveShadow
    >
      <cylinderGeometry args={[POT_RADIUS, POT_RADIUS * 1.02, POT_HEIGHT, 36]} />
      <meshStandardMaterial
        color={POT_COLOR}
        transparent
        opacity={highlight ? 1 : 0.9}
        emissive={highlight ? "#ffbdd7" : "#000"}
        emissiveIntensity={highlight ? 0.22 : 0}
        roughness={0.45}
        metalness={0.03}
      />
    </mesh>
  );
};

export default Pot;
