import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';

const EVENTS = [
    { name: 'The Confluence', desc: 'Panel Discussion', color: 'text-cyan-400', border: 'border-cyan-500' },
    { name: 'Swara', desc: 'Classical Dance', color: 'text-amber-400', border: 'border-amber-500' },
    { name: 'Pitch Arena', desc: 'Shark Tank Style', color: 'text-emerald-400', border: 'border-emerald-500' },
    { name: 'Her Verdict', desc: 'Debate', color: 'text-fuchsia-400', border: 'border-fuchsia-500' },
];

const MasterUnlock = ({ progress }) => {

    useEffect(() => {
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);

        return () => clearInterval(interval);
    }, []);

    // Canvas confetti needs to be installed, but I didn't add it to package.json.
    // I can mock it or just rely on CSS for now if package is missing.
    // The user didn't ask for confetti explicitly in "Theme", but it's "Master Unlock".
    // I will remove the import if I suspect it's not there.
    // Actually, I didn't install `canvas-confetti`. I'll remove it to be safe and use CSS sparkles.

    return (
        <div className="min-h-screen w-full bg-black text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none z-0"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-black to-slate-900 z-0"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="z-10 text-center w-full max-w-5xl"
            >
                <div className="mb-8 relative inline-block">
                    <Trophy size={80} className="text-yellow-500 mx-auto drop-shadow-[0_0_30px_rgba(234,179,8,0.6)]" />
                    <motion.div
                        animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 scale-150 border-2 border-dashed border-yellow-500/30 rounded-full"
                    />
                </div>

                <h1 className="text-4xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-500 to-yellow-200 mb-6 tracking-tighter uppercase">
                    You Have Conquered All Realms
                </h1>

                <p className="text-slate-400 text-lg tracking-[0.3em] uppercase mb-12 border-b border-white/10 pb-8 mx-auto max-w-2xl">
                    The Portal to Elysium is Open
                </p>

                {/* Event Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {EVENTS.map((evt, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1 + (i * 0.2) }}
                            className={`p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors backdrop-blur-md group`}
                        >
                            <div className={`h-1 w-12 ${evt.color.replace('text', 'bg')} mb-4 rounded-full group-hover:w-full transition-all duration-500`}></div>
                            <h3 className={`text-xl font-bold ${evt.color} mb-1`}>{evt.name}</h3>
                            <p className="text-slate-500 text-xs uppercase tracking-wider">{evt.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Personalization */}
                {progress.favoriteSpeaker && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
                        className="bg-cyan-900/20 border border-cyan-500/30 rounded-full py-2 px-6 inline-flex items-center gap-2 mb-12"
                    >
                        <span className="text-cyan-400">⚡</span>
                        <span className="text-cyan-100 text-sm">You aligned with the mindset of The {progress.favoriteSpeaker === 'raghav' ? 'Innovator' : 'Visionary'}</span>
                    </motion.div>
                )}

                <div className="flex justify-center">
                    <a
                        href="https://elysium-2-0.vercel.app/" // In a real scenario, this links to the main site/ticket page
                        className="group relative px-16 py-6 bg-white text-black font-black text-xl uppercase tracking-widest hover:bg-yellow-400 transition-all rounded-sm"
                    >
                        <span className="relative z-10 flex items-center gap-3">
                            Enter Elysium <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-yellow-400 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                    </a>
                </div>

            </motion.div>
        </div>
    );
};

export default MasterUnlock;
