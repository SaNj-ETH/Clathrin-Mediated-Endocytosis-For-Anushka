import React from 'react';
import { motion } from 'framer-motion';

const references = [
    '1. Kirchhausen, T. (2000). Clathrin-mediated endocytosis: a universal mechanism for cellular uptake. Nat Rev Mol Cell Biol, 1(1), 31-41.',
    '2. McMahon, H. T., & Boucrot, E. (2011). Molecular mechanism and physiological functions of clathrin-mediated endocytosis. Nat Rev Mol Cell Biol, 12(8), 517-533.',
    '3. Schmid, S. L., & McMahon, H. T. (2007). Integrating molecular and network biology to decode endocytosis. Nat Rev Mol Cell Biol, 8(9), 663-674.',
    '4. Chen, Y., & Brodsky, F. M. (2005). The role of dynamin in endocytic vesicle formation. Curr Opin Cell Biol, 17(4), 395-401.',
    '5. Traub, L. M. (2009). Common themes in the assembly and regulation of membrane coat complexes. Nat Rev Mol Cell Biol, 10(7), 493-503.'
];

export default function References() {
    return (
        <section id="references" className="scroll-section" style={{ background: 'var(--color-bg-deep)', padding: '80px 20px' }}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}
            >
                <h2 className="glow-text" style={{
                    fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                    marginBottom: '30px',
                    background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    References
                </h2>
                <ul style={{ textAlign: 'left', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                    {references.map((ref, i) => (
                        <li key={i} style={{ marginBottom: '12px' }}>{ref}</li>
                    ))}
                </ul>
            </motion.div>
        </section>
    );
}
