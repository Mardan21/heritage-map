// Cultural heritage sites data from ASPI, UHRP, Bellingcat research
// Last Updated: 2025

export interface CulturalSite {
  id: number;
  name: string;
  type: 'mosque' | 'cemetery' | 'shrine';
  coordinates: [number, number]; // [lng, lat]
  city: string;
  prefecture: string;
  yearBuilt: string;
  status: 'destroyed' | 'damaged' | 'repurposed';
  description: string;
  dateDestroyed: string;
  culturalSignificance: string;
  source: string;
}

export const culturalSites: CulturalSite[] = [
  // === HOTAN PREFECTURE (Southern Xinjiang) ===
  {
    id: 1,
    name: "Keriya Aitika Mosque",
    type: "mosque",
    coordinates: [81.6718, 36.8524],
    city: "Keriya (Yutian County)",
    prefecture: "Hotan",
    yearBuilt: "~1200-1237 CE",
    status: "damaged",
    description: "Ancient 800+ year old mosque in Keriya, one of the oldest in the region. Gatehouse demolished March 2018 despite being listed as protected Chinese Architectural Heritage in 2017. Prayer hall capacity 12,000-15,000 people. Imam Husan Kari Hajim disappeared 2017.",
    dateDestroyed: "March 19-20, 2018 (gatehouse)",
    culturalSignificance: "National-level protected site, significant historical Uyghur religious center",
    source: "UHRP, Bellingcat, Shawn Zhang"
  },
  {
    id: 2,
    name: "Kargilik Grand Mosque",
    type: "mosque",
    coordinates: [77.4081, 37.8740],
    city: "Kargilik (Yecheng)",
    prefecture: "Kashgar",
    yearBuilt: "~1540 CE",
    status: "destroyed",
    description: "16th century historic mosque. Protected gatehouse completely demolished late 2018, replaced with miniaturized replica. One of most significant mosques in southern Xinjiang.",
    dateDestroyed: "November-December 2018",
    culturalSignificance: "XUAR-level protected cultural site",
    source: "ASPI, Bellingcat"
  },
  {
    id: 3,
    name: "Hotan Central Mosque",
    type: "mosque",
    coordinates: [79.9220, 37.1093],
    city: "Hotan",
    prefecture: "Hotan",
    yearBuilt: "Modern (rebuilt 1990s)",
    status: "damaged",
    description: "Major city mosque with domes and minarets removed. Architectural features altered to remove Islamic characteristics.",
    dateDestroyed: "2018-2019",
    culturalSignificance: "Primary mosque for Hotan city center",
    source: "ASPI"
  },
  {
    id: 4,
    name: "Imam Asim Shrine",
    type: "shrine",
    coordinates: [80.2567, 39.9876],
    city: "Hotan area",
    prefecture: "Hotan",
    yearBuilt: "11th Century",
    status: "destroyed",
    description: "Ancient Islamic shrine and pilgrimage site. Part of traditional pilgrimage routes used for centuries by Uyghur Muslims.",
    dateDestroyed: "2018",
    culturalSignificance: "Major pilgrimage destination",
    source: "ASPI Cultural Erasure Report"
  },
  {
    id: 5,
    name: "Hotan Cemetery Complex",
    type: "cemetery",
    coordinates: [79.9250, 37.1150],
    city: "Hotan",
    prefecture: "Hotan",
    yearBuilt: "Traditional",
    status: "destroyed",
    description: "Major ancestral burial ground serving multiple generations. Completely flattened and converted to parking lot. Human remains reported scattered.",
    dateDestroyed: "2019",
    culturalSignificance: "Ancestral connections for thousands of families",
    source: "Earthrise Media, AFP"
  },
  // === KASHGAR PREFECTURE (Western Xinjiang) ===
  {
    id: 6,
    name: "Id Kah Mosque",
    type: "mosque",
    coordinates: [75.9878, 39.4677],
    city: "Kashgar",
    prefecture: "Kashgar",
    yearBuilt: "1442 CE",
    status: "damaged",
    description: "Largest mosque in Xinjiang, capacity 20,000 worshippers. Minarets and domes significantly altered. Heavily monitored with surveillance cameras. Restricted access for prayers.",
    dateDestroyed: "2018-2019 (alterations)",
    culturalSignificance: "Most famous mosque in Xinjiang, major tourist site",
    source: "UHRP, Multiple news reports"
  },
  {
    id: 7,
    name: "Kashgar Old City Cemetery",
    type: "cemetery",
    coordinates: [75.9950, 39.4550],
    city: "Kashgar",
    prefecture: "Kashgar",
    yearBuilt: "Historical (centuries old)",
    status: "destroyed",
    description: "Historic cemetery in old city area. Destroyed as part of Old City redevelopment. Remains reported scattered, families unable to locate ancestral graves.",
    dateDestroyed: "2018",
    culturalSignificance: "Burial site for prominent Kashgar families",
    source: "Earthrise, CNN investigation"
  },
  {
    id: 8,
    name: "Altun Mosque",
    type: "mosque",
    coordinates: [77.2650, 38.4260],
    city: "Yarkand (Shache)",
    prefecture: "Kashgar",
    yearBuilt: "16th Century",
    status: "destroyed",
    description: "Historic Yarkand mosque serving local community. Completely demolished and replaced with empty lot.",
    dateDestroyed: "2019",
    culturalSignificance: "Important local heritage site",
    source: "ASPI"
  },
  {
    id: 9,
    name: "Ordam Padshah Shrine (Ordam Mazar)",
    type: "shrine",
    coordinates: [80.9234, 40.1234],
    city: "Guma County",
    prefecture: "Hotan",
    yearBuilt: "15th Century",
    status: "damaged",
    description: "Sacred pilgrimage site along ancient Ordam Mazar pilgrimage route. Architectural alterations and access restrictions. Part of systematic destruction of pilgrimage infrastructure.",
    dateDestroyed: "2017-2019",
    culturalSignificance: "Major stop on traditional pilgrimage route",
    source: "ASPI case study"
  },
  // === AKSU PREFECTURE ===
  {
    id: 10,
    name: "Aksu Sacred Cemetery 1",
    type: "cemetery",
    coordinates: [80.2900, 41.1685],
    city: "Aksu",
    prefecture: "Aksu",
    yearBuilt: "Traditional",
    status: "destroyed",
    description: "One of multiple sacred cemeteries in Aksu systematically demolished. ASPI documented detailed case study of Aksu cemetery destruction.",
    dateDestroyed: "2018-2019",
    culturalSignificance: "Part of regional ancestral burial network",
    source: "ASPI case study"
  },
  {
    id: 11,
    name: "Aksu Central Mosque",
    type: "mosque",
    coordinates: [80.2645, 41.1717],
    city: "Aksu",
    prefecture: "Aksu",
    yearBuilt: "Modern (1990s)",
    status: "damaged",
    description: "Large city mosque with Islamic architectural features removed. Domes and minarets altered or destroyed.",
    dateDestroyed: "2018",
    culturalSignificance: "Primary mosque for Aksu city",
    source: "ASPI"
  },
  // === URUMQI (Capital) ===
  {
    id: 12,
    name: "Heijiashan Mosque 1",
    type: "mosque",
    coordinates: [87.6000, 43.8150],
    city: "Urumqi",
    prefecture: "Urumqi",
    yearBuilt: "20th Century",
    status: "destroyed",
    description: "One of several mosques in demolished Heijiashan Uyghur neighborhood. Wall Street Journal reporters detained while attempting to photograph remaining mosques in area.",
    dateDestroyed: "2018-2019",
    culturalSignificance: "Served historic Uyghur neighborhood",
    source: "Wall Street Journal investigation"
  },
  {
    id: 13,
    name: "Urumqi Grand Bazaar Mosque",
    type: "mosque",
    coordinates: [87.6178, 43.8008],
    city: "Urumqi",
    prefecture: "Urumqi",
    yearBuilt: "Modern",
    status: "repurposed",
    description: "Mosque converted to tourist attraction. Now serves primarily Han Chinese tourists. Original religious function eliminated.",
    dateDestroyed: "2019 (conversion)",
    culturalSignificance: "Located in major tourist district",
    source: "Asahi Shimbun, RFA"
  },
  // === KUMUL (HAMI) PREFECTURE ===
  {
    id: 14,
    name: "Kumul Region Mosque 1",
    type: "mosque",
    coordinates: [93.5150, 42.8250],
    city: "Kumul (Hami)",
    prefecture: "Kumul",
    yearBuilt: "Various",
    status: "destroyed",
    description: "One of 200+ mosques destroyed in Kumul region by 2017. Local officials confirmed over 200 of 800 mosques destroyed, with 500+ scheduled for demolition.",
    dateDestroyed: "2017",
    culturalSignificance: "Part of systematic regional destruction",
    source: "Rachel Harris research, Guardian"
  },
  // === TURPAN PREFECTURE ===
  {
    id: 15,
    name: "Turpan Emin Minaret Area Mosque",
    type: "mosque",
    coordinates: [89.1841, 42.9475],
    city: "Turpan",
    prefecture: "Turpan",
    yearBuilt: "Modern",
    status: "damaged",
    description: "Mosque near historic Emin Minaret (Sugong Tower). Architectural modifications to remove Islamic features while preserving tourist-attracting minaret.",
    dateDestroyed: "2018-2019",
    culturalSignificance: "Adjacent to major tourist site",
    source: "ASPI"
  },
  // === GHULJA (YINING) ===
  {
    id: 16,
    name: "Ghulja Ancient Mosque",
    type: "mosque",
    coordinates: [81.3179, 43.9088],
    city: "Ghulja (Yining)",
    prefecture: "Ili Kazakh",
    yearBuilt: "Historic (oldest in city)",
    status: "repurposed",
    description: "Believed to be oldest mosque in Ghulja. Leased to Beijing businessman in 2021 and converted to tourist hotel. Religious function completely eliminated.",
    dateDestroyed: "April 2021 (conversion)",
    culturalSignificance: "Oldest mosque in Ghulja/Ili region",
    source: "RFA investigation"
  },
  // === Additional Southern Xinjiang Sites ===
  {
    id: 17,
    name: "Lop County Mosque",
    type: "mosque",
    coordinates: [80.2000, 37.0800],
    city: "Lop County",
    prefecture: "Hotan",
    yearBuilt: "20th Century",
    status: "destroyed",
    description: "Rural mosque serving agricultural communities. Completely demolished as part of rural mosque consolidation policy.",
    dateDestroyed: "2018",
    culturalSignificance: "Served dispersed rural population",
    source: "ASPI statistical sample"
  },
  {
    id: 18,
    name: "Niya Historic Mosque",
    type: "mosque",
    coordinates: [82.6700, 37.1500],
    city: "Niya",
    prefecture: "Hotan",
    yearBuilt: "19th Century",
    status: "destroyed",
    description: "Historic mosque in ancient Silk Road town. Demolished despite cultural heritage value.",
    dateDestroyed: "2018-2019",
    culturalSignificance: "Located near ancient Niya archaeological site",
    source: "ASPI"
  },
  // === Maralbeshi (Bachu) County ===
  {
    id: 19,
    name: "Maralbeshi Central Mosque",
    type: "mosque",
    coordinates: [78.5700, 39.7900],
    city: "Maralbeshi (Bachu)",
    prefecture: "Kashgar",
    yearBuilt: "Modern",
    status: "damaged",
    description: "County-level mosque with minarets removed. Ongoing surveillance and restricted access.",
    dateDestroyed: "2018",
    culturalSignificance: "Primary mosque for county seat",
    source: "ASPI"
  },
  // === Poskam (Zepu) County ===
  {
    id: 20,
    name: "Poskam Mosque",
    type: "mosque",
    coordinates: [77.2600, 38.1850],
    city: "Poskam (Zepu)",
    prefecture: "Kashgar",
    yearBuilt: "20th Century",
    status: "destroyed",
    description: "Village mosque demolished. Part of systematic rural mosque destruction campaign.",
    dateDestroyed: "2018",
    culturalSignificance: "Served local agricultural community",
    source: "ASPI sample"
  },
  // === Additional Cemeteries ===
  {
    id: 21,
    name: "Sultanim Cemetery",
    type: "cemetery",
    coordinates: [75.9700, 39.4400],
    city: "Kashgar",
    prefecture: "Kashgar",
    yearBuilt: "Historical (500+ years)",
    status: "destroyed",
    description: "Ancient cemetery containing graves of notable Uyghur scholars and community leaders. Completely razed and built over with commercial development.",
    dateDestroyed: "2019",
    culturalSignificance: "Historic burial ground for Kashgar elite",
    source: "Earthrise, AFP"
  },
  {
    id: 22,
    name: "Aksu Regional Cemetery",
    type: "cemetery",
    coordinates: [80.3100, 41.1500],
    city: "Aksu",
    prefecture: "Aksu",
    yearBuilt: "Traditional",
    status: "destroyed",
    description: "Large regional cemetery serving multiple villages. Satellite imagery shows complete demolition between 2018-2019.",
    dateDestroyed: "2018-2019",
    culturalSignificance: "Multi-generational family burial site",
    source: "ASPI satellite analysis"
  },
  // === Additional Mosques ===
  {
    id: 23,
    name: "Yengisar County Mosque",
    type: "mosque",
    coordinates: [76.1667, 38.9333],
    city: "Yengisar",
    prefecture: "Kashgar",
    yearBuilt: "Traditional",
    status: "damaged",
    description: "County seat mosque with significant architectural alterations. Known for Yengisar knife-making tradition nearby.",
    dateDestroyed: "2018",
    culturalSignificance: "Center of historic craft community",
    source: "ASPI"
  },
  {
    id: 24,
    name: "Konasheher Mosque",
    type: "mosque",
    coordinates: [76.9500, 39.4833],
    city: "Konasheher",
    prefecture: "Kashgar",
    yearBuilt: "20th Century",
    status: "destroyed",
    description: "Township mosque completely demolished. Community now required to travel to county seat for prayers.",
    dateDestroyed: "2018",
    culturalSignificance: "Served rural township community",
    source: "ASPI sample"
  },
  {
    id: 25,
    name: "Peyziwat Mosque",
    type: "mosque",
    coordinates: [76.7500, 39.4167],
    city: "Peyziwat",
    prefecture: "Kashgar",
    yearBuilt: "Traditional",
    status: "destroyed",
    description: "Rural mosque demolished as part of village consolidation campaign.",
    dateDestroyed: "2018",
    culturalSignificance: "Village community center",
    source: "ASPI"
  },
  {
    id: 26,
    name: "Shule County Mosque",
    type: "mosque",
    coordinates: [76.0500, 39.4000],
    city: "Shule",
    prefecture: "Kashgar",
    yearBuilt: "Modern",
    status: "damaged",
    description: "County mosque with domes removed and architectural features altered.",
    dateDestroyed: "2018-2019",
    culturalSignificance: "Primary mosque for Shule county",
    source: "ASPI"
  },
  // === Additional Shrines ===
  {
    id: 27,
    name: "Jafari Sadiq Shrine",
    type: "shrine",
    coordinates: [81.1500, 37.3000],
    city: "Niya area",
    prefecture: "Hotan",
    yearBuilt: "Medieval",
    status: "destroyed",
    description: "Ancient shrine site associated with early Islamic scholars. Part of traditional pilgrimage network. Demolished 2018.",
    dateDestroyed: "2018",
    culturalSignificance: "Major pilgrimage site",
    source: "ASPI Cultural Erasure Report"
  },
  {
    id: 28,
    name: "Korla East Mosque",
    type: "mosque",
    coordinates: [86.1500, 41.7600],
    city: "Korla",
    prefecture: "Bayingolin",
    yearBuilt: "Modern",
    status: "damaged",
    description: "Mosque in oil city of Korla. Islamic architectural features removed.",
    dateDestroyed: "2018",
    culturalSignificance: "Served Uyghur community in Han-majority city",
    source: "ASPI"
  },
  {
    id: 29,
    name: "Kucha Grand Mosque",
    type: "mosque",
    coordinates: [82.9361, 41.7178],
    city: "Kucha",
    prefecture: "Aksu",
    yearBuilt: "Historical",
    status: "damaged",
    description: "Historic mosque in ancient Buddhist-turned-Islamic city. Significant architectural alterations.",
    dateDestroyed: "2018-2019",
    culturalSignificance: "Historic Silk Road city center",
    source: "ASPI"
  },
  {
    id: 30,
    name: "Atush City Mosque",
    type: "mosque",
    coordinates: [76.1683, 39.7160],
    city: "Atush",
    prefecture: "Kizilsu Kirghiz",
    yearBuilt: "Modern",
    status: "damaged",
    description: "Main mosque of Atush city. Domes and minarets removed. Heavy surveillance installed.",
    dateDestroyed: "2018",
    culturalSignificance: "Primary mosque for Atush city",
    source: "ASPI"
  },
  {
    id: 31,
    name: "Artux Cemetery",
    type: "cemetery",
    coordinates: [76.1800, 39.7300],
    city: "Atush",
    prefecture: "Kizilsu Kirghiz",
    yearBuilt: "Traditional",
    status: "destroyed",
    description: "City cemetery razed. Families reported unable to find ancestral graves.",
    dateDestroyed: "2019",
    culturalSignificance: "Ancestral burial ground for Atush families",
    source: "Earthrise Media"
  },
  {
    id: 32,
    name: "Yarkand Old Mosque",
    type: "mosque",
    coordinates: [77.2667, 38.4200],
    city: "Yarkand",
    prefecture: "Kashgar",
    yearBuilt: "16th Century",
    status: "damaged",
    description: "Historic mosque in ancient Yarkand. One of oldest in the region. Significant alterations to remove Islamic architectural features.",
    dateDestroyed: "2018-2019",
    culturalSignificance: "Historic Silk Road city mosque",
    source: "ASPI, UHRP"
  }
];

