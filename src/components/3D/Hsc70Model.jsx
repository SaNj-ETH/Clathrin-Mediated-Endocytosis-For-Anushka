import React from 'react';
import { SphereGeometry, MeshStandardMaterial, Mesh } from 'three';
import { useFrame } from '@react-three/fiber';

// Placeholder Hsc70 chaperone – a glowing sphere
export function Hsc70Model() {
    const ref = React.useRef();
    useFrame(() => {
        if (ref.current) {
            ref.current.rotation.y += 0.01;
        }
    });
    return (
        <mesh ref={ref} position={[0, 0, 0]}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial
                color="#b744ff"
                emissive="#b744ff"
                emissiveIntensity={0.7}
                transparent
                opacity={0.85}
                metalness={0.4}
                roughness={0.3}
            />
        </mesh>
    );
}
