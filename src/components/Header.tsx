'use client';

import { motion } from 'framer-motion';

interface HeaderProps {
    title?: string;
    subtitle?: string;
}

export default function Header({
    title = "East Turkestan Cultural Heritage Documentation",
    subtitle = "Interactive map documenting the systematic destruction of Uyghur cultural sites (2013-2025)"
}: HeaderProps) {
    return (
        <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="relative glass-strong z-50 overflow-hidden"
        >
            {/* Gradient background accent */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 via-transparent to-accent-500/5" />

            {/* Animated glow orb */}
            <div className="absolute -top-20 -left-20 w-40 h-40 bg-accent-500/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -top-10 right-1/4 w-32 h-32 bg-primary-500/15 rounded-full blur-3xl" />

            {/* Content */}
            <div className="relative px-8 lg:px-12 py-8">
                {/* Title with accent bar */}
                <div className="flex items-start gap-4">
                    <div className="w-1 h-14 bg-gradient-to-b from-accent-400 to-primary-500 rounded-full flex-shrink-0 mt-1" />
                    <div className="flex-1">
                        <motion.h1
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            className="text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight"
                        >
                            <span className="gradient-text">East Turkestan</span>
                            <br />
                            <span className="text-white/90">Cultural Heritage Documentation</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.5 }}
                            className="text-gray-400 mt-3 max-w-2xl text-sm lg:text-base leading-relaxed"
                        >
                            {subtitle}
                        </motion.p>
                    </div>
                </div>

                {/* How to use card */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="mt-6 inline-flex items-start gap-3 px-5 py-4 rounded-xl bg-accent-500/10 border border-accent-500/30 max-w-3xl"
                >
                    <span className="text-xl mt-0.5">💡</span>
                    <div>
                        <p className="text-sm text-gray-300 leading-relaxed">
                            <strong className="text-accent-400 font-semibold">How to explore:</strong>{' '}
                            Drag the timeline to see destruction over time. Click{' '}
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 text-xs font-medium">📍 markers</span>{' '}
                            for details. Use filters to focus on specific regions.
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* Bottom gradient line */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-500/50 to-transparent" />
        </motion.header>
    );
}
