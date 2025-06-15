
import { MeshProps } from "@react-three/fiber";

// Big thin plane representing the floor/ground
const GROUND_COLOR = "#e8fad2"; // Pastel green

const Ground = (props: MeshProps & { highlight?: boolean }) => {
  // Destructure highlight so it doesn't end up as a mesh prop
  const { highlight = false, ...meshProps } = props;
  return (
    <mesh
      position={[0, 0, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
      {...meshProps}
      receiveShadow
    >
      <planeGeometry args={[6, 6]} />
      <meshStandardMaterial
        color={GROUND_COLOR}
        transparent
        opacity={highlight ? 1 : 0.99}
        emissive={highlight ? "#dafae8" : "#000"}
        emissiveIntensity={highlight ? 0.07 : 0}
        roughness={0.4}
        metalness={0.04}
      />
    </mesh>
  );
};

export default Ground;
