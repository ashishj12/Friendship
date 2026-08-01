"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, Text } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/config";

function TextPlane({
  text,
  position,
  rotation,
}: {
  text: string;
  position: [number, number, number];
  rotation: [number, number, number];
}) {
  return (
    <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.5}>
      <group position={position} rotation={rotation}>
        <mesh>
          <planeGeometry args={[3.5, 1.8]} />
          <meshStandardMaterial
            color="#111827"
            emissive="#111827"
            emissiveIntensity={0.2}
          />
        </mesh>
        <Text
          position={[0, 0, 0.02]}
          rotation={[0, 0, 0]}
          fontSize={0.22}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          maxWidth={3.2}
          lineHeight={1.2}
        >
          {text}
        </Text>
      </group>
      <pointLight
        position={[0, 0, 1.5]}
        intensity={0.4}
        color="#FFD166"
        distance={8}
      />
    </Float>
  );
}

function TunnelCamera() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.z = state.clock.elapsedTime * 2;
      groupRef.current.rotation.z =
        Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
    }
  });

  return <group ref={groupRef} />;
}

function MemoryTunnelScene() {
  const texts = useMemo(
    () => siteConfig.memories.map((memory) => memory.subtitle),
    [],
  );

  const textPlanes = useMemo(() => {
    return texts.map((text, i) => {
      const angle = (i / texts.length) * Math.PI * 2;
      const radius = 4 + (i % 3) * 1.5;
      const z = -i * 8;
      return {
        text,
        position: [
          Math.cos(angle) * radius,
          Math.sin(angle) * radius * 0.5,
          z,
        ] as [number, number, number],
        rotation: [0, -angle + Math.PI / 2, 0] as [number, number, number],
      };
    });
  }, [texts]);

  return (
    <>
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#050505", 5, 28]} />
      <ambientLight intensity={0.25} />
      <directionalLight
        position={[0, 5, -10]}
        intensity={0.5}
        color="#FFD166"
      />
      <Stars
        radius={50}
        depth={50}
        count={1200}
        factor={3}
        saturation={0.4}
        fade
        speed={0.4}
      />

      {textPlanes.map((plane, i) => (
        <TextPlane key={i} {...plane} />
      ))}

      <TunnelCamera />
    </>
  );
}

export default function MemoryTunnel() {
  return (
    <section className="relative h-screen w-full">
      <motion.div
        className="absolute top-8 left-0 right-0 z-10 text-center"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p className="font-cinzel text-xs tracking-[0.4em] text-gold/70 uppercase">
          A Journey Through Time
        </p>
        <h2 className="mt-2 font-playfair text-2xl text-white md:text-4xl">
          Memory Tunnel
        </h2>
      </motion.div>

      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        className="h-full w-full"
        gl={{ antialias: true, alpha: true }}
      >
        <MemoryTunnelScene />
      </Canvas>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#050505] to-transparent" />
    </section>
  );
}
