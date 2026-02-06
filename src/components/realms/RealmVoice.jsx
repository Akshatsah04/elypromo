import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MessageSquare, ThumbsUp, ThumbsDown, ArrowRight } from 'lucide-react';
import clsx from 'clsx';

const TOPIC = "AI will inevitably replace human creativity in the arts.";

const OPTIONS = [
    { id: 'tool', text: "AI is a tool, not a replacement. Human intent defines art." },
    { id: 'evolve', text: "Art will evolve. We will curry creativity, AI will execute." },
    { id: 'replace', text: "Efficiency will outweigh soul. Commercial art is doomed." },
    { id: 'hybrid', text: "The future is hybrid. Pure human art will become a luxury niche." }
];

const RealmVoice = ({ onComplete, onBack }) => {
    const [stage, setStage] = useState('intro'); // intro, choice, selection, evaluating, reveal
    const [opinion, setOpinion] = useState(null); // 'agree', 'disagree'
    const [selectedOption, setSelectedOption] = useState(null);
    const [strength, setStrength] = useState(0);

    // Evaluation Effect
    useEffect(() => {
        if (stage === 'evaluating') {
            const interval = setInterval(() => {
                setStrength(prev => {
                    if (prev >= 82) {
                        clearInterval(interval);
                        setTimeout(() => setStage('reveal'), 1500);
                        return 82;
                    }
                    return prev + 1;
                });
            }, 30);
            return () => clearInterval(interval);
        }
    }, [stage]);

    // Auto-complete on reveal
    useEffect(() => {
        if (stage === 'reveal') {
            onComplete();
        }
    }, [stage]);

    return (
        <div className="min-h-screen w-full bg-slate-950 text-fuchsia-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-slate-950 to-fuchsia-950 z-0"></div>

            {/* Nav */}
            <button onClick={onBack} className="absolute top-6 left-6 text-fuchsia-500/50 hover:text-fuchsia-400 uppercase tracking-widest text-xs z-50">
                &larr; Return
            </button>

            <AnimatePresence mode="wait">
                {/* INTRO */}
                {stage === 'intro' && (
                    <motion.div
                        key="intro"
                        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.1 }}
                        className="text-center z-10 mt-16 md:mt-0"
                    >
                        <Mic size={80} className="text-fuchsia-400 mb-6 mx-auto drop-shadow-[0_0_15px_rgba(232,121,249,0.5)]" />
                        <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400 uppercase">
                            Realm of Voice
                        </h2>
                        <p className="max-w-md mx-auto text-fuchsia-200/60 mb-8 font-mono text-sm border-y border-fuchsia-500/20 py-4">
                            SILENCE IS EASY. SPEAKING TRUTH REQUIRES COURAGE.
                        </p>
                        <button
                            onClick={() => setStage('choice')}
                            className="px-10 py-4 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold rounded-full uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(232,121,249,0.3)] transition-all"
                        >
                            Take the Mic
                        </button>
                    </motion.div>
                )}

                {/* CHOICE */}
                {stage === 'choice' && (
                    <motion.div
                        key="choice"
                        initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -50 }}
                        className="w-full max-w-3xl z-10 text-center mt-16 md:mt-0"
                    >
                        <h3 className="text-2xl text-fuchsia-200 mb-2 uppercase tracking-widest text-sm">Controversial Topic</h3>
                        <div className="bg-black/30 border border-fuchsia-500/30 p-8 rounded-2xl mb-12 backdrop-blur-md">
                            <p className="text-3xl md:text-5xl font-bold text-white leading-tight">"{TOPIC}"</p>
                        </div>

                        <div className="flex justify-center gap-8">
                            <button
                                onClick={() => { setOpinion('agree'); setStage('selection'); }}
                                className="group flex-1 max-w-xs bg-emerald-900/20 border border-emerald-500/30 hover:bg-emerald-500/20 p-6 rounded-xl transition-all hover:scale-105"
                            >
                                <ThumbsUp size={40} className="mx-auto mb-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                                <span className="block text-emerald-200 font-bold uppercase tracking-wider">I Agree</span>
                            </button>
                            <button
                                onClick={() => { setOpinion('disagree'); setStage('selection'); }}
                                className="group flex-1 max-w-xs bg-red-900/20 border border-red-500/30 hover:bg-red-500/20 p-6 rounded-xl transition-all hover:scale-105"
                            >
                                <ThumbsDown size={40} className="mx-auto mb-4 text-red-400 group-hover:scale-110 transition-transform" />
                                <span className="block text-red-200 font-bold uppercase tracking-wider">I Disagree</span>
                            </button>
                        </div>
                    </motion.div>
                )}

                {/* SELECTION */}
                {stage === 'selection' && (
                    <motion.div
                        key="selection"
                        initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -50 }}
                        className="w-full max-w-3xl z-10 mt-16 md:mt-0"
                    >
                        <div className="text-center mb-8">
                            <span className={clsx("uppercase font-bold tracking-widest text-sm block mb-2", opinion === 'agree' ? "text-emerald-400" : "text-red-400")}>
                                You {opinion} With The Statement
                            </span>
                            <h3 className="text-2xl text-white font-bold">Select Your Core Argument</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {OPTIONS.map((opt, idx) => (
                                <button
                                    key={opt.id}
                                    onClick={() => { setSelectedOption(opt.id); setStage('evaluating'); }}
                                    className="p-6 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-fuchsia-500/50 rounded-xl text-left transition-all active:scale-95 group"
                                >
                                    <span className="block text-fuchsia-500 font-mono text-sm mb-2">0{idx + 1}</span>
                                    <p className="text-lg text-fuchsia-50 group-hover:text-white leading-relaxed">{opt.text}</p>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* EVALUATING */}
                {stage === 'evaluating' && (
                    <motion.div key="eval" className="text-center z-10 mt-16 md:mt-0">
                        <MessageSquare size={60} className="text-fuchsia-400 mx-auto mb-6 animate-bounce" />
                        <p className="font-mono text-fuchsia-400 animate-pulse mb-4">EVALUATING ARGUMENT STRENGTH...</p>
                        <h2 className="text-8xl font-black text-white">{strength}%</h2>
                    </motion.div>
                )}

                {/* REVEAL */}
                {stage === 'reveal' && (
                    <motion.div
                        key="reveal"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="w-full max-w-4xl z-10 flex flex-col md:flex-row items-center gap-12 mt-12 md:mt-0"
                    >
                        <div className="flex-1 text-center md:text-right">
                            <h2 className="text-4xl font-bold text-white mb-2 italic">"Strong opinions. Stronger voices."</h2>
                            <div className="h-1 w-full bg-gradient-to-r from-transparent via-fuchsia-500 to-transparent my-8 opacity-50"></div>
                            <h1 className="text-5xl md:text-7xl font-black text-white mb-2 tracking-tighter">HER VERDICT</h1>
                            <p className="text-fuchsia-300 uppercase tracking-[0.4em] mb-8">The Ultimate Debate</p>

                            <button
                                onClick={() => {
                                    window.open("https://docs.google.com/forms/d/17JyODAtgVXvShctfhLuNT0yUQ9w_3xzd1uc6SmBmduY/edit", "_blank");
                                }}
                                className="px-12 py-4 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold rounded-lg shadow-[0_0_30px_rgba(232,121,249,0.3)] transition-all uppercase tracking-widest flex items-center gap-2 justify-center md:justify-end ml-auto"
                            >
                                Take the Stage <ArrowRight />
                            </button>
                        </div>

                        {/* Poster Placeholder */}
                        <div className="w-full max-w-xs aspect-[3/4] bg-gradient-to-br from-indigo-900 to-fuchsia-900 rounded-xl border border-fuchsia-500/30 flex items-center justify-center p-8 relative overflow-hidden shadow-2xl">
                            <div className="absolute inset-0 bg-[url('/icon/herverdict.jpeg')] bg-cover"></div>
                            <Mic size={80} className="text-white/20 absolute -bottom-10 -right-10 rotate-12" />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default RealmVoice;
