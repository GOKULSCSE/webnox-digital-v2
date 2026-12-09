"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Pizza04Icon,
  CommandFreeIcons,
  GlobalSearchIcon,
  AiCloudIcon,
  SmartPhone01Icon,
  CheckmarkCircle01Icon,
  DashboardSquare01Icon,
  MagicWandIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cpu,
  Sparkles,
  Bot,
  Brain,
  Network,
  TrendingUp,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { openAssessmentForm } from "@/lib/popupForms";
import { LiquidButton } from "@/components/ui/button";

export interface FeatureItem {
  id: string;
  label: string;
  category?: string;
  icon?: any;
  lucideIcon?: React.ReactNode;
  image: string;
  description: string;
  capabilities?: string[];
  ctaText?: string;
  ctaLink?: string;
}

// 6 Webnox Services matching "Our Range of AI Application Development Services"
export const WEBNOX_SERVICES_FEATURES: FeatureItem[] = [
  {
    id: "custom-ai",
    label: "Custom AI Application Development",
    category: "Full-Stack AI Software",
    lucideIcon: <Cpu className="w-4 h-4" />,
    image: "/images/services/custom-llm.webp",
    description:
      "Build custom AI applications with business specific features, user interfaces, backend services and data connections. We develop internal tools, customer-facing platforms and AI-enabled software products based on your functional and technical requirements.",
    ctaText: "Talk to Our AI Experts",
    ctaLink: "#contact",
  },
  {
    id: "generative-ai",
    label: "Generative AI Application Development",
    category: "Multimodal & Synthesis",
    lucideIcon: <Sparkles className="w-4 h-4" />,
    image: "/images/services/generative-ai.webp",
    description:
      "Develop generative AI applications for document analysis, content generation, summarisation and conversational experiences. We connect suitable language or multimodal models with relevant data, output validation and application-level access controls.",
    ctaText: "Talk to Our AI Experts",
    ctaLink: "#contact",
  },
  {
    id: "ai-agents",
    label: "AI Agent Development and Workflow Automation",
    category: "Autonomous Systems",
    lucideIcon: <Bot className="w-4 h-4" />,
    image: "/images/services/ai-agent-workflows.webp",
    description:
      "Develop AI agents that retrieve information, use approved tools and perform defined multi-step tasks. We implement workflow orchestration, permission controls and human approval points to help manage automated business operations.",
    ctaText: "Talk to Our AI Experts",
    ctaLink: "#contact",
  },
  {
    id: "llm-apps",
    label: "LLM Application Development",
    category: "RAG & Language Models",
    lucideIcon: <Brain className="w-4 h-4" />,
    image: "/images/services/rag-development.webp",
    description:
      "Integrate large language models into applications for question answering, information extraction and structured outputs. Where appropriate, we use retrieval-augmented generation (RAG) to connect responses with relevant business documents and knowledge sources.",
    ctaText: "Talk to Our AI Experts",
    ctaLink: "#contact",
  },
  {
    id: "integration-services",
    label: "AI Application Integration Services",
    category: "APIs & Ecosystems",
    lucideIcon: <Network className="w-4 h-4" />,
    image: "/images/services/integration.webp",
    description:
      "Add AI capabilities to existing web applications, SaaS products and enterprise systems through APIs and data connectors. Integration planning covers authentication, data permissions, system compatibility, error handling and operational requirements.",
    ctaText: "Talk to Our AI Experts",
    ctaLink: "#contact",
  },
  {
    id: "analytics-decision",
    label: "AI-Powered Analytics and Decision Support",
    category: "Predictive Intelligence",
    lucideIcon: <TrendingUp className="w-4 h-4" />,
    image: "/images/services/analytics.webp",
    description:
      "Develop applications that analyse business data, identify patterns and present useful insights. Depending on the use case, solutions can include forecasting, recommendation systems and natural-language analytics supported by defined evaluation criteria.",
    ctaText: "Talk to Our AI Experts",
    ctaLink: "#contact",
  },
];

