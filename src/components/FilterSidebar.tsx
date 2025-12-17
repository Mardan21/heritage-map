'use client';

import { motion } from 'framer-motion';
import { Filter, RotateCcw, MapPin, Layers, Building } from 'lucide-react';
import { CulturalSite, culturalSites, prefectures } from '@/lib/data';

interface FilterSidebarProps {
    filters: {
        types: CulturalSite['type'][];
        statuses: CulturalSite['status'][];
        prefectures: string[];
    };
    onFiltersChange: (filters: FilterSidebarProps['filters']) => void;
    visibleCount: number;
}

export default function FilterSidebar({ filters, onFiltersChange, visibleCount }: FilterSidebarProps) {
    const types: CulturalSite['type'][] = ['mosque', 'cemetery', 'shrine'];
    const statuses: CulturalSite['status'][] = ['destroyed', 'damaged', 'repurposed'];

    const toggleType = (type: CulturalSite['type']) => {
        const newTypes = filters.types.includes(type)
            ? filters.types.filter(t => t !== type)
            : [...filters.types, type];
        onFiltersChange({ ...filters, types: newTypes });
    };

    const toggleStatus = (status: CulturalSite['status']) => {
        const newStatuses = filters.statuses.includes(status)
            ? filters.statuses.filter(s => s !== status)
            : [...filters.statuses, status];
        onFiltersChange({ ...filters, statuses: newStatuses });
    };

    const togglePrefecture = (prefecture: string) => {
        const newPrefectures = filters.prefectures.includes(prefecture)
            ? filters.prefectures.filter(p => p !== prefecture)
            : [...filters.prefectures, prefecture];
        onFiltersChange({ ...filters, prefectures: newPrefectures });
    };

    const resetFilters = () => {
        onFiltersChange({ types: [], statuses: [], prefectures: [] });
    };

    const getCount = (type: CulturalSite['type']) => culturalSites.filter(s => s.type === type).length;
    const getStatusCount = (status: CulturalSite['status']) => culturalSites.filter(s => s.status === status).length;
    const getPrefectureCount = (prefecture: string) => culturalSites.filter(s => s.prefecture === prefecture).length;

    const typeConfig = {
        mosque: { color: 'bg-red-500', emoji: '🕌', hoverBg: 'hover:bg-red-500/10' },
        cemetery: { color: 'bg-purple-500', emoji: '⚰️', hoverBg: 'hover:bg-purple-500/10' },
        shrine: { color: 'bg-amber-500', emoji: '🛕', hoverBg: 'hover:bg-amber-500/10' },
    };

    const statusConfig = {
        destroyed: { color: 'text-red-400', bg: 'bg-red-500/10' },
        damaged: { color: 'text-orange-400', bg: 'bg-orange-500/10' },
        repurposed: { color: 'text-purple-400', bg: 'bg-purple-500/10' },
    };

    return (
        <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="w-80 flex-shrink-0 card-premium p-5 overflow-y-auto flex flex-col"
        >
            {/* Header */}
            <div className="flex items-center gap-3 pb-4 border-b border-white/10 mb-5">
                <div className="p-2 rounded-lg bg-accent-500/10 border border-accent-500/30">
                    <Filter className="w-4 h-4 text-accent-400" />
                </div>
                <div>
                    <h4 className="text-sm font-semibold text-white">Map Controls</h4>
                    <p className="text-xs text-gray-500">Filter & Legend</p>
                </div>
            </div>

            {/* Sites Counter Card */}
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-accent-500/20 to-primary-500/10 border border-accent-500/30 p-5 mb-6">
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent-500/20 rounded-full blur-2xl" />
                <div className="relative text-center">
                    <motion.div
                        key={visibleCount}
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        className="text-5xl font-black text-white stat-number"
                    >
                        {visibleCount}
                    </motion.div>
                    <div className="text-xs text-accent-300/80 uppercase tracking-widest mt-2 font-medium">
                        Sites Visible
                    </div>
                </div>
            </div>

            {/* Heatmap Legend */}
            <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                    <Layers className="w-4 h-4 text-gray-400" />
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Density Legend</span>
                </div>
                <div className="h-3 rounded-full bg-gradient-to-r from-green-500/40 via-yellow-400/60 via-orange-500/70 to-red-500/90 shadow-lg shadow-black/20" />
                <div className="flex justify-between text-[10px] text-gray-500 mt-2 font-medium">
                    <span>Low</span>
                    <span>Moderate</span>
                    <span>High</span>
                    <span>Severe</span>
                </div>
            </div>

            {/* Site Types Legend */}
            <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                    <Building className="w-4 h-4 text-gray-400" />
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Site Types</span>
                </div>
                <div className="space-y-2">
                    {types.map(type => (
                        <div key={type} className="flex items-center gap-3 py-1">
                            <div className={`w-3 h-3 rounded-full ${typeConfig[type].color} ring-2 ring-white/20`} />
                            <span className="text-sm text-gray-300 capitalize flex-1">{type}</span>
                            <span className="text-xs text-gray-500 bg-white/5 px-2 py-0.5 rounded-full">{getCount(type)}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Filters Section */}
            <div className="border-t border-white/10 pt-5 flex-1">
                <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Filters</span>
                </div>

                {/* Type Filters */}
                <div className="mb-5">
                    <h6 className="text-xs text-gray-500 mb-2 font-medium">By Type</h6>
                    <div className="space-y-1">
                        {types.map(type => {
                            const isActive = filters.types.length === 0 || filters.types.includes(type);
                            return (
                                <label
                                    key={type}
                                    className={`flex items-center gap-3 py-2 px-3 rounded-lg cursor-pointer transition-all ${isActive ? 'bg-white/5' : 'opacity-50'
                                        } hover:bg-white/10`}
                                >
                                    <input
                                        type="checkbox"
                                        checked={isActive}
                                        onChange={() => toggleType(type)}
                                        className="w-4 h-4 rounded accent-accent-500 bg-white/10 border-white/20"
                                    />
                                    <span className="text-sm text-gray-200 flex-1 capitalize">
                                        {typeConfig[type].emoji} {type}s
                                    </span>
                                    <span className="text-xs text-gray-500">{getCount(type)}</span>
                                </label>
                            );
                        })}
                    </div>
                </div>

                {/* Status Filters */}
                <div className="mb-5">
                    <h6 className="text-xs text-gray-500 mb-2 font-medium">By Status</h6>
                    <div className="space-y-1">
                        {statuses.map(status => {
                            const isActive = filters.statuses.length === 0 || filters.statuses.includes(status);
                            return (
                                <label
                                    key={status}
                                    className={`flex items-center gap-3 py-2 px-3 rounded-lg cursor-pointer transition-all ${isActive ? statusConfig[status].bg : 'opacity-50'
                                        } hover:opacity-100`}
                                >
                                    <input
                                        type="checkbox"
                                        checked={isActive}
                                        onChange={() => toggleStatus(status)}
                                        className="w-4 h-4 rounded accent-accent-500 bg-white/10 border-white/20"
                                    />
                                    <span className={`text-sm flex-1 capitalize ${isActive ? statusConfig[status].color : 'text-gray-400'}`}>
                                        {status}
                                    </span>
                                    <span className="text-xs text-gray-500">{getStatusCount(status)}</span>
                                </label>
                            );
                        })}
                    </div>
                </div>

                {/* Prefecture Filters */}
                <div className="mb-5">
                    <h6 className="text-xs text-gray-500 mb-2 font-medium">By Region</h6>
                    <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
                        {prefectures.map(prefecture => {
                            const isActive = filters.prefectures.length === 0 || filters.prefectures.includes(prefecture);
                            return (
                                <label
                                    key={prefecture}
                                    className={`flex items-center gap-3 py-2 px-3 rounded-lg cursor-pointer transition-all ${isActive ? 'bg-white/5' : 'opacity-50'
                                        } hover:bg-white/10`}
                                >
                                    <input
                                        type="checkbox"
                                        checked={isActive}
                                        onChange={() => togglePrefecture(prefecture)}
                                        className="w-4 h-4 rounded accent-accent-500 bg-white/10 border-white/20"
                                    />
                                    <span className="text-sm text-gray-200 flex-1">{prefecture}</span>
                                    <span className="text-xs text-gray-500">{getPrefectureCount(prefecture)}</span>
                                </label>
                            );
                        })}
                    </div>
                </div>

                {/* Reset Button */}
                <button
                    onClick={resetFilters}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-accent-500/10 border border-white/10 hover:border-accent-500/40 rounded-xl text-sm font-medium text-gray-400 hover:text-accent-400 transition-all mt-auto"
                >
                    <RotateCcw size={14} />
                    Reset All Filters
                </button>
            </div>
        </motion.aside>
    );
}
