'use client'

import { cn } from '@/shared/lib/glass'

interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode
    variant?: 'default' | 'glow' | 'solid' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
    icon?: React.ReactNode
    iconPosition?: 'left' | 'right'
    fullWidth?: boolean
}

const sizeMap = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
}

const variantMap = {
    default: 'glass-btn',
    glow: 'glass-btn-glow',
    solid: 'btn-solid',
    ghost: 'bg-transparent hover:bg-white/5 text-slate-300 hover:text-white transition-colors',
}

export function GlassButton({
    children,
    variant = 'default',
    size = 'md',
    icon,
    iconPosition = 'right',
    fullWidth = false,
    className,
    ...props
}: GlassButtonProps) {
    return (
        <button
            className={cn(
                variantMap[variant],
                sizeMap[size],
                fullWidth && 'w-full',
                'focus-ring',
                className
            )}
            {...props}
        >
            {icon && iconPosition === 'left' && (
                <span className="mr-2">{icon}</span>
            )}
            {children}
            {icon && iconPosition === 'right' && (
                <span className="ml-2">{icon}</span>
            )}
        </button>
    )
}

// Botón de enlace (para navegación)
interface LinkButtonProps {
    href: string
    children: React.ReactNode
    variant?: 'default' | 'glow' | 'solid'
    size?: 'sm' | 'md' | 'lg'
    className?: string
    external?: boolean
}

export function LinkButton({
    href,
    children,
    variant = 'default',
    size = 'md',
    className,
    external = false,
}: LinkButtonProps) {
    const externalProps = external
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : {}

    return (
        <a
            href={href}
            className={cn(
                variantMap[variant],
                sizeMap[size],
                'inline-flex items-center justify-center',
                'focus-ring',
                className
            )}
            {...externalProps}
        >
            {children}
            {external && (
                <svg
                    className="ml-2 w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                </svg>
            )}
        </a>
    )
}
