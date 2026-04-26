"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* ── GLSL Simplex Noise (Ashima) ── */
const NOISE_GLSL = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.);
  const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(
    i.z+vec4(0.,i1.z,i2.z,1.))
    +i.y+vec4(0.,i1.y,i2.y,1.))
    +i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.;
  vec4 s1=floor(b1)*2.+1.;
  vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);
  m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const vertexShader = /* glsl */ `
${NOISE_GLSL}

attribute float seed;
uniform float uTime;
uniform float uAirQuality; // 0=clean, 1=polluted
uniform vec3 uMouse;       // world-space mouse position
uniform float uMouseActive;

varying vec3 vColor;
varying float vAlpha;

void main() {
  // Slower, lazier drift like real dust motes
  float t = uTime * 0.05;
  vec3 pos = position;
  pos.x += snoise(vec3(position * 0.1 + t * 0.8 + seed)) * 2.0;
  pos.y += snoise(vec3(position * 0.1 + t * 0.5 + seed + 100.0)) * 1.5;
  pos.z += snoise(vec3(position * 0.1 + t * 0.6 + seed + 200.0)) * 2.0;

  // Mouse wind field — repulsion
  if (uMouseActive > 0.5) {
    vec3 toMouse = pos - uMouse;
    float dist = length(toMouse);
    float force = smoothstep(5.0, 0.0, dist) * 3.0;
    pos += normalize(toMouse + 0.001) * force;
  }

  // Natural dust colors: polluted = grayish brown/yellow, clean = faint white/blue
  vec3 cleanColor  = vec3(0.85, 0.9, 0.95);  // pale clean air
  vec3 midColor    = vec3(0.6, 0.55, 0.5);   // dusty gray-brown
  vec3 dirtyColor  = vec3(0.4, 0.3, 0.2);    // dark heavy particulate

  float q = uAirQuality;
  vColor = q < 0.5
    ? mix(cleanColor, midColor, q * 2.0)
    : mix(midColor, dirtyColor, (q - 0.5) * 2.0);

  // More natural color variation per dust mote
  vColor += (seed - 0.5) * 0.15;

  // Fainter alpha for dust
  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  float dist = -mvPos.z;
  vAlpha = smoothstep(60.0, 5.0, dist) * (0.15 + seed * 0.4);

  // Random varying small sizes (real dust isn't huge)
  gl_PointSize = (10.0 + seed * 25.0) / max(dist, 1.0) * 3.0;
  gl_Position = projectionMatrix * mvPos;
}`;

const fragmentShader = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;

void main() {
  // Soft irregular dust shape
  vec2 coord = gl_PointCoord - vec2(0.5);
  float d = length(coord);
  if (d > 0.5) discard;

  // Soft fuzzy center
  float alpha = smoothstep(0.5, 0.1, d) * vAlpha;

  gl_FragColor = vec4(vColor, alpha);
}`;

interface AirParticlesProps {
  count?: number;
  spread?: number;
  airQuality: number; // 0 = clean, 1 = polluted
}

export default function AirParticles({ count = 5000, spread = 40, airQuality }: AirParticlesProps) {
  const meshRef = useRef<THREE.Points>(null);
  const mouseWorld = useRef(new THREE.Vector3(0, 0, 0));
  const mouseActive = useRef(0);
  const { viewport } = useThree();

  const { positions, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread;
      seeds[i] = Math.random();
    }
    return { positions, seeds };
  }, [count, spread]);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uAirQuality: { value: 0 },
    uMouse: { value: new THREE.Vector3(0, 0, 0) },
    uMouseActive: { value: 0 },
  }), []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const mat = meshRef.current.material as THREE.ShaderMaterial;
    mat.uniforms.uTime.value += delta;
    mat.uniforms.uAirQuality.value += (airQuality - mat.uniforms.uAirQuality.value) * 0.03;

    // Mouse → world position on z=0 plane
    const pointer = state.pointer;
    mouseWorld.current.set(
      pointer.x * viewport.width * 0.5,
      pointer.y * viewport.height * 0.5,
      0
    );
    mouseActive.current += ((pointer.x !== 0 || pointer.y !== 0 ? 1 : 0) - mouseActive.current) * 0.1;
    mat.uniforms.uMouse.value.copy(mouseWorld.current);
    mat.uniforms.uMouseActive.value = mouseActive.current;
  });

  return (
    <points ref={meshRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-seed"
          count={count}
          array={seeds}
          itemSize={1}
        />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
