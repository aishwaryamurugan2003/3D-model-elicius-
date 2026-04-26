"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface CameraControllerProps {
  scrollProgress: number;
}

export default function CameraController({ scrollProgress }: CameraControllerProps) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 2, 30));
  const currentPos = useRef(new THREE.Vector3(0, 2, 30));

  useFrame((state) => {
    const pointer = state.pointer;

    // Scroll-driven camera path (cinematic movement)
    // Phase 0-0.3: Urban street view (slightly hazy, camera higher)
    // Phase 0.3-0.7: Transition to cleaner park-like view
    // Phase 0.7-1.0: Focus shift, camera closer
    const t = scrollProgress;

    target.current.set(
      -2 + t * 4 + pointer.x * 2.5,
      3 - t * 1.5 + pointer.y * 1.5,
      30 - t * 10
    );

    // Smooth lerp camera position
    currentPos.current.lerp(target.current, 0.04);
    camera.position.copy(currentPos.current);

    // Look slightly below center for cinematic feel
    camera.lookAt(0, -1 + t * 0.5, 0);
  });

  return null;
}
