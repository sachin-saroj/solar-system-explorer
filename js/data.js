// Planet data structure - centralized content management
const PLANETS_DATA = [
    {
        id: 'mercury',
        index: '01',
        name: 'MERCURY',
        subtitle: 'FIRST ROCK FROM THE SUN',
        description: 'Mercury is the smallest planet in our solar system and closest to the Sun. Its surface is covered with craters and resembles our Moon. With no atmosphere to retain heat, temperatures swing from 430°C during the day to -180°C at night.',
        stats: [
            { value: '4,879', unit: 'KM', label: 'DIAMETER' },
            { value: '58M', unit: 'KM', label: 'FROM SUN' },
            { value: '88', unit: 'DAYS', label: 'ORBIT' },
            { value: '167°C', unit: 'AVG', label: 'TEMP' },
            { value: '3.7', unit: 'm/s²', label: 'GRAVITY' },
            { value: '0', unit: '', label: 'MOONS' }
        ],
        advancedStats: {
            rotationPeriod: '59 Earth days',
            atmosphere: 'Virtually none',
            rotationDirection: 'Prograde (same as orbit)',
            surfaceArea: '74.8 million km²',
            mass: '3.285 × 10²³ kg'
        },
        image: {
            src: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=1200&q=80',
            alt: 'Mercury - smallest planet with cratered surface'
        },
        // CONTRAST-SAFE COLOR SYSTEM - Dark background needs light text
        theme: {
            bg: '#1a1a1a',           // Dark gray background
            textPrimary: '#f0f0f0',  // Light text for contrast
            textSecondary: '#b0b0b0', // Medium gray for secondary
            accent: '#8b7355',       // Mercury tone
            luminance: 'dark'        // Explicit luminance marker
        }
    },
    {
        id: 'venus',
        index: '02',
        name: 'VENUS',
        subtitle: 'THE MORNING STAR',
        description: 'Venus is the hottest planet in our solar system with a thick toxic atmosphere of carbon dioxide. It rotates backwards compared to most planets, and its day is longer than its year. Surface pressure is 92 times that of Earth.',
        stats: [
            { value: '12,104', unit: 'KM', label: 'DIAMETER' },
            { value: '108M', unit: 'KM', label: 'FROM SUN' },
            { value: '462°C', unit: 'AVG', label: 'TEMP' },
            { value: '225', unit: 'DAYS', label: 'ORBIT' },
            { value: '8.9', unit: 'm/s²', label: 'GRAVITY' },
            { value: '0', unit: '', label: 'MOONS' }
        ],
        advancedStats: {
            rotationPeriod: '243 Earth days',
            atmosphere: 'CO₂ (96.5%), N₂ (3.5%)',
            rotationDirection: 'Retrograde (opposite)',
            surfaceArea: '460.2 million km²',
            mass: '4.867 × 10²⁴ kg'
        },
        image: {
            src: 'https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?w=1200&q=80',
            alt: 'Venus - hottest planet with thick atmosphere'
        },
        // CONTRAST FIX - Light background needs dark text (Venus problem solved)
        theme: {
            bg: '#2a2520',           // Dark brown (not light!)
            textPrimary: '#f5f0e8',  // Light cream text
            textSecondary: '#c0b5a8', // Warm gray
            accent: '#d4a574',       // Venus golden tone
            luminance: 'dark'        // Dark background = light text
        }
    },
    {
        id: 'earth',
        index: '03',
        name: 'EARTH',
        subtitle: 'THE BLUE PLANET',
        description: 'Earth is the only planet known to harbor life. 71% of its surface is covered with water, making it unique in our solar system. Our atmosphere protects us from harmful radiation and maintains temperatures suitable for liquid water.',
        stats: [
            { value: '12,742', unit: 'KM', label: 'DIAMETER' },
            { value: '150M', unit: 'KM', label: 'FROM SUN' },
            { value: '365', unit: 'DAYS', label: 'ORBIT' },
            { value: '15°C', unit: 'AVG', label: 'TEMP' },
            { value: '9.8', unit: 'm/s²', label: 'GRAVITY' },
            { value: '1', unit: '', label: 'MOONS' }
        ],
        advancedStats: {
            rotationPeriod: '24 hours',
            atmosphere: 'N₂ (78%), O₂ (21%), Ar (0.9%)',
            rotationDirection: 'Prograde',
            surfaceArea: '510.1 million km²',
            mass: '5.972 × 10²⁴ kg'
        },
        image: {
            src: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=1200&q=80',
            alt: 'Earth - blue planet with water and life'
        },
        // CONTRAST-SAFE - Dark blue background with light text
        theme: {
            bg: '#0a1420',           // Deep blue-black
            textPrimary: '#e8f4ff',  // Light blue-white
            textSecondary: '#a0c8e8', // Sky blue
            accent: '#4a90b8',       // Ocean blue
            luminance: 'dark'
        }
    },
    {
        id: 'mars',
        index: '04',
        name: 'MARS',
        subtitle: 'THE RED PLANET',
        description: 'Mars is known as the Red Planet due to iron oxide on its surface. It has the largest volcano in the solar system, Olympus Mons, standing 21km high. Evidence suggests Mars once had liquid water and a thicker atmosphere.',
        stats: [
            { value: '6,779', unit: 'KM', label: 'DIAMETER' },
            { value: '228M', unit: 'KM', label: 'FROM SUN' },
            { value: '-63°C', unit: 'AVG', label: 'TEMP' },
            { value: '687', unit: 'DAYS', label: 'ORBIT' },
            { value: '3.7', unit: 'm/s²', label: 'GRAVITY' },
            { value: '2', unit: '', label: 'MOONS' }
        ],
        advancedStats: {
            rotationPeriod: '24.6 hours',
            atmosphere: 'CO₂ (95%), N₂ (2.8%), Ar (2%)',
            rotationDirection: 'Prograde',
            surfaceArea: '144.8 million km²',
            mass: '6.39 × 10²³ kg'
        },
        image: {
            src: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=1200&q=80',
            alt: 'Mars - red planet with iron oxide surface'
        },
        // CONTRAST-SAFE - Dark red background with light text
        theme: {
            bg: '#1a0f0a',           // Dark red-brown
            textPrimary: '#f0e8e0',  // Warm light
            textSecondary: '#c8b0a0', // Dusty rose
            accent: '#c85a3a',       // Mars red
            luminance: 'dark'
        }
    },
    {
        id: 'jupiter',
        index: '05',
        name: 'JUPITER',
        subtitle: 'THE GAS GIANT',
        description: 'Jupiter is the largest planet in our solar system, with a mass 2.5 times that of all other planets combined. Its Great Red Spot is a giant storm larger than Earth that has been raging for at least 400 years. Jupiter\'s powerful magnetic field is 20,000 times stronger than Earth\'s.',
        stats: [
            { value: '139,820', unit: 'KM', label: 'DIAMETER' },
            { value: '778M', unit: 'KM', label: 'FROM SUN' },
            { value: '-110°C', unit: 'AVG', label: 'TEMP' },
            { value: '4,333', unit: 'DAYS', label: 'ORBIT' },
            { value: '24.8', unit: 'm/s²', label: 'GRAVITY' },
            { value: '95', unit: '', label: 'MOONS' }
        ],
        advancedStats: {
            rotationPeriod: '9.9 hours',
            atmosphere: 'H₂ (90%), He (10%)',
            rotationDirection: 'Prograde',
            surfaceArea: '61.42 billion km²',
            mass: '1.898 × 10²⁷ kg'
        },
        image: {
            src: 'https://images.unsplash.com/photo-1614732484003-ef9881555dc3?w=1200&q=80',
            alt: 'Jupiter - largest gas giant with Great Red Spot'
        },
        // CONTRAST-SAFE - Dark background with light text
        theme: {
            bg: '#14120f',           // Dark brown
            textPrimary: '#f0ece8',  // Cream white
            textSecondary: '#b8b0a8', // Warm gray
            accent: '#b89070',       // Jupiter tan
            luminance: 'dark'
        }
    },
    {
        id: 'saturn',
        index: '06',
        name: 'SATURN',
        subtitle: 'THE RINGED PLANET',
        description: 'Saturn is famous for its spectacular ring system made of billions of ice and rock particles, some as small as grains of sand, others as large as mountains. It is the least dense planet and could theoretically float in water. Its moon Titan has a thick atmosphere and liquid methane lakes.',
        stats: [
            { value: '116,460', unit: 'KM', label: 'DIAMETER' },
            { value: '1.4B', unit: 'KM', label: 'FROM SUN' },
            { value: '-140°C', unit: 'AVG', label: 'TEMP' },
            { value: '10,759', unit: 'DAYS', label: 'ORBIT' },
            { value: '10.4', unit: 'm/s²', label: 'GRAVITY' },
            { value: '146', unit: '', label: 'MOONS' }
        ],
        advancedStats: {
            rotationPeriod: '10.7 hours',
            atmosphere: 'H₂ (96%), He (3%)',
            rotationDirection: 'Prograde',
            surfaceArea: '42.7 billion km²',
            mass: '5.683 × 10²⁶ kg'
        },
        image: {
            src: 'https://images.unsplash.com/photo-1637984135921-301a7d39e3b7?w=1200&q=80',
            alt: 'Saturn - ringed planet with spectacular ice rings'
        },
        // CONTRAST-SAFE - Dark background with light text
        theme: {
            bg: '#12100e',           // Very dark brown
            textPrimary: '#e8e0d8',  // Warm white
            textSecondary: '#a89888', // Taupe
            accent: '#a89070',       // Saturn beige
            luminance: 'dark'
        }
    }
];

