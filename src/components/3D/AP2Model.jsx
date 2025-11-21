import React from 'react';
import { MeshStandardMaterial, TorusKnotGeometry, Mesh } from 'three';
import { useFrame } from '@react-three/fiber';

// Placeholder AP-2 adaptor complex – a glowing torus knot
export function AP2Model() {
    const ref = React.useRef();
    useFrame(() => {
        if (ref.current) {
            ref.current.rotation.x += 0.005;
            ref.current.rotation.y += 0.01;
        }
    });
    return (
        <mesh ref={ref} position={[0, 0, 0]}>
            <torusKnotGeometry args={[1, 0.3, 100, 16]} />
            <meshStandardMaterial
                color="#00ffcc"
                emissive="#00ffcc"
                emissiveIntensity={0.8}
                transparent
                opacity={0.9}
                metalness={0.5}
                roughness={0.2}
            />
        </mesh>
    );
}
