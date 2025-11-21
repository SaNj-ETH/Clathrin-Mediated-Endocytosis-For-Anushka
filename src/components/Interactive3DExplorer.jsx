import React, { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { ClathrinTriskelion, DynaminHelix } from './3D/MolecularStructures';
import { AP2Model } from './3D/AP2Model';
import { Hsc70Model } from './3D/Hsc70Model';
import { AuxilinModel } from './3D/AuxilinModel';
import { Myo6Model } from './3D/Myo6Model';
import { motion } from 'framer-motion';
import { Rotate3D, ZoomIn } from 'lucide-react';

const molecules = [
    { id: 'clathrin', name: 'Clathrin Triskelion', component: ClathrinTriskelion, description: '3-legged protein complex that forms the coat' },
    { id: 'dynamin', name: 'Dynamin Helix', component: DynaminHelix, description: 'GTPase that constricts and severs membrane' },
    { id: 'ap2', name: 'AP‑2 Adaptor', component: AP2Model, description: 'Adaptor complex linking cargo to clathrin' },
    { id: 'hsc70', name: 'Hsc70 Chaperone', component: Hsc70Model, description: 'Facilitates coat uncoating' },
    { id: 'auxilin', name: 'Auxilin', component: AuxilinModel, description: 'Co‑factor for Hsc70 during uncoating' },
    { id: 'myo6', name: 'Myo6 Motor', component: Myo6Model, description: 'Motor protein transporting vesicles' },
];

export default function Interactive3DExplorer() {
    const [selectedMolecule, setSelectedMolecule] = useState(0);

    const CurrentMolecule = molecules[selectedMolecule].component;

    return (
        <section className="scroll-section" style={{ background: 'var(--color-bg-deep)', padding: '100px 20px' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ textAlign: 'center', marginBottom: '60px' }}
                >
                    <h2 className="glow-text" style={{
                        fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                        marginBottom: '20px',
                        background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        INTERACTIVE 3D EXPLORER
                    </h2>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem' }}>
                        Rotate, zoom, and explore key molecular players
                    </p>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px' }}>
                    {/* 3D Viewer */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="holo-panel"
                        style={{ height: '500px', position: 'relative' }}
                    >
                        <Canvas shadows>
                            <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
                            <ambientLight intensity={0.3} />
                            <pointLight position={[5, 5, 5]} intensity={1} color="#00ffcc" />
                            <pointLight position={[-5, -5, -5]} intensity={0.5} color="#b744ff" />

                            <Suspense fallback={null}>
                                <CurrentMolecule position={[0, 0, 0]} />
                            </Suspense>

                            <OrbitControls enablePan={false} />
                        </Canvas>

                        {/* Instructions Overlay */}
                        <div style={{
                            position: 'absolute',
                            top: '20px',
                            left: '20px',
                            background: 'rgba(0, 0, 0, 0.6)',
                            backdropFilter: 'blur(10px)',
                            padding: '12px 16px',
                            borderRadius: '8px',
                            border: '1px solid var(--color-primary)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            color: 'var(--color-primary)',
                            fontSize: '0.9rem'
                        }}>
                            <Rotate3D size={18} />
                            <span>Drag to rotate • Scroll to zoom</span>
                        </div>
                    </motion.div>

                    {/* Molecule Selector */}
                    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                        {molecules.map((mol, index) => (
                            <motion.button
                                key={mol.id}
                                onClick={() => setSelectedMolecule(index)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={selectedMolecule === index ? 'holo-panel' : ''}
                                style={{
                                    flex: 1,
                                    minWidth: '200px',
                                    padding: '20px',
                                    background: selectedMolecule === index
                                        ? 'linear-gradient(135deg, rgba(0, 255, 204, 0.1), rgba(183, 68, 255, 0.1))'
                                        : 'rgba(255, 255, 255, 0.03)',
                                    border: selectedMolecule === index
                                        ? '2px solid var(--color-primary)'
                                        : '1px solid rgba(255, 255, 255, 0.1)',
                                    borderRadius: '12px',
                                    cursor: 'pointer',
                                    textAlign: 'left',
                                    transition: 'all 0.3s var(--easing)',
                                    boxShadow: selectedMolecule === index ? 'var(--glow-primary)' : 'none'
                                }}
                            >
                                <h3 style={{
                                    fontSize: '1.1rem',
                                    marginBottom: '8px',
                                    color: selectedMolecule === index ? 'var(--color-primary)' : 'var(--color-text)',
                                    fontFamily: 'var(--font-display)'
                                }}>
                                    {mol.name}
                                </h3>
                                <p style={{
                                    fontSize: '0.9rem',
                                    color: 'var(--color-text-muted)',
                                    lineHeight: 1.5
                                }}>
                                    {mol.description}
                                </p>
                            </motion.button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
