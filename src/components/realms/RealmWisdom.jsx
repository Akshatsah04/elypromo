import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, ArrowRight, Check, User } from 'lucide-react';
import clsx from 'clsx';

const SPEAKERS = [
    { id: 'dishani', name: 'Dishani Guha', tagline: 'The Strategist', img: '/icon/techedn2.png' },
    { id: 'raghav', name: 'Raghav Garg', tagline: 'The Innovator', img: '/icon/techedn.jpeg' },
    { id: 'drishti', name: 'Drishti Sharma', tagline: 'The Visionary', img: '/icon/techedn3.png' },
    { id: 'aishwarya', name: 'Aishwarya Sakhuja', tagline: 'The Catalyst', img: '/icon/techedn4.png' }, // Placeholder img
];

const RealmWisdom = ({ onComplete, onBack }) => {
    const [stage, setStage] = useState('intro'); // intro, challenge, analyzing, reveal, selection, final
    const [puzzleInput, setPuzzleInput] = useState([]);
    const [analyzingProgress, setAnalyzingProgress] = useState(0);
    const [selectedSpeaker, setSelectedSpeaker] = useState(null);
    const [seats, setSeats] = useState(183);

    // Challenge Logic (Simple Pattern: 1, 2, 3)
    const handlePuzzleClick = (val) => {
        const next = [...puzzleInput, val];
        setPuzzleInput(next);
        if (next.length === 3) {
            // Verify (Correct answer is just clicking 3 times for now for flow, or specific pattern)
            // Let's make it click the highlighted buttons.
            setStage('analyzing');
        }
    };

    // Analyzing Effect
    useEffect(() => {
        if (stage === 'analyzing') {
            const interval = setInterval(() => {
                setAnalyzingProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(interval);
                        setStage('reveal');
                        return 100;
                    }
                    return prev + 2;
                });
            }, 30); // 1.5s total approx
            return () => clearInterval(interval);
        }
    }, [stage]);

    // Seat Counter Effect
    useEffect(() => {
        if (stage === 'final') {
            const interval = setInterval(() => {
                setSeats(prev => Math.max(120, prev - 1)); // Slowly decrease
            }, 3000);
            return () => clearInterval(interval);
        }
    }, [stage]);

    const handleSpeakerSelect = (id) => {
        setSelectedSpeaker(id);
        setTimeout(() => setStage('final'), 1000);
    };

    // Auto-complete when reaching final stage
    useEffect(() => {
        if (stage === 'final') {
            onComplete({ favoriteSpeaker: selectedSpeaker });
        }
    }, [stage, selectedSpeaker]);

    const finishRealm = () => {
        window.open("https://docs.google.com/forms/d/17JyODAtgVXvShctfhLuNT0yUQ9w_3xzd1uc6SmBmduY/edit", "_blank");
    };

    return (
        <div className="min-h-screen w-full bg-slate-900 text-cyan-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-950 to-black z-0"></div>

            {/* Nav */}
            <button onClick={onBack} className="absolute top-6 left-6 text-cyan-500/50 hover:text-cyan-400 uppercase tracking-widest text-xs z-50">
                &larr; Return
            </button>

            <div className="z-10 w-full max-w-4xl mx-auto text-center mt-16 md:mt-0">
                <AnimatePresence mode="wait">
                    {/* INTRO */}
                    {stage === 'intro' && (
                        <motion.div
                            key="intro"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, y: -50 }}
                            className="flex flex-col items-center"
                        >
                            <Brain size={80} className="text-cyan-400 mb-6 animate-pulse" />
                            <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-blue-500">
                                REALM OF WISDOM
                            </h2>
                            <p className="max-w-md mx-auto text-slate-400 mb-8 border-l-2 border-cyan-500/50 pl-4 text-left font-mono text-sm leading-relaxed">
                                Intelligence is not just knowledge.<br />It is the ability to see patterns where others see chaos.
                            </p>
                            <button
                                onClick={() => setStage('challenge')}
                                className="px-8 py-3 bg-cyan-600/20 border border-cyan-500/50 text-cyan-300 rounded-full hover:bg-cyan-500 hover:text-black transition-all duration-300 tracking-[0.2em] font-bold"
                            >
                                BEGIN TRIAL
                            </button>
                        </motion.div>
                    )}

                    {/* CHALLENGE */}
                    {stage === 'challenge' && (
                        <motion.div
                            key="challenge"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <h3 className="text-xl text-cyan-200 mb-8 tracking-widest">COMPLETE THE SEQUENCE</h3>
                            <div className="flex gap-4 justify-center">
                                {[1, 2, 3].map((num) => (
                                    <button
                                        key={num}
                                        onClick={() => handlePuzzleClick(num)}
                                        disabled={puzzleInput.length >= 3}
                                        className="w-24 h-24 rounded-xl border border-cyan-500/30 flex items-center justify-center text-3xl font-bold hover:bg-cyan-500/20 active:scale-95 transition-all"
                                    >
                                        <div className={`w-3 h-3 rounded-full bg-cyan-500 ${puzzleInput.length >= num ? 'opacity-100 scale-150 shadow-[0_0_10px_cyan]' : 'opacity-20'} transition-all duration-300`} />
                                    </button>
                                ))}
                            </div>
                            <div className="mt-8 h-1 w-32 bg-slate-800 mx-auto rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-cyan-500"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${(puzzleInput.length / 3) * 100}%` }}
                                />
                            </div>
                        </motion.div>
                    )}

                    {/* ANALYZING */}
                    {stage === 'analyzing' && (
                        <motion.div key="analyzing" className="text-center">
                            <div className="w-16 h-16 border-4 border-t-cyan-500 border-r-cyan-500/30 border-b-cyan-500/10 border-l-cyan-500/50 rounded-full animate-spin mx-auto mb-6"></div>
                            <p className="font-mono text-cyan-300 text-sm tracking-widest">ANALYZING COGNITIVE ALIGNMENT...</p>
                            <p className="mt-2 text-4xl font-black text-white">{analyzingProgress}%</p>
                        </motion.div>
                    )}

                    {/* REVEAL & SELECTION */}
                    {(stage === 'reveal' || stage === 'selection') && (
                        <motion.div key="reveal" className="w-full">
                            <motion.h3
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                className="text-3xl font-bold mb-2 text-white"
                            >
                                THE CONFLUENCE
                            </motion.h3>
                            <motion.p
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                                className="text-slate-400 mb-10 tracking-wide"
                            >
                                Four thinkers. Four perspectives. One stage.
                            </motion.p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {SPEAKERS.map((speaker, idx) => (
                                    <motion.div
                                        key={speaker.id}
                                        initial={{ opacity: 0, y: 50 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 + (idx * 0.2) }}
                                        onAnimationComplete={() => idx === 3 && setStage('selection')}
                                        onClick={() => stage === 'selection' && handleSpeakerSelect(speaker.id)}
                                        className={clsx(
                                            "relative group cursor-pointer rounded-xl overflow-hidden aspect-[3/4] border transition-all duration-300",
                                            selectedSpeaker === speaker.id ? "border-cyan-400 ring-2 ring-cyan-400/50 scale-105 z-10" : "border-slate-700 hover:border-cyan-500/50 hover:scale-105 opacity-80 hover:opacity-100"
                                        )}
                                    >
                                        <img src={speaker.img} alt={speaker.name} className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>
                                        <div className="absolute bottom-4 left-4 text-left">
                                            <p className="text-cyan-300 text-xs tracking-widest uppercase mb-1">{speaker.tagline}</p>
                                            <h4 className="text-white font-bold text-lg leading-tight">{speaker.name}</h4>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {stage === 'selection' && (
                                <motion.p
                                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                    className="mt-8 text-cyan-300 animate-pulse text-sm"
                                >
                                    SELECT THE MIND THAT RESONATES WITH YOU
                                </motion.p>
                            )}
                        </motion.div>
                    )}

                    {/* FINAL */}
                    {stage === 'final' && (
                        <motion.div key="final" className="max-w-md mx-auto bg-slate-900/50 backdrop-blur-xl border border-cyan-500/30 p-8 rounded-2xl relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600"></div>

                            <h3 className="text-2xl font-bold text-white mb-2">ACCESS GRANTED</h3>
                            <p className="text-slate-400 mb-6 text-sm">You don't just attend The Confluence.<br />You experience it.</p>

                            <div className="space-y-4 mb-8 text-left bg-black/20 p-6 rounded-xl border border-white/5">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-500 uppercase tracking-wider">Alignment</span>
                                    <span className="text-cyan-400 font-bold">{SPEAKERS.find(s => s.id === selectedSpeaker)?.name}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-500 uppercase tracking-wider">Seats Left</span>
                                    <span className="text-red-400 font-mono animate-pulse">{seats}</span>
                                </div>
                            </div>

                            <button
                                onClick={finishRealm}
                                className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold uppercase tracking-widest rounded-lg transition-colors flex items-center justify-center gap-2"
                            >
                                Reserve Seat <ArrowRight size={18} />
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default RealmWisdom;
