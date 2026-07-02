import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function FloatingObjects() {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t / 4) / 2;
    groupRef.current.rotation.x = Math.cos(t / 4) / 2;
    groupRef.current.position.y = Math.sin(t / 1.5) / 2;
  });

  return (
    <group ref={groupRef}>
      {/* Abstract elegant shapes */}
      <mesh position={[-3, 2, -2]}>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshPhysicalMaterial 
          color="#D4AF37" 
          metalness={0.9} 
          roughness={0.1} 
          transmission={0.5} 
          thickness={0.5} 
        />
      </mesh>
      
      <mesh position={[4, -1, -5]}>
        <torusGeometry args={[2, 0.4, 32, 100]} />
        <meshPhysicalMaterial 
          color="#1a1a1a" 
          metalness={0.8} 
          roughness={0.2} 
          clearcoat={1} 
          clearcoatRoughness={0.1} 
        />
      </mesh>

      <mesh position={[-2, -3, -1]}>
        <octahedronGeometry args={[1, 0]} />
        <meshPhysicalMaterial 
          color="#aa3bff" 
          metalness={1} 
          roughness={0} 
          wireframe={true} 
          transparent={true} 
          opacity={0.3} 
        />
      </mesh>
    </group>
  );
}
