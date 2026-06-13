"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Center, Environment } from "@react-three/drei";
import * as THREE from "three";

interface FactorySceneProps {
  // We no longer need to pass scrollProgress, we will compute it natively
}

function FactoryModel() {
  const { scene } = useGLTF("/factory_industrial_installation.glb");

  useMemo(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene]);

  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;
    // Calculate scroll progress from 0 to 1 natively
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const t = maxScroll > 0 ? scrollY / maxScroll : 0;

    // Rotate the model slightly as we scroll
    groupRef.current.rotation.y = t * Math.PI * 0.5; // 90 degree rotation across the page
  });

  return (
    <Center position={[0, 0, 0]}>
      <group ref={groupRef}>
        <primitive object={scene} scale={0.3} />
      </group>
    </Center>
  );
}

function CameraController() {
  const targetLookAt = useRef(new THREE.Vector3());
  const currentLookAt = useRef(new THREE.Vector3());

  useFrame((state) => {
    const { camera } = state;
    // Calculate scroll progress natively for smooth 60fps tracking
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const t = maxScroll > 0 ? scrollY / maxScroll : 0;

    // Mouse parallax offset (-1 to 1)
    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;

    // Base camera position based on scroll
    const baseX = THREE.MathUtils.lerp(35, -15, t);
    const baseY = THREE.MathUtils.lerp(25, 10, t);
    const baseZ = THREE.MathUtils.lerp(45, 20, t);

    // Add mouse influence to the camera position
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, baseX + mouseX * 5, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, baseY + mouseY * 5, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, baseZ, 0.05);

    // Base look target based on scroll
    targetLookAt.current.set(
      THREE.MathUtils.lerp(0, 5, t),
      THREE.MathUtils.lerp(0, 0, t),
      THREE.MathUtils.lerp(0, -5, t)
    );

    // Add mouse influence to the look target (inverse of position for a nice parallax orbit feel)
    targetLookAt.current.x -= mouseX * 2;
    targetLookAt.current.y += mouseY * 2;

    // Smoothly interpolate the actual look target
    currentLookAt.current.lerp(targetLookAt.current, 0.05);
    camera.lookAt(currentLookAt.current);
  });
  return null;
}

export default function FactoryScene() {
  return (
    <Canvas
      className="!fixed inset-0 w-full h-full"
      camera={{ fov: 45, position: [30, 20, 40] }}
      dpr={[1, 1.5]}
      shadows
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
    >
      <Suspense fallback={null}>
        {/* Contrast lighting to show depth and shadows */}
        <ambientLight intensity={0.4} color="#ffffff" />
        <directionalLight position={[20, 30, 20]} intensity={2.0} color="#ffffff" castShadow shadow-mapSize={[2048, 2048]} />
        <directionalLight position={[-20, 20, -20]} intensity={0.8} color="#e0f0ff" />

        {/* Essential for PBR reflections (makes metal look like metal and floor look glossy) */}
        <Environment preset="warehouse" />

        <FactoryModel />
        <CameraController />
      </Suspense>
    </Canvas>
  );
}

useGLTF.preload("/factory_industrial_installation.glb");
