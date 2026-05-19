"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function GlobePoints() {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 3000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const radius = 2;

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      // Gold/green color variation
      const isGold = Math.random() > 0.4;
      if (isGold) {
        colors[i * 3] = 0.79; // R
        colors[i * 3 + 1] = 0.66; // G
        colors[i * 3 + 2] = 0.3; // B
      } else {
        colors[i * 3] = 0.31;
        colors[i * 3 + 1] = 0.8;
        colors[i * 3 + 2] = 0.44;
      }
    }

    return { positions, colors };
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

function GlobeAtmosphere() {
  return (
    <Sphere args={[2.08, 64, 64]}>
      <meshBasicMaterial
        color="#C9A84C"
        transparent
        opacity={0.03}
        side={THREE.BackSide}
      />
    </Sphere>
  );
}

function HubMarkers() {
  const markersRef = useRef<THREE.Group>(null);
  
  const hubs = useMemo(() => {
    // Convert lat/lng to 3D coordinates
    const toCartesian = (lat: number, lng: number, r: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -(r * Math.sin(phi) * Math.cos(theta)),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
    };

    return [
      { name: "New York", pos: toCartesian(40.7, -74.0, 2.05) },
      { name: "London", pos: toCartesian(51.5, -0.12, 2.05) },
      { name: "Singapore", pos: toCartesian(1.35, 103.8, 2.05) },
      { name: "Dubai", pos: toCartesian(25.2, 55.3, 2.05) },
      { name: "Tokyo", pos: toCartesian(35.7, 139.7, 2.05) },
      { name: "San Francisco", pos: toCartesian(37.8, -122.4, 2.05) },
      { name: "Zurich", pos: toCartesian(47.4, 8.5, 2.05) },
      { name: "Hong Kong", pos: toCartesian(22.3, 114.2, 2.05) },
    ];
  }, []);

  useFrame((_, delta) => {
    if (markersRef.current) {
      markersRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group ref={markersRef}>
      {hubs.map((hub) => (
        <mesh key={hub.name} position={hub.pos}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshBasicMaterial color="#C9A84C" transparent opacity={0.9} />
        </mesh>
      ))}
    </group>
  );
}

export default function AnimatedGlobe() {
  return (
    <div className="w-full h-[400px] md:h-[500px]">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 3, 5]} intensity={0.5} color="#C9A84C" />

        <GlobePoints />
        <GlobeAtmosphere />
        <HubMarkers />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={(3 * Math.PI) / 4}
        />
      </Canvas>
    </div>
  );
}
