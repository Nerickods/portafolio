/**
 * 📦 Portfolio Types
 */

export interface Project {
    // Identificación
    slug: string
    title: string
    emoji?: string

    // Descripción
    shortDescription: string
    fullDescription: string

    // Categorización
    category: ProjectCategory
    technologies: string[]

    // Imágenes
    thumbnail?: string
    images: ProjectImage[]

    // Caso de estudio
    problem: string
    process: string[]
    solution: string

    // Resultados
    resultHighlight?: string
    results?: ProjectResult[]

    // Meta
    client?: string
    date: string
    duration?: string
    role: string

    // Links
    liveUrl?: string
    githubUrl?: string
}

export interface ProjectImage {
    src: string
    alt: string
    caption?: string
}

export interface ProjectResult {
    metric: string
    value: string
    description?: string
}

export type ProjectCategory =
    | 'Landing Page'
    | 'Web App'
    | 'E-Commerce'
    | 'Dashboard'
    | 'Mobile App'
    | 'Design System'
    | 'Branding'

// Para el About
export interface Skill {
    name: string
    category: 'development' | 'design' | 'tools'
    level?: 'beginner' | 'intermediate' | 'advanced' | 'expert'
}

export interface TimelineItem {
    year: string
    title: string
    company?: string
    description: string
    type: 'work' | 'education' | 'achievement'
}

// Para el contacto
export interface ContactFormData {
    name: string
    email: string
    message: string
    projectType?: string
    budget?: string
}
