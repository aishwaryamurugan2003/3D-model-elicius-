"use client";

import { Suspense, useMemo, useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Center, Environment } from "@react-three/drei";
import * as THREE from "three";

/* ─────────────────────────────────────────────────────────
   Single model: robot_cell_at_chalmers_1.8m_points.glb
   Camera sweeps cinematically as user scrolls.
   ───────────────────────────────────────────────────────── */

function RobotCellModel() {
  const { scene } = useGLTF("/robot_cell_at_chalmers_1.8m_points.glb");

  useMemo(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene]);

  return (
    <Center>
      <primitive object={scene} scale={14} />
    </Center>
  );
}

function ScrollCameraController() {
  const targetPos = useRef(new THREE.Vector3(35, 20, 45));
  const targetLookAt = useRef(new THREE.Vector3(0, 2, 0));
  const currentLookAt = useRef(new THREE.Vector3(0, 2, 0));
  // Track mouse globally so parallax works even when overlay cards capture pointer events
  const mouseNorm = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize to -1..1 range, same as Three.js pointer convention
      mouseNorm.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseNorm.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame(({ camera }) => {
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const t = maxScroll > 0 ? Math.min(scrollY / maxScroll, 1) : 0;

    const mouseX = mouseNorm.current.x;
    const mouseY = mouseNorm.current.y;

    // Cinematic orbit — camera sweeps around the model as user scrolls
    const angle = -0.4 + t * 2.8; // ~160 degree sweep
    const radius = THREE.MathUtils.lerp(50, 30, t);
    const baseX = Math.sin(angle) * radius;
    const baseY = THREE.MathUtils.lerp(25, 8, t);
    const baseZ = Math.cos(angle) * radius;

    const lookY = THREE.MathUtils.lerp(3, 0, t);

    // Mouse parallax — always active at every scroll position
    targetPos.current.set(
      baseX + mouseX * 6,
      baseY + mouseY * 4,
      baseZ + mouseX * 2
    );
    targetLookAt.current.set(
      -mouseX * 3,
      lookY + mouseY * 1.5,
      -mouseX * 1
    );

    // Slow smooth interpolation for gentle movement
    camera.position.lerp(targetPos.current, 0.02);
    currentLookAt.current.lerp(targetLookAt.current, 0.02);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}

function SceneLighting() {
  const { scene } = useThree();
  const fog = useMemo(() => new THREE.Fog("#050510", 50, 150), []);

  useEffect(() => {
    scene.fog = fog;
    return () => { scene.fog = null; };
  }, [scene, fog]);

  return (
    <>
      <ambientLight intensity={0.6} color="#e0e0ff" />
      <directionalLight position={[30, 40, 30]} intensity={3.5} color="#ffffff" castShadow shadow-mapSize={[2048, 2048]} />
      <directionalLight position={[-20, 30, -20]} intensity={1.5} color="#aaccff" />
      <pointLight position={[0, 10, -15]} intensity={1.2} color="#F59E0B" distance={80} decay={2} />
      <pointLight position={[-15, -5, 15]} intensity={0.6} color="#3B82F6" distance={60} decay={2} />
    </>
  );
}

export default function IndustrialIoTScene() {
  return (
    <Canvas
      className="!fixed inset-0 w-full h-full"
      camera={{ fov: 50, position: [35, 20, 45] }}
      dpr={[1, 1.5]}
      shadows
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.4,
      }}
    >
      <Suspense fallback={null}>
        <Environment preset="warehouse" />
        <SceneLighting />
        <RobotCellModel />
        <ScrollCameraController />
      </Suspense>
    </Canvas>
  );
}

useGLTF.preload("/robot_cell_at_chalmers_1.8m_points.glb");
