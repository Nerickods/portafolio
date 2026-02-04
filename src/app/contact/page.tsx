import { GlassCard, GlassButton, LinkButton, SectionBackground, SectionTransition } from '@/shared/components'

export const metadata = {
    title: 'Contacto | Erick Segoviano',
    description: 'Agenda una llamada o envíame un mensaje. Hablemos sobre tu próximo proyecto.',
}

export default function ContactPage() {
    return (
        <div className="relative min-h-screen py-20">
            {/* Background */}
            <SectionBackground
                src="/images/backgrounds/contact-bg.png"
                alt="Contact page global connection"
                priority
                overlayOpacity={0.4}
            />

            <div className="relative z-10">
                {/* Header */}
                <SectionTransition delay={0.1} className="section-container text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Empecemos algo <span className="gradient-text">extraordinario</span>
                    </h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                        ¿Tienes una visión? Yo tengo la estrategia técnica.
                        Hablemos de cómo convertir esa idea en tu próxima gran victoria.
                    </p>
                </SectionTransition>

                {/* Contact Options */}
                <SectionTransition delay={0.2} className="section-container relative z-10">
                    <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
                        {/* Calendly Card */}
                        <GlassCard className="text-center" variant="premium">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 flex items-center justify-center mx-auto mb-6">
                                <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>

                            <h2 className="text-2xl font-bold text-white mb-3">
                                Sesión de Estrategia Gratuita
                            </h2>
                            <p className="text-slate-400 mb-6">
                                30 minutos para diseccionar tu problema y validar si somos el fit correcto.
                                Sin ventas agresivas, solo valor técnico.
                            </p>

                            {/* Calendly button - replace with actual link */}
                            <LinkButton
                                href="https://calendly.com"
                                variant="solid"
                                external
                            >
                                Ver disponibilidad
                                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                            </LinkButton>

                            <p className="text-sm text-slate-500 mt-4">
                                Respuesta inmediata • Gratis
                            </p>
                        </GlassCard>

                        {/* Direct contact */}
                        <GlassCard className="text-center" variant="premium">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-400/20 to-indigo-500/20 flex items-center justify-center mx-auto mb-6">
                                <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                </svg>
                            </div>

                            <h2 className="text-2xl font-bold text-white mb-3">
                                Redes Sociales
                            </h2>
                            <p className="text-slate-400 mb-6">
                                También puedes encontrarme en redes.
                                Sígueme para ver mi trabajo y novedades.
                            </p>

                            <div className="flex justify-center gap-4">
                                <a
                                    href="https://linkedin.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-12 h-12 rounded-xl glass-btn flex items-center justify-center hover:shadow-glow-cyan transition-all"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                    </svg>
                                </a>

                                <a
                                    href="https://github.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-12 h-12 rounded-xl glass-btn flex items-center justify-center hover:shadow-glow-cyan transition-all"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                    </svg>
                                </a>

                                <a
                                    href="https://twitter.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-12 h-12 rounded-xl glass-btn flex items-center justify-center hover:shadow-glow-cyan transition-all"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                    </svg>
                                </a>
                            </div>

                            <p className="text-sm text-slate-500 mt-6">
                                Respondo en menos de 24h
                            </p>
                        </GlassCard>
                    </div>
                </SectionTransition>

                {/* FAQ */}
                <SectionTransition delay={0.3} className="section-container py-20">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-2xl font-bold text-white text-center mb-12">
                            Preguntas Frecuentes
                        </h2>

                        <div className="space-y-4">
                            <GlassCard>
                                <h3 className="text-lg font-semibold text-white mb-2">
                                    ¿Cuánto cuesta un proyecto?
                                </h3>
                                <p className="text-slate-400">
                                    Cada proyecto es único. Después de entender tus necesidades,
                                    te proporciono un presupuesto detallado sin compromiso.
                                </p>
                            </GlassCard>

                            <GlassCard>
                                <h3 className="text-lg font-semibold text-white mb-2">
                                    ¿Cuánto tiempo toma un proyecto?
                                </h3>
                                <p className="text-slate-400">
                                    Depende de la complejidad. Una landing page puede tomar 2-4 semanas,
                                    mientras que una aplicación web completa puede tomar 2-3 meses.
                                </p>
                            </GlassCard>

                            <GlassCard>
                                <h3 className="text-lg font-semibold text-white mb-2">
                                    ¿Trabajas con clientes remotos?
                                </h3>
                                <p className="text-slate-400">
                                    ¡Absolutamente! Trabajo con clientes de todo el mundo.
                                    Las videollamadas y herramientas de colaboración hacen que
                                    la distancia no sea un problema.
                                </p>
                            </GlassCard>

                            <GlassCard>
                                <h3 className="text-lg font-semibold text-white mb-2">
                                    ¿Qué incluye el mantenimiento?
                                </h3>
                                <p className="text-slate-400">
                                    Ofrezco planes de mantenimiento que incluyen actualizaciones,
                                    corrección de bugs, y soporte técnico continuo.
                                </p>
                            </GlassCard>
                        </div>
                    </div>
                </SectionTransition>
            </div>
        </div>
    )
}
