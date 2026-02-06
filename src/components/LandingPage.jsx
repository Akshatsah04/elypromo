import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Music, Zap, Mic, Lock, CheckCircle } from 'lucide-react';
import clsx from 'clsx';

const realms = [
    { id: 'wisdom', name: 'Realm of Wisdom', icon: Brain, color: 'text-cyan-400', border: 'border-cyan-400/30', bg: 'bg-cyan-900/10' },
    { id: 'rhythm', name: 'Realm of Rhythm', icon: Music, color: 'text-amber-400', border: 'border-amber-400/30', bg: 'bg-amber-900/10' },
    { id: 'power', name: 'Realm of Power', icon: Zap, color: 'text-emerald-400', border: 'border-emerald-400/30', bg: 'bg-emerald-900/10' },
    { id: 'voice', name: 'Realm of Voice', icon: Mic, color: 'text-fuchsia-400', border: 'border-fuchsia-400/30', bg: 'bg-fuchsia-900/10' },
];

const LandingPage = ({ progress, onSelectRealm }) => {
    const completedCount = Object.values(progress).filter(v => v === true).length; // simple true check
    const progressPercent = (completedCount / 4) * 100;

    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-900 via-black to-black opacity-80 z-0"></div>
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 z-0 pointer-events-none"></div>

            {/* Progress Bar */}
            <div className="absolute top-0 w-full h-2 bg-gray-900 z-50">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className="h-full bg-gradient-to-r from-primary to-secondary shadow-[0_0_10px_rgba(245,158,11,0.5)]"
                />
            </div>

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="z-10 text-center mb-12 mt-12"
            >
                <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-500 tracking-wider mb-2 drop-shadow-lg">
                    THE FOUR REALMS
                </h1>
                <p className="text-gray-400 text-lg md:text-xl tracking-[0.2em] uppercase font-light">
                    Choose Your Trial
                </p>
            </motion.div>

            {/* Main Site Link */}
            <motion.a
                href="https://elysium-2-0.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mb-8 px-6 py-3 bg-white/5 border border-white/10 rounded-full text-[10px] md:text-xs font-bold tracking-[0.2em] hover:bg-white/10 hover:border-white/30 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all uppercase text-gray-400 hover:text-white z-20"
            >
                Enter Elysium 2.0 &rarr;
            </motion.a>

            {/* Grid */}
            <div className="grid grid-cols-2 gap-4 md:gap-6 z-10 w-full max-w-4xl relative">
                {realms.map((realm, index) => {
                    const isCompleted = progress[realm.id];
                    const Icon = realm.icon;

                    return (
                        <motion.button
                            key={realm.id}
                            onClick={() => onSelectRealm(realm.id)}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.03)" }}
                            whileTap={{ scale: 0.98 }}
                            className={clsx(
                                "group relative h-48 md:h-64 rounded-2xl border backdrop-blur-md flex flex-col items-center justify-center overflow-hidden transition-all duration-300",
                                realm.border,
                                realm.bg,
                                isCompleted ? "opacity-50 grayscale hover:grayscale-0 hover:opacity-100" : "hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]"
                            )}
                        >
                            <div className={clsx("p-4 rounded-full bg-black/50 mb-4 border border-white/10 group-hover:scale-110 transition-transform duration-500 relative", realm.color)}>
                                <Icon size={40} className="relative z-10 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
                                {isCompleted && (
                                    <div className="absolute -top-2 -right-2 bg-green-500 text-black rounded-full p-1 z-20">
                                        <CheckCircle size={16} />
                                    </div>
                                )}
                            </div>

                            <h3 className="text-xl md:text-2xl font-bold tracking-widest text-white mb-1 group-hover:text-primary transition-colors">
                                {realm.name}
                            </h3>

                            <div className="absolute bottom-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <span className="text-xs uppercase tracking-[0.3em] text-gray-400">
                                    {isCompleted ? "Revisit" : "Initiate Protocol"}
                                </span>
                            </div>

                            {/* Completion Ring Animation (Visual only for now) */}
                            {isCompleted && (
                                <motion.div
                                    className="absolute inset-0 border-4 border-green-500/20 rounded-2xl"
                                    layoutId={`outline-${realm.id}`}
                                />
                            )}
                        </motion.button>
                    );
                })}
            </div>

            <div className="mt-12 z-10 text-center">
                <p className="text-gray-500 text-xs tracking-[0.2em]">FESTIVAL ACCESS: {progressPercent.toFixed(0)}% UNLOCKED</p>
            </div>
        </div>
    );
};

export default LandingPage;
