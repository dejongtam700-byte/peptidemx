"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/** Perfil de vial genérico (no replica ningún envase comercial). */
function useVialGeometry() {
  return useMemo(() => {
    const p: THREE.Vector2[] = [];
    const R = 0.42, H = 1.5, neck = 0.25, shoulder = 0.18;
    p.push(new THREE.Vector2(0, 0));
    for (let i = 0; i <= 8; i++) {
      const a = (i / 8) * (Math.PI / 2);
      p.push(new THREE.Vector2(R - 0.07 + Math.sin(a) * 0.07, 0.07 - Math.cos(a) * 0.07));
    }
    p.push(new THREE.Vector2(R, H));
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      p.push(new THREE.Vector2(R - (R - neck) * (1 - Math.cos((t * Math.PI) / 2)) , H + t * shoulder));
    }
    p.push(new THREE.Vector2(neck, H + shoulder + 0.12));
    p.push(new THREE.Vector2(neck + 0.04, H + shoulder + 0.14));
    p.push(new THREE.Vector2(neck + 0.04, H + shoulder + 0.2));
    return new THREE.LatheGeometry(p, 72);
  }, []);
}

function Vial({ position, tint, liquid = 0.55, scale = 1, phase = 0, still }: { position: [number, number, number]; tint: string; liquid?: number; scale?: number; phase?: number; still: boolean }) {
  const glass = useVialGeometry();
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current || still) return;
    ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.25 + phase) * 0.35 + phase;
  });
  const H = 1.5;
  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh geometry={glass} castShadow>
        <meshPhysicalMaterial transmission={1} thickness={0.12} roughness={0.02} ior={1.45} clearcoat={1} clearcoatRoughness={0.03} color="#dff3fa" specularIntensity={1} envMapIntensity={1.2} transparent opacity={0.55} depthWrite={false} />
      </mesh>
      <mesh position={[0, (H * liquid) / 2 + 0.02, 0]}>
        <cylinderGeometry args={[0.385, 0.385, H * liquid, 64]} />
        <meshPhysicalMaterial color={tint} roughness={0.15} metalness={0} clearcoat={0.6} emissive={tint} emissiveIntensity={0.35} transparent opacity={0.72} />
      </mesh>
      {/* tapa metálica con engargolado */}
      <mesh position={[0, H + 0.42, 0]} castShadow>
        <cylinderGeometry args={[0.31, 0.31, 0.24, 64]} />
        <meshStandardMaterial color="#d4dce6" metalness={1} roughness={0.22} envMapIntensity={1.6} />
      </mesh>
      <mesh position={[0, H + 0.555, 0]}>
        <cylinderGeometry args={[0.2, 0.25, 0.04, 64]} />
        <meshStandardMaterial color="#8996a6" metalness={1} roughness={0.35} />
      </mesh>
      <mesh position={[0, H + 0.58, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.03, 48]} />
        <meshStandardMaterial color="#38D9C5" metalness={0.4} roughness={0.4} />
      </mesh>
      {/* banda de etiqueta translúcida */}
      <mesh position={[0, H * 0.48, 0]}>
        <cylinderGeometry args={[0.428, 0.428, 0.42, 64, 1, true]} />
        <meshStandardMaterial color="#f5f8fc" transparent opacity={0.14} roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/** Estructura molecular decorativa: esferas enlazadas en hélice. */
