import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, TrendingUp, DollarSign, Briefcase, ArrowRight, Check } from 'lucide-react';
import clsx from 'clsx';

const QUESTIONS = [
    {
        q: "High Risk vs Safe Growth?",
        options: [
            { text: "High Risk, High Reward", type: 'founder' },
            { text: "Safe, Steady Growth", type: 'investor' }
        ]
    },
    {
        q: "Build vs Raise?",
        options: [
            { text: "Build Product First", type: 'founder' },
            { text: "Raise Capital First", type: 'investor' }
        ]
    },
    {
        q: "Team vs Idea?",
        options: [
            { text: "Bet on the Team", type: 'investor' },
            { text: "Bet on the Idea", type: 'founder' }
        ]
    }
];

const RealmPower = ({ onComplete, onBack }) => {
    const [stage, setStage] = useState('intro'); // intro, quiz, calculating, result, reveal
    const [currentQ, setCurrentQ] = useState(0);
    const [score, setScore] = useState({ founder: 0, investor: 0 });
    const [valuation, setValuation] = useState(0);

    const handleAnswer = (type) => {
        const newScore = { ...score, [type]: score[type] + 1 };
        setScore(newScore);

        if (currentQ < QUESTIONS.length - 1) {
            setCurrentQ(currentQ + 1);
        } else {
            setStage('calculating');
        }
    };

    // Calculation Effect
    useEffect(() => {
        if (stage === 'calculating') {
            const timer = setTimeout(() => setStage('result'), 2000);
            return () => clearTimeout(timer);
        }
    }, [stage]);

    // Result -> Reveal Transition Effect
    useEffect(() => {
        if (stage === 'result') {
            const timer = setTimeout(() => setStage('reveal'), 3000); // Show result for 3s then reveal
            return () => clearTimeout(timer);
        }
    }, [stage]);

    // Valuation Counter Effect
    useEffect(() => {
        if (stage === 'reveal') {
            const interval = setInterval(() => {
                setValuation(prev => {
                    if (prev >= 10000000) {
                        clearInterval(interval);
                        return 10000000;
                    }
                    return prev + 123456; // Fast random increment
                });
            }, 50);
            return () => clearInterval(interval);
        }
    }, [stage]);

    const resultType = score.founder > score.investor ? 'Founder' : 'Investor';

    // Auto-complete on reveal
    useEffect(() => {
        if (stage === 'reveal') {
            onComplete();
        }
    }, [stage]);

    return (
        <div className="min-h-screen w-full bg-emerald-950 text-emerald-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900 via-gray-950 to-black z-0"></div>

            {/* Nav */}
            <button onClick={onBack} className="absolute top-6 left-6 text-emerald-500/50 hover:text-emerald-400 uppercase tracking-widest text-xs z-50">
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
                        <Zap size={80} className="text-emerald-400 mb-6 mx-auto shadow-emerald-500 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
                        <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-emerald-300 to-cyan-600 uppercase">
                            Realm of Power
                        </h2>
                        <p className="max-w-md mx-auto text-emerald-200/60 mb-8 font-mono text-sm border-y border-emerald-500/20 py-4">
                            CAPITAL IS FUEL. VISION IS THE ENGINE.
                        </p>
                        <button
                            onClick={() => setStage('quiz')}
                            className="px-10 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-sm uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all"
                        >
                            Begin Assessment
                        </button>
                    </motion.div>
                )}

                {/* QUIZ */}
                {stage === 'quiz' && (
                    <motion.div
                        key="quiz"
                        initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}
                        className="w-full max-w-2xl z-10 mt-16 md:mt-0"
                    >
                        <div className="flex justify-between items-end mb-8 border-b border-emerald-500/30 pb-2">
                            <span className="text-emerald-400 font-mono text-xl">0{currentQ + 1}</span>
                            <span className="text-emerald-800 font-mono text-sm">/ 03</span>
                        </div>

                        <h3 className="text-3xl md:text-5xl font-bold text-white mb-12 text-center">{QUESTIONS[currentQ].q}</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {QUESTIONS[currentQ].options.map((opt, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleAnswer(opt.type)}
                                    className="h-32 bg-emerald-900/20 border border-emerald-500/30 hover:bg-emerald-500/20 hover:border-emerald-400 text-emerald-100 text-xl font-bold rounded-xl transition-all duration-300 flex items-center justify-center hover:scale-105 active:scale-95 group"
                                >
                                    <span className="group-hover:text-white transition-colors">{opt.text}</span>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* CALCULATING */}
                {stage === 'calculating' && (
                    <motion.div key="calc" className="text-center z-10 mt-16 md:mt-0">
                        <div className="w-full max-w-md h-2 bg-emerald-900 rounded-full overflow-hidden mb-4 mx-auto">
                            <motion.div
                                className="h-full bg-emerald-400"
                                initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 2 }}
                            />
                        </div>
                        <p className="font-mono text-emerald-400 animate-pulse">CALCULATING BUSINESS INSTINCT...</p>
                    </motion.div>
                )}

                {/* RESULT */}
                {stage === 'result' && (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.2 }}
                        className="text-center z-10 mt-16 md:mt-0"
                    >
                        <p className="text-emerald-300 text-sm tracking-[0.3em] uppercase mb-4">You think like a</p>
                        <h2 className="text-6xl md:text-8xl font-black text-white drop-shadow-[0_0_30px_rgba(16,185,129,0.8)] mb-8">
                            {resultType}
                        </h2>
                        <div className="w-24 h-24 mx-auto bg-emerald-500 rounded-full flex items-center justify-center animate-bounce">
                            {resultType === 'Founder' ? <Briefcase size={40} className="text-black" /> : <TrendingUp size={40} className="text-black" />}
                        </div>
                    </motion.div>
                )}

                {/* REVEAL */}
                {stage === 'reveal' && (
                    <motion.div
                        key="reveal"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="w-full max-w-5xl z-10 flex flex-col items-center mt-12 md:mt-0"
                    >
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
                            className="text-center mb-12"
                        >
                            <p className="text-red-500 font-bold tracking-[0.5em] uppercase text-sm mb-4 animate-pulse">This is not a simulation</p>
                            <h2 className="text-4xl md:text-6xl font-bold text-white mb-2">A REAL INVESTOR WILL BE PRESENT</h2>
                            <div className="h-1 w-32 bg-emerald-500 mx-auto mt-6 mb-6 shadow-[0_0_20px_cyan]"></div>

                            <p className="text-emerald-200 text-lg mb-4">Potential Funding Valuation</p>
                            <div className="font-mono text-5xl md:text-7xl font-bold text-emerald-400 tabular-nums">
                                ₹{valuation.toLocaleString()}
                            </div>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
                            <div className="bg-black/40 border border-emerald-500/30 p-8 rounded-2xl backdrop-blur-sm">
                                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2"><DollarSign className="text-emerald-400" /> SHARK TANK STYLE PITCH ARENA</h3>
                                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                                    If your idea is strong enough, it may receive real investment.
                                    Bring your MVP. Bring your Vision. Leave with a Deal.
                                </p>
                                <ul className="text-emerald-300/80 text-sm space-y-2 mb-8">
                                    <li className="flex items-center gap-2"><Check size={16} /> Real VCs</li>
                                    <li className="flex items-center gap-2"><Check size={16} /> Live Term Sheets</li>
                                    <li className="flex items-center gap-2"><Check size={16} /> High Stakes</li>
                                </ul>
                            </div>

                            <div className="flex flex-col items-center gap-8">
                                <div className="w-full max-w-sm aspect-[4/5] bg-emerald-900/20 rounded-xl overflow-hidden border border-emerald-500/30 relative group shadow-2xl">
                                    <div className="absolute inset-0 bg-emerald-900/40 animate-pulse"></div>
                                    <img src="/icon/dealroom.jpeg" alt="Investor Event" className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 grayscale group-hover:grayscale-0" />
                                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent p-6">
                                        <p className="text-emerald-400 font-bold tracking-widest uppercase text-sm">Exclusive Event</p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => {
                                        window.open("https://docs.google.com/forms/d/17JyODAtgVXvShctfhLuNT0yUQ9w_3xzd1uc6SmBmduY/edit", "_blank");
                                    }}
                                    className="group relative px-12 py-6 bg-transparent overflow-hidden rounded-none border border-emerald-500 text-emerald-400 font-bold tracking-[0.2em] transition-all hover:text-black hover:bg-emerald-500 uppercase w-full max-w-sm"
                                >
                                    <span className="relative z-10 flex items-center justify-center gap-4">Pitch Your Vision <ArrowRight /></span>
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default RealmPower;
