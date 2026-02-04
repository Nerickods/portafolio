'use client'

import Image from 'next/image'
import { cn } from '@/shared/lib/glass'

interface SectionBackgroundProps {
    src: string
    alt: string
    className?: string
    overlayOpacity?: number
    blur?: boolean
    priority?: boolean
}

/**
 * 🖼️ SectionBackground
 * Componente optimizado para fondos de sección usando Next.js Image
 * Maneja automáticamente el overlay y el z-index
 */
export function SectionBackground({
    src,
    alt,
    className,
    overlayOpacity = 0.4, // Default más bajo para mayor visibilidad (antes 0.7)
    blur = false,
    priority = false,
}: SectionBackgroundProps) {
    return (
        <div className={cn("absolute inset-0 -z-10 overflow-hidden", className)}>
            {/* Next.js Optimized Image */}
            <Image
                src={src}
                alt={alt}
                fill
                priority={priority}
                className={cn(
                    "object-cover object-center",
                    blur && "blur-sm scale-105" // Scale para evitar bordes blancos por el blur
                )}
                sizes="100vw"
                quality={90}
            />

            {/* Overlay Gradiente Inteligente */}
            {/* 1. Base oscura para contraste */}
            <div
                className="absolute inset-0 bg-slate-950"
                style={{ opacity: overlayOpacity }}
            />

            {/* 2. Gradiente inferior para integración suave con la siguiente sección */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/20 to-slate-950" />

            {/* 3. Mesh sutil para textura (opcional, mantiene el estilo Liquid Glass) */}
            <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.03] mix-blend-overlay" />
        </div>
    )
}
