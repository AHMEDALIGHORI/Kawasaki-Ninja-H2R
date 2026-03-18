import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function MotorcycleModel() {
  const groupRef = useRef<THREE.Group>(null);
  
  // Basic stylized motorcycle using primitives
  const materialProps = { roughness: 0.3, metalness: 0.8, envMapIntensity: 1 };

  useFrame((state) => {
    if (groupRef.current) {
      // Subtle hovering effect
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.02 - 0.5;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      {/* Main Body */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <boxGeometry args={[2.2, 0.5, 0.5]} />
        <meshStandardMaterial color="#10b981" {...materialProps} />
      </mesh>
      
      {/* Engine Block */}
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[1.0, 0.6, 0.4]} />
        <meshStandardMaterial color="#27272a" roughness={0.8} metalness={0.5} />
      </mesh>

      {/* Front Wheel */}
      <mesh position={[1.2, 0.4, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.4, 0.4, 0.2, 32]} />
        <meshStandardMaterial color="#18181b" roughness={0.9} />
      </mesh>
      
      {/* Front Forks */}
      <mesh position={[1.0, 0.9, 0.15]} rotation={[0, 0, -Math.PI / 6]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 1.2, 16]} />
        <meshStandardMaterial color="#d4d4d8" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[1.0, 0.9, -0.15]} rotation={[0, 0, -Math.PI / 6]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 1.2, 16]} />
        <meshStandardMaterial color="#d4d4d8" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Rear Wheel */}
      <mesh position={[-1.2, 0.4, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.4, 0.4, 0.3, 32]} />
        <meshStandardMaterial color="#18181b" roughness={0.9} />
      </mesh>

      {/* Swingarm */}
      <mesh position={[-0.6, 0.4, 0]} rotation={[0, 0, 0]} castShadow>
        <boxGeometry args={[1.2, 0.1, 0.2]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.7} roughness={0.4} />
      </mesh>

      {/* Seat */}
      <mesh position={[-0.2, 1.1, 0]} castShadow>
        <boxGeometry args={[0.8, 0.1, 0.4]} />
        <meshStandardMaterial color="#09090b" roughness={0.9} />
      </mesh>

      {/* Tank */}
      <mesh position={[0.5, 1.15, 0]} castShadow>
        <boxGeometry args={[0.6, 0.3, 0.5]} />
        <meshStandardMaterial color="#10b981" {...materialProps} />
      </mesh>

      {/* Windshield */}
      <mesh position={[0.9, 1.3, 0]} rotation={[0, 0, -Math.PI / 6]}>
        <boxGeometry args={[0.05, 0.5, 0.4]} />
        <meshPhysicalMaterial 
          color="#ffffff" 
          transmission={0.9} 
          opacity={1} 
          roughness={0.1} 
          thickness={0.1} 
          transparent
        />
      </mesh>
      
      {/* Headlight */}
      <mesh position={[1.2, 1.0, 0]} rotation={[0, 0, -Math.PI / 6]}>
        <boxGeometry args={[0.1, 0.2, 0.3]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
      </mesh>
      
      {/* Tail light */}
      <mesh position={[-1.1, 1.05, 0]}>
        <boxGeometry args={[0.1, 0.1, 0.3]} />
        <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={1} />
      </mesh>
    </group>
  );
}

export default function ModelViewer() {
  return (
    <div className="relative w-full h-[500px] rounded-[2rem] overflow-hidden border border-zinc-800 shadow-2xl bg-zinc-950 mb-16">
      <div className="absolute top-4 left-4 z-10">
        <h3 className="text-emerald-500 font-black uppercase tracking-widest text-sm drop-shadow-md">
          Interactive 3D Viewer
        </h3>
        <p className="text-zinc-400 text-xs font-mono mt-1">
          Drag to rotate • Scroll to zoom
        </p>
      </div>

      <Canvas shadows camera={{ position: [4, 2, 5], fov: 45 }}>
        <color attach="background" args={['#111827']} />
        
        <ambientLight intensity={0.8} />
        <directionalLight 
          position={[5, 10, 5]} 
          intensity={1.5} 
          castShadow 
          shadow-mapSize={[1024, 1024]} 
        />
        
        <MotorcycleModel />
        
        <ContactShadows 
          position={[0, -0.5, 0]} 
          opacity={0.8} 
          scale={10} 
          blur={1} 
          far={10} 
          resolution={256} 
          color="#000000" 
        />
        
        <Environment preset="city" />
        <OrbitControls 
          enablePan={false} 
          minPolarAngle={Math.PI / 4} 
          maxPolarAngle={Math.PI / 2 - 0.05} 
          minDistance={3} 
          maxDistance={10} 
          autoRotate={true}
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
