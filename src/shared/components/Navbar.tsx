'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { cn } from '@/shared/lib/glass'
import { GlassButton } from './GlassButton'

interface NavItem {
    label: string
    href: string
}

const navItems: NavItem[] = [
    { label: 'Inicio', href: '#hero' },
    { label: 'Sobre Mí', href: '#about' },
    { label: 'Trabajo', href: '#work' },
    { label: 'Vision', href: '#vision' },
]

interface NavbarProps {
    ctaText?: string
    ctaHref?: string
}

export function Navbar({
    ctaText = 'Agendar Llamada',
    ctaHref = '#contact'
}: NavbarProps) {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <nav
            className={cn(
                'navbar-glass transition-all duration-300',
                isScrolled ? 'py-3' : 'py-5'
            )}
        >
            <div className="section-container">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="flex items-center gap-2 group"
                    >
                        {/* Logo icon */}
                        <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center overflow-hidden group-hover:shadow-glow-cyan transition-shadow duration-300">
                            <span className="text-slate-950 font-bold text-lg">E</span>
                            {/* Shimmer effect on hover */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                        </div>
                        <span className="text-xl font-bold text-white hidden sm:block">
                            Erick<span className="text-cyan-400">.</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="relative text-slate-400 hover:text-white transition-colors duration-300 py-2 group"
                            >
                                {item.label}
                                {/* Underline animation */}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300" />
                            </Link>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <div className="hidden md:block">
                        <Link href={ctaHref}>
                            <GlassButton variant="glow" size="sm">
                                {ctaText}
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
                                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                                    />
                                </svg>
                            </GlassButton>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 rounded-lg glass-btn"
                        aria-label="Toggle menu"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            {isMobileMenuOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                <div
                    className={cn(
                        'md:hidden overflow-hidden transition-all duration-300',
                        isMobileMenuOpen ? 'max-h-64 mt-4' : 'max-h-0'
                    )}
                >
                    <div className="glass-card p-4 space-y-2">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block px-4 py-3 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-all"
                            >
                                {item.label}
                            </Link>
                        ))}
                        <div className="pt-2 border-t border-white/10">
                            <Link
                                href={ctaHref}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <GlassButton variant="glow" fullWidth>
                                    {ctaText}
                                </GlassButton>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}
