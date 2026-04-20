import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function NeuralNetwork({ count = 150 }) {
  const points = useRef();
  const lines = useRef();

  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = [];
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 25;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 25;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 25;
      vel.push(new THREE.Vector3((Math.random() - 0.5) * 0.03, (Math.random() - 0.5) * 0.03, (Math.random() - 0.5) * 0.03));
    }
    return [pos, vel];
  }, [count]);

  const maxDistance = 4.5;

  useFrame(() => {
    if (!points.current || !lines.current) return;
    const posAttribute = points.current.geometry.attributes.position;
    
    // Update positions based on tiny velocities
    for (let i = 0; i < count; i++) {
      posAttribute.array[i * 3] += velocities[i].x;
      posAttribute.array[i * 3 + 1] += velocities[i].y;
      posAttribute.array[i * 3 + 2] += velocities[i].z;

      // Wrap-around bounds to keep them inside the field of view
      for (let j = 0; j < 3; j++) {
        if (Math.abs(posAttribute.array[i * 3 + j]) > 12.5) {
          velocities[i].setComponent(j, velocities[i].getComponent(j) * -1);
        }
      }
    }
    posAttribute.needsUpdate = true;

    // Draw lines for points close to each other
    const linePositions = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = posAttribute.array[i * 3] - posAttribute.array[j * 3];
        const dy = posAttribute.array[i * 3 + 1] - posAttribute.array[j * 3 + 1];
        const dz = posAttribute.array[i * 3 + 2] - posAttribute.array[j * 3 + 2];
        const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
        if (dist < maxDistance) {
          linePositions.push(
            posAttribute.array[i * 3], posAttribute.array[i * 3 + 1], posAttribute.array[i * 3 + 2],
            posAttribute.array[j * 3], posAttribute.array[j * 3 + 1], posAttribute.array[j * 3 + 2]
          );
        }
      }
    }
    lines.current.geometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    
    // Very slowly rotate the entire neural cluster
    points.current.rotation.y += 0.001;
    lines.current.rotation.y += 0.001;
    points.current.rotation.x += 0.0005;
    lines.current.rotation.x += 0.0005;
  });

  return (
    <group>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial color="#a390d1" size={0.15} transparent opacity={0.8} />
      </points>
      <lineSegments ref={lines}>
        <bufferGeometry />
        <lineBasicMaterial color="#5c85cc" transparent opacity={0.3} />
      </lineSegments>
    </group>
  );
}

export default function Background3D() {
  return (
    <>
      <div className="fantasy-bg"></div>
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, pointerEvents: 'none' }}>
        <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
          <ambientLight intensity={0.5} />
          <NeuralNetwork count={200} />
        </Canvas>
      </div>
    </>
  );
}
