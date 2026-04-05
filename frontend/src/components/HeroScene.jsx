import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Stars } from "@react-three/drei";

function FloatingCluster() {
  const groupRef = useRef(null);

  useFrame((state, delta) => {
    if (!groupRef.current) {
      return;
    }

    groupRef.current.rotation.y += delta * 0.08;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.14) * 0.18;
  });

  return (
    <group ref={groupRef}>
      <Float speed={2.4} rotationIntensity={1.1} floatIntensity={1.8}>
        <mesh position={[-1.8, 0.9, 0]}>
          <icosahedronGeometry args={[1.1, 1]} />
          <MeshDistortMaterial color="#19a7ff" distort={0.35} speed={2.8} roughness={0.1} />
        </mesh>
      </Float>

      <Float speed={2.1} rotationIntensity={1.4} floatIntensity={1.3}>
        <mesh position={[1.9, -0.6, -0.4]}>
          <torusKnotGeometry args={[0.75, 0.18, 180, 16]} />
          <MeshDistortMaterial color="#ff6b5f" distort={0.22} speed={2.2} roughness={0.2} />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={1.1} floatIntensity={1.2}>
        <mesh position={[0.5, 1.8, -1.2]}>
          <sphereGeometry args={[0.52, 48, 48]} />
          <MeshDistortMaterial color="#32d7a2" distort={0.28} speed={1.6} roughness={0.18} />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 mesh-fade opacity-90">
      <Canvas camera={{ position: [0, 0, 6.5], fov: 52 }} dpr={[1, 1.5]}>
        <color attach="background" args={["#000000"]} />
        <ambientLight intensity={1.8} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} color="#d8f7ff" />
        <pointLight position={[-4, 2, 5]} intensity={2.4} color="#0077ff" />
        <pointLight position={[4, -2, 2]} intensity={1.5} color="#ff8a65" />
        <FloatingCluster />
        <Sparkles count={40} scale={[9, 5, 4]} size={4} speed={0.4} color="#ffffff" />
        <Stars radius={60} depth={20} count={1800} factor={3.2} fade speed={0.8} />
      </Canvas>
    </div>
  );
}
