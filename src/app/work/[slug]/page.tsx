import { notFound } from 'next/navigation'
import { getProjectBySlug, getAllProjectSlugs, type Project } from '@/features/portfolio'
import { GlassCard, LinkButton } from '@/shared/components'

// Generate static params for all projects
export function generateStaticParams() {
    return getAllProjectSlugs().map((slug) => ({
        slug,
    }))
}

// Generate metadata for each project
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const project = getProjectBySlug(slug)

    if (!project) {
        return {
            title: 'Proyecto no encontrado',
        }
    }

    return {
        title: `${project.title} | Erick Segoviano`,
        description: project.shortDescription,
    }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const project = getProjectBySlug(slug)

    if (!project) {
        notFound()
    }

    return (
        <div className="py-20">
            {/* Hero */}
            <section className="section-container mb-16">
                <div className="max-w-4xl mx-auto">
                    {/* Back link */}
                    <a
                        href="/work"
                        className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors mb-8"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Volver a proyectos
                    </a>

                    {/* Category badge */}
                    <span className="glass-badge mb-6">{project.category}</span>

                    {/* Title */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                        {project.title}
                    </h1>

                    {/* Short description */}
                    <p className="text-xl text-slate-400 mb-8">
                        {project.shortDescription}
                    </p>

                    {/* Meta info */}
                    <div className="flex flex-wrap gap-6 text-sm text-slate-400">
                        {project.client && (
                            <div>
                                <span className="text-slate-500 block mb-1">Cliente</span>
                                <span className="text-white">{project.client}</span>
                            </div>
                        )}
                        <div>
                            <span className="text-slate-500 block mb-1">Rol</span>
                            <span className="text-white">{project.role}</span>
                        </div>
                        <div>
                            <span className="text-slate-500 block mb-1">Año</span>
                            <span className="text-white">{project.date}</span>
                        </div>
                        {project.duration && (
                            <div>
                                <span className="text-slate-500 block mb-1">Duración</span>
                                <span className="text-white">{project.duration}</span>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Main image placeholder */}
            <section className="section-container mb-16">
                <div className="glass-card-premium p-0 overflow-hidden">
                    <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                        <div className="text-center">
                            <div className="text-8xl mb-4">{project.emoji || '🚀'}</div>
                            <p className="text-slate-500">Imagen del proyecto</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Case Study Content */}
            <section className="section-container">
                <div className="max-w-4xl mx-auto space-y-16">
                    {/* Problem */}
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                            <span className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center text-red-400">
                                🎯
                            </span>
                            El Problema
                        </h2>
                        <p className="text-slate-300 text-lg leading-relaxed">
                            {project.problem}
                        </p>
                    </div>

                    {/* Process */}
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                            <span className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                                ⚙️
                            </span>
                            El Proceso
                        </h2>
                        <div className="space-y-4">
                            {project.process.map((step, index) => (
                                <div key={index} className="flex gap-4 items-start">
                                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-cyan-400 font-medium shrink-0">
                                        {index + 1}
                                    </div>
                                    <p className="text-slate-300 pt-1">{step}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Solution */}
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                            <span className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center text-green-400">
                                ✨
                            </span>
                            La Solución
                        </h2>
                        <p className="text-slate-300 text-lg leading-relaxed">
                            {project.solution}
                        </p>
                    </div>

                    {/* Technologies */}
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-6">Tecnologías</h2>
                        <div className="flex flex-wrap gap-3">
                            {project.technologies.map((tech) => (
                                <span
                                    key={tech}
                                    className="px-4 py-2 rounded-xl glass-card text-sm text-slate-300"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Results */}
                    {project.results && project.results.length > 0 && (
                        <div>
                            <h2 className="text-2xl font-bold text-white mb-6">Resultados</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {project.results.map((result, index) => (
                                    <GlassCard key={index} variant="premium">
                                        <div className="text-3xl font-bold gradient-text mb-2">
                                            {result.value}
                                        </div>
                                        <div className="text-white font-medium mb-1">
                                            {result.metric}
                                        </div>
                                        {result.description && (
                                            <div className="text-sm text-slate-400">
                                                {result.description}
                                            </div>
                                        )}
                                    </GlassCard>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Links */}
                    <div className="flex flex-wrap gap-4 pt-8 border-t border-white/10">
                        {project.liveUrl && (
                            <LinkButton href={project.liveUrl} variant="solid" external>
                                Ver sitio en vivo
                                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                            </LinkButton>
                        )}
                        {project.githubUrl && (
                            <LinkButton href={project.githubUrl} variant="glow" external>
                                Ver código
                                <svg className="ml-2 w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                </svg>
                            </LinkButton>
                        )}
                        <LinkButton href="/contact" variant="glow">
                            ¿Un proyecto similar?
                        </LinkButton>
                    </div>
                </div>
            </section>
        </div>
    )
}
