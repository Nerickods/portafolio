/**
 * 🎨 Liquid Glass - Design Tokens y Utilidades
 * Paleta: Azul Oscuro (cyan/blue/slate)
 */

// Colores del Design System
export const colors = {
    // Fondos
    bg: {
        dark: '#0a0f1a',
        primary: '#0f172a',
        secondary: '#1e293b',
    },
    // Acentos
    accent: {
        cyan: '#22d3ee',
        blue: '#3b82f6',
        indigo: '#6366f1',
    },
    // Texto
    text: {
        primary: '#f8fafc',
        secondary: '#94a3b8',
        muted: '#64748b',
    },
    // Glass
    glass: {
        bg: 'rgba(255, 255, 255, 0.05)',
        border: 'rgba(255, 255, 255, 0.1)',
        hover: 'rgba(255, 255, 255, 0.1)',
    },
} as const

// Clases CSS reutilizables
export const glassClasses = {
    // Cards
    card: 'glass-card p-6',
    cardPremium: 'glass-card-premium p-6',

    // Buttons
    btn: 'glass-btn',
    btnGlow: 'glass-btn-glow',
    btnSolid: 'btn-solid',

    // Inputs
    input: 'glass-input',

    // Layout
    section: 'section-container py-20',

    // Text
    gradientText: 'gradient-text',

    // Effects
    shimmer: 'shimmer',
} as const

// Función helper para combinar clases
export function cn(...classes: (string | undefined | null | false)[]): string {
    return classes.filter(Boolean).join(' ')
}

// Variantes de animación para Framer Motion (si se usa después)
export const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
}

export const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1,
        },
    },
}

export const scaleIn = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.3 },
}
