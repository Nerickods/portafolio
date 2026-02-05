import { GlassCard, LinkButton, SectionBackground, SectionTransition } from '@/shared/components'
import { E2EWorkflowSlider } from '@/shared/components/ui/argent-loop-infinite-slider'
import { GlowingEffect } from '@/shared/components/ui/glowing-effect'
import Image from 'next/image'

const skills = {
    development: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Supabase'],
    design: ['UI Design', 'UX Research', 'Prototyping', 'Design Systems', 'Figma'],
    tools: ['Git', 'VS Code', 'Vercel', 'PostgreSQL', 'Framer Motion'],
}

export function AboutSection() {
    return (
        <section id="about" className="relative py-20 overflow-hidden">
            <SectionBackground
                src="/images/backgrounds/about-bg.png"
                alt="About page abstract workspace"
                overlayOpacity={0.4}
            />
            <div className="relative z-10 section-container">
                {/* Hero / Bio */}
                <SectionTransition delay={0.1} className="mb-20">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Image placeholder */}
                        {/* Image */}
                        <div className="relative aspect-square md:aspect-[4/5] rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3 group">
                            <GlowingEffect
                                spread={40}
                                glow={true}
                                disabled={false}
                                proximity={64}
                                inactiveZone={0.01}
                                borderWidth={3}
                                variant="cyan"
                            />
                            <div className="relative h-full w-full overflow-hidden rounded-xl border-[0.75px] border-white/10 bg-slate-950/50">
                                <Image
                                    src="/images/profile/erick-professional-v3.jpg"
                                    alt="Erick - Professional Portrait"
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent opacity-60" />
                            </div>
                        </div>

                        {/* Bio */}
                        <div>
                            <span className="glass-badge mb-6">Sobre mí</span>

                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                                El Arquitecto Detrás del <span className="gradient-text">Código</span>
                            </h2>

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
                                <LinkButton href="#contact" variant="solid">
                                    Trabajemos juntos
                                </LinkButton>
                                <LinkButton href="#work" variant="glow">
                                    Ver mi trabajo
                                </LinkButton>
                            </div>
                        </div>
                    </div>
                </SectionTransition>

                {/* Skills */}
                <SectionTransition delay={0.2} className="mb-20">
                    <div className="text-center mb-12">
                        <h3 className="text-3xl font-bold text-white mb-4">
                            Habilidades & Herramientas
                        </h3>
                        <p className="text-slate-400 max-w-2xl mx-auto">
                            Las tecnologías y herramientas que uso para dar vida a tus ideas
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Development */}
                        <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
                            <GlowingEffect
                                spread={40}
                                glow={true}
                                disabled={false}
                                proximity={64}
                                inactiveZone={0.01}
                                borderWidth={3}
                                variant="cyan"
                            />
                            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border-[0.75px] border-white/10 bg-slate-950/50 p-6 shadow-sm">
                                <div>
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-12 h-12 rounded-xl bg-cyan-400/20 flex items-center justify-center">
                                            <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                            </svg>
                                        </div>
                                        <h4 className="text-xl font-semibold text-white">Desarrollo</h4>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {skills.development.map((skill) => (
                                            <span key={skill} className="px-3 py-1.5 rounded-lg bg-white/5 text-slate-300 text-sm">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Design */}
                        <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
                            <GlowingEffect
                                spread={40}
                                glow={true}
                                disabled={false}
                                proximity={64}
                                inactiveZone={0.01}
                                borderWidth={3}
                                variant="cyan"
                            />
                            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border-[0.75px] border-white/10 bg-slate-950/50 p-6 shadow-sm">
                                <div>
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-12 h-12 rounded-xl bg-blue-400/20 flex items-center justify-center">
                                            <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                                            </svg>
                                        </div>
                                        <h4 className="text-xl font-semibold text-white">Diseño</h4>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {skills.design.map((skill) => (
                                            <span key={skill} className="px-3 py-1.5 rounded-lg bg-white/5 text-slate-300 text-sm">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tools */}
                        <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
                            <GlowingEffect
                                spread={40}
                                glow={true}
                                disabled={false}
                                proximity={64}
                                inactiveZone={0.01}
                                borderWidth={3}
                                variant="cyan"
                            />
                            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border-[0.75px] border-white/10 bg-slate-950/50 p-6 shadow-sm">
                                <div>
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-12 h-12 rounded-xl bg-indigo-400/20 flex items-center justify-center">
                                            <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        <h4 className="text-xl font-semibold text-white">Herramientas</h4>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {skills.tools.map((skill) => (
                                            <span key={skill} className="px-3 py-1.5 rounded-lg bg-white/5 text-slate-300 text-sm">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SectionTransition>

                {/* Workflow */}
                <SectionTransition delay={0.2} className="mb-20">
                    <div className="text-center mb-12">
                        <h3 className="text-3xl font-bold text-white mb-4">
                            Mi Proceso E2E
                        </h3>
                        <p className="text-slate-400 max-w-2xl mx-auto">
                            De la idea a la producción global
                        </p>
                    </div>
                    <div className="relative rounded-[1.5rem] border border-white/10 p-1 md:p-2">
                        <GlowingEffect
                            spread={50}
                            glow={true}
                            disabled={false}
                            proximity={64}
                            inactiveZone={0.01}
                            borderWidth={3}
                            variant="cyan"
                        />
                        <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-slate-950">
                            <E2EWorkflowSlider />
                        </div>
                    </div>
                </SectionTransition>

                {/* Values */}
                <SectionTransition delay={0.2}>
                    <div className="text-center mb-12">
                        <h3 className="text-3xl font-bold text-white mb-4">
                            Mis Valores
                        </h3>
                        <p className="text-slate-400 max-w-2xl mx-auto">
                            Los principios que guían mi trabajo
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
                            <GlowingEffect
                                spread={40}
                                glow={true}
                                disabled={false}
                                proximity={64}
                                inactiveZone={0.01}
                                borderWidth={3}
                                variant="cyan"
                            />
                            <div className="relative flex h-full items-start gap-4 overflow-hidden rounded-xl border-[0.75px] border-white/10 bg-slate-950/50 p-6 shadow-sm">
                                <div className="text-4xl">🎯</div>
                                <div>
                                    <h4 className="text-xl font-semibold text-white mb-2">Excelencia Intencional</h4>
                                    <p className="text-slate-400">
                                        Software artesanal, no industrial. Cada línea de código tiene un propósito y cada pixel está en su lugar.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
                            <GlowingEffect
                                spread={40}
                                glow={true}
                                disabled={false}
                                proximity={64}
                                inactiveZone={0.01}
                                borderWidth={3}
                                variant="cyan"
                            />
                            <div className="relative flex h-full items-start gap-4 overflow-hidden rounded-xl border-[0.75px] border-white/10 bg-slate-950/50 p-6 shadow-sm">
                                <div className="text-4xl">🤝</div>
                                <div>
                                    <h4 className="text-xl font-semibold text-white mb-2">Transparencia Radical</h4>
                                    <p className="text-slate-400">
                                        Sin cajas negras ni tecnicismos confusos. Estarás informado y en control en cada etapa.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
                            <GlowingEffect
                                spread={40}
                                glow={true}
                                disabled={false}
                                proximity={64}
                                inactiveZone={0.01}
                                borderWidth={3}
                                variant="cyan"
                            />
                            <div className="relative flex h-full items-start gap-4 overflow-hidden rounded-xl border-[0.75px] border-white/10 bg-slate-950/50 p-6 shadow-sm">
                                <div className="text-4xl">⚡</div>
                                <div>
                                    <h4 className="text-xl font-semibold text-white mb-2">Respeto por el Tiempo</h4>
                                    <p className="text-slate-400">
                                        Tu go-to-market es sagrado. Los plazos no son sugerencias, son compromisos firmes.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
                            <GlowingEffect
                                spread={40}
                                glow={true}
                                disabled={false}
                                proximity={64}
                                inactiveZone={0.01}
                                borderWidth={3}
                                variant="cyan"
                            />
                            <div className="relative flex h-full items-start gap-4 overflow-hidden rounded-xl border-[0.75px] border-white/10 bg-slate-950/50 p-6 shadow-sm">
                                <div className="text-4xl">🔄</div>
                                <div>
                                    <h4 className="text-xl font-semibold text-white mb-2">Evolución Constante</h4>
                                    <p className="text-slate-400">
                                        El ecosistema digital no perdona el estancamiento. Garantizo que tu producto se mantenga a la vanguardia.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </SectionTransition>
            </div >
        </section>
    )
}