/**
 * COLOR CONTRAST VALIDATION SYSTEM
 * Ensures WCAG AA compliance (4.5:1 for normal text)
 */
const ColorContrastValidator = {
    /**
     * Calculate relative luminance (WCAG formula)
     */
    getLuminance(hexColor) {
        const rgb = this.hexToRgb(hexColor);
        const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(val => {
            val = val / 255;
            return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    },
    
    /**
     * Convert hex to RGB
     */
    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    },
    
    /**
     * Calculate contrast ratio
     */
    getContrastRatio(color1, color2) {
        const lum1 = this.getLuminance(color1);
        const lum2 = this.getLuminance(color2);
        const lighter = Math.max(lum1, lum2);
        const darker = Math.min(lum1, lum2);
        return (lighter + 0.05) / (darker + 0.05);
    },
    
    /**
     * Validate if contrast meets WCAG AA (4.5:1)
     */
    isAccessible(bgColor, textColor) {
        const ratio = this.getContrastRatio(bgColor, textColor);
        return {
            ratio: ratio.toFixed(2),
            passes: ratio >= 4.5,
            level: ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : 'FAIL'
        };
    }
};

// Validate all planet themes on load
if (typeof console !== 'undefined') {
    console.group('🎨 Color Contrast Validation');
    PLANETS_DATA.forEach(planet => {
        const result = ColorContrastValidator.isAccessible(
            planet.theme.bg,
            planet.theme.textPrimary
        );
        console.log(
            `${planet.name}: ${result.ratio}:1 (${result.level}) ${result.passes ? '✅' : '❌'}`
        );
    });
    console.groupEnd();
}
