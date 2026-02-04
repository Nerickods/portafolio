import Link from 'next/link'
import { cn } from '@/shared/lib/glass'
import { SectionBackground } from '@/shared/components'

interface FooterLink {
    label: string
    href: string
    external?: boolean
}

const socialLinks: FooterLink[] = [
    { label: 'LinkedIn', href: 'https://linkedin.com', external: true },
    { label: 'GitHub', href: 'https://github.com', external: true },
    { label: 'Twitter', href: 'https://twitter.com', external: true },
]

const navLinks: FooterLink[] = [
    { label: 'Inicio', href: '/' },
    { label: 'Trabajo', href: '/work' },
    { label: 'Sobre Mí', href: '/about' },
    { label: 'Contacto', href: '/contact' },
]

export function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="relative border-t border-white/5 overflow-hidden">
            <SectionBackground
                src="/images/backgrounds/footer-bg.png"
                alt="Footer background"
                overlayOpacity={0.9}
            />
            {/* Gradient glow */}
            <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent z-10" />

            <div className="section-container py-12 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="inline-flex items-center gap-2">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                                <span className="text-slate-950 font-bold text-lg">E</span>
                            </div>
                            <span className="text-xl font-bold text-white">
                                Erick<span className="text-cyan-400">.</span>
                            </span>
                        </Link>
                        <p className="text-slate-400 text-sm max-w-xs">
                            Desarrollador especializado en crear software a medida que resuelve problemas reales.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="text-sm font-semibold text-white mb-4">Navegación</h3>
                        <ul className="space-y-2">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h3 className="text-sm font-semibold text-white mb-4">Conecta</h3>
                        <ul className="space-y-2">
                            {socialLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors text-sm group"
                                    >
                                        {link.label}
                                        <svg
                                            className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity"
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
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 text-sm">
                        © {currentYear} Erick Segoviano. Todos los derechos reservados.
                    </p>
                    <p className="text-slate-600 text-xs">
                        Hecho con 💙 y mucho código
                    </p>
                </div>
            </div>
        </footer>
    )
}
