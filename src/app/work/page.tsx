import { CaseStudiesGrid, projects } from '@/features/portfolio'
import { SectionBackground, GlassCard } from '@/shared/components'

export const metadata = {
    title: 'Mi Trabajo | Erick Segoviano',
    description: 'Explora mis proyectos de desarrollo web y diseño UI/UX. Case studies detallados de cada proyecto.',
}

export default function WorkPage() {
    return (
        <div className="min-h-screen">
            {/* Background */}
            <SectionBackground
                src="/images/backgrounds/work-bg.png"
                alt="Work portfolio background"
                priority
                overlayOpacity={0.8}
            />

            <div className="py-20 relative z-10">
                {/* Header */}
                <section className="section-container text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Mi <span className="gradient-text">Trabajo</span>
                    </h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                        Cada proyecto es una oportunidad para crear algo extraordinario.
                        Aquí está una selección de mi trabajo más reciente.
                    </p>
                </section>

                {/* Projects Grid */}
                <CaseStudiesGrid
                    projects={projects}
                    title=""
                    subtitle=""
                />

                {/* More projects coming soon */}
                <section className="section-container py-12">
                    <GlassCard className="text-center py-12">
                        <div className="text-4xl mb-4">🚧</div>
                        <h3 className="text-xl font-semibold text-white mb-2">
                            Más proyectos en camino
                        </h3>
                        <p className="text-slate-400">
                            ¿Quieres ser parte de esta galería? Hablemos sobre tu proyecto.
                        </p>
                    </GlassCard>
                </section>
            </div>
        </div>
    )
}
