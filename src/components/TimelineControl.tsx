'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Clock } from 'lucide-react';
import { getSitesByYear } from '@/lib/data';

interface TimelineControlProps {
    year: number;
    onYearChange: (year: number) => void;
}

export default function TimelineControl({ year, onYearChange }: TimelineControlProps) {
    const [isPlaying, setIsPlaying] = useState(false);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const sitesAtYear = getSitesByYear(year);
    const mosques = sitesAtYear.filter(s => s.type === 'mosque').length;
    const cemeteries = sitesAtYear.filter(s => s.type === 'cemetery').length;
    const shrines = sitesAtYear.filter(s => s.type === 'shrine').length;

    const togglePlay = useCallback(() => {
        setIsPlaying(prev => !prev);
    }, []);

    const reset = useCallback(() => {
        setIsPlaying(false);
        onYearChange(2013);
    }, [onYearChange]);

    useEffect(() => {
        if (isPlaying) {
            intervalRef.current = setInterval(() => {
                // We need to use a ref to track current year since we can't access updated state in interval
                if (year >= 2025) {
                    setIsPlaying(false);
                } else {
                    onYearChange(year + 1);
                }
            }, 1200);
        } else {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isPlaying, year, onYearChange]);

    const progressPercent = ((year - 2013) / (2025 - 2013)) * 100;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative glass-strong border-y border-white/5"
        >
            {/* Background glow based on timeline progress */}
            <div
                className="absolute inset-0 transition-opacity duration-1000"
                style={{
                    background: `linear-gradient(90deg, 
            rgba(34, 197, 94, ${0.05 * (1 - progressPercent / 100)}) 0%, 
            rgba(239, 68, 68, ${0.08 * progressPercent / 100}) 100%
          )`
                }}
            />

            <div className="relative px-8 lg:px-12 py-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-accent-500/10 border border-accent-500/30">
                            <Clock className="w-5 h-5 text-accent-400" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-white">
                                Cultural Heritage Destruction Timeline
                            </h3>
                            <p className="text-xs text-gray-500 mt-0.5">2013 – 2025</p>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={togglePlay}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${isPlaying
                                ? 'bg-accent-500 text-black shadow-lg shadow-accent-500/30'
                                : 'bg-white/5 hover:bg-accent-500/20 border border-white/10 hover:border-accent-500/50 text-gray-300 hover:text-white'
                                }`}
                        >
                            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                            {isPlaying ? 'Pause' : 'Play Timeline'}
                        </button>
                        <button
                            onClick={reset}
                            className="flex items-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium text-gray-400 hover:text-white transition-all"
                        >
                            <RotateCcw size={16} />
                            Reset
                        </button>
                    </div>
                </div>

                {/* Slider with track visualization */}
                <div className="relative mb-6">
                    {/* Year markers */}
                    <div className="absolute -top-6 left-0 right-0 flex justify-between px-1">
                        {[2013, 2016, 2019, 2022, 2025].map((y) => (
                            <div
                                key={y}
                                className={`text-xs font-medium transition-colors ${year >= y ? 'text-gray-300' : 'text-gray-600'
                                    }`}
                            >
                                {y}
                            </div>
                        ))}
                    </div>

                    <input
                        type="range"
                        min={2013}
                        max={2025}
                        value={year}
                        onChange={(e) => onYearChange(parseInt(e.target.value))}
                        className="w-full"
                    />

                    {/* Timeline labels */}
                    <div className="flex justify-between text-xs text-gray-500 mt-3">
                        <span className="text-green-400/80">← Before Campaign</span>
                        <span className="text-red-400/80">Peak Destruction →</span>
                    </div>
                </div>

                {/* Large Year Display */}
                <div className="text-center mb-6">
                    <motion.div
                        key={year}
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        className="relative inline-block"
                    >
                        <span className="text-7xl lg:text-8xl font-black text-white stat-number glow-text">
                            {year}
                        </span>
                        {/* Subtle glow behind */}
                        <div className="absolute inset-0 text-7xl lg:text-8xl font-black text-accent-400 blur-2xl opacity-30 -z-10">
                            {year}
                        </div>
                    </motion.div>
                </div>

                {/* Statistics Grid */}
                <div className="flex justify-center gap-6 lg:gap-12 pt-5 border-t border-white/10">
                    <StatBox value={sitesAtYear.length} label="Sites Documented" color="text-danger-400" />
                    <StatBox value={mosques} label="Mosques" color="text-red-400" />
                    <StatBox value={cemeteries} label="Cemeteries" color="text-purple-400" />
                    <StatBox value={shrines} label="Shrines" color="text-amber-400" />
                </div>
            </div>
        </motion.div>
    );
}

function StatBox({ value, label, color }: { value: number; label: string; color: string }) {
    return (
        <motion.div
            key={value}
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-center min-w-[80px]"
        >
            <div className={`text-3xl lg:text-4xl font-bold stat-number ${color}`}>
                {value}
            </div>
            <div className="text-xs text-gray-500 mt-1 uppercase tracking-wide">{label}</div>
        </motion.div>
    );
}
