'use client'

import Link from 'next/link'
import Image from 'next/image'
import { SectionBackground } from '@/shared/components'
import { GlowingEffect } from '@/shared/components/ui/glowing-effect'
import type { Project } from '../types'

interface CaseStudyCardProps {
    project: Project
}

export function CaseStudyCard({ project }: CaseStudyCardProps) {
    return (
        <Link href={`/work/${project.slug}`} className="block h-full group">
            <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
                <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                    variant="default"
                />
                <div className="relative flex h-full flex-col overflow-hidden rounded-xl border-[0.75px] border-white/10 bg-slate-950/50 p-0 shadow-sm transition-colors duration-300">

                    {/* Thumbnail */}
                    <div className="relative aspect-project overflow-hidden">
                        {project.thumbnail ? (
                            <Image
                                src={project.thumbnail}
                                alt={project.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        ) : (
                            <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                                <div className="text-6xl opacity-30">
                                    {project.emoji || '🚀'}
                                </div>
                            </div>
                        )}

                        {/* Overlay gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />

                        {/* Category badge */}
                        <div className="absolute top-4 left-4">
                            <span className="glass-badge text-xs">
                                {project.category}
                            </span>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col">
                        {/* Title */}
                        <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                            {project.title}
                        </h3>

                        {/* Description */}
                        <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                            {project.shortDescription}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-4 mt-auto">
                            {project.technologies.slice(0, 3).map((tech) => (
                                <span
                                    key={tech}
                                    className="text-xs px-2 py-1 rounded-md bg-white/5 text-slate-400"
                                >
                                    {tech}
                                </span>
                            ))}
                            {project.technologies.length > 3 && (
                                <span className="text-xs px-2 py-1 rounded-md bg-white/5 text-slate-500">
                                    +{project.technologies.length - 3}
                                </span>
                            )}
                        </div>

                        {/* Result highlight (if available) */}
                        {project.resultHighlight && (
                            <div className="pt-4 border-t border-white/5">
                                <div className="flex items-center gap-2 text-sm">
                                    <svg
                                        className="w-4 h-4 text-cyan-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                                        />
                                    </svg>
                                    <span className="text-cyan-400 font-medium">
                                        {project.resultHighlight}
                                    </span>
                                </div>
                            </div>
                        )}

                        {/* View project link */}
                        <div className="mt-4 flex items-center gap-2 text-sm text-slate-400 group-hover:text-cyan-400 transition-colors">
                            <span>Ver proyecto</span>
                            <svg
                                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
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
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    )
}

// Grid component for multiple cards
interface CaseStudiesGridProps {
    projects: Project[]
    title?: string
    subtitle?: string
}

export function CaseStudiesGrid({
    projects,
    title = 'Proyectos Destacados',
    subtitle = 'Una selección de mi trabajo más reciente',
}: CaseStudiesGridProps) {
    return (
        <section className="relative py-20 overflow-hidden">
            <SectionBackground
                src="/images/backgrounds/projects-grid-bg.png"
                alt="Projects gallery background"
                overlayOpacity={0.8}
            />

            <div className="section-container relative z-10">
                {/* Section header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        {title}
                    </h2>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                        {subtitle}
                    </p>
                </div>

                {/* Projects grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project) => (
                        <CaseStudyCard key={project.slug} project={project} />
                    ))}
                </div>
            </div>
        </section>
    )
}
