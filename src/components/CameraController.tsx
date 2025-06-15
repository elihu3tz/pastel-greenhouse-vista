
import { useThree } from "@react-three/fiber";
import { useEffect } from "react";

/**
 * CameraController sets the camera position and lookAt for predefined views,
 * and resets the camera when 'cameraKey' changes (i.e. on reset)
 * 
 * Props:
 * - view: 'iso' | 'top' | 'side' | 'front'
 * - cameraKey: updates trigger reset
 */
const CameraController = ({
  view,
  cameraKey,
}: {
  view: "iso" | "top" | "side" | "front";
  cameraKey?: number;
}) => {
  const { camera } = useThree();

  useEffect(() => {
    let pos: [number, number, number];
    let lookAt: [number, number, number] = [0, 1.5, 0]; // focus just above ground
    switch (view) {
      case "top":
        pos = [0, 10, 0.001];
        break;
      case "side":
        pos = [8, 2.5, 0];
        break;
      case "front":
        pos = [0, 2.5, 8];
        break;
      default: // "iso"
        pos = [6, 6, 6];
        break;
    }
    camera.position.set(...pos);
    camera.up.set(0, 1, 0);
    camera.lookAt(...lookAt);
    camera.updateProjectionMatrix();
  }, [view, cameraKey, camera]);
  return null;
};

export default CameraController;
