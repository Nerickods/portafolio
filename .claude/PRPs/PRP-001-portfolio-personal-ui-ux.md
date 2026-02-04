# PRP-001: Portafolio Personal UI/UX de Alto Impacto

> **Estado**: ✅ APROBADO
> **Fecha**: 2026-02-03
> **Proyecto**: perfil
> **Design System**: Liquid Glass (Paleta Azul Oscuro)

---

## 👤 Información Personalizada

| Campo | Valor |
|-------|-------|
| **Nombre** | Erick Segoviano |
| **Título** | Desarrollador de Software a Medida |
| **Propuesta de Valor** | "Creo experiencias digitales que transforman ideas en soluciones funcionales" |
| **Skills** | Desarrollo de Soluciones • Frontend • UI/UX |
| **Proyecto Destacado** | Landing page de Academia MMA |
| **Contacto** | Calendly (sin formulario) |
| **Paleta** | Azules oscuros (cyan/blue/slate) |
| **Modos** | Light + Dark mode |
| **Foto** | Pendiente (se añadirá después) |

### Bio Generada
> *"Soy Erick Segoviano, desarrollador especializado en crear software a medida que resuelve problemas reales. Combino experiencia en desarrollo frontend con sensibilidad por el diseño UI/UX para entregar productos digitales que no solo funcionan, sino que cautivan. Mi enfoque: código limpio, interfaces intuitivas, resultados tangibles."*

---

## Objetivo

Crear un portafolio personal de alto impacto visual que demuestre excelencia en desarrollo y diseño UI/UX, enfocado en el **20% de elementos que generan el 80% de conversiones** (contactos de clientes potenciales).

## Por Qué

| Problema | Solución |
|----------|----------|
| Clientes no pueden evaluar habilidades de diseño sin ver pruebas tangibles | Portafolio visual que muestra proceso + resultados |
| Portafolios genéricos no destacan entre la competencia | Diseño Liquid Glass diferenciador + animaciones fluidas |
| Visitantes abandonan sin contactar | CTAs estratégicos y flujo optimizado para conversión |

**Valor de negocio**: Aumentar contactos de clientes potenciales, establecer credibilidad profesional, y demostrar dominio técnico de UI/UX moderno.

## Qué

### Criterios de Éxito
- [ ] Hero Section impacta en < 3 segundos con propuesta de valor clara
- [ ] Case Studies muestran proceso completo (problema → solución → resultados)
- [ ] CTAs visibles y funcionales en cada sección crítica
- [ ] Tiempo de carga < 2 segundos (Lighthouse Performance > 90)
- [ ] Diseño Liquid Glass aplicado consistentemente
- [ ] Full responsive (mobile-first)
- [ ] Formulario de contacto funcional

### Comportamiento Esperado (Happy Path)
1. Visitante llega a Hero → ve propuesta de valor + CTA
2. Scroll revela highlights/logros rápidos
3. Navegación a Case Studies muestra 3-5 proyectos curados
4. Cada case study tiene: problema, proceso, solución, resultados
5. About section humaniza + genera confianza
6. Contacto fácil desde cualquier punto del sitio

---

## Contexto

### El 20% que Produce el 80% (Principio de Pareto)

Basado en investigación de portafolios de alta conversión:

| Sección | Impacto en Conversión | Prioridad |
|---------|----------------------|-----------|
| **Hero Section** | 40% (primera impresión crítica) | 🔴 CRÍTICO |
| **Case Studies** | 35% (prueba de habilidades) | 🔴 CRÍTICO |
| **CTA/Contacto** | 15% (acción final) | 🟡 ALTO |
| **About** | 10% (confianza humana) | 🟢 MEDIO |

### Estructura de Portafolio Comercial Exitoso

