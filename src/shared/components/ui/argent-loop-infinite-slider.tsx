'use client'

import * as React from "react";
import { cn } from "@/shared/lib/glass";

interface ProcessPhase {
    title: string;
    subtitle: string;
    image: string;
    phase: string;
    description: string;
    icon: string;
}

const PROCESS_DATA: ProcessPhase[] = [
    {
        title: "Sincronización Total",
        subtitle: "Discovery Call",
        image: "/images/process/phase1-match.png",
        phase: "Fase 01",
        description: "No empezamos con código, empezamos con visión. Una sesión profunda para alinear objetivos, entender tu 'por qué' y asegurar que somos el tech-partner que necesitas.",
        icon: "🤝"
    },
    {
        title: "Blueprint Estratégico",
        subtitle: "Arquitectura",
        image: "/images/process/phase2-strategy.png",
        phase: "Fase 02",
        description: "Antes de poner un ladrillo, diseñamos el plano. Definimos stack tecnológico, modelo de datos y roadmap para blindar el proyecto contra deuda técnica.",
        icon: "🗺️"
    },
    {
        title: "Validación Visual",
        subtitle: "MVP Design",
        image: "/images/process/phase3-design.png",
        phase: "Fase 03",
        description: "Transformamos abstractos en tangibles. Prototipos interactivos y diseño 'Liquid Glass' para validar la experiencia de usuario antes de escribir una sola línea de código.",
        icon: "🎨"
    },
    {
        title: "Ingeniería de Precisión",
        subtitle: "Desarrollo",
        image: "/images/process/phase4-dev.png",
        phase: "Fase 04",
        description: "Construcción modular con Next.js 16. Código limpio, tipado estricto y optimizado para velocidad. Calidad industrial, no de agencia promedio.",
        icon: "⚡"
    },
    {
        title: "Despegue Global",
        subtitle: "Lanzamiento",
        image: "/images/process/phase5-launch.png",
        phase: "Fase 05",
        description: "Entrega llave en mano. Configuración de producción, analíticas, SEO técnico y optimización de performance. Tu idea, viva y escalando.",
        icon: "🚀"
    },
    {
        title: "Evolución Continua",
        subtitle: "Growth Partner",
        image: "/images/process/phase1-match.png", // Reusing an image or ideally a new one if available, using phase 1 for now as fallback or circular reference
        phase: "Fase 06",
        description: "El lanzamiento es solo el comienzo. Monitoreo proactivo y estrategia de iteración para que tu producto crezca junto con tu negocio.",
        icon: "🔄"
    },
];

const CONFIG = {
    SCROLL_SPEED: 0.5, // Slower for grander feel
    LERP_FACTOR: 0.08,
    BUFFER_SIZE: 3, // Smaller buffer needed for full screen
    MAX_VELOCITY: 100,
    SNAP_DURATION: 700,
};

// Utility functions
const lerp = (start: number, end: number, factor: number) =>
    start + (end - start) * factor;

const getProcessData = (index: number) => {
    const i =
        ((Math.abs(index) % PROCESS_DATA.length) + PROCESS_DATA.length) %
        PROCESS_DATA.length;
    return PROCESS_DATA[i];
};

