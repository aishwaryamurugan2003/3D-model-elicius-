"use client";

import { useMemo, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface SceneEnvironmentProps {
  scrollProgress: number;
}

export default function SceneEnvironment({ scrollProgress }: SceneEnvironmentProps) {
  const { scene } = useThree();

  // Persistent fog + color objects
  const fogColor = useMemo(() => new THREE.Color(), []);
  const fog = useMemo(() => new THREE.Fog("#08060f", 20, 55), []);

  // Attach fog once
  useEffect(() => {
    scene.fog = fog;
    return () => {
      scene.fog = null;
    };
  }, [scene, fog]);

  useFrame(() => {
    const urbanFog = new THREE.Color("#08060f"); // polluted vibe
    const cleanFog = new THREE.Color("#040a08"); // fresh green tone

    // Smooth interpolation
    fogColor.lerpColors(urbanFog, cleanFog, scrollProgress);

    // Apply to actual fog
    fog.color.copy(fogColor);

    // Optional: dynamic density shift (VERY impactful)
    fog.near = THREE.MathUtils.lerp(20, 30, scrollProgress);
    fog.far = THREE.MathUtils.lerp(55, 80, scrollProgress);
  });

  return (
    <>
      {/* Ambient fill */}
      <ambientLight intensity={0.08} color="#b0a0d0" />

      {/* Golden hour key light */}
      <directionalLight
        position={[20, 25, 15]}
        intensity={0.35}
        color="#FFB347"
      />

      {/* Cool contrast fill */}
      <directionalLight
        position={[-15, 10, -8]}
        intensity={0.12}
        color="#87CEEB"
      />

      {/* Tech rim light */}
      <pointLight
        position={[0, 5, -15]}
        intensity={0.15}
        color="#6E24FF"
        distance={40}
        decay={2}
      />

      {/* Ground environmental glow */}
      <pointLight
        position={[0, -5, 0]}
        intensity={0.1}
        color="#10B981"
        distance={25}
        decay={2}
      />
    </>
  );
}