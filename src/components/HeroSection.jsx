import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Stars } from '@react-three/drei';
import { Cell3D } from './3D/MolecularStructures';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function HeroSection() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start']
    });

    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.5]);

    return (
        <section ref={containerRef} className="scroll-section" style={{ height: '100vh', position: 'relative', overflow: 'hidden' }}>
            {/* 3D Canvas Background */}
            <motion.div style={{ opacity, scale, position: 'absolute', inset: 0 }}>
                <Canvas shadows gl={{ antialias: true, alpha: true }}>
                    <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={60} />

                    {/* Lighting */}
                    <ambientLight intensity={0.2} />
                    <pointLight position={[10, 10, 10]} intensity={1} color="#00ffcc" />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} color="#b744ff" />
                    <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={0.5} color="#00d4ff" />

                    <Suspense fallback={null}>
                        <Cell3D />
                        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                        <Environment preset="night" />
                    </Suspense>

                    <OrbitControls
                        enablePan={false}
                        enableZoom={false}
                        autoRotate
                        autoRotateSpeed={0.3}
                        minPolarAngle={Math.PI / 3}
                        maxPolarAngle={Math.PI / 1.5}
                    />
                </Canvas>
            </motion.div>

            {/* Hero Text Overlay */}
            <div style={{ position: 'relative', zIndex: 10, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 20px' }}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    <h1 style={{
                        fontSize: 'clamp(2rem, 6vw, 5rem)',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 900,
                        background: 'linear-gradient(135deg, #00ffcc 0%, #00d4ff 50%, #b744ff 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        marginBottom: '20px',
                        textShadow: 'var(--glow-primary)',
                        letterSpacing: '0.05em'
                    }}>
                        CLATHRIN-MEDIATED<br />ENDOCYTOSIS
                    </h1>
                    <p style={{
                        fontSize: 'clamp(1rem, 2vw, 1.3rem)',
                        color: 'var(--color-text)',
                        fontWeight: 300,
                        maxWidth: '700px',
                        margin: '0 auto 40px',
                        lineHeight: 1.6
                    }}>
                        Journey into the nanoscale world where cells intelligently<br />
                        capture and internalize cargo
                    </p>
                    <button className="neon-btn" onClick={() => {
                        document.getElementById('what-is-cme')?.scrollIntoView({ behavior: 'smooth' });
                    }}>
                        BEGIN EXPLORATION
                    </button>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, y: [0, 15, 0] }}
                    transition={{ opacity: { delay: 2 }, y: { repeat: Infinity, duration: 2 } }}
                    style={{
                        position: 'absolute',
                        bottom: '40px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '8px',
                        color: 'var(--color-primary)'
                    }}
                >
                    <span style={{ fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Scroll to Dive In</span>
                    <div style={{
                        width: '2px',
                        height: '40px',
                        background: 'linear-gradient(180deg, var(--color-primary), transparent)',
                        animation: 'pulse-glow 2s ease-in-out infinite'
                    }} />
                </motion.div>
            </div>

            {/* Scanline effect */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'repeating-linear-gradient(0deg, rgba(0, 255, 204, 0.03) 0px, transparent 2px, transparent 4px)',
                pointerEvents: 'none',
                zIndex: 5,
                opacity: 0.3
            }} />
        </section>
    );
}
