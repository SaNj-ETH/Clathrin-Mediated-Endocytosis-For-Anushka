import React from 'react';
import { CylinderGeometry, MeshStandardMaterial } from 'three';
import { useFrame } from '@react-three/fiber';

// Placeholder Myo6 motor protein – a glowing elongated cylinder
export function Myo6Model() {
    const ref = React.useRef();
    useFrame(() => {
        if (ref.current) {
            ref.current.rotation.x += 0.004;
            ref.current.rotation.y += 0.006;
        }
    });
    return (
        <mesh ref={ref} position={[0, 0, 0]}>
            <cylinderGeometry args={[0.3, 0.3, 2, 32]} />
            <meshStandardMaterial
                color="#ff006e"
                emissive="#ff006e"
                emissiveIntensity={0.7}
                transparent
                opacity={0.85}
                metalness={0.4}
                roughness={0.3}
            />
        </mesh>
    );
}
