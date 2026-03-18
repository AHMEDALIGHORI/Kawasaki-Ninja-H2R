import { useRef, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';
import { Volume2, VolumeX } from 'lucide-react';

function HolographicMotorcycle() {
  const group = useRef<THREE.Group>(null);
  const material = new THREE.MeshStandardMaterial({
    color: '#10b981',
    wireframe: true,
    emissive: '#10b981',
    emissiveIntensity: 0.8,
    transparent: true,
    opacity: 0.8,
  });

  const solidMaterial = new THREE.MeshStandardMaterial({
    color: '#064e3b',
    roughness: 0.2,
    metalness: 0.8,
    transparent: true,
    opacity: 0.9,
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={group} scale={0.8} position={[0, -0.5, 0]}>
        {/* Rear Wheel */}
        <mesh position={[-1.8, 0.6, 0]} rotation={[Math.PI / 2, 0, 0]} material={material}>
          <torusGeometry args={[0.6, 0.2, 16, 32]} />
        </mesh>
        <mesh position={[-1.8, 0.6, 0]} rotation={[Math.PI / 2, 0, 0]} material={solidMaterial}>
          <cylinderGeometry args={[0.5, 0.5, 0.3, 32]} />
        </mesh>

        {/* Front Wheel */}
        <mesh position={[1.8, 0.6, 0]} rotation={[Math.PI / 2, 0, 0]} material={material}>
          <torusGeometry args={[0.6, 0.15, 16, 32]} />
        </mesh>
        <mesh position={[1.8, 0.6, 0]} rotation={[Math.PI / 2, 0, 0]} material={solidMaterial}>
          <cylinderGeometry args={[0.5, 0.5, 0.2, 32]} />
        </mesh>

        {/* Swingarm */}
        <mesh position={[-1, 0.6, 0]} rotation={[0, 0, -0.2]} material={material}>
          <boxGeometry args={[1.8, 0.2, 0.3]} />
        </mesh>

        {/* Main Chassis / Engine Block */}
        <mesh position={[0, 1.2, 0]} rotation={[0, 0, 0.1]} material={material}>
          <boxGeometry args={[1.5, 1.2, 0.8]} />
        </mesh>
        <mesh position={[0, 1.2, 0]} rotation={[0, 0, 0.1]} material={solidMaterial}>
          <boxGeometry args={[1.4, 1.1, 0.7]} />
        </mesh>

        {/* Fuel Tank */}
        <mesh position={[0.2, 2.0, 0]} rotation={[0, 0, -0.1]} material={material}>
          <capsuleGeometry args={[0.4, 1.2, 16, 16]} />
        </mesh>

        {/* Front Fairing / Nose */}
        <mesh position={[1.5, 1.6, 0]} rotation={[0, 0, -0.6]} material={material}>
          <coneGeometry args={[0.5, 1.5, 4]} />
        </mesh>

        {/* Windshield */}
        <mesh position={[1.2, 2.2, 0]} rotation={[0, 0, -0.8]} material={solidMaterial}>
          <planeGeometry args={[0.6, 0.8]} />
        </mesh>

        {/* Tail Section */}
        <mesh position={[-1.2, 1.8, 0]} rotation={[0, 0, 0.4]} material={material}>
          <boxGeometry args={[1.2, 0.3, 0.5]} />
        </mesh>

        {/* Exhaust */}
        <mesh position={[-1.5, 0.8, 0.4]} rotation={[0, 0, 0.2]} material={solidMaterial}>
          <cylinderGeometry args={[0.15, 0.2, 1.2, 16]} />
        </mesh>

        {/* Forks */}
        <mesh position={[1.5, 1.4, 0.2]} rotation={[0, 0, -0.4]} material={solidMaterial}>
          <cylinderGeometry args={[0.05, 0.05, 1.8, 16]} />
        </mesh>
        <mesh position={[1.5, 1.4, -0.2]} rotation={[0, 0, -0.4]} material={solidMaterial}>
          <cylinderGeometry args={[0.05, 0.05, 1.8, 16]} />
        </mesh>

        {/* Aerodynamic Wings (H2R signature) */}
        <mesh position={[1.2, 1.5, 0.6]} rotation={[0.2, 0, -0.2]} material={material}>
          <boxGeometry args={[0.6, 0.05, 0.4]} />
        </mesh>
        <mesh position={[1.2, 1.5, -0.6]} rotation={[-0.2, 0, -0.2]} material={material}>
          <boxGeometry args={[0.6, 0.05, 0.4]} />
        </mesh>
        
        {/* Upper Wings */}
        <mesh position={[1.0, 1.9, 0.5]} rotation={[0.3, 0, -0.4]} material={material}>
          <boxGeometry args={[0.4, 0.05, 0.3]} />
        </mesh>
        <mesh position={[1.0, 1.9, -0.5]} rotation={[-0.3, 0, -0.4]} material={material}>
          <boxGeometry args={[0.4, 0.05, 0.3]} />
        </mesh>
      </group>
    </Float>
  );
}

// Custom hook for procedural cyber-mechanical audio
function useTelemetryAudio() {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<any>({});
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new AudioContext();
    audioCtxRef.current = ctx;

    // 1. Engine Hum (Low frequency sawtooth)
    const humOsc = ctx.createOscillator();
    const humFilter = ctx.createBiquadFilter();
    humOsc.type = 'sawtooth';
    humOsc.frequency.value = 40; // Deep idle hum
    humFilter.type = 'lowpass';
    humFilter.frequency.value = 150; // Muffled initially

    // 2. Electronic Whir / Scanner (Sine wave modulated by LFO)
    const whirOsc = ctx.createOscillator();
    const whirLfo = ctx.createOscillator();
    const whirLfoGain = ctx.createGain();
    whirOsc.type = 'sine';
    whirOsc.frequency.value = 200;
    whirLfo.type = 'sine';
    whirLfo.frequency.value = 2; // 2 pulses per second
    whirLfoGain.gain.value = 20; // Pitch modulation depth

    whirLfo.connect(whirLfoGain);
    whirLfoGain.connect(whirOsc.frequency);

    // Master Gain for volume control
    const masterGain = ctx.createGain();
    masterGain.gain.value = 0; // Start muted

    // Routing
    humOsc.connect(humFilter);
    humFilter.connect(masterGain);
    whirOsc.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Start oscillators
    humOsc.start();
    whirOsc.start();
    whirLfo.start();

    nodesRef.current = { humOsc, humFilter, whirOsc, whirLfo, masterGain };

    return () => {
      humOsc.stop();
      whirOsc.stop();
      whirLfo.stop();
      ctx.close();
    };
  }, []);

  const toggleAudio = () => {
    const ctx = audioCtxRef.current;
    const { masterGain } = nodesRef.current;
    if (!ctx || !masterGain) return;

    if (isEnabled) {
      // Fade out
      masterGain.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
      setIsEnabled(false);
    } else {
      // Resume context (required by browsers) and fade in
      ctx.resume();
      masterGain.gain.setTargetAtTime(0.08, ctx.currentTime, 0.1);
      setIsEnabled(true);
    }
  };

  const interactStart = () => {
    if (!isEnabled) return;
    const ctx = audioCtxRef.current;
    const { humOsc, humFilter, whirOsc, whirLfo, masterGain } = nodesRef.current;
    if (!ctx) return;

    // Rev up engine hum
    humOsc.frequency.setTargetAtTime(60, ctx.currentTime, 0.1);
    humFilter.frequency.setTargetAtTime(400, ctx.currentTime, 0.1);
    
    // Speed up electronic whir
    whirOsc.frequency.setTargetAtTime(350, ctx.currentTime, 0.1);
    whirLfo.frequency.setTargetAtTime(8, ctx.currentTime, 0.1);
    
    // Increase overall volume slightly
    masterGain.gain.setTargetAtTime(0.15, ctx.currentTime, 0.1);
  };

  const interactEnd = () => {
    if (!isEnabled) return;
    const ctx = audioCtxRef.current;
    const { humOsc, humFilter, whirOsc, whirLfo, masterGain } = nodesRef.current;
    if (!ctx) return;

    // Return to idle state smoothly
    humOsc.frequency.setTargetAtTime(40, ctx.currentTime, 0.5);
    humFilter.frequency.setTargetAtTime(150, ctx.currentTime, 0.5);
    
    whirOsc.frequency.setTargetAtTime(200, ctx.currentTime, 0.5);
    whirLfo.frequency.setTargetAtTime(2, ctx.currentTime, 0.5);
    
    masterGain.gain.setTargetAtTime(0.08, ctx.currentTime, 0.5);
  };

  return { isEnabled, toggleAudio, interactStart, interactEnd };
}