function Molecule({ position, count = 9, radius = 0.5, color = "#38D9C5", still }: { position: [number, number, number]; count?: number; radius?: number; color?: string; still: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const nodes = useMemo(() => Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const a = t * Math.PI * 3;
    return new THREE.Vector3(Math.cos(a) * radius, (t - 0.5) * 1.6, Math.sin(a) * radius);
  }), [count, radius]);
  const bonds = useMemo(() => nodes.slice(1).map((b, i) => {
    const a = nodes[i];
    const mid = a.clone().add(b).multiplyScalar(0.5);
    const dir = b.clone().sub(a);
    const len = dir.length();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    return { mid, len, q };
  }), [nodes]);
  useFrame((_, dt) => {
    if (ref.current && !still) ref.current.rotation.y += dt * 0.18;
  });
  return (
    <group ref={ref} position={position}>
      {nodes.map((n, i) => (
        <mesh key={i} position={n}>
          <sphereGeometry args={[i % 3 === 0 ? 0.075 : 0.055, 24, 24]} />
          <meshStandardMaterial color={i % 3 === 0 ? "#4F8BFF" : color} emissive={i % 3 === 0 ? "#4F8BFF" : color} emissiveIntensity={0.6} roughness={0.3} />
        </mesh>
      ))}
      {bonds.map((b, i) => (
        <mesh key={i} position={b.mid} quaternion={b.q}>
          <cylinderGeometry args={[0.012, 0.012, b.len, 8]} />
          <meshStandardMaterial color="#F5F8FC" transparent opacity={0.35} />
        </mesh>
      ))}
    </group>
  );
}

function Rig({ children, still }: { children: React.ReactNode; still: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ pointer }, dt) => {
    if (!ref.current || still) return;
    const k = 1 - Math.pow(0.002, dt);
    ref.current.rotation.y += (pointer.x * 0.35 - ref.current.rotation.y) * k;
    ref.current.rotation.x += (-pointer.y * 0.12 - ref.current.rotation.x) * k;
  });
  return <group ref={ref}>{children}</group>;
}

export default function HeroScene({ still = false, active = true, onReady }: { still?: boolean; active?: boolean; onReady?: () => void }) {
  return (
    <Canvas
      shadows
      frameloop={active && !still ? "always" : "demand"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.1, 7], fov: 32 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        onReady?.();
      }}
      aria-hidden
    >
      <ambientLight intensity={0.15} />
      <spotLight position={[3, 6, 4]} angle={0.4} penumbra={1} intensity={60} color="#bff6ee" castShadow />
      <pointLight position={[-3, 1.5, 1]} intensity={6} color="#38D9C5" />
      <pointLight position={[2.5, 0.5, -2]} intensity={5} color="#4F8BFF" />
      <Rig still={still}>
        <group position={[0, -1.15, 0]}>
          <Float enabled={!still} speed={1.1} rotationIntensity={0.15} floatIntensity={0.35}>
            <Vial position={[-1.05, 0, 0.2]} tint="#38D9C5" liquid={0.5} scale={0.95} phase={0.4} still={still} />
          </Float>
          <Float enabled={!still} speed={0.9} rotationIntensity={0.12} floatIntensity={0.45}>
            <Vial position={[0.05, 0.25, -0.35]} tint="#4F8BFF" liquid={0.62} scale={1.12} phase={1.7} still={still} />
          </Float>
          <Float enabled={!still} speed={1.25} rotationIntensity={0.18} floatIntensity={0.3}>
            <Vial position={[1.1, -0.05, 0.35]} tint="#7EE8DA" liquid={0.38} scale={0.85} phase={2.6} still={still} />
          </Float>
          <ContactShadows position={[0, -0.02, 0]} opacity={0.65} scale={7} blur={2.6} far={2.5} color="#000814" />
        </group>
        <Molecule position={[-1.8, 1.1, -1.6]} still={still} />
        <Molecule position={[1.55, 1.05, -2.2]} count={7} radius={0.4} color="#7EE8DA" still={still} />
      </Rig>
      <Environment resolution={256}>
        <Lightformer intensity={3} position={[0, 4, -6]} scale={[12, 3, 1]} color="#ffffff" />
        <Lightformer intensity={2.2} position={[-6, 1, 0]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} color="#38D9C5" />
        <Lightformer intensity={1.6} position={[6, 1, 1]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} color="#4F8BFF" />
        <Lightformer form="ring" intensity={2} position={[2, 3, 4]} scale={2} color="#ffffff" />
      </Environment>
    </Canvas>
  );
}
