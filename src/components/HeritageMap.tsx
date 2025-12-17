'use client';

import { useState, useCallback, useRef, useMemo } from 'react';
import Map, { Source, Layer, Popup, NavigationControl, Marker } from 'react-map-gl/mapbox';
import type { MapRef, ViewStateChangeEvent } from 'react-map-gl/mapbox';
import * as turf from '@turf/turf';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Hexagon } from 'lucide-react';
import { CulturalSite, culturalSites } from '@/lib/data';
import 'mapbox-gl/dist/mapbox-gl.css';

// Use environment variable with fallback for development
const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || 'pk.eyJ1IjoibWFyZGFuMDgyMSIsImEiOiJjbWhwODAyMDQwazAzMmxwenR4dHZzbHcyIn0.wBPVQ9YiNSnKD69ucLKfHg';

// Zoom threshold: below this = hexbins, above = markers
const ZOOM_THRESHOLD = 8;

const typeColors: Record<CulturalSite['type'], string> = {
    mosque: '#ef4444',
    cemetery: '#a855f7',
    shrine: '#f97316',
};

const statusColors: Record<CulturalSite['status'], { bg: string; label: string }> = {
    destroyed: { bg: '#ef4444', label: 'Destroyed' },
    damaged: { bg: '#f97316', label: 'Damaged' },
    repurposed: { bg: '#a855f7', label: 'Repurposed' },
};

interface HeritageMapProps {
    selectedYear: number;
    filters: {
        types: CulturalSite['type'][];
        statuses: CulturalSite['status'][];
        prefectures: string[];
    };
    onSiteSelect: (site: CulturalSite | null) => void;
}

