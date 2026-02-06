/**
 * 🎨 Portfolio Feature Exports
 */

// Components
export { ExperienceHero } from './components/ExperienceHero'
export { HeroSection } from './components/HeroSection'
export { HighlightsBar } from './components/HighlightsBar'
export { VisionSection } from './components/VisionSection'
export { AboutSection } from './components/AboutSection'
export { CaseStudyCard, CaseStudiesGrid } from './components/CaseStudyCard'

// Data
export { projects, getProjectBySlug, getAllProjectSlugs } from './data/projects'

// Types
export type {
    Project,
    ProjectImage,
    ProjectResult,
    ProjectCategory,
    Skill,
    TimelineItem,
    ContactFormData,
} from './types'
