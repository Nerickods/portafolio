'use client'

import { AnimatedShaderHero } from '@/shared/components/AnimatedShaderHero'

interface HeroSectionProps {
    name?: string
    title?: string
    tagline?: string
    ctaText?: string
    ctaHref?: string
    secondaryCtaText?: string
    secondaryCtaHref?: string
}

export function HeroSection({
    name = 'Erick Segoviano',
    title = 'Desarrollador de Software',
    tagline = 'Creo experiencias digitales que transforman ideas en soluciones funcionales',
    ctaText = 'Ver mi trabajo',
    ctaHref = '/work',
    secondaryCtaText = 'Agendar llamada',
    secondaryCtaHref = '/contact',
}: HeroSectionProps) {
    // Split title for effect if possible, or use name as line 1
    return (
        <AnimatedShaderHero
            badge={{
                text: 'Erick Segoviano • Socio Estratégico',
                pulse: true
            }}
            headline={{
                line1: 'Software con Alma.',
                line2: 'Estrategia con Código.'
            }}
            subtitle="No solo escribo código. Transformo visión en realidad digital. Tu socio técnico para el largo plazo."
            buttons={{
                primary: {
                    text: 'Veamos lo que podemos crear',
                    href: '/contact'
                },
                secondary: {
                    text: 'Conoce mi filosofía',
                    href: '/about'
                }
            }}
            skills={['React', 'Next.js', 'Vision', 'Strategy', 'Results']}
        />
    )
}


