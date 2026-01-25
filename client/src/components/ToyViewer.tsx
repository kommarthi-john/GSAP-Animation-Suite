import { Canvas } from "@react-three/fiber";
import { OrbitControls, MeshDistortMaterial, Sphere, Float } from "@react-three/drei";

export function ToyViewer() {
  return (
    <div className="w-full h-full min-h-[400px]">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
        <pointLight position={[-10, -10, -10]} />
        
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
          <Sphere args={[1.5, 64, 64]}>
            <MeshDistortMaterial
              color="#00f0ff"
              speed={2}
              distort={0.4}
              radius={1}
              metalness={0.8}
              roughness={0.2}
            />
          </Sphere>
        </Float>
        
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}
