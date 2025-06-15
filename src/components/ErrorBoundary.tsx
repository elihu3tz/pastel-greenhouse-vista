
import React from "react";
import { Html } from "@react-three/drei";

/**
 * Simple error boundary for 3D scene elements
 * 
 * Usage: wrap any error-prone part in <ErrorBoundary><YourPart ... /></ErrorBoundary>
 * If error: shows error message and children are not rendered.
 */
class ErrorBoundary extends React.Component<{children: React.ReactNode}, {hasError: boolean, error: any}> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }
  componentDidCatch(error: any, errorInfo: any) {
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.error("ErrorBoundary caught error:", error, errorInfo);
    }
  }
  render() {
    if (this.state.hasError) {
      return (
        <group>
          {/* Fallback mesh - red box at center */}
          <mesh position={[0, 1.5, 0]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#e25555" />
          </mesh>
          <Html center style={{ color: 'red', background: 'white', padding: 8, borderRadius: 6 }}>
            <strong>3D Part Failed</strong>
            <br />
            {this.state.error?.toString()}
          </Html>
        </group>
      );
    }
    return this.props.children as any;
  }
}

export default ErrorBoundary;