export function E2EWorkflowSlider() {
    const [visibleRange, setVisibleRange] = React.useState({
        min: -CONFIG.BUFFER_SIZE,
        max: CONFIG.BUFFER_SIZE,
    });

    const containerRef = React.useRef<HTMLDivElement>(null);
    const state = React.useRef({
        currentY: 0,
        targetY: 0,
        isDragging: false,
        isSnapping: false,
        snapStart: { time: 0, y: 0, target: 0 },
        lastScrollTime: Date.now(),
        dragStart: { y: 0, scrollY: 0 },
        projectHeight: 0,
    });

    const backgroundsRef = React.useRef<Map<number, HTMLDivElement>>(new Map());
    const contentRef = React.useRef<Map<number, HTMLDivElement>>(new Map());
    const requestRef = React.useRef<number | undefined>(undefined);
    const renderedRange = React.useRef({ min: -CONFIG.BUFFER_SIZE, max: CONFIG.BUFFER_SIZE });

    const updateSnap = () => {
        const s = state.current;
        const progress = Math.min(
            (Date.now() - s.snapStart.time) / CONFIG.SNAP_DURATION,
            1
        );
        // Smooth ease out quart
        const eased = 1 - Math.pow(1 - progress, 4);
        s.targetY =
            s.snapStart.y + (s.snapStart.target - s.snapStart.y) * eased;
        if (progress >= 1) s.isSnapping = false;
    };

    const snapToProject = () => {
        const s = state.current;
        const current = Math.round(-s.targetY / s.projectHeight);
        const target = -current * s.projectHeight;
        s.isSnapping = true;
        s.snapStart = {
            time: Date.now(),
            y: s.targetY,
            target: target,
        };
    };

    const updatePositions = () => {
        const s = state.current;
        if (s.projectHeight === 0) return;

        // Center point in scroll space (relative to currentY)
        // We want the item at index 'i' to be visible when currentY ~= -i * height

        backgroundsRef.current.forEach((el, index) => {
            // Calculate distance from center of view
            const itemY = index * s.projectHeight + s.currentY;

            // Opacity logic: 1 when centered (itemY=0), 0 when fully out of view (itemY = +/- height)
            const progress = itemY / s.projectHeight; // -1 to 1 is visible range

            let opacity = 1 - Math.abs(progress);
            opacity = Math.max(0, Math.min(1, opacity));

            // Add a bit of scale effect
            const scale = 1 + Math.abs(progress) * 0.2; // Zoom out as it leaves

            el.style.opacity = opacity.toString();
            el.style.transform = `scale(${scale})`;
            // Removed dynamic z-index to prevent covering content
        });

        contentRef.current.forEach((el, index) => {
            const itemY = index * s.projectHeight + s.currentY;
            // Parallax the text slightly faster than background
            el.style.transform = `translateY(${itemY * 0.5}px)`;

            const progress = itemY / s.projectHeight;
            let opacity = 1 - Math.abs(progress * 2); // Fade out faster
            opacity = Math.max(0, Math.min(1, opacity));
            el.style.opacity = opacity.toString();

            // Pointer events only for active
            el.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';

            // Blur effect
            const blur = Math.abs(progress) * 10;
            el.style.filter = `blur(${blur}px)`;
        });
    };

    const animate = () => {
        const s = state.current;
        const now = Date.now();

        if (!s.isSnapping && !s.isDragging && now - s.lastScrollTime > 100) {
            if (s.projectHeight > 0) {
                const snapPoint = -Math.round(-s.targetY / s.projectHeight) * s.projectHeight;
                if (Math.abs(s.targetY - snapPoint) > 1) snapToProject();
            }
        }

        if (s.isSnapping) updateSnap();
        if (!s.isDragging) {
            s.currentY += (s.targetY - s.currentY) * CONFIG.LERP_FACTOR;
        }

        updatePositions();
    };

    const animationLoop = React.useCallback(() => {
        animate();

        const s = state.current;
        if (s.projectHeight > 0) {
            const currentIndex = Math.round(-s.targetY / s.projectHeight);
            const min = currentIndex - CONFIG.BUFFER_SIZE;
            const max = currentIndex + CONFIG.BUFFER_SIZE;

            if (min !== renderedRange.current.min || max !== renderedRange.current.max) {
                renderedRange.current = { min, max };
                setVisibleRange({ min, max });
            }
        }

        requestRef.current = requestAnimationFrame(animationLoop);
    }, []);

    React.useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        state.current.projectHeight = container.clientHeight;

        const onWheel = (e: WheelEvent) => {
            e.preventDefault();
            const s = state.current;
            s.isSnapping = false;
            s.lastScrollTime = Date.now();
            const delta = Math.max(
                Math.min(e.deltaY * CONFIG.SCROLL_SPEED, CONFIG.MAX_VELOCITY),
                -CONFIG.MAX_VELOCITY
            );
            s.targetY -= delta;
        };

        const onTouchStart = (e: TouchEvent) => {
            const s = state.current;
            s.isDragging = true;
            s.isSnapping = false;
            s.dragStart = { y: e.touches[0].clientY, scrollY: s.targetY };
            s.lastScrollTime = Date.now();
        }

        const onTouchMove = (e: TouchEvent) => {
            const s = state.current;
            if (!s.isDragging) return;
            if (e.cancelable) e.preventDefault();
            s.targetY =
                s.dragStart.scrollY +
                (e.touches[0].clientY - s.dragStart.y) * 1.5;
            s.lastScrollTime = Date.now();
        }

        const onTouchEnd = () => {
            state.current.isDragging = false;
        }

        const onResize = () => {
            if (containerRef.current) {
                state.current.projectHeight = containerRef.current.clientHeight;
            }
        }

        container.addEventListener("wheel", onWheel, { passive: false });
        container.addEventListener("touchstart", onTouchStart, { passive: false });
        container.addEventListener("touchmove", onTouchMove, { passive: false });
        container.addEventListener("touchend", onTouchEnd);

        window.addEventListener("resize", onResize);
        onResize();
        requestRef.current = requestAnimationFrame(animationLoop);

        return () => {
            container.removeEventListener("wheel", onWheel);
            container.removeEventListener("touchstart", onTouchStart);
            container.removeEventListener("touchmove", onTouchMove);
            container.removeEventListener("touchend", onTouchEnd);
            window.removeEventListener("resize", onResize);
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [animationLoop]);

    const indices = [];
    for (let i = visibleRange.min; i <= visibleRange.max; i++) {
        indices.push(i);
    }

    return (
        <div ref={containerRef} className="relative w-full h-[600px] md:h-[800px] overflow-hidden bg-slate-950 group cursor-grab active:cursor-grabbing rounded-3xl border border-white/5 shadow-2xl">

            {/* Background Layer */}
            <div className="absolute inset-0 w-full h-full pointer-events-none">
                {indices.map((i) => {
                    const data = getProcessData(i);
                    return (
                        <div
                            key={i}
                            ref={(el) => {
                                if (el) backgroundsRef.current.set(i, el);
                                else backgroundsRef.current.delete(i);
                            }}
                            className="absolute inset-0 w-full h-full will-change-transform opacity-0"
                        >
                            {/* Image with overlay */}
                            <img
                                src={data.image}
                                alt={data.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-slate-950/30" />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
                        </div>
                    );
                })}
            </div>

            {/* Content Layer */}
            <div className="absolute inset-0 w-full h-full pointer-events-none flex items-center justify-center z-10">
                {indices.map((i) => {
                    const data = getProcessData(i);
                    return (
                        <div
                            key={i}
                            ref={(el) => {
                                if (el) contentRef.current.set(i, el);
                                else contentRef.current.delete(i);
                            }}
                            className="absolute inset-x-0 px-4 text-center will-change-transform opacity-0 max-w-4xl mx-auto drop-shadow-2xl"
                        >
                            {/* Custom visual elements for process */}
                            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-md">
                                <span className="text-2xl">{data.icon}</span>
                                <span className="text-cyan-300 font-mono tracking-wider text-sm uppercase">{data.phase}</span>
                            </div>

                            <h2 className="text-4xl md:text-6xl font-bold text-white mb-2 leading-tight">
                                {data.title}
                            </h2>

                            <h3 className="text-xl md:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 font-medium mb-6">
                                {data.subtitle}
                            </h3>

                            <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
                                {data.description}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* Progress Indicators */}
            <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20">
                {PROCESS_DATA.map((_, idx) => (
                    <div key={idx} className="w-1.5 h-1.5 rounded-full bg-white/20" />
                ))}
            </div>

            {/* Swipe Hint */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 text-xs uppercase tracking-widest animate-pulse pointer-events-none z-20">
                Scroll to Explore
            </div>
        </div>
    );
}
