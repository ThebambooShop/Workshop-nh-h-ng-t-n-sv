/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, Line, Environment } from '@react-three/drei';
import * as THREE from 'three';

interface DataNodeProps {
  position: [number, number, number];
  color: string;
  scale?: number;
}

const DataNode: React.FC<DataNodeProps> = ({ position, color, scale = 1 }) => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.getElapsedTime();
      // Gentle floating animation
      ref.current.position.y = position[1] + Math.sin(t + position[0]) * 0.1;
    }
  });

  return (
    <Sphere ref={ref} args={[0.2, 16, 16]} position={position} scale={scale}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1}
        toneMapped={false}
      />
    </Sphere>
  );
};

const Connections = () => {
    // Generate random connections between points
    const points = useMemo(() => {
        const p: THREE.Vector3[] = [];
        for(let i=0; i<10; i++) {
            p.push(new THREE.Vector3((Math.random()-0.5)*10, (Math.random()-0.5)*6, (Math.random()-0.5)*5))
        }
        return p;
    }, []);

    const lines = useMemo(() => {
        const l: THREE.Vector3[][] = [];
        for(let i=0; i<points.length; i++) {
            for(let j=i+1; j<points.length; j++) {
                if(points[i].distanceTo(points[j]) < 6) {
                    l.push([points[i], points[j]]);
                }
            }
        }
        return l;
    }, [points]);

    return (
        <group>
            {points.map((p, i) => (
                <DataNode key={i} position={[p.x, p.y, p.z]} color={i % 2 === 0 ? "#E53B5B" : "#94a3b8"} scale={Math.random() * 0.5 + 0.5} />
            ))}
            {lines.map((line, i) => (
                <Line key={i} points={line} color="#94a3b8" transparent opacity={0.3} lineWidth={1} />
            ))}
        </group>
    )
}

export const HeroScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={1} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#38bdf8" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#E53B5B" />
        
        <Float speed={1} rotationIntensity={0.2} floatIntensity={0.2}>
           <Connections />
        </Float>

        {/* Removed Stars for clean white theme */}
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};

// Deprecated but keeping export to prevent breaking imports if any
export const QuantumComputerScene: React.FC = () => {
  return null;
}