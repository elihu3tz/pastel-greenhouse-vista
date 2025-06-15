
import { MeshProps } from "@react-three/fiber";

const POT_COLOR = "#fcbed4"; // Pastel pink
const POT_HEIGHT = 1.2;
const POT_RADIUS = 0.85;

const Pot = (props: MeshProps & { highlight?: boolean }) => {
  const { position = [0, POT_HEIGHT / 2 + 0.2, 0], highlight = false, ...meshProps } = props;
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