```
📱 ABOVE THE FOLD (Lo primero que se ve)
├── Navbar Glassmorphism (logo + nav + CTA)
├── Hero Section
│   ├── Headline: Quién eres + Qué haces
│   ├── Subheadline: Propuesta de valor única
│   ├── CTA Primario: "Ver mi trabajo" / "Contactar"
│   └── Visual: Imagen profesional o mockup destacado
│
├── Social Proof Bar (opcional)
│   └── Logos de clientes / métricas clave
│
📜 MAIN CONTENT
├── Highlights/Logros (quick wins)
│   └── 3-4 métricas o logros destacados
│
├── Case Studies Grid (3-5 proyectos curados)
│   └── Cards con:
│       ├── Thumbnail visual impactante
│       ├── Título del proyecto
│       ├── Categoría/tipo
│       └── Resultado clave (métrica)
│
├── Case Study Individual (página detalle)
│   ├── Header: Título + Cliente + Rol + Fecha
│   ├── Problema: El desafío del cliente
│   ├── Proceso: Tu metodología (research → design → iterate)
│   ├── Solución: Diseño final con mockups
│   ├── Resultados: Métricas de impacto
│   └── Próximo case study CTA
│
├── About Section
│   ├── Foto profesional
│   ├── Bio personal + storytelling
│   ├── Skills/herramientas
│   └── Descarga CV (opcional)
│
└── Contact Section
    ├── CTA fuerte: "Trabajemos juntos"
    ├── Formulario simple (nombre, email, mensaje)
    └── Links sociales (LinkedIn, Dribbble, etc.)
```

### Elementos Clave por Section

#### 1. Hero Section (40% del impacto)
- **Must-have**: 
  - Headline claro (máx 8 palabras)
  - Subheadline con propuesta de valor
  - CTA primario visible
  - Visual llamativo (foto profesional o mockup)
- **Liquid Glass**: Navbar flotante con blur, cards con gradientes

#### 2. Case Studies (35% del impacto)
- **Must-have**:
  - 3-5 proyectos (calidad > cantidad)
  - Estructura: Problema → Proceso → Solución → Resultados
  - Imágenes de alta calidad (80% del espacio visual)
  - Métricas cuantificables cuando sea posible
- **Liquid Glass**: Cards con hover effects, transiciones fluidas

#### 3. CTA/Contacto (15% del impacto)
- **Must-have**:
  - Formulario simple (3 campos max)
  - CTA visible sin scroll en secciones clave
  - Múltiples puntos de contacto
- **Liquid Glass**: Botones con glow, inputs con blur

#### 4. About (10% del impacto)
- **Must-have**:
  - Foto profesional
  - Storytelling personal
  - Credenciales/experiencia
- **Liquid Glass**: Card de perfil con aurora effect

### Design System: Liquid Glass

Referencia: `.claude/design-systems/liquid-glass/liquid-glass.md`

**Ingredientes clave a usar:**
- `backdrop-blur-lg` / `backdrop-blur-xl` para paneles
- `bg-white/10` a `bg-white/20` para fondos
- `border border-white/20` para bordes sutiles
- `shadow-xl` / `shadow-2xl` para profundidad
- Gradientes púrpura/pink/cyan para acentos
- Animaciones de hover con `transition-all duration-300`

**Fondo recomendado (Paleta Azul Oscuro):**
```html
<div class="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
  <!-- Orbes decorativos con blur -->
  <div class="fixed top-20 left-20 w-72 h-72 bg-blue-500 rounded-full blur-[128px] opacity-30" />
  <div class="fixed top-40 right-40 w-96 h-96 bg-cyan-500 rounded-full blur-[128px] opacity-20" />
  <div class="fixed bottom-20 left-1/2 w-80 h-80 bg-blue-400 rounded-full blur-[128px] opacity-25" />
</div>
```

### Arquitectura Propuesta (Feature-First)

