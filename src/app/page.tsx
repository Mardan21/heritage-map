'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, MapPin, Filter, X } from 'lucide-react';
import NavBar from '@/components/NavBar';
import { CulturalSite, culturalSites, prefectures } from '@/lib/data';

// Dynamic import for map
const HeritageMap = dynamic(() => import('@/components/HeritageMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-900/50 rounded-2xl">
      <div className="text-center">
        <div className="loading-spinner mx-auto mb-4" />
        <p className="text-gray-500 text-sm">Loading map...</p>
      </div>
    </div>
  ),
});

export default function HomePage() {
  const [selectedSite, setSelectedSite] = useState<CulturalSite | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<{
    types: CulturalSite['type'][];
    statuses: CulturalSite['status'][];
    prefectures: string[];
  }>({
    types: [],
    statuses: [],
    prefectures: [],
  });

  const visibleSites = culturalSites.filter(site => {
    const typeMatch = filters.types.length === 0 || filters.types.includes(site.type);
    const statusMatch = filters.statuses.length === 0 || filters.statuses.includes(site.status);
    const prefectureMatch = filters.prefectures.length === 0 || filters.prefectures.includes(site.prefecture);
    return typeMatch && statusMatch && prefectureMatch;
  });

  const resetFilters = () => setFilters({ types: [], statuses: [], prefectures: [] });

  return (
    <div className="min-h-screen">
      <NavBar />

      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="mb-6">
              <span className="gradient-text">East Turkestan</span>
              <br />
              Cultural Heritage Map
            </h1>
            <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
              Documenting the systematic destruction of Uyghur mosques, cemeteries, and sacred sites.
              An interactive visualization of cultural erasure from 2013 to present.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section - Temporarily hidden until we have all 16,000+ sites
      <section className="py-16 md:py-20 border-t border-white/5">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
          >
            <StatItem value="16,000+" label="Mosques Destroyed" color="text-red-400" />
            <StatItem value="100+" label="Cemeteries Razed" color="text-purple-400" />
            <StatItem value="65%" label="Destruction Rate" color="text-orange-400" />
            <StatItem value={`${visibleSites.length}`} label="Documented Sites" color="text-cyan-400" />
          </motion.div>
        </div>
      </section>
      */}

      {/* Map Section */}
      <section id="map" className="py-16 md:py-20 border-t border-white/5">
        <div className="container">
          {/* Map Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Interactive Map</h2>
              <p className="text-gray-500">
                Click markers to view site details. {visibleSites.length} sites visible.
              </p>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn btn-secondary"
            >
              <Filter size={16} />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>
          </div>

          {/* Filters Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="card p-6 mb-8">
                  <div className="flex flex-wrap gap-4">
                    {/* Type Filter */}
                    <FilterGroup title="Site Type">
                      {([
                        { type: 'mosque' as const, color: '#ef4444' },
                        { type: 'cemetery' as const, color: '#a855f7' },
                        { type: 'shrine' as const, color: '#f97316' },
                      ]).map(({ type, color }) => (
                        <FilterChip
                          key={type}
                          label={type.charAt(0).toUpperCase() + type.slice(1)}
                          active={filters.types.length === 0 || filters.types.includes(type)}
                          color={color}
                          onClick={() => {
                            const newTypes = filters.types.includes(type)
                              ? filters.types.filter(t => t !== type)
                              : [...filters.types, type];
                            setFilters({ ...filters, types: newTypes });
                          }}
                        />
                      ))}
                    </FilterGroup>

                    {/* Status Filter */}
                    <FilterGroup title="Status">
                      {([
                        { status: 'destroyed' as const, color: '#ef4444' },
                        { status: 'damaged' as const, color: '#f97316' },
                        { status: 'repurposed' as const, color: '#a855f7' },
                      ]).map(({ status, color }) => (
                        <FilterChip
                          key={status}
                          label={status.charAt(0).toUpperCase() + status.slice(1)}
                          active={filters.statuses.length === 0 || filters.statuses.includes(status)}
                          color={color}
                          onClick={() => {
                            const newStatuses = filters.statuses.includes(status)
                              ? filters.statuses.filter(s => s !== status)
                              : [...filters.statuses, status];
                            setFilters({ ...filters, statuses: newStatuses });
                          }}
                        />
                      ))}
                    </FilterGroup>

                    {/* Region Filter */}
                    <FilterGroup title="Region">
                      {prefectures.slice(0, 4).map(prefecture => (
                        <FilterChip
                          key={prefecture}
                          label={prefecture}
                          active={filters.prefectures.length === 0 || filters.prefectures.includes(prefecture)}
                          onClick={() => {
                            const newPrefectures = filters.prefectures.includes(prefecture)
                              ? filters.prefectures.filter(p => p !== prefecture)
                              : [...filters.prefectures, prefecture];
                            setFilters({ ...filters, prefectures: newPrefectures });
                          }}
                        />
                      ))}
                    </FilterGroup>
                  </div>

                  {(filters.types.length > 0 || filters.statuses.length > 0 || filters.prefectures.length > 0) && (
                    <button
                      onClick={resetFilters}
                      className="text-sm text-gray-500 hover:text-white mt-4 flex items-center gap-1"
                    >
                      <X size={14} /> Clear all filters
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Map */}
          <div className="h-[600px] md:h-[700px] rounded-2xl overflow-hidden border border-white/10">
            <HeritageMap
              selectedYear={2025}
              filters={filters}
              onSiteSelect={setSelectedSite}
            />
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '12px 20px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
              }}
            >
              <span style={{ color: '#64748b', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Type:</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }} />
                <span style={{ color: '#94a3b8', fontSize: '13px' }}>Mosque</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#a855f7' }} />
                <span style={{ color: '#94a3b8', fontSize: '13px' }}>Cemetery</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f97316' }} />
                <span style={{ color: '#94a3b8', fontSize: '13px' }}>Shrine</span>
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '12px 20px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
              }}
            >
              <span style={{ color: '#64748b', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Status:</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '3px', background: '#ef4444' }} />
                <span style={{ color: '#94a3b8', fontSize: '13px' }}>Destroyed</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '3px', background: '#f97316' }} />
                <span style={{ color: '#94a3b8', fontSize: '13px' }}>Damaged</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '3px', background: '#a855f7' }} />
                <span style={{ color: '#94a3b8', fontSize: '13px' }}>Repurposed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sources Section */}
      <section className="py-16 md:py-20 border-t border-white/5">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <h2 style={{ fontSize: '28px', fontWeight: 600, color: 'white', marginBottom: '12px' }}>Data Sources</h2>
              <p style={{ color: '#64748b', fontSize: '15px', lineHeight: '1.6' }}>
                This map draws from verified investigations by leading human rights organizations and open-source intelligence groups.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
              <SourceCard
                href="https://www.aspi.org.au/report/cultural-erasure"
                title="ASPI Xinjiang Data Project"
                description="Australian Strategic Policy Institute's comprehensive satellite imagery analysis."
              />
              <SourceCard
                href="https://uhrp.org/report/demolishing-faith-the-destruction-and-desecration-of-uyghur-mosques-and-shrines/"
                title="UHRP Documentation"
                description="Uyghur Human Rights Project's field research and documentation."
              />
              <SourceCard
                href="https://www.bellingcat.com/tag/xinjiang/"
                title="Bellingcat Investigations"
                description="Open-source intelligence analysis and verification."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-sm">
              <span className="text-white font-medium">UTJD</span> · Uyghur Transitional Justice Database
            </p>
            <p className="text-gray-600 text-sm">
              Last updated December 2025
            </p>
          </div>
        </div>
      </footer>

      {/* Site Modal - Enhanced */}
      {selectedSite && (() => {
        const statusColors: Record<string, string> = {
          destroyed: '#ef4444',
          damaged: '#f97316',
          repurposed: '#a855f7',
        };
        const typeLabels: Record<string, string> = {
          mosque: 'Mosque',
          cemetery: 'Cemetery',
          shrine: 'Shrine',
        };
        const googleEarthUrl = `https://earth.google.com/web/@${selectedSite.coordinates[1]},${selectedSite.coordinates[0]},0a,1000d,35y,0h,0t,0r`;
        const sentinelUrl = `https://apps.sentinel-hub.com/eo-browser/?zoom=15&lat=${selectedSite.coordinates[1]}&lng=${selectedSite.coordinates[0]}`;

        return (
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.85)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
              zIndex: 99999,
            }}
            onClick={() => setSelectedSite(null)}
          >
            <div
              style={{
                backgroundColor: '#0f172a',
                borderRadius: '20px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                width: '100%',
                maxWidth: '28rem',
                overflow: 'hidden',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div style={{ padding: '24px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <p style={{ color: '#64748b', fontSize: '12px', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      {typeLabels[selectedSite.type] || selectedSite.type}
                    </p>
                    <h2 style={{ fontSize: '22px', fontWeight: 600, color: 'white', margin: 0 }}>{selectedSite.name}</h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                      <span style={{
                        backgroundColor: statusColors[selectedSite.status] || '#6b7280',
                        color: 'white',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        fontSize: '11px',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.03em'
                      }}>
                        {selectedSite.status}
                      </span>
                      <span style={{ color: '#64748b', fontSize: '14px' }}>{selectedSite.city}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedSite(null)}
                    style={{
                      padding: '8px',
                      background: 'rgba(255,255,255,0.05)',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#94a3b8',
                      fontSize: '18px',
                      cursor: 'pointer',
                      lineHeight: 1
                    }}
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '24px', maxHeight: '55vh', overflowY: 'auto' }}>
                {/* Info Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                  <div>
                    <p style={{ color: '#64748b', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '4px' }}>Location</p>
                    <p style={{ color: 'white', fontSize: '14px', margin: 0 }}>{selectedSite.city}, {selectedSite.prefecture}</p>
                  </div>
                  <div>
                    <p style={{ color: '#64748b', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '4px' }}>Year Built</p>
                    <p style={{ color: 'white', fontSize: '14px', margin: 0 }}>{selectedSite.yearBuilt}</p>
                  </div>
                  <div style={{ gridColumn: 'span 2' }}>
                    <p style={{ color: '#64748b', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '4px' }}>Date of Destruction</p>
                    <p style={{ color: '#ef4444', fontSize: '14px', margin: 0, fontWeight: 500 }}>{selectedSite.dateDestroyed}</p>
                  </div>
                </div>

                {/* Description */}
                <div style={{ marginBottom: '20px' }}>
                  <p style={{ color: '#64748b', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '6px' }}>Description</p>
                  <p style={{ color: '#cbd5e1', fontSize: '14px', margin: 0, lineHeight: '1.6' }}>{selectedSite.description}</p>
                </div>

                {/* Cultural Significance */}
                <div style={{
                  marginBottom: '20px',
                  background: 'rgba(251, 191, 36, 0.1)',
                  border: '1px solid rgba(251, 191, 36, 0.2)',
                  borderRadius: '12px',
                  padding: '14px'
                }}>
                  <p style={{ color: '#fbbf24', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    ⚠ Cultural Significance
                  </p>
                  <p style={{ color: '#fcd34d', fontSize: '14px', margin: 0, lineHeight: '1.6' }}>{selectedSite.culturalSignificance}</p>
                </div>

                {/* GPS Coordinates */}
                <div style={{ marginBottom: '20px' }}>
                  <p style={{ color: '#64748b', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '6px' }}>GPS Coordinates</p>
                  <code style={{
                    color: '#22d3ee',
                    fontSize: '13px',
                    fontFamily: 'monospace',
                    background: 'rgba(34, 211, 238, 0.1)',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    display: 'block'
                  }}>
                    {selectedSite.coordinates[1].toFixed(6)}, {selectedSite.coordinates[0].toFixed(6)}
                  </code>
                </div>

                {/* Satellite Verification Links */}
                <div style={{ marginBottom: '20px' }}>
                  <p style={{ color: '#64748b', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '10px' }}>Verify via Satellite</p>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <a
                      href={googleEarthUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        flex: 1,
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '8px',
                        padding: '10px 14px',
                        color: '#94a3b8',
                        fontSize: '13px',
                        textDecoration: 'none',
                        textAlign: 'center',
                        fontWeight: 500,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                    >
                      🌍 Google Earth
                    </a>
                    <a
                      href={sentinelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        flex: 1,
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '8px',
                        padding: '10px 14px',
                        color: '#94a3b8',
                        fontSize: '13px',
                        textDecoration: 'none',
                        textAlign: 'center',
                        fontWeight: 500,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                    >
                      🛰️ Sentinel Hub
                    </a>
                  </div>
                </div>

                {/* Source */}
                <p style={{ color: '#475569', fontSize: '12px', margin: 0 }}>
                  <span style={{ color: '#64748b' }}>Source:</span> {selectedSite.source}
                </p>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

// Stat Item Component
function StatItem({ value, label, color }: { value: string; label: string; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center md:text-left"
    >
      <div className={`text-4xl md:text-5xl font-bold stat-number ${color}`}>
        {value}
      </div>
      <div className="text-gray-500 text-sm mt-2">
        {label}
      </div>
    </motion.div>
  );
}

// Filter Group Component
function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.02)',
      border: '1px solid rgba(255, 255, 255, 0.06)',
      borderRadius: '12px',
      padding: '16px 20px',
      minWidth: '180px',
    }}>
      <p style={{
        fontSize: '10px',
        color: '#64748b',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        marginBottom: '12px',
        fontWeight: 600,
      }}>{title}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>{children}</div>
    </div>
  );
}

// Filter Chip Component
function FilterChip({ label, active, onClick, color }: { label: string; active: boolean; onClick: () => void; color?: string }) {
  const activeColor = color || '#0096b4';
  return (
    <button
      onClick={onClick}
      style={{
        padding: '6px 14px',
        borderRadius: '8px',
        fontSize: '13px',
        fontWeight: 500,
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        border: active ? `1px solid ${activeColor}40` : '1px solid rgba(255, 255, 255, 0.08)',
        background: active ? `${activeColor}20` : 'transparent',
        color: active ? activeColor : '#64748b',
      }}
    >
      {label}
    </button>
  );
}

// Source Link Component
function SourceLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-gray-300 hover:text-white transition-all flex items-center gap-2"
    >
      {label} <ExternalLink size={12} />
    </a>
  );
}

// Source Card Component
function SourceCard({ href, title, description }: { href: string; title: string; description: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'block',
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '16px',
        padding: '24px',
        textDecoration: 'none',
        transition: 'all 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'white', margin: 0 }}>{title}</h3>
        <ExternalLink size={14} style={{ color: '#64748b', flexShrink: 0 }} />
      </div>
      <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>{description}</p>
    </a>
  );
}