export default function HeritageMap({ selectedYear, filters, onSiteSelect }: HeritageMapProps) {
    const mapRef = useRef<MapRef>(null);
    const [viewState, setViewState] = useState({
        longitude: 79,
        latitude: 39.5,
        zoom: 5.5,
        pitch: 0,
        bearing: 0,
    });
    const [hoveredSite, setHoveredSite] = useState<CulturalSite | null>(null);
    const [popupOpen, setPopupOpen] = useState<CulturalSite | null>(null);
    const [hoveredHexId, setHoveredHexId] = useState<string | null>(null);

    // Determine if we should show hexbins or markers
    const showHexbins = viewState.zoom < ZOOM_THRESHOLD;

    // Filter sites
    const visibleSites = useMemo(() => {
        return culturalSites.filter(site => {
            const typeMatch = filters.types.length === 0 || filters.types.includes(site.type);
            const statusMatch = filters.statuses.length === 0 || filters.statuses.includes(site.status);
            const prefectureMatch = filters.prefectures.length === 0 || filters.prefectures.includes(site.prefecture);
            return typeMatch && statusMatch && prefectureMatch;
        });
    }, [filters]);

    // Generate hexagon grid with Turf.js
    const hexagonData = useMemo(() => {
        if (!showHexbins || visibleSites.length === 0) return null;

        // Create bounding box around East Turkestan
        const bbox: [number, number, number, number] = [73, 35, 96, 49];

        // Create hexagonal grid (10km cell side = ~17km diameter)
        const hexGrid = turf.hexGrid(bbox, 20, { units: 'kilometers' });

        // Convert sites to GeoJSON points
        const points = turf.featureCollection(
            visibleSites.map(site => turf.point(site.coordinates, { id: site.id }))
        );

        // Collect points within each hexagon
        const collected = turf.collect(hexGrid, points, 'id', 'siteIds');

        // Filter to only hexagons with sites and add count
        const withSites = collected.features
            .filter(hex => hex.properties?.siteIds && hex.properties.siteIds.length > 0)
            .map((hex, index) => ({
                ...hex,
                id: `hex-${index}`,
                properties: {
                    ...hex.properties,
                    count: hex.properties?.siteIds?.length || 0,
                },
            }));

        return turf.featureCollection(withSites);
    }, [visibleSites, showHexbins]);

    const handleMarkerClick = useCallback((site: CulturalSite) => {
        setPopupOpen(site);
        if (mapRef.current) {
            mapRef.current.flyTo({
                center: site.coordinates,
                zoom: Math.max(viewState.zoom, 10),
                duration: 1000,
            });
        }
    }, [viewState.zoom]);

    // Handle hexagon click - zoom to that area
    const handleHexClick = useCallback((e: any) => {
        if (e.features && e.features.length > 0) {
            const feature = e.features[0];
            const centroid = turf.centroid(feature);
            if (centroid && mapRef.current) {
                mapRef.current.flyTo({
                    center: centroid.geometry.coordinates as [number, number],
                    zoom: ZOOM_THRESHOLD + 1,
                    duration: 1500,
                });
            }
        }
    }, []);

    // Handle hexagon hover
    const handleHexHover = useCallback((e: any) => {
        if (e.features && e.features.length > 0) {
            setHoveredHexId(e.features[0].id);
        } else {
            setHoveredHexId(null);
        }
    }, []);

    return (
        <div className="relative w-full h-full">
            <Map
                ref={mapRef}
                {...viewState}
                onMove={(evt: ViewStateChangeEvent) => setViewState(evt.viewState)}
                mapboxAccessToken={MAPBOX_TOKEN}
                mapStyle="mapbox://styles/mapbox/dark-v11"
                style={{ width: '100%', height: '100%' }}
                interactiveLayerIds={showHexbins ? ['hexagon-fill'] : []}
                onClick={showHexbins ? handleHexClick : undefined}
                onMouseMove={showHexbins ? handleHexHover : undefined}
                onMouseLeave={() => setHoveredHexId(null)}
                cursor={hoveredHexId ? 'pointer' : 'grab'}
            >
                {/* Hexagon layer */}
                {showHexbins && hexagonData && (
                    <Source id="hexagons" type="geojson" data={hexagonData}>
                        <Layer
                            id="hexagon-fill"
                            type="fill"
                            paint={{
                                'fill-color': [
                                    'interpolate',
                                    ['linear'],
                                    ['get', 'count'],
                                    1, '#fef3c7',
                                    2, '#fcd34d',
                                    3, '#f97316',
                                    5, '#dc2626',
                                    8, '#7f1d1d',
                                ],
                                'fill-opacity': hoveredHexId
                                    ? ['case', ['==', ['id'], hoveredHexId], 0.9, 0.7]
                                    : 0.7,
                            }}
                        />
                        <Layer
                            id="hexagon-outline"
                            type="line"
                            paint={{
                                'line-color': '#ffffff',
                                'line-width': hoveredHexId
                                    ? ['case', ['==', ['id'], hoveredHexId], 2, 0.5]
                                    : 0.5,
                                'line-opacity': 0.5,
                            }}
                        />
                    </Source>
                )}

                {/* Only show markers when zoomed in */}
                {!showHexbins && visibleSites.map(site => (
                    <Marker
                        key={site.id}
                        longitude={site.coordinates[0]}
                        latitude={site.coordinates[1]}
                        anchor="center"
                        onClick={() => handleMarkerClick(site)}
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            whileHover={{ scale: 1.2 }}
                            className="cursor-pointer relative"
                            onMouseEnter={() => setHoveredSite(site)}
                            onMouseLeave={() => setHoveredSite(null)}
                        >
                            {/* Pulsing glow behind marker */}
                            <div
                                className="absolute inset-0 rounded-full animate-ping opacity-40"
                                style={{ backgroundColor: typeColors[site.type] }}
                            />
                            {/* Main marker */}
                            <div
                                className="w-6 h-6 rounded-full border-2 border-white relative z-10"
                                style={{
                                    backgroundColor: typeColors[site.type],
                                    boxShadow: `0 0 12px ${typeColors[site.type]}, 0 2px 8px rgba(0,0,0,0.5)`
                                }}
                            />
                        </motion.div>
                    </Marker>
                ))}

                {/* Popup for marker */}
                {popupOpen && !showHexbins && (
                    <Popup
                        longitude={popupOpen.coordinates[0]}
                        latitude={popupOpen.coordinates[1]}
                        anchor="bottom"
                        onClose={() => setPopupOpen(null)}
                        closeOnClick={false}
                        maxWidth="320px"
                        offset={15}
                    >
                        <div style={{ color: '#fff', padding: '4px' }}>
                            <h3 style={{ fontWeight: 600, fontSize: '16px', marginBottom: '4px' }}>
                                {popupOpen.name}
                            </h3>
                            <p style={{ color: '#9ca3af', fontSize: '14px', marginBottom: '16px' }}>
                                {popupOpen.city}, {popupOpen.prefecture}
                            </p>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
                                <span
                                    style={{
                                        backgroundColor: statusColors[popupOpen.status].bg,
                                        color: '#fff',
                                        padding: '6px 12px',
                                        borderRadius: '6px',
                                        fontSize: '11px',
                                        fontWeight: 600,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em'
                                    }}
                                >
                                    {statusColors[popupOpen.status].label}
                                </span>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        e.preventDefault();
                                        const site = popupOpen;
                                        onSiteSelect(site);
                                        setPopupOpen(null);
                                    }}
                                    style={{
                                        backgroundColor: 'rgba(34, 211, 238, 0.15)',
                                        color: '#22d3ee',
                                        padding: '6px 12px',
                                        borderRadius: '6px',
                                        fontSize: '13px',
                                        fontWeight: 500,
                                        border: 'none',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px'
                                    }}
                                >
                                    View Details <ExternalLink size={12} />
                                </button>
                            </div>
                        </div>
                    </Popup>
                )}

                {/* Hover tooltip for markers */}
                <AnimatePresence>
                    {hoveredSite && !popupOpen && !showHexbins && (
                        <Popup
                            longitude={hoveredSite.coordinates[0]}
                            latitude={hoveredSite.coordinates[1]}
                            anchor="bottom"
                            closeButton={false}
                            closeOnClick={false}
                        >
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-white text-sm"
                            >
                                <div className="font-medium">{hoveredSite.name}</div>
                                <div className="text-gray-400 text-xs">{hoveredSite.type} · {hoveredSite.city}</div>
                            </motion.div>
                        </Popup>
                    )}
                </AnimatePresence>

                <NavigationControl position="bottom-right" showCompass={false} />
            </Map>

            {/* View mode indicator */}
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-gray-900/90 px-3 py-2 rounded-lg border border-white/10 text-xs">
                <Hexagon size={14} className={showHexbins ? 'text-cyan-400' : 'text-gray-500'} />
                <span className={showHexbins ? 'text-white' : 'text-gray-500'}>
                    {showHexbins ? 'Density View' : 'Site View'}
                </span>
                <span className="text-gray-500 ml-2">Zoom: {viewState.zoom.toFixed(1)}</span>
            </div>

            {/* Quick zoom controls */}
            <div className="absolute top-4 right-4 flex gap-2">
                <QuickZoomButton label="Kashgar" onClick={() => { mapRef.current?.flyTo({ center: [75.99, 39.47], zoom: 9, duration: 1500 }); setPopupOpen(null); }} />
                <QuickZoomButton label="Hotan" onClick={() => { mapRef.current?.flyTo({ center: [79.92, 37.11], zoom: 9, duration: 1500 }); setPopupOpen(null); }} />
                <QuickZoomButton label="Overview" onClick={() => { mapRef.current?.flyTo({ center: [79, 39.5], zoom: 5.5, duration: 1500 }); setPopupOpen(null); }} />
            </div>

            {/* Legend */}
            {showHexbins && (
                <div className="absolute bottom-16 left-4 bg-gray-900/90 border border-white/10 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-2 uppercase tracking-wider">Sites per Region</p>
                    <div className="flex items-center gap-1">
                        <div className="w-6 h-4 rounded-l" style={{ backgroundColor: '#fef3c7' }} />
                        <div className="w-6 h-4" style={{ backgroundColor: '#fcd34d' }} />
                        <div className="w-6 h-4" style={{ backgroundColor: '#f97316' }} />
                        <div className="w-6 h-4" style={{ backgroundColor: '#dc2626' }} />
                        <div className="w-6 h-4 rounded-r" style={{ backgroundColor: '#7f1d1d' }} />
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                        <span>1</span>
                        <span>5+</span>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-2">Click hexagon to zoom in</p>
                </div>
            )}
        </div>
    );
}

function QuickZoomButton({ label, onClick }: { label: string; onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className="px-3 py-1.5 bg-gray-900/90 hover:bg-gray-800 text-white text-xs font-medium rounded-lg border border-white/10 transition-colors"
        >
            {label}
        </button>
    );
}
