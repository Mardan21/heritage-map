'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { stats } from '@/lib/data';

interface AnimatedNumberProps {
    value: number;
    suffix?: string;
    duration?: number;
}

function AnimatedNumber({ value, suffix = '', duration = 2000 }: AnimatedNumberProps) {
    const [displayValue, setDisplayValue] = useState(0);
    const hasAnimated = useRef(false);

    useEffect(() => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;

        const startTime = Date.now();
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            setDisplayValue(Math.floor(easeOutQuart * value));

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        requestAnimationFrame(animate);
    }, [value, duration]);

    return <>{displayValue.toLocaleString()}{suffix}</>;
}

interface StatItemProps {
    value: number | string;
    label: string;
    suffix?: string;
    delay?: number;
    color?: string;
}

function StatItem({ value, label, suffix = '', delay = 0, color = 'text-white' }: StatItemProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="relative group"
        >
            {/* Hover glow effect */}
            <div className="absolute inset-0 rounded-lg bg-accent-500/0 group-hover:bg-accent-500/5 transition-colors duration-500" />

            <div className="relative py-4 px-2">
                {/* Value */}
                <div className={`text-4xl lg:text-5xl font-bold stat-number ${color}`}>
                    {typeof value === 'number' ? (
                        <AnimatedNumber value={value} suffix={suffix} duration={2000 + delay * 500} />
                    ) : (
                        <>{value}{suffix}</>
                    )}
                </div>

                {/* Label */}
                <div className="text-xs text-gray-500 mt-2 uppercase tracking-widest font-medium">
                    {label}
                </div>

                {/* Animated underline on hover */}
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-accent-400 to-primary-500 group-hover:w-full transition-all duration-500" />
            </div>
        </motion.div>
    );
}

export default function StatsBar() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative glass border-y border-white/5"
        >
            {/* Background accent */}
            <div className="absolute inset-0 bg-gradient-to-r from-danger-500/3 via-transparent to-primary-500/3" />

            {/* Gradient line at top */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />

            {/* Stats */}
            <div className="relative flex flex-wrap justify-start gap-8 lg:gap-16 px-8 lg:px-12 py-6">
                <StatItem
                    value={stats.estimatedMosques}
                    label="Mosques Destroyed/Damaged"
                    suffix="+"
                    delay={0}
                    color="text-danger-400"
                />
                <StatItem
                    value={stats.estimatedCemeteries}
                    label="Cemeteries Razed"
                    suffix="+"
                    delay={0.1}
                    color="text-purple-400"
                />
                <StatItem
                    value={stats.destructionRate}
                    label="Total Destruction Rate"
                    suffix="%"
                    delay={0.2}
                    color="text-amber-400"
                />
                <StatItem
                    value={stats.totalMosques + stats.totalCemeteries + stats.totalShrines}
                    label="Documented Sites"
                    delay={0.3}
                    color="text-accent-400"
                />
            </div>
        </motion.div>
    );
}
