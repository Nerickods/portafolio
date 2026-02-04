import { GlassCard, LinkButton, SectionBackground, SectionTransition } from '@/shared/components'
import { E2EWorkflowSlider } from '@/shared/components/ui/argent-loop-infinite-slider'

export const metadata = {
    title: 'Sobre Mí | Erick Segoviano',
    description: 'Conoce más sobre Erick Segoviano, desarrollador especializado en crear software a medida y experiencias digitales excepcionales.',
}

const skills = {
    development: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Supabase'],
    design: ['UI Design', 'UX Research', 'Prototyping', 'Design Systems', 'Figma'],
    tools: ['Git', 'VS Code', 'Vercel', 'PostgreSQL', 'Framer Motion'],
}

export default function AboutPage() {
    return (
        <div className="relative py-20 min-h-screen">
            <SectionBackground
                src="/images/backgrounds/about-bg.png"
                alt="About page abstract workspace"
                overlayOpacity={0.4}
                priority
            />
            <div className="relative z-10">
                {/* Hero */}
                <SectionTransition delay={0.1} className="section-container mb-20">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Image placeholder */}
                        <div className="glass-card-premium p-0 overflow-hidden aspect-square md:aspect-[4/5]">
                            <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 mx-auto mb-4 flex items-center justify-center">
                                        <span className="text-5xl font-bold text-slate-950">E</span>
                                    </div>
                                    <p className="text-slate-500">Foto profesional</p>
                                </div>
                            </div>
                        </div>

                        {/* Bio */}
                        <div>
                            <span className="glass-badge mb-6">Sobre mí</span>

                            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                                El Arquitecto Detrás del <span className="gradient-text">Código</span>
                            </h1>

                            <div className="space-y-4 text-slate-300 text-lg leading-relaxed">
                                <p>
                                    Creo que el software debe sentirse humano. No se trata solo de algoritmos o frameworks de moda;
                                    se trata de cómo una persona interactúa con tu idea y cómo esa idea mejora su vida.
                                </p>
                                <p>
                                    Mi obsesión es la <span className="text-cyan-400 font-medium">claridad</span>.
                                    Código limpio significa un producto estable que no te despierta a las 3 AM.
                                    Diseño intuitivo significa usuarios que entienden tu valor al instante.
                                </p>
                                <p>
                                    No busco "trabajos rápidos". Busco socios ambiciosos para construir el futuro,
                                    pixel a pixel, línea a línea.
                                </p>
                            </div>

                            <div className="mt-8 flex gap-4">
                                <LinkButton href="/contact" variant="solid">
                                    Trabajemos juntos
                                </LinkButton>
                                <LinkButton href="/work" variant="glow">
                                    Ver mi trabajo
                                </LinkButton>
                            </div>
                        </div>
                    </div>
                </SectionTransition>

                {/* Skills */}
                <SectionTransition delay={0.2} className="section-container mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-white mb-4">
                            Habilidades & Herramientas
                        </h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">
                            Las tecnologías y herramientas que uso para dar vida a tus ideas
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Development */}
                        <GlassCard>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 rounded-xl bg-cyan-400/20 flex items-center justify-center">
                                    <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-white">Desarrollo</h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {skills.development.map((skill) => (
                                    <span key={skill} className="px-3 py-1.5 rounded-lg bg-white/5 text-slate-300 text-sm">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </GlassCard>

                        {/* Design */}
                        <GlassCard>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 rounded-xl bg-blue-400/20 flex items-center justify-center">
                                    <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-white">Diseño</h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {skills.design.map((skill) => (
                                    <span key={skill} className="px-3 py-1.5 rounded-lg bg-white/5 text-slate-300 text-sm">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </GlassCard>

                        {/* Tools */}
                        <GlassCard>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 rounded-xl bg-indigo-400/20 flex items-center justify-center">
                                    <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-white">Herramientas</h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {skills.tools.map((skill) => (
                                    <span key={skill} className="px-3 py-1.5 rounded-lg bg-white/5 text-slate-300 text-sm">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </GlassCard>
                    </div>
                </SectionTransition>

                {/* Workflow */}
                <SectionTransition delay={0.2} className="section-container mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-white mb-4">
                            Mi Proceso E2E
                        </h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">
                            De la idea a la producción global
                        </p>
                    </div>
                    <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                        <E2EWorkflowSlider />
                    </div>
                </SectionTransition>

                {/* Values */}
                <SectionTransition delay={0.2} className="section-container">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-white mb-4">
                            Mis Valores
                        </h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">
                            Los principios que guían mi trabajo
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <GlassCard className="flex gap-4">
                            <div className="text-4xl">🎯</div>
                            <div>
                                <h3 className="text-xl font-semibold text-white mb-2">Excelencia Intencional</h3>
                                <p className="text-slate-400">
                                    Software artesanal, no industrial. Cada línea de código tiene un propósito y cada pixel está en su lugar.
                                </p>
                            </div>
                        </GlassCard>

                        <GlassCard className="flex gap-4">
                            <div className="text-4xl">🤝</div>
                            <div>
                                <h3 className="text-xl font-semibold text-white mb-2">Transparencia Radical</h3>
                                <p className="text-slate-400">
                                    Sin cajas negras ni tecnicismos confusos. Estarás informado y en control en cada etapa.
                                </p>
                            </div>
                        </GlassCard>

                        <GlassCard className="flex gap-4">
                            <div className="text-4xl">⚡</div>
                            <div>
                                <h3 className="text-xl font-semibold text-white mb-2">Respeto por el Tiempo</h3>
                                <p className="text-slate-400">
                                    Tu go-to-market es sagrado. Los plazos no son sugerencias, son compromisos firmes.
                                </p>
                            </div>
                        </GlassCard>

                        <GlassCard className="flex gap-4">
                            <div className="text-4xl">🔄</div>
                            <div>
                                <h3 className="text-xl font-semibold text-white mb-2">Evolución Constante</h3>
                                <p className="text-slate-400">
                                    El ecosistema digital no perdona el estancamiento. Garantizo que tu producto se mantenga a la vanguardia.
                                </p>
                            </div>
                        </GlassCard>
                    </div>
                </SectionTransition>
            </div >
        </div >
    )
}
