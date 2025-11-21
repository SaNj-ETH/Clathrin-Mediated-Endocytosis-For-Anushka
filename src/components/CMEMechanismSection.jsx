import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Maximize2 } from 'lucide-react';

const cmeSteps = [
    {
        id: 1,
        title: 'Cargo Recognition',
        description: 'Receptors on the plasma membrane bind to specific ligands (cargo molecules). This triggers the recruitment of adaptor proteins like AP2.',
        details: 'AP2 complexes recognize specific sorting signals in the cytoplasmic tails of cargo receptors.',
        color: '#00ffcc'
    },
    {
        id: 2,
        title: 'Clathrin Recruitment',
        description: 'Clathrin triskelions are recruited to the membrane and begin to assemble into a curved lattice structure around the cargo.',
        details: 'Each triskelion consists of three heavy chains and three light chains forming a three-legged structure.',
        color: '#00d4ff'
    },
    {
        id: 3,
        title: 'Pit Formation',
        description: 'The clathrin coat causes the membrane to bend inward, forming a clathrin-coated pit (CCP). BAR domain proteins help stabilize curvature.',
        details: 'The assembling coat creates mechanical force that drives membrane invagination.',
        color: '#b744ff'
    },
    {
        id: 4,
        title: 'Vesicle Scission',
        description: 'Dynamin, a GTPase, forms a helical collar around the neck of the budding vesicle and constricts to sever the membrane.',
        details: 'GTP hydrolysis by dynamin provides the energy for membrane fission.',
        color: '#ff006e'
    },
    {
        id: 5,
        title: 'Uncoating & Delivery',
        description: 'After scission, the clathrin coat is rapidly disassembled by Hsc70 and auxilin, releasing the vesicle for fusion with endosomes.',
        details: 'The naked vesicle can now fuse with early endosomes to deliver its cargo.',
        color: '#00ffcc'
    },
    {
        id: 6,
        title: 'Vesicle Transport',
        description: 'Motor protein Myo6 transports the uncoated vesicle along actin filaments to its intracellular destination.',
        details: 'Myo6 moves towards the minus end of actin, ensuring precise cargo delivery within the cell.',
        color: '#ffcc00'
    }
];

export default function CMEMechanismSection() {
    const [activeStep, setActiveStep] = useState(null);

    return (
        <section className="scroll-section" style={{ background: 'linear-gradient(180deg, var(--color-bg-deep) 0%, var(--color-bg-mid) 100%)', padding: '100px 20px' }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ textAlign: 'center', marginBottom: '80px' }}
                >
                    <h2 className="glow-text" style={{
                        fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                        marginBottom: '20px',
                        background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        THE CME MECHANISM
                    </h2>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem' }}>
                        A precisely orchestrated molecular dance in 5 steps
                    </p>
                </motion.div>

                <div style={{ position: 'relative' }}>
                    {/* Timeline connector */}
                    <div style={{
                        position: 'absolute',
                        left: '30px',
                        top: 0,
                        bottom: 0,
                        width: '3px',
                        background: 'linear-gradient(180deg, var(--color-primary), var(--color-secondary))',
                        boxShadow: 'var(--glow-primary)',
                        display: 'none'
                    }} className="timeline-connector" />

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                        {cmeSteps.map((step, index) => (
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: '-100px' }}
                                transition={{ delay: index * 0.15 }}
                            >
                                <div
                                    className="holo-panel"
                                    style={{
                                        cursor: 'pointer',
                                        borderLeft: `4px solid ${step.color}`,
                                        background: activeStep === step.id
                                            ? `linear-gradient(135deg, ${step.color}11, ${step.color}05)`
                                            : undefined,
                                        transition: 'all 0.4s var(--easing)'
                                    }}
                                    onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
                                >
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '24px' }}>
                                        {/* Step Number */}
                                        <div style={{
                                            width: '60px',
                                            height: '60px',
                                            borderRadius: '50%',
                                            background: `linear-gradient(135deg, ${step.color}44, ${step.color}22)`,
                                            border: `2px solid ${step.color}`,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '1.5rem',
                                            fontWeight: 700,
                                            fontFamily: 'var(--font-display)',
                                            color: step.color,
                                            flexShrink: 0,
                                            boxShadow: `0 0 30px ${step.color}66`
                                        }}>
                                            {step.id}
                                        </div>

                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                                                <h3 style={{
                                                    fontSize: '1.5rem',
                                                    fontFamily: 'var(--font-display)',
                                                    color: step.color,
                                                    letterSpacing: '0.05em'
                                                }}>
                                                    {step.title}
                                                </h3>
                                                <motion.div
                                                    animate={{ rotate: activeStep === step.id ? 90 : 0 }}
                                                    transition={{ duration: 0.3 }}
                                                >
                                                    <ChevronRight size={24} color={step.color} />
                                                </motion.div>
                                            </div>
                                            <p style={{ color: 'var(--color-text)', lineHeight: 1.6, marginBottom: '12px' }}>
                                                {step.description}
                                            </p>

                                            <AnimatePresence>
                                                {activeStep === step.id && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.4 }}
                                                        style={{ overflow: 'hidden' }}
                                                    >
                                                        <div style={{
                                                            marginTop: '16px',
                                                            padding: '20px',
                                                            background: `${step.color}11`,
                                                            borderRadius: '8px',
                                                            border: `1px solid ${step.color}33`
                                                        }}>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                                                                <Maximize2 size={16} color={step.color} />
                                                                <span style={{ color: step.color, fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                                                                    Molecular Detail
                                                                </span>
                                                            </div>
                                                            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                                                                {step.details}
                                                            </p>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
        @media (min-width: 768px) {
          .timeline-connector {
            display: block !important;
          }
        }
      `}</style>
        </section>
    );
}