// Default General Features from Template with reliable Unsplash stock photos
export const DEFAULT_FEATURES: FeatureItem[] = [
  {
    id: "sustainable",
    label: "Sustainable Sourcing",
    icon: Pizza04Icon,
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200",
    description: "Ethically sourced ingredients from local farmers.",
  },
  {
    id: "community",
    label: "Community Focused",
    icon: CommandFreeIcons,
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200",
    description: "Building stronger bonds through shared experiences.",
  },
  {
    id: "global",
    label: "Global Reach",
    icon: GlobalSearchIcon,
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200",
    description: "Connecting visionaries across all continents.",
  },
  {
    id: "award",
    label: "Award Winning",
    icon: CheckmarkCircle01Icon,
    image:
      "https://images.unsplash.com/photo-1579389083078-4e7018379f7e?q=80&w=1200",
    description: "Recognized excellence in design and innovation.",
  },
  {
    id: "cloud",
    label: "Cloud Ready",
    icon: AiCloudIcon,
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200",
    description: "Scale your infrastructure with seamless ease.",
  },
  {
    id: "mobile",
    label: "Mobile First",
    icon: SmartPhone01Icon,
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200",
    description: "A world-class experience on every single device.",
  },
  {
    id: "analytics",
    label: "Real-time Analytics",
    icon: DashboardSquare01Icon,
    image:
      "https://images.unsplash.com/photo-1551288049-bbda38a10ad5?q=80&w=1200",
    description: "Insights at your fingertips, updated in real-time.",
  },
  {
    id: "security",
    label: "Enterprise Security",
    icon: CheckmarkCircle01Icon,
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200",
    description: "Bank-grade security protocols for your data.",
  },
  {
    id: "magic",
    label: "Magic Automations",
    icon: MagicWandIcon,
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200",
    description: "Let AI handle the repetitive tasks for you.",
  },
  {
    id: "local",
    label: "Locally Owned",
    icon: CheckmarkCircle01Icon,
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1200",
    description: "Supporting local businesses and creators.",
  },
];

const AUTO_PLAY_INTERVAL = 3800;

// Responsive slot positioning helper for the 5 visible slots (-2, -1, 0, 1, 2)
// Provides clean, generous vertical clearance (~48px) around the active liquid pill
const getSlotY = (slot: -2 | -1 | 0 | 1 | 2) => {
  switch (slot) {
    case -2:
      return "var(--slot-y-neg2, -210px)";
    case -1:
      return "var(--slot-y-neg1, -112px)";
    case 0:
      return "0px";
    case 1:
      return "var(--slot-y-pos1, 112px)";
    case 2:
      return "var(--slot-y-pos2, 210px)";
  }
};

interface FeatureCarouselProps {
  features?: FeatureItem[];
  theme?: "webnox" | "blue" | "dark";
  className?: string;
  headingLevel?: "h3" | "h4" | "none";
}

