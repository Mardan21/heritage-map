'use client';

import { useState, useEffect } from 'react';

export default function NavBar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                padding: '12px 0',
                transition: 'all 0.3s ease',
                backgroundColor: scrolled ? 'rgba(0, 0, 0, 0.85)' : 'transparent',
                backdropFilter: scrolled ? 'blur(12px)' : 'none',
                borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.05)' : 'none',
            }}
        >
            <div
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    padding: '0 24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                {/* Logo */}
                <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{
                        fontSize: '18px',
                        fontWeight: 700,
                        color: 'white',
                        letterSpacing: '-0.02em'
                    }}>
                        UTJD
                    </span>
                    <span style={{
                        color: '#64748b',
                        fontSize: '13px',
                        fontWeight: 400,
                    }}>
                        Heritage Map
                    </span>
                </a>

                {/* Navigation */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <a
                        href="#map"
                        style={{
                            padding: '8px 14px',
                            color: '#94a3b8',
                            fontSize: '13px',
                            textDecoration: 'none',
                            borderRadius: '6px',
                            transition: 'color 0.2s ease',
                        }}
                    >
                        Map
                    </a>
                    <a
                        href="https://www.aspi.org.au/report/cultural-erasure"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            padding: '8px 14px',
                            color: '#94a3b8',
                            fontSize: '13px',
                            textDecoration: 'none',
                            borderRadius: '6px',
                            transition: 'color 0.2s ease',
                        }}
                    >
                        Report
                    </a>
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            padding: '8px 14px',
                            backgroundColor: '#0096b4',
                            color: 'white',
                            fontSize: '13px',
                            fontWeight: 500,
                            textDecoration: 'none',
                            borderRadius: '6px',
                            transition: 'background 0.2s ease',
                        }}
                    >
                        Contribute
                    </a>
                </div>
            </div>
        </nav>
    );
}
