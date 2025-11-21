import React from 'react';
import { CylinderGeometry, MeshStandardMaterial } from 'three';
import { useFrame } from '@react-three/fiber';

// Placeholder Auxilin chaperone – a glowing cylinder
export function AuxilinModel() {
    const ref = React.useRef();
    useFrame(() => {
        if (ref.current) {
            ref.current.rotation.z += 0.008;
        }
    });
    return (
        <mesh ref={ref} position={[0, 0, 0]}>
            <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
            <meshStandardMaterial
                color="#ff006e"
                emissive="#ff006e"
                emissiveIntensity={0.6}
                transparent
                opacity={0.85}
                metalness={0.4}
                roughness={0.3}
            />
        </mesh>
    );
}
