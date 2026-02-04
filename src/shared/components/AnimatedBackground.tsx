'use client'

/**
 * 🌊 AnimatedBackground
 * Fondo con orbes flotantes animados para efecto Liquid Glass
 */

interface AnimatedBackgroundProps {
    variant?: 'default' | 'subtle' | 'intense'
}

export function AnimatedBackground({ variant = 'default' }: AnimatedBackgroundProps) {
    const opacityMap = {
        subtle: 'opacity-30',
        default: 'opacity-50',
        intense: 'opacity-70',
    }

    return (
        <div className="animated-bg" aria-hidden="true">
            {/* Gradiente base */}
            <div className="absolute inset-0 bg-mesh-gradient" />

            {/* Orbe 1 - Cyan (arriba izquierda) */}
            <div
                className={`orb orb-cyan w-[500px] h-[500px] -top-20 -left-20 animate-float ${opacityMap[variant]}`}
            />

            {/* Orbe 2 - Blue (arriba derecha) */}
            <div
                className={`orb orb-blue w-[600px] h-[600px] -top-40 -right-20 animate-float-slow ${opacityMap[variant]}`}
            />

            {/* Orbe 3 - Indigo (centro) */}
            <div
                className={`orb orb-indigo w-[400px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-float-slower ${opacityMap[variant]}`}
            />

            {/* Orbe 4 - Cyan (abajo izquierda) */}
            <div
                className={`orb orb-cyan w-[450px] h-[450px] -bottom-20 left-1/4 animate-float-slow ${opacityMap[variant]}`}
            />

            {/* Orbe 5 - Blue (abajo derecha) */}
            <div
                className={`orb orb-blue w-[350px] h-[350px] -bottom-10 right-1/4 animate-float ${opacityMap[variant]}`}
            />

            {/* Noise overlay para textura */}
            <div
                className="absolute inset-0 opacity-[0.015]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                }}
            />
        </div>
    )
}

/**
 * 🌊 SimpleGradientBackground
 * Versión simplificada sin animaciones para mejor performance
 */
export function SimpleGradientBackground() {
    return (
        <div
            className="fixed inset-0 -z-10"
            style={{
                background: 'linear-gradient(135deg, #0a0f1a 0%, #0f172a 50%, #1e293b 100%)',
            }}
            aria-hidden="true"
        >
            <div className="absolute inset-0 bg-mesh-gradient opacity-50" />
        </div>
    )
}