export default function MotorcycleModel() {
  const { isEnabled, toggleAudio, interactStart, interactEnd } = useTelemetryAudio();

  return (
    <div className="w-full h-full min-h-[400px] md:min-h-[500px] cursor-move relative">
      <div className="absolute top-4 left-4 z-10 pointer-events-none">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-900/80 border border-emerald-500/30 backdrop-blur-sm">
          <span className={`w-2 h-2 rounded-full ${isEnabled ? 'bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]' : 'bg-zinc-600'}`}></span>
          <span className={`text-xs font-mono font-bold uppercase tracking-widest ${isEnabled ? 'text-emerald-400' : 'text-zinc-500'}`}>
            {isEnabled ? 'Telemetry Audio Active' : 'Audio Standby'}
          </span>
        </div>
      </div>

      <div className="absolute top-4 right-4 z-10">
        <button 
          onClick={toggleAudio}
          className={`physical-button p-2 rounded-md flex items-center justify-center border transition-colors ${isEnabled ? 'border-emerald-500 bg-emerald-900/20 shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'border-zinc-700 bg-zinc-800'}`}
          title={isEnabled ? "Mute Telemetry Audio" : "Enable Telemetry Audio"}
        >
          {isEnabled ? <Volume2 size={18} className="text-emerald-400 drop-shadow-[0_0_5px_rgba(16,185,129,0.8)]" /> : <VolumeX size={18} className="text-zinc-500" />}
        </button>
      </div>

      <div className="absolute bottom-4 right-4 z-10 pointer-events-none text-right">
        <p className="text-xs font-mono text-emerald-500/70 drop-shadow-md">DRAG TO ROTATE</p>
        <p className="text-xs font-mono text-emerald-500/70 drop-shadow-md">SCROLL TO ZOOM</p>
      </div>
      
      <Canvas camera={{ position: [5, 3, 6], fov: 45 }}>
        <color attach="background" args={['#09090b']} />
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#10b981" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#059669" />
        
        <HolographicMotorcycle />
        
        <OrbitControls 
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={1.5}
          maxPolarAngle={Math.PI / 2 + 0.1}
          minDistance={3}
          maxDistance={12}
          onStart={interactStart}
          onEnd={interactEnd}
        />
        
        <ContactShadows 
          position={[0, -1.2, 0]} 
          opacity={0.8} 
          scale={15} 
          blur={2.5} 
          far={4} 
          color="#10b981" 
        />
        
        {/* Grid floor for telemetry look */}
        <gridHelper args={[20, 20, '#064e3b', '#064e3b']} position={[0, -1.2, 0]} />
      </Canvas>
    </div>
  );
}
