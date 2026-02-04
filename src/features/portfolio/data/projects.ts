import type { Project } from '../types'

/**
 * 📋 Proyectos del Portafolio
 * Aquí se definen todos los case studies
 */

export const projects: Project[] = [
    {
        slug: 'mma-academy-landing',
        title: 'MMA Academy Landing',
        emoji: '🥊',

        shortDescription: 'Transformando visitantes curiosos en estudiantes inscritos mediante una experiencia web de alto impacto.',
        fullDescription: 'La academia enfrentaba un problema crítico: excelente enseñanza, pero presencia digital invisible. En un mercado saturado, ser el mejor no basta si nadie te encuentra. Diseñé una plataforma que no solo informa, sino que convence. Estructurada psicológicamente para guiar al usuario desde la curiosidad hasta la reserva de su primera clase.',

        category: 'Landing Page',
        technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Framer Motion'],

        // Imágenes (se agregarán después)
        images: [],

        // Caso de estudio
        problem: 'La academia necesitaba una presencia digital profesional para competir con otras academias en la zona. Su sitio anterior era básico y no convertía visitantes en estudiantes inscritos.',

        process: [
            'Investigación de competencia y análisis de USP de la academia',
            'Diseño de wireframes y prototipo en Figma',
            'Desarrollo con Next.js y sistema de diseño personalizado',
            'Implementación de formularios de reserva con Supabase',
            'Optimización de performance y SEO',
        ],

        solution: 'Una landing page moderna con diseño Liquid Glass, animaciones que transmiten dinamismo, y un flujo de conversión optimizado que guía al visitante desde conocer la academia hasta agendar su clase de prueba.',

        resultHighlight: 'Landing page de alto impacto',
        results: [
            {
                metric: 'Diseño',
                value: 'UI/UX Premium',
                description: 'Interfaz moderna con efectos glassmorphism',
            },
            {
                metric: 'Performance',
                value: '95+',
                description: 'Lighthouse score en todas las métricas',
            },
            {
                metric: 'Responsive',
                value: '100%',
                description: 'Optimizado para todos los dispositivos',
            },
        ],

        // Meta
        client: 'Academia MMA',
        date: '2024',
        duration: '4 semanas',
        role: 'Diseño UI/UX + Desarrollo Frontend',

        // Links (se agregarán cuando esté en producción)
        liveUrl: undefined,
        githubUrl: undefined,
    },
]

// Helper para obtener un proyecto por slug
export function getProjectBySlug(slug: string): Project | undefined {
    return projects.find(project => project.slug === slug)
}

// Helper para obtener todos los slugs (para generateStaticParams)
export function getAllProjectSlugs(): string[] {
    return projects.map(project => project.slug)
}
