import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Zap } from 'lucide-react';

export default function WhatIsCME() {
    return (
        <section id="what-is-cme" className="scroll-section" style={{ background: 'var(--color-bg-deep)', padding: '100px 20px' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    style={{ textAlign: 'center', marginBottom: '60px' }}
                >
                    <h2 className="glow-text" style={{
                        fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                        marginBottom: '20px',
                        background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        WHAT IS CME?
                    </h2>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto' }}>
                        Clathrin‑Mediated Endocytosis (CME) is a highly regulated cellular pathway that enables cells to selectively capture extracellular cargo. It begins with cargo recognition by receptor‑ligand interactions, followed by recruitment of adaptor complexes (AP‑1, AP‑2) that link cargo to clathrin triskelions. These triskelions assemble into a curved lattice, driving membrane invagination. Dynamin then forms a helical collar that constricts to sever the nascent vesicle. Finally, the clathrin coat is removed by Hsc70 and auxilin, allowing the vesicle to fuse with early endosomes for cargo delivery.
                    </p>
                </motion.div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '30px'
                }}>
                    {[
                        {
                            icon: Activity,
                            title: 'Selective Uptake',
                            description: 'Cells precisely choose which molecules to internalize through receptor-ligand interactions',
                            color: 'var(--color-primary)'
                        },
                        {
                            icon: Zap,
                            title: 'Energy Dependent',
                            description: 'The process requires GTP hydrolysis and ATP for coat assembly and membrane remodeling',
                            color: 'var(--color-accent)'
                        },
                        {
                            icon: Activity,
                            title: 'Highly Regulated',
                            description: 'Multiple protein complexes work in concert to ensure accurate cargo sorting and vesicle formation',
                            color: 'var(--color-secondary)'
                        }
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            whileHover={{ y: -10 }}
                            className="holo-panel"
                        >
                            <div style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '50%',
                                background: `linear-gradient(135deg, ${item.color}22, ${item.color}44)`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '20px',
                                boxShadow: `0 0 30px ${item.color}44`
                            }}>
                                <item.icon size={30} color={item.color} />
                            </div>
                            <h3 style={{
                                fontSize: '1.3rem',
                                marginBottom: '12px',
                                color: item.color,
                                fontFamily: 'var(--font-display)'
                            }}>
                                {item.title}
                            </h3>
                            <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Simple diagram */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className="holo-panel"
                    style={{ marginTop: '60px', padding: '40px', textAlign: 'center' }}
                >
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '30px', color: 'var(--color-primary)' }}>
                        THE FUNDAMENTAL PROCESS
                    </h3>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-around',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '20px'
                    }}>
                        {['Cargo Binding', 'Coat Assembly', 'Membrane Invagination', 'Scission', 'Uncoating'].map((step, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    background: `linear-gradient(135deg, var(--color-primary), var(--color-secondary))`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 700,
                                    boxShadow: 'var(--glow-primary)'
                                }}>
                                    {i + 1}
                                </div>
                                <span style={{ fontSize: '0.9rem', color: 'var(--color-text)' }}>{step}</span>
                                {i < 4 && (
                                    <span style={{ color: 'var(--color-primary)', fontSize: '1.5rem', margin: '0 10px' }}>→</span>
                                )}
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
