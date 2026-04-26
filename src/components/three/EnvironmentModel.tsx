"use client";

import { useRef, useMemo } from "react";
import { useLoader, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";

interface EnvironmentModelProps {
  scrollProgress: number;
}

export default function EnvironmentModel({ scrollProgress }: EnvironmentModelProps) {
  // Load the OBJ file from the public directory
  const obj = useLoader(OBJLoader, "/environment.obj");
  const groupRef = useRef<THREE.Group>(null);

  // Apply a default material so the OBJ is clearly visible
  useMemo(() => {
    const material = new THREE.MeshStandardMaterial({
      color: "#8a9aa8", // Soft neutral gray-blue
      roughness: 0.7,
      metalness: 0.2,
      side: THREE.DoubleSide
    });
    
    obj.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        (child as THREE.Mesh).material = material;
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [obj]);

  // Rotate the environment based on scroll progress
  useFrame(() => {
    if (groupRef.current) {
      // Rotates up to 180 degrees (Math.PI) across the full scroll length
      groupRef.current.rotation.y = scrollProgress * Math.PI;
    }
  });

  return (
    // Scaled up slightly and moved forward to be more visible
    <group ref={groupRef} position={[0, -5, -5]} scale={1.2}>
      <primitive object={obj} />
    </group>
  );
}
