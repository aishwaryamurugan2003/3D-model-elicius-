"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom, ToneMapping } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import AirParticles from "./AirParticles";
import CameraController from "./CameraController";

interface AirQualitySceneProps {
  scrollProgress: number; // 0 → 1
}

export default function AirQualityScene({ scrollProgress }: AirQualitySceneProps) {
  // Air quality: starts polluted (1.0), becomes clean (0.0) as user scrolls
  const airQuality = Math.max(0, 1 - scrollProgress * 1.5);

  return (
    <Canvas
      className="!fixed inset-0 w-full h-full"
      camera={{ fov: 50, near: 0.1, far: 100, position: [0, 2, 30] }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true, // Transparent canvas to show HTML background image
        powerPreference: "high-performance",
      }}
    >
      <Suspense fallback={null}>
        <AirParticles count={3000} spread={35} airQuality={airQuality} />
        <CameraController scrollProgress={scrollProgress} />

        {/* Post-processing: Subtle bloom so it doesn't look like neon */}
        <EffectComposer>
          <Bloom
            intensity={0.15}
            luminanceThreshold={0.5}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
}
