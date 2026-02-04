'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface SectionTransitionProps {
    children: ReactNode
    className?: string
    delay?: number
}

/**
 * 🌊 SectionTransition
 * Wrapper para animar la entrada de secciones al hacer scroll.
 * Efecto: Fade In + Slide Up sutil + Scale Up sutil.
 */
export function SectionTransition({
    children,
    className = "",
    delay = 0
}: SectionTransitionProps) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 40,
                scale: 0.98
            }}
            whileInView={{
                opacity: 1,
                y: 0,
                scale: 1
            }}
            viewport={{
                once: true,
                margin: "-100px" // Activa cuando el elemento entra 100px en el viewport
            }}
            transition={{
                duration: 0.8,
                delay: delay,
                ease: [0.22, 1, 0.36, 1] // Custom ease curve (similar a Apple)
            }}
            className={className}
        >
            {children}
        </motion.div>
    )
}
