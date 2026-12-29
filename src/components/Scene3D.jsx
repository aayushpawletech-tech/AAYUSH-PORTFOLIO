import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Environment } from "@react-three/drei";
import { useRef } from "react";

function Sculpture() {
  const group = useRef();

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.35 + state.pointer.x * 0.3;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
      <group ref={group}>
        <mesh>
          <torusKnotGeometry args={[1.15, 0.13, 180, 24, 2, 3]} />
          <meshPhysicalMaterial
            color="#cbd5e1"
            metalness={1}
            roughness={0.1}
            clearcoat={1}
          />
        </mesh>

        <mesh position={[1.8, 1.2, -0.5]} scale={0.45}>
          <icosahedronGeometry args={[1, 1]} />
          <meshPhysicalMaterial
            color="#b9f56a"
            emissive="#8fcb40"
            emissiveIntensity={1.5}
            metalness={0.7}
            roughness={0.15}
            wireframe
          />
        </mesh>

        <mesh position={[-1.8, -1.2, -0.8]} scale={0.35}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#b9f56a"
            emissive="#b9f56a"
            emissiveIntensity={1}
            wireframe
          />
        </mesh>
      </group>
    </Float>
  );
}

function MovingRing() {
  const ring = useRef();

  useFrame((state) => {
    if (ring.current) {
      ring.current.rotation.x = state.clock.elapsedTime * 0.25;
      ring.current.rotation.y = state.clock.elapsedTime * 0.4;
    }
  });

  return (
    <mesh ref={ring} position={[2, -0.8, -1]}>
      <torusGeometry args={[1.5, 0.025, 16, 100]} />
      <meshStandardMaterial
        color="#b9f56a"
        emissive="#b9f56a"
        emissiveIntensity={2}
      />
    </mesh>
  );
}

export default function Scene3D() {
  return (
    <div className="scene-container">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 5, 5]} intensity={3} />
        <pointLight position={[-3, -2, 3]} color="#b9f56a" intensity={30} />
        <pointLight position={[3, 2, 2]} color="#6b9c36" intensity={15} />
        <Sculpture />
        <MovingRing />
        <Sparkles count={85} scale={7} size={2} speed={0.7} color="#b9f56a" />
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}

