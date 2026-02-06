import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Mic2, Sparkles, ArrowRight } from 'lucide-react';
import clsx from 'clsx';

const RealmRhythm = ({ onComplete, onBack }) => {
    const [stage, setStage] = useState('intro'); // intro, game, success, reveal
    const [hits, setHits] = useState(0);
    const [feedback, setFeedback] = useState(null); // 'Perfect!', 'Miss'
    const [scale, setScale] = useState(1);

    // Rhythm Loop (Simulated by animation cycle)
    // In a real app, we'd sync to audio context. Here visual sync.
    // Cycle: 2 seconds. Beat at 1.0s (peak).

    const handleTap = () => {
        // Simple logic: success if tapped. In a real game, check timestamp vs beat.
        // For promo feel, we make it forgiving but visually responsive.

        // Let's assume user taps anytime, we just count it with effect for now
        // to ensure they interact.
        const newHits = hits + 1;
        setHits(newHits);
        setFeedback('Perfect!');
        setTimeout(() => setFeedback(null), 500);

        if (newHits >= 5) {
            setStage('success');
            setTimeout(() => setStage('reveal'), 2000); // Wait for Ripple effect
        }
    };

    // Auto-complete when reaching reveal stage
    useEffect(() => {
        if (stage === 'reveal') {
            onComplete();
        }
    }, [stage]);

    return (
        <div className="min-h-screen w-full bg-amber-950 text-amber-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-900 via-black to-black z-0"></div>

            {/* Nav */}
            <button onClick={onBack} className="absolute top-6 left-6 text-amber-500/50 hover:text-amber-400 uppercase tracking-widest text-xs z-50">
                &larr; Return
            </button>

            <AnimatePresence mode="wait">
                {/* INTRO */}
                {stage === 'intro' && (
                    <motion.div
                        key="intro"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="text-center z-10 mt-16 md:mt-0"
                    >
                        <Music size={80} className="text-amber-500 mb-6 mx-auto animate-bounce" />
                        <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-500">
                            REALM OF RHYTHM
                        </h2>
                        <p className="text-amber-200/60 mb-8 font-mono text-sm tracking-widest">
                            HARMONY REQUIRES PRECISION.
                        </p>
                        <button
                            onClick={() => setStage('game')}
                            className="px-8 py-3 bg-amber-600/20 border border-amber-500/50 text-amber-300 rounded-full hover:bg-amber-500 hover:text-black transition-all duration-300 tracking-[0.2em] font-bold"
                        >
                            BEGIN TRIAL
                        </button>
                    </motion.div>
                )}

                {/* GAME */}
                {stage === 'game' && (
                    <motion.div
                        key="game"
                        className="flex flex-col items-center justify-center z-10 w-full mt-16 md:mt-0"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    >
                        <h3 className="text-amber-200/50 tracking-[0.3em] mb-12 uppercase text-sm">Sync with the Pulse (Tap 5 times)</h3>

                        <div className="relative w-64 h-64 flex items-center justify-center cursor-pointer select-none" onClick={handleTap}>
                            {/* Pulsing Circles */}
                            <motion.div
                                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute inset-0 rounded-full border border-amber-500/30"
                            />
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], opacity: [0.8, 0.2, 0.8] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                                className="absolute inset-4 rounded-full border border-amber-500/50"
                            />

                            {/* Tap Target */}
                            <motion.button
                                whileTap={{ scale: 0.9 }}
                                className="w-32 h-32 bg-amber-500 rounded-full shadow-[0_0_50px_rgba(245,158,11,0.5)] flex items-center justify-center text-black font-bold text-xl relative z-10 hover:bg-amber-400 transition-colors"
                            >
                                TAP
                            </motion.button>

                            {/* Feedback */}
                            <AnimatePresence>
                                {feedback && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 0, scale: 0.5 }}
                                        animate={{ opacity: 1, y: -80, scale: 1.2 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute text-amber-300 font-bold text-2xl pointer-events-none"
                                    >
                                        {feedback}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Progress */}
                        <div className="mt-12 flex gap-2">
                            {[...Array(5)].map((_, i) => (
                                <div key={i} className={`w-3 h-3 rounded-full transition-all duration-300 ${i < hits ? 'bg-amber-500 scale-125 shadow-[0_0_10px_orange]' : 'bg-slate-800'}`} />
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* SUCCESS MESSAGE */}
                {stage === 'success' && (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="text-center z-10 mt-16 md:mt-0"
                    >
                        <h2 className="text-3xl font-light italic text-amber-200 mb-4">"Grace is not seen. It is felt."</h2>
                        <div className="w-full max-w-xs mx-auto h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent"></div>
                    </motion.div>
                )}

                {/* REVEAL */}
                {stage === 'reveal' && (
                    <motion.div
                        key="reveal"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="max-w-4xl w-full z-10 flex flex-col md:flex-row items-center gap-8 md:gap-16 mt-16 md:mt-0"
                    >
                        {/* Image */}
                        <motion.div
                            initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 }}
                            className="w-full max-w-md aspect-[3/4] relative rounded-2xl overflow-hidden shadow-2xl border border-amber-500/30 group"
                        >
                            {/* Placeholder for Prerana Shrimali */}
                            <div className="absolute inset-0 bg-amber-900 animate-pulse"></div>
                            <img src="/icon/swara.jpeg" alt="Prerana Shrimali" className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" />

                            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-black/80 to-transparent p-8">
                                <h3 className="text-amber-400 font-display text-3xl font-bold mb-1">PRERANA SHRIMALI</h3>
                                <p className="text-white/80 text-sm tracking-wider uppercase">Legendary Kathak Virtuoso</p>
                            </div>
                        </motion.div>

                        {/* Text */}
                        <motion.div
                            initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.6 }}
                            className="flex-1 text-center md:text-left"
                        >
                            <h2 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-500 mb-4">
                                SWARA
                            </h2>
                            <p className="text-xl text-amber-100/80 font-light mb-8 italic border-l-4 border-amber-500 pl-6">
                                "Experience the mastery of one of India’s most celebrated Kathak artists."
                            </p>

                            <button
                                onClick={() => {
                                    window.open("https://docs.google.com/forms/d/17JyODAtgVXvShctfhLuNT0yUQ9w_3xzd1uc6SmBmduY/edit", "_blank");
                                }}
                                className="px-10 py-4 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-lg shadow-[0_0_30px_rgba(245,158,11,0.3)] transition-all flex items-center gap-2 mx-auto md:mx-0 uppercase tracking-widest"
                            >
                                Witness the Grace <ArrowRight />
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default RealmRhythm;
