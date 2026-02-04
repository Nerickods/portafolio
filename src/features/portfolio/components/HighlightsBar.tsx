'use client'

import { GlassCard, SectionBackground } from '@/shared/components'

interface Highlight {
    icon: React.ReactNode
    value: string
    label: string
}

const defaultHighlights: Highlight[] = [
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
        ),
        value: '3+',
        label: 'Años de experiencia',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
        ),
        value: '10+',
        label: 'Proyectos completados',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        value: '100%',
        label: 'Entregas a tiempo',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        value: '100%',
        label: 'Clientes satisfechos',
    },
]

interface HighlightsBarProps {
    highlights?: Highlight[]
}


export function HighlightsBar({ highlights = defaultHighlights }: HighlightsBarProps) {
    return (
        <section className="relative py-16">
            <SectionBackground
                src="/images/backgrounds/highlights-bg.png"
                alt="Highlights data visualization"
                overlayOpacity={0.5}
                blur
            />

            <div className="section-container relative z-10">
                <div className="glass-card-premium p-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {highlights.map((highlight, index) => (
                            <div
                                key={index}
                                className="flex flex-col items-center text-center group"
                            >
                                {/* Icon */}
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 flex items-center justify-center text-cyan-400 mb-4 group-hover:shadow-glow-cyan transition-shadow duration-300">
                                    {highlight.icon}
                                </div>

                                {/* Value */}
                                <span className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                                    {highlight.value}
                                </span>

                                {/* Label */}
                                <span className="text-sm text-slate-400">
                                    {highlight.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

