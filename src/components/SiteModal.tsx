'use client';

import { motion } from 'framer-motion';
import { X, AlertTriangle, ExternalLink } from 'lucide-react';
import { CulturalSite } from '@/lib/data';

interface SiteModalProps {
    site: CulturalSite | null;
    onClose: () => void;
}

const statusConfig: Record<CulturalSite['status'], { color: string; label: string }> = {
    destroyed: { color: 'bg-red-500', label: 'Destroyed' },
    damaged: { color: 'bg-orange-500', label: 'Damaged' },
    repurposed: { color: 'bg-purple-500', label: 'Repurposed' },
};

const typeLabels: Record<CulturalSite['type'], string> = {
    mosque: 'Mosque',
    cemetery: 'Cemetery',
    shrine: 'Shrine',
};

export default function SiteModal({ site, onClose }: SiteModalProps) {
    if (!site) return null;

    const status = statusConfig[site.status];
    const googleEarthUrl = `https://earth.google.com/web/@${site.coordinates[1]},${site.coordinates[0]},0a,1000d,35y,0h,0t,0r`;
    const sentinelUrl = `https://apps.sentinel-hub.com/eo-browser/?zoom=15&lat=${site.coordinates[1]}&lng=${site.coordinates[0]}`;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-6"
            onClick={onClose}
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="bg-gray-900 rounded-2xl border border-white/10 w-full max-w-lg max-h-[85vh] overflow-hidden"
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className="p-6 border-b border-white/10">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-gray-500 text-sm mb-1">{typeLabels[site.type]}</p>
                            <h2 className="text-xl font-semibold text-white">{site.name}</h2>
                            <div className="flex items-center gap-2 mt-2">
                                <span className={`px-2 py-0.5 rounded text-xs font-medium text-white ${status.color}`}>
                                    {status.label}
                                </span>
                                <span className="text-gray-500 text-sm">{site.city}</span>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 rounded-lg hover:bg-white/5 transition-colors"
                        >
                            <X size={20} className="text-gray-500" />
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto max-h-[60vh] space-y-6">
                    {/* Info Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Location</p>
                            <p className="text-white text-sm">{site.city}, {site.prefecture}</p>
                        </div>
                        <div>
                            <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Built</p>
                            <p className="text-white text-sm">{site.yearBuilt}</p>
                        </div>
                        <div className="col-span-2">
                            <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Date of Destruction</p>
                            <p className="text-white text-sm">{site.dateDestroyed}</p>
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <p className="text-gray-500 text-xs uppercase tracking-wider mb-2">Description</p>
                        <p className="text-gray-300 text-sm leading-relaxed">{site.description}</p>
                    </div>

                    {/* Significance */}
                    <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-4">
                        <p className="text-orange-400 text-xs uppercase tracking-wider mb-2 flex items-center gap-1">
                            <AlertTriangle size={12} /> Cultural Significance
                        </p>
                        <p className="text-orange-200/80 text-sm">{site.culturalSignificance}</p>
                    </div>

                    {/* Coordinates */}
                    <div>
                        <p className="text-gray-500 text-xs uppercase tracking-wider mb-2">GPS Coordinates</p>
                        <code className="text-cyan-400 text-sm font-mono bg-white/5 px-3 py-2 rounded-lg block">
                            {site.coordinates[1].toFixed(6)}, {site.coordinates[0].toFixed(6)}
                        </code>
                    </div>

                    {/* Satellite Links */}
                    <div>
                        <p className="text-gray-500 text-xs uppercase tracking-wider mb-3">Verify via Satellite</p>
                        <div className="flex gap-3">
                            <a
                                href={googleEarthUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 btn btn-secondary text-sm justify-center"
                            >
                                Google Earth <ExternalLink size={12} />
                            </a>
                            <a
                                href={sentinelUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 btn btn-secondary text-sm justify-center"
                            >
                                Sentinel Hub <ExternalLink size={12} />
                            </a>
                        </div>
                    </div>

                    {/* Source */}
                    <p className="text-gray-600 text-xs">
                        <span className="text-gray-500">Sources:</span> {site.source}
                    </p>
                </div>
            </motion.div>
        </motion.div>
    );
}
