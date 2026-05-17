import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { Suspense } from "react";

function Car() {
  const { scene } = useGLTF(
    "https://modelviewer.dev/shared-assets/models/Astronaut.glb"
  ); // TEMP SAFE MODEL

  return <primitive object={scene} scale={2} />;
}

export default function CarModel() {
  return (
    <Canvas camera={{ position: [0, 1, 5] }}>
      <ambientLight intensity={1} />
      <directionalLight position={[2, 2, 2]} />

      <Suspense fallback={null}>
        <Car />
      </Suspense>

      <OrbitControls enableZoom={false} autoRotate />
    </Canvas>
  );
}