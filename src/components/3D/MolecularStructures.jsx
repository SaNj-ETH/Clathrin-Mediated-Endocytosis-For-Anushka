import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

export function Cell3D({ onDive }) {
    const cellRef = useRef();
    const membraneRef = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (cellRef.current) {
            cellRef.current.rotation.y = t * 0.1;
        }
    });

    return (
        <group ref={cellRef}>
            {/* Outer Cell Membrane */}
            <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
                <Sphere ref={membraneRef} args={[3, 64, 64]}>
                    <MeshDistortMaterial
                        color="#00ffcc"
                        emissive="#00ffcc"
                        emissiveIntensity={0.3}
                        transparent
                        opacity={0.15}
                        distort={0.3}
                        speed={2}
                        wireframe
                    />
                </Sphere>
            </Float>

            {/* Inner Core (Nucleus representation) */}
            <Sphere args={[1.5, 32, 32]} position={[0, 0, 0]}>
                <meshStandardMaterial
                    color="#b744ff"
                    emissive="#b744ff"
                    emissiveIntensity={0.5}
                    transparent
                    opacity={0.6}
                    roughness={0.3}
                />
            </Sphere>

            {/* Glowing particles around membrane */}
            {Array.from({ length: 20 }).map((_, i) => {
                const angle = (i / 20) * Math.PI * 2;
                const radius = 3.2;
                return (
                    <OrbitingParticle
                        key={i}
                        position={[Math.cos(angle) * radius, Math.sin(angle * 2) * 0.5, Math.sin(angle) * radius]}
                        speed={0.5 + i * 0.05}
                        radius={radius}
                        offset={i}
                    />
                );
            })}
        </group>
    );
}

function OrbitingParticle({ position, speed, radius, offset }) {
    const ref = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime() * speed + offset;
        ref.current.position.x = Math.cos(t) * radius;
        ref.current.position.z = Math.sin(t) * radius;
        ref.current.position.y = Math.sin(t * 2) * 0.5;
    });

    return (
        <mesh ref={ref} position={position}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshBasicMaterial
                color="#00d4ff"
                transparent
                opacity={0.8}
                blending={THREE.AdditiveBlending}
            />
        </mesh>
    );
}

export function ClathrinTriskelion({ position = [0, 0, 0], scale = 1 }) {
    return (
        <group position={position} scale={scale}>
            {/* Center hub */}
            <mesh>
                <sphereGeometry args={[0.2, 16, 16]} />
                <meshStandardMaterial color="#ff006e" emissive="#ff006e" emissiveIntensity={0.5} />
            </mesh>

            {/* Three legs */}
            {[0, 120, 240].map((angle, i) => {
                const rad = (angle * Math.PI) / 180;
                return (
                    <group key={i} rotation={[0, 0, rad]}>
                        <mesh position={[0.5, 0, 0]}>
                            <cylinderGeometry args={[0.05, 0.05, 1, 8]} />
                            <meshStandardMaterial color="#00ffcc" emissive="#00ffcc" emissiveIntensity={0.3} />
                        </mesh>
                        <mesh position={[1, 0, 0]}>
                            <sphereGeometry args={[0.1, 16, 16]} />
                            <meshStandardMaterial color="#b744ff" emissive="#b744ff" emissiveIntensity={0.4} />
                        </mesh>
                    </group>
                );
            })}
        </group>
    );
}

export function DynaminHelix({ position = [0, 0, 0] }) {
    const helixRef = useRef();

    useFrame(() => {
        if (helixRef.current) {
            helixRef.current.rotation.y += 0.01;
        }
    });

    return (
        <group ref={helixRef} position={position}>
            {Array.from({ length: 12 }).map((_, i) => {
                const angle = (i / 12) * Math.PI * 2;
                const y = (i / 12) * 2 - 1;
                return (
                    <mesh key={i} position={[Math.cos(angle) * 0.5, y, Math.sin(angle) * 0.5]}>
                        <sphereGeometry args={[0.1, 16, 16]} />
                        <meshStandardMaterial
                            color="#00d4ff"
                            emissive="#00d4ff"
                            emissiveIntensity={0.6}
                        />
                    </mesh>
                );
            })}
        </group>
    );
}