```
src/
├── app/
│   ├── page.tsx              # Landing (Hero + Highlights + CTA)
│   ├── layout.tsx            # Layout con navbar glassmorphism
│   ├── work/
│   │   ├── page.tsx          # Grid de case studies
│   │   └── [slug]/
│   │       └── page.tsx      # Case study individual
│   ├── about/
│   │   └── page.tsx          # About page
│   └── contact/
│       └── page.tsx          # Contact form
│
├── features/
│   ├── portfolio/
│   │   ├── components/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── HighlightsBar.tsx
│   │   │   ├── CaseStudyCard.tsx
│   │   │   ├── CaseStudyDetail.tsx
│   │   │   └── ProjectGallery.tsx
│   │   ├── types/
│   │   │   └── index.ts      # Project, CaseStudy types
│   │   └── data/
│   │       └── projects.ts   # Datos de proyectos (JSON-like)
│   │
│   ├── contact/
│   │   ├── components/
│   │   │   ├── ContactForm.tsx
│   │   │   └── SocialLinks.tsx
│   │   └── services/
│   │       └── contactService.ts
│   │
│   └── about/
│       └── components/
│           ├── AboutHero.tsx
│           ├── SkillsGrid.tsx
│           └── Timeline.tsx
│
└── shared/
    ├── components/
    │   ├── Navbar.tsx
    │   ├── Footer.tsx
    │   ├── GlassCard.tsx
    │   ├── GlassButton.tsx
    │   └── AnimatedBackground.tsx
    └── lib/
        └── glass.ts          # Utilidades Liquid Glass
```

---

## Blueprint (Assembly Line)

> IMPORTANTE: Solo definir FASES. Las subtareas se generan al entrar a cada fase
> siguiendo el bucle agéntico (mapear contexto → generar subtareas → ejecutar)

### Fase 1: Fundamentos + Design System
**Objetivo**: Establecer la base visual con componentes Liquid Glass reutilizables
**Validación**: 
- Componentes `GlassCard`, `GlassButton`, `Navbar`, `AnimatedBackground` funcionando
- Fondo con gradientes y orbes decorativos renderizando
- `npm run typecheck` pasa

### Fase 2: Hero Section + Landing Base
**Objetivo**: Primera impresión perfecta que captura atención en < 3 segundos
**Validación**:
- Hero con headline, subheadline, CTA y visual
- Navegación funcional
- Responsive en mobile y desktop
- Screenshot confirma impacto visual

### Fase 3: Case Studies Grid + Detail Pages
**Objetivo**: Mostrar proyectos curados con estructura problema → proceso → solución → resultados
**Validación**:
- Grid de 3-5 case studies con cards Liquid Glass
- Página de detalle con secciones completas
- Navegación entre case studies
- Imágenes placeholder o mockups integrados

### Fase 4: About + Contact
**Objetivo**: Generar confianza humana y facilitar contacto
**Validación**:
- About page con foto, bio, skills
- Formulario de contacto funcional
- CTAs visibles en múltiples puntos
- Links sociales configurados

### Fase 5: Polish + Optimización
**Objetivo**: Pulir animaciones, performance y SEO
**Validación**:
- Lighthouse Performance > 90
- Animaciones suaves sin jank
- Meta tags SEO configurados
- Favicon y Open Graph images

### Fase 6: Validación Final
**Objetivo**: Sistema funcionando end-to-end
**Validación**:
- [ ] `npm run typecheck` pasa
- [ ] `npm run build` exitoso
- [ ] Screenshot confirma UI en mobile y desktop
- [ ] Formulario de contacto envía correctamente
- [ ] Todos los criterios de éxito cumplidos

---

## 🧠 Aprendizajes (Self-Annealing / Neural Network)

> Esta sección CRECE con cada error encontrado durante la implementación.
> El conocimiento persiste para futuros PRPs. El mismo error NUNCA ocurre dos veces.

*(Se actualizará durante la implementación)*

---

## Gotchas

> Cosas críticas a tener en cuenta ANTES de implementar

- [ ] **Backdrop-filter en Safari**: Requiere `-webkit-backdrop-filter`
- [ ] **Imágenes grandes**: Optimizar a WebP, max 80KB para Lighthouse
- [ ] **Formulario de contacto**: Necesita backend (API route o servicio externo)
- [ ] **Datos de proyectos**: Definir estructura JSON antes de construir componentes
- [ ] **Responsive blur**: Usar `backdrop-blur-md` en mobile para mejor performance

## Anti-Patrones

- NO crear componentes no reutilizables
- NO ignorar errores de TypeScript
- NO hardcodear colores (usar design tokens de Liquid Glass)
- NO omitir alt text en imágenes
- NO usar more more than 5 case studies (calidad > cantidad)

---

*PRP aprobado. Procediendo con la implementación siguiendo el bucle agéntico.*