export function FeatureCarousel({
  features = WEBNOX_SERVICES_FEATURES,
  theme = "webnox",
  className = "",
  headingLevel = "h3",
}: FeatureCarouselProps) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<number>(1);
  const [isPaused, setIsPaused] = useState(false);

  const activeFeatures = features && features.length > 0 ? features : WEBNOX_SERVICES_FEATURES;
  const count = activeFeatures.length;

  const currentIndex = ((step % count) + count) % count;

  const nextStep = useCallback(() => {
    setDirection(1);
    setStep((prev) => prev + 1);
  }, []);

  const prevStep = useCallback(() => {
    setDirection(-1);
    setStep((prev) => prev - 1);
  }, []);

  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const onMobileTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const onMobileTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 45) {
      nextStep();
    } else if (diff < -45) {
      prevStep();
    }
    setTouchStartX(null);
    setIsPaused(false);
  };

  const handleChipClick = (index: number) => {
    const diff = (index - currentIndex + count) % count;
    const delta = diff > count / 2 ? diff - count : diff;
    if (delta !== 0) {
      setDirection(delta > 0 ? 1 : -1);
      setStep((s) => s + delta);
    }
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextStep, AUTO_PLAY_INTERVAL);
    return () => clearInterval(interval);
  }, [nextStep, isPaused]);

  const getCardStatus = (index: number) => {
    const diff = index - currentIndex;
    let normalizedDiff = diff;
    if (diff > count / 2) normalizedDiff -= count;
    if (diff < -count / 2) normalizedDiff += count;

    if (normalizedDiff === 0) return "active";
    if (normalizedDiff === -1) return "prev";
    if (normalizedDiff === 1) return "next";
    return "hidden";
  };

  // Theme-synchronized styling variables
  const isWebnoxTheme = theme === "webnox";
  const leftBgClass = isWebnoxTheme
    ? "bg-[#FF7230] bg-cover bg-center"
    : theme === "dark"
    ? "bg-[#12141a]"
    : "bg-[#62B2FE]";

  const topFadeClass = isWebnoxTheme
    ? "bg-gradient-to-b from-[#FF7230] via-[#FF7230]/80 to-transparent"
    : theme === "dark"
    ? "bg-gradient-to-b from-[#12141a] via-[#12141a]/80 to-transparent"
    : "bg-gradient-to-b from-[#62B2FE] via-[#62B2FE]/80 to-transparent";

  const bottomFadeClass = isWebnoxTheme
    ? "bg-gradient-to-t from-[#FF532B] via-[#FF532B]/80 to-transparent"
    : theme === "dark"
    ? "bg-gradient-to-t from-[#12141a] via-[#12141a]/80 to-transparent"
    : "bg-gradient-to-t from-[#62B2FE] via-[#62B2FE]/80 to-transparent";

  const activeChipClass = isWebnoxTheme
    ? "bg-white text-[#FF7230] border-white shadow-lg shadow-orange-950/20 z-10"
    : theme === "dark"
    ? "bg-[#ff5e00] text-white border-[#ff5e00] shadow-lg z-10"
    : "bg-white text-[#62B2FE] border-white z-10";

  const activeIconClass = isWebnoxTheme
    ? "text-[#FF7230]"
    : theme === "dark"
    ? "text-white"
    : "text-[#62B2FE]";

  return (
    <div className={cn("w-full max-w-7xl mx-auto select-none", className)}>
      {/* 1. Mobile & Tablet Carousel View (< lg): Single cohesive responsive card */}
      <div
        className="block lg:hidden w-full"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Horizontal Scrollable Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 pt-1 px-0.5 scrollbar-none no-scrollbar">
          {activeFeatures.map((feat, idx) => {
            const isSelected = idx === currentIndex;
            return (
              <button
                key={feat.id}
                type="button"
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setStep(idx);
                }}
                className={cn(
                  "flex-shrink-0 px-3.5 py-2 rounded-full text-xs font-bold tracking-tight transition-all duration-200 cursor-pointer whitespace-nowrap",
                  isSelected
                    ? "bg-[#ff5e00] text-white shadow-md shadow-orange-500/25 scale-100"
                    : "bg-white text-neutral-700 hover:bg-neutral-100 border border-neutral-200/90 shadow-sm"
                )}
              >
                {idx + 1}. {feat.category || feat.label.replace(/^\d+\.\s*/, "")}
              </button>
            );
          })}
        </div>

        {/* Interactive Feature Card with touch swipe */}
        <div
          className="relative w-full rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-xl border border-neutral-200/90 bg-neutral-950 mt-1 min-h-[440px] flex flex-col justify-between"
          onTouchStart={onMobileTouchStart}
          onTouchEnd={onMobileTouchEnd}
        >
          {/* Background Image */}
          <img
            src={activeFeatures[currentIndex].image}
            alt={activeFeatures[currentIndex].label}
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/35" />

          {/* Card Top Header */}
          <div className="relative z-10 p-5 flex items-center justify-between">
            <div className="flex items-center gap-2 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
              <span className="w-2 h-2 rounded-full bg-[#ff5e00] animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-wider text-white font-semibold">
                AI Native Engineering
              </span>
            </div>
            <span className="text-white/90 font-mono text-xs font-bold bg-white/10 px-2.5 py-1 rounded-full backdrop-blur-sm border border-white/10">
              0{currentIndex + 1} / 0{count}
            </span>
          </div>

          {/* Card Bottom Content */}
          <div className="relative z-10 p-5 sm:p-6 flex flex-col gap-2.5">
            <div className="bg-white/95 text-neutral-900 px-3 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-wider w-fit shadow-md">
              {activeFeatures[currentIndex].label}
            </div>

            <p className="text-white font-normal text-xs sm:text-sm leading-relaxed drop-shadow-sm line-clamp-4">
              {activeFeatures[currentIndex].description}
            </p>

            {/* CTA Button Row */}
            <div className="pt-3 border-t border-white/20 flex items-center justify-between mt-1">
              <a
                href={activeFeatures[currentIndex].ctaLink || "#contact"}
                onClick={(e) => {
                  const link = activeFeatures[currentIndex].ctaLink;
                  if (!link || link === "#contact") {
                    e.preventDefault();
                    openAssessmentForm();
                  }
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#ff5e00] to-[#ff7230] text-white text-xs font-bold shadow-lg shadow-orange-500/30 active:scale-95 transition-all"
              >
                <span>{activeFeatures[currentIndex].ctaText || "Talk to Our AI Experts"}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <span className="text-[10px] text-white/70 font-medium">
                Production Ready
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Pagination Controls (Arrows + Dots) */}
        <div className="flex items-center justify-between mt-3.5 px-2">
          <button
            type="button"
            onClick={prevStep}
            aria-label="Previous service"
            className="w-9 h-9 rounded-full bg-white border border-neutral-300 text-neutral-700 flex items-center justify-center shadow-sm active:scale-90 font-bold text-lg cursor-pointer"
          >
            ‹
          </button>
          <div className="flex items-center gap-1.5">
            {activeFeatures.map((_, i) => (
              <span
                key={i}
                onClick={() => {
                  setDirection(i > currentIndex ? 1 : -1);
                  setStep(i);
                }}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                  i === currentIndex ? "w-6 bg-[#ff5e00]" : "w-1.5 bg-neutral-300"
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={nextStep}
            aria-label="Next service"
            className="w-9 h-9 rounded-full bg-[#ff5e00] text-white flex items-center justify-center shadow-md active:scale-90 font-bold text-lg cursor-pointer"
          >
            ›
          </button>
        </div>
      </div>

      {/* 2. Desktop Split Carousel (lg and above): 2-Column interactive layout */}
      <div className="hidden lg:flex relative overflow-hidden rounded-[2.5rem] lg:rounded-[3.5rem] min-h-[580px] lg:aspect-[16/10] border border-neutral-200/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)] bg-white">
        
        {/* Left Side: Interactive vertical scrolling chips list with proper spacing & testimonials gradient */}
        <div
          className={cn(
            "w-full lg:w-[48%] xl:w-[47%] min-h-[460px] sm:min-h-[540px] md:min-h-[580px] lg:h-full relative z-30 flex flex-col items-center justify-center overflow-hidden px-3 sm:px-5 md:px-6",
            leftBgClass
          )}
          style={
            isWebnoxTheme
              ? {
                  background:
                    "linear-gradient(96.82deg, #FF7230 8.11%, #FF6A2F 28.74%, #FF7631 43.14%, #FF8935 63.76%, #FF532B 87.55%)",
                }
              : undefined
          }
        >
          {/* Top and Bottom Progressive Gradient Blur Masks */}
          <div
            className="absolute inset-x-0 top-0 h-28 pointer-events-none z-30 backdrop-blur-[6px]"
            style={{
              maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-28 pointer-events-none z-30 backdrop-blur-[6px]"
            style={{
              maskImage: "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
              WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
            }}
          />

          <div
            className="relative w-full h-full flex items-center justify-center z-20 py-8 [--slot-y-neg2:-186px] [--slot-y-neg1:-100px] [--slot-y-pos1:100px] [--slot-y-pos2:186px] sm:[--slot-y-neg2:-210px] sm:[--slot-y-neg1:-112px] sm:[--slot-y-pos1:112px] sm:[--slot-y-pos2:210px]"
            style={{
              maskImage: "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
            }}
          >
            {([-2, -1, 0, 1, 2] as const).map((slot) => {
              const itemIndex = ((currentIndex + slot) % count + count) % count;
              const feature = activeFeatures[itemIndex];
              const isActive = slot === 0;
              const isNear = Math.abs(slot) === 1;
              const restingBlur = isNear ? "blur(1.2px)" : "blur(3.2px)";
              const restingOpacity = isNear ? 0.90 : 0.58;

              return (
                <div
                  key={slot}
                  style={{
                    transform: `translateY(${getSlotY(slot)})`,
                  }}
                  className={cn(
                    "absolute inset-x-0 flex items-center justify-center px-2 sm:px-3 transition-transform duration-300",
                    isActive ? "z-20 pointer-events-auto" : "z-10 pointer-events-auto"
                  )}
                >
                  {isActive ? (
                    <motion.div
                      key={`liquid-physic-capsule-${currentIndex}`}
                      initial={{
                        scaleY: 1.06,
                        scaleX: 0.96,
                        y: direction > 0 ? -6 : 6,
                      }}
                      animate={{
                        scaleY: [1.06, 0.96, 1.02, 0.99, 1],
                        scaleX: [0.96, 1.02, 0.98, 1.01, 1],
                        y: [direction > 0 ? -6 : 6, direction > 0 ? 4 : -4, direction > 0 ? -1 : 1, 0],
                      }}
                      transition={{
                        duration: 0.55,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="w-full flex items-center justify-center relative px-1"
                    >
                      <LiquidButton
                        type="button"
                        onClick={() => handleChipClick(itemIndex)}
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                        className="rounded-full text-center cursor-pointer w-auto max-w-[calc(100%-1rem)] sm:max-w-[calc(100%-1.5rem)] md:max-w-[450px] h-auto px-5 py-2.5 sm:px-6 sm:py-3 border border-white/40 bg-white/[0.08] text-white hover:text-white shadow-[0_4px_20px_rgba(0,0,0,0.18),0_1px_3px_rgba(0,0,0,0.1),inset_0_1px_1px_rgba(255,255,255,0.25)] flex items-center justify-center select-none whitespace-normal hover:scale-[1.015] active:scale-[0.98] transition-all duration-300 relative overflow-hidden"
                      >
                        {/* Liquid surface wave ripple sweep on transition */}
                        <motion.div
                          key={`liquid-ripple-${currentIndex}`}
                          initial={{ x: "-120%", opacity: 0 }}
                          animate={{ x: "220%", opacity: [0, 0.45, 0] }}
                          transition={{ duration: 0.55, ease: "easeInOut" }}
                          className="absolute inset-0 -z-10 rounded-full pointer-events-none bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                        />

                        <AnimatePresence mode="popLayout" custom={direction} initial={false}>
                          <motion.span
                            key={feature.id}
                            custom={direction}
                            initial={{
                              opacity: 0,
                              y: direction > 0 ? 28 : -28,
                              filter: "blur(5px)",
                              scale: 0.95,
                            }}
                            animate={{
                              opacity: 1,
                              y: 0,
                              filter: "blur(0px)",
                              scale: 1,
                              transition: {
                                y: { type: "spring", stiffness: 320, damping: 24, mass: 0.8 },
                                opacity: { duration: 0.28 },
                                filter: { duration: 0.2 },
                                scale: { type: "spring", stiffness: 340, damping: 22 },
                              },
                            }}
                            exit={{
                              opacity: 0,
                              y: direction > 0 ? -28 : 28,
                              filter: "blur(5px)",
                              scale: 0.95,
                              transition: {
                                y: { type: "spring", stiffness: 320, damping: 24, mass: 0.8 },
                                opacity: { duration: 0.2 },
                                filter: { duration: 0.15 },
                              },
                            }}
                            className="text-white font-bold text-sm sm:text-base md:text-lg lg:text-[18px] xl:text-[19px] tracking-tight text-center drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)] block leading-snug sm:leading-tight px-2"
                          >
                            {feature.label}
                          </motion.span>
                        </AnimatePresence>
                      </LiquidButton>
                    </motion.div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleChipClick(itemIndex)}
                      onMouseEnter={() => setIsPaused(true)}
                      onMouseLeave={() => setIsPaused(false)}
                      className="transition-all duration-200 text-center cursor-pointer w-auto max-w-[calc(100%-1.5rem)] md:max-w-[440px] px-3 sm:px-4 py-2 bg-transparent border-0 outline-none flex items-center justify-center select-none group hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <AnimatePresence mode="popLayout" custom={direction} initial={false}>
                        <motion.span
                          key={feature.id}
                          custom={direction}
                          initial={{
                            opacity: 0,
                            y: direction > 0 ? 30 : -30,
                            filter: "blur(5px)",
                          }}
                          animate={{
                            opacity: restingOpacity,
                            y: 0,
                            filter: restingBlur,
                            transition: {
                              y: { type: "spring", stiffness: 300, damping: 25, mass: 0.8 },
                              opacity: { duration: 0.28 },
                              filter: { duration: 0.28 },
                            },
                          }}
                          exit={{
                            opacity: 0,
                            y: direction > 0 ? -30 : 30,
                            filter: "blur(5px)",
                            transition: {
                              y: { type: "spring", stiffness: 300, damping: 25, mass: 0.8 },
                              opacity: { duration: 0.2 },
                            },
                          }}
                          className={cn(
                            "tracking-tight text-center transition-[filter,opacity] duration-200 block text-white group-hover:opacity-100 group-hover:filter-none leading-snug sm:leading-normal",
                            isNear
                              ? "font-bold text-sm sm:text-base md:text-lg drop-shadow-[0_2px_5px_rgba(0,0,0,0.55)]"
                              : "font-semibold text-xs sm:text-sm md:text-base drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
                          )}
                        >
                          {feature.label}
                        </motion.span>
                      </AnimatePresence>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Visual Image Preview Card with Depth & Slide Animation */}
        <div className="flex-1 min-h-[460px] sm:min-h-[500px] md:min-h-[580px] lg:h-full relative bg-[#fcf8f2] flex items-center justify-center py-8 sm:py-10 md:py-14 px-4 sm:px-8 md:px-10 lg:px-10 overflow-hidden border-t lg:border-t-0 lg:border-l border-neutral-200/80">
          <div className="relative w-full max-w-[440px] aspect-[4/5] flex items-center justify-center">
            {activeFeatures.map((feature, index) => {
              const status = getCardStatus(index);
              const isActive = status === "active";
              const isPrev = status === "prev";
              const isNext = status === "next";

              return (
                <motion.div
                  key={feature.id}
                  initial={false}
                  animate={{
                    x: isActive ? 0 : isPrev ? -110 : isNext ? 110 : 0,
                    scale: isActive ? 1 : isPrev || isNext ? 0.86 : 0.72,
                    opacity: isActive ? 1 : isPrev || isNext ? 0.35 : 0,
                    rotate: isPrev ? -3.5 : isNext ? 3.5 : 0,
                    zIndex: isActive ? 20 : isPrev || isNext ? 10 : 0,
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 25,
                    mass: 0.8,
                  }}
                  className="absolute inset-0 rounded-[2rem] md:rounded-[2.8rem] overflow-hidden border-4 md:border-8 border-white bg-white shadow-2xl origin-center"
                >
                  <img
                    src={feature.image}
                    alt={feature.label}
                    className={cn(
                      "w-full h-full object-cover transition-all duration-700",
                      isActive
                        ? "grayscale-0 blur-0 scale-100"
                        : "grayscale blur-[2px] brightness-75 scale-105"
                    )}
                  />

                  {/* Information Overlay */}
                  <div
                    aria-hidden={!isActive}
                    className={cn(
                      "absolute inset-x-0 bottom-0 p-6 sm:p-7 md:p-8 pt-28 bg-gradient-to-t from-black/95 via-black/60 to-transparent flex flex-col justify-end text-white transition-all duration-250 ease-out",
                      isActive
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 translate-y-[20px] pointer-events-none"
                    )}
                  >
                    {/* Service Badge Tag */}
                    {headingLevel === "h3" ? (
                      <h3 className="bg-white/95 backdrop-blur-md text-[#12141a] px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider w-fit shadow-md mb-2.5">
                        {/^\d+\./.test(feature.label)
                          ? feature.label
                          : `${index + 1} • ${feature.label}`}
                      </h3>
                    ) : headingLevel === "h4" ? (
                      <h4 className="bg-white/95 backdrop-blur-md text-[#12141a] px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider w-fit shadow-md mb-2.5">
                        {/^\d+\./.test(feature.label)
                          ? feature.label
                          : `${index + 1} • ${feature.label}`}
                      </h4>
                    ) : (
                      <div className="bg-white/95 backdrop-blur-md text-[#12141a] px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider w-fit shadow-md mb-2.5">
                        {index + 1} • {feature.label}
                      </div>
                    )}

                    {/* Description */}
                    <p className="text-white font-medium text-xs sm:text-sm leading-relaxed drop-shadow-sm tracking-tight mb-4">
                      {feature.description}
                    </p>

                    {/* CTA Link */}
                    <div className="pt-2 border-t border-white/20 flex items-center justify-between">
                      <a
                        href={feature.ctaLink || "#contact"}
                        onClick={(e) => {
                          if (!feature.ctaLink || feature.ctaLink === "#contact") {
                            e.preventDefault();
                            openAssessmentForm();
                          }
                        }}
                        tabIndex={isActive ? 0 : -1}
                        className="text-xs font-bold text-white hover:text-orange-300 transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>{feature.ctaText || "Talk to Our AI Experts"}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <span className="text-[10px] text-white/60">
                        Production Ready
                      </span>
                    </div>
                  </div>

                  {/* Live Status indicator */}
                  <div
                    className={cn(
                      "absolute top-6 left-6 flex items-center gap-2.5 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 transition-opacity duration-300",
                      isActive ? "opacity-100" : "opacity-0"
                    )}
                  >
                    <div className="w-2 h-2 rounded-full bg-[#ff5e00] shadow-[0_0_8px_#ff5e00] animate-pulse" />
                    <span className="text-white text-[10px] font-semibold tracking-wider font-mono uppercase">
                      AI Native Engineering
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeatureCarousel;