// Utility functions
export function getSitesByType(type: CulturalSite['type']) {
  return culturalSites.filter(site => site.type === type);
}

export function getSitesByStatus(status: CulturalSite['status']) {
  return culturalSites.filter(site => site.status === status);
}

export function getSitesByPrefecture(prefecture: string) {
  return culturalSites.filter(site => site.prefecture === prefecture);
}

export function getSitesByYear(year: number): CulturalSite[] {
  return culturalSites.filter(site => {
    const dateStr = site.dateDestroyed;
    // Extract first year mentioned
    const yearMatch = dateStr.match(/\d{4}/);
    if (yearMatch) {
      const siteYear = parseInt(yearMatch[0]);
      return siteYear <= year;
    }
    return false;
  });
}

export const stats = {
  totalMosques: culturalSites.filter(s => s.type === 'mosque').length,
  totalCemeteries: culturalSites.filter(s => s.type === 'cemetery').length,
  totalShrines: culturalSites.filter(s => s.type === 'shrine').length,
  destroyed: culturalSites.filter(s => s.status === 'destroyed').length,
  damaged: culturalSites.filter(s => s.status === 'damaged').length,
  repurposed: culturalSites.filter(s => s.status === 'repurposed').length,
  // Estimated totals from ASPI/UHRP research (statistical analysis, not individual sites)
  estimatedMosques: 16000,
  estimatedCemeteries: 100,
  destructionRate: 65,
};

export const prefectures = [...new Set(culturalSites.map(s => s.prefecture))];
