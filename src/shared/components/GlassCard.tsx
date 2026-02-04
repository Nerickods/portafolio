'use client'

import { cn } from '@/shared/lib/glass'

interface GlassCardProps {
    children: React.ReactNode
    className?: string
    variant?: 'default' | 'premium'
    hover?: boolean
    padding?: 'none' | 'sm' | 'md' | 'lg'
}

const paddingMap = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
}

export function GlassCard({
    children,
    className,
    variant = 'default',
    hover = true,
    padding = 'md',
}: GlassCardProps) {
    const baseClass = variant === 'premium' ? 'glass-card-premium' : 'glass-card'
    const hoverClass = hover ? '' : 'hover:transform-none hover:bg-[var(--glass-bg)]'

    return (
        <div className={cn(baseClass, paddingMap[padding], hoverClass, className)}>
            {children}
        </div>
    )
}

// Variante para proyectos/case studies
interface ProjectCardProps {
    children: React.ReactNode
    className?: string
    onClick?: () => void
}

export function ProjectCard({ children, className, onClick }: ProjectCardProps) {
    return (
        <div
            onClick={onClick}
            className={cn(
                'glass-card group cursor-pointer overflow-hidden',
                'transition-all duration-500',
                'hover:shadow-glow-cyan hover:border-cyan-400/30',
                className
            )}
        >
            {children}
        </div>
    )
}
