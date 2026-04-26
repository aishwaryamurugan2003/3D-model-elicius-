"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, Html } from "@react-three/drei";
import * as THREE from "three";

interface TwoWheelerModelProps {
  scrollProgress: number;
}

export default function TwoWheelerModel({ scrollProgress }: TwoWheelerModelProps) {
  // Load the GLTF model
  const { scene } = useGLTF("/two-wheeler.glb");
  const groupRef = useRef<THREE.Group>(null);
  
  // Create an emissive material for the smart mirror display
  const mirrorMaterial = new THREE.MeshStandardMaterial({
    color: "#000000",
    emissive: "#10B981", // Green glow
    emissiveIntensity: 0.8,
    roughness: 0.2,
    metalness: 0.8,
  });

  useFrame((state) => {
    if (!groupRef.current) return;
    
    // Slow hovering effect
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = -1 + Math.sin(t * 1.5) * 0.05;
    
    // Rotate model slowly based on scroll and time
    groupRef.current.rotation.y = (scrollProgress * Math.PI) - 0.2 + Math.sin(t * 0.5) * 0.05;
  });

  // Calculate live PM2.5 based on scroll (polluted -> clean)
  // Polluted ~ 150-300, Clean ~ 10-30
  const pm25Value = Math.max(12, Math.floor(250 * (1 - scrollProgress) + Math.random() * 5));
  const qualityText = scrollProgress > 0.6 ? "GOOD" : scrollProgress > 0.3 ? "MODERATE" : "POOR";
  const qualityColor = scrollProgress > 0.6 ? "#10B981" : scrollProgress > 0.3 ? "#F59E0B" : "#EF4444";

  return (
    <group ref={groupRef} position={[0, -1, 15]} scale={2.5}>
      <primitive object={scene} />
      
      {/* Smart Sensor UI attached to the side view mirror area */}
      {/* Adjust the position coordinates depending on where the mirror is on the actual model */}
      <Html position={[0.4, 0.8, 0.3]} center transform distanceFactor={1.5}>
        <div className="glass-card px-3 py-2 rounded-xl border flex flex-col items-center justify-center pointer-events-none"
             style={{ 
               background: "rgba(0,0,0,0.6)", 
               borderColor: `${qualityColor}50`,
               boxShadow: `0 0 20px ${qualityColor}20` 
             }}>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: qualityColor }} />
            <span className="text-[8px] uppercase tracking-widest text-white/80">PM 2.5 Sensor</span>
          </div>
          <div className="text-2xl font-bold" style={{ color: qualityColor, textShadow: `0 0 10px ${qualityColor}80` }}>
            {pm25Value}
          </div>
          <div className="text-[8px] uppercase tracking-wider font-medium" style={{ color: qualityColor }}>
            {qualityText}
          </div>
        </div>
      </Html>
    </group>
  );
}

useGLTF.preload("/two-wheeler.glb");
