import { ExperienceHero, VisionSection, AboutSection, CaseStudiesGrid, projects } from '@/features/portfolio'
import { LinkButton, SectionBackground, SectionTransition } from '@/shared/components'
import { GlowingEffect } from '@/shared/components/ui/glowing-effect'

export default function HomePage() {
  return (
    <>
      {/* Hero Section - 40% del impacto */}
      <section id="hero">
        <ExperienceHero />
      </section>

      {/* Vision Section - AI Opportunity */}
      <section id="vision">
        <VisionSection />
      </section>

      {/* About Section - 20% del impacto */}
      <AboutSection />

      {/* Case Studies Grid - 35% del impacto */}
      <section id="work">
        <CaseStudiesGrid
          projects={projects}
          title="Mi Trabajo"
          subtitle="Proyectos que demuestran mi pasión por crear experiencias digitales excepcionales"
        />
      </section>

      {/* Services/What I Do Section */}
      <section id="services" className="relative py-20 overflow-hidden">
        <SectionBackground
          src="/images/backgrounds/services-bg-v2.png"
          alt="Services background architectural"
          overlayOpacity={0.3}
        />

        <SectionTransition delay={0.2} className="section-container relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              De la Confusión a la Claridad
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Soluciones diseñadas para eliminar obstáculos y acelerar tu crecimiento.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1: Frontend Architecture */}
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
              <div className="relative flex h-full flex-col justify-start overflow-hidden rounded-xl border-[0.75px] border-white/10 bg-slate-950/50 p-6 shadow-sm">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 flex items-center justify-center mb-6 transition-all duration-300">
                  <svg className="w-7 h-7 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Arquitectura Frontend</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Código escalable que no deuda técnica. Construyo bases sólidas para que tu producto crezca sin fricción. React, Next.js y ecosistemas modernos.
                </p>
              </div>
            </div>

            {/* Service 2: Product Design */}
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
              <div className="relative flex h-full flex-col justify-start overflow-hidden rounded-xl border-[0.75px] border-white/10 bg-slate-950/50 p-6 shadow-sm">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-400/20 to-indigo-500/20 flex items-center justify-center mb-6 transition-all duration-300">
                  <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Diseño de Producto</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Interfaces que tus usuarios amarán. Transformo requerimientos complejos en flujos intuitivos y experiencias memorables (UI/.UX).
                </p>
              </div>
            </div>

            {/* Service 3: Technical Consulting */}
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
              <div className="relative flex h-full flex-col justify-start overflow-hidden rounded-xl border-[0.75px] border-white/10 bg-slate-950/50 p-6 shadow-sm">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-400/20 to-purple-500/20 flex items-center justify-center mb-6 transition-all duration-300">
                  <svg className="w-7 h-7 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Consultoría Técnica</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Decisiones estratégicas para tu stack tecnológico. Te ayudo a elegir las herramientas correctas y a evitar errores costosos.
                </p>
              </div>
            </div>
          </div>
        </SectionTransition>
      </section>

      {/* CTA Section - 15% del impacto */}
      <section id="contact" className="relative py-20 overflow-hidden">
        {/* Background CTA - Subtle */}
        <SectionBackground
          src="/images/backgrounds/contact-bg.png"
          alt="Contact background decoration"
          overlayOpacity={0.4}
          blur
        />

        <SectionTransition delay={0.2} className="section-container relative z-10">
          <div className="relative rounded-[2rem] border border-white/10 p-2">
            <GlowingEffect
              spread={60}
              glow={true}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={3}
              variant="cyan"
            />
            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/80 p-8 md:p-12 text-center">
              {/* Decorative gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-blue-500/10" />

              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  ¿Sientes que es el momento?
                </h2>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-8">
                  Tu idea merece ser construida con la misma pasión con la que tú la imaginas. Empecemos hoy mismo.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <LinkButton href="#contact" variant="solid" size="lg">
                    Agendar una llamada
                    <svg
                      className="ml-2 w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </LinkButton>

                  <LinkButton href="#about" variant="glow" size="lg">
                    Conoce más sobre mí
                  </LinkButton>
                </div>
              </div>

              {/* Decorative orbs */}
              <div className="absolute -top-20 -left-20 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl" />
            </div>
          </div>
        </SectionTransition>
      </section>
    </>
  )
}
