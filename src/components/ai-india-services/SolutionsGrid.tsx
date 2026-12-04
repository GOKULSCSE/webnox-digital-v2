"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Layers,
  Cpu,
  Database,
  Network,
  ShieldCheck,
  Activity,
  ArrowDown,
} from "lucide-react";

interface ArchitectureLayer {
  id: string;
  label: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ARCHITECTURE_LAYERS: Record<
  "layer1" | "layer2" | "layer3" | "layer4" | "layer5" | "layer6",
  ArchitectureLayer
> = {
  layer1: {
    id: "application-layer",
    label: "Layer 01 • Endpoints",
    icon: <Layers className="w-4 h-4 text-[#ff5e00]" />,
    title: "1. Application Layer",
    description:
      "Receives user requests through websites, mobile apps, and APIs. Provides low-latency, intuitive conversational and interface components.",
  },
  layer2: {
    id: "ai-model-layer",
    label: "Layer 02 • Intelligence",
    icon: <Cpu className="w-4 h-4 text-[#ff5e00]" />,
    title: "2. AI Model Layer",
    description:
      "Uses AI models and orchestration to process requests, manage prompt pipelines, and coordinate tasks across specialized foundation models.",
  },
  layer3: {
    id: "data-knowledge-layer",
    label: "Layer 03 • RAG & Vectors",
    icon: <Database className="w-4 h-4 text-[#ff5e00]" />,
    title: "3. Data and Knowledge Layer",
    description:
      "Connects RAG, databases, and business documents to provide relevant, grounded information with zero hallucinations and source citations.",
  },
  layer4: {
    id: "integration-layer",
    label: "Layer 04 • Systems Sync",
    icon: <Network className="w-4 h-4 text-[#ff5e00]" />,
    title: "4. Integration Layer",
    description:
      "Connects AI applications with CRM, ERP, and other business systems through bi-directional APIs, webhooks, and secure event buses.",
  },
  layer5: {
    id: "security-validation-layer",
    label: "Layer 05 • Trust & Guardrails",
    icon: <ShieldCheck className="w-4 h-4 text-[#ff5e00]" />,
    title: "5. Security and Validation Layer",
    description:
      "Applies access controls, business rules, and output checks to help protect confidential data and manage errors with strict zero-leakage standards.",
  },
  layer6: {
    id: "output-monitoring-layer",
    label: "Layer 06 • Observability",
    icon: <Activity className="w-4 h-4 text-[#ff5e00]" />,
    title: "6. Output and Monitoring Layer",
    description:
      "Delivers results and monitors performance, latency, and token cost to support ongoing evaluation, compliance auditing, and continuous improvement.",
  },
};

function FlowConnector() {
  return (
    <div className="flex flex-col items-center justify-center py-2.5 sm:py-3" aria-hidden="true">
      <span className="h-2.5 w-px bg-[#FF7230]/40" />
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#FF7230]/30 bg-white text-[#ff5e00] shadow-xs">
        <ArrowDown className="w-3.5 h-3.5" />
      </span>
      <span className="h-2.5 w-px bg-[#FF7230]/40" />
    </div>
  );
}

function LayerBlock({
  layer,
  surfaceClass,
  delay = 0,
}: {
  layer: ArchitectureLayer;
  surfaceClass: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay }}
      className={`group relative rounded-2xl sm:rounded-[22px] px-6 py-6 sm:px-8 sm:py-7 text-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(255,114,48,0.1)] ${surfaceClass}`}
    >
      <div className="flex flex-col items-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#FF7230]/20 bg-white/85 px-3 py-1 mb-3 shadow-2xs">
          <span className="flex items-center justify-center">{layer.icon}</span>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#ff5e00]">
            {layer.label}
          </span>
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-[#12141a] tracking-tight mb-2">
          {layer.title}
        </h3>

        <p className="text-xs sm:text-sm md:text-[15px] text-neutral-600 leading-relaxed max-w-3xl mx-auto">
          {layer.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function SolutionsGrid() {
  return (
    <section
      id="architecture"
      className="relative w-full py-16 sm:py-24 lg:py-32 bg-[#fcf8f2] border-t border-b border-neutral-200/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="max-w-4xl mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/80 border border-orange-200 text-[#ff5e00] text-xs font-semibold uppercase tracking-wider mb-3 w-fit">
            6-Layer Engineering Framework
          </div>
          {/* H2 Title as requested */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#12141a] leading-tight">
            AI Development Architecture for Businesses in India
          </h2>
          <p className="mt-3 sm:mt-4 text-neutral-600 text-xs sm:text-sm md:text-base lg:text-lg leading-relaxed">
            Webnox Digital designs AI development architectures in India that connect AI models,
            business data, and existing software. Our approach combines AI orchestration, RAG, API
            integration, and security controls to build scalable AI applications aligned with
            business needs.
          </p>
        </div>

        {/* 6-Layer Stacked Architectural Diagram: 1 -> 2 -> (3 | 4) -> 5 -> 6 */}
        <div className="max-w-5xl mx-auto flex flex-col">
          {/* Layer 1 */}
          <LayerBlock
            layer={ARCHITECTURE_LAYERS.layer1}
            surfaceClass="bg-[#fff4ec] border border-[#FF7230]/25 shadow-sm"
          />

          <FlowConnector />

          {/* Layer 2 */}
          <LayerBlock
            layer={ARCHITECTURE_LAYERS.layer2}
            surfaceClass="bg-[#fff4ec] border border-[#FF7230]/25 shadow-sm"
            delay={0.05}
          />

          <FlowConnector />

          {/* Layers 3 & 4 Side-by-Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <LayerBlock
              layer={ARCHITECTURE_LAYERS.layer3}
              surfaceClass="bg-white border border-neutral-200/90 shadow-sm hover:border-[#FF7230]/45"
              delay={0.08}
            />
            <LayerBlock
              layer={ARCHITECTURE_LAYERS.layer4}
              surfaceClass="bg-white border border-neutral-200/90 shadow-sm hover:border-[#FF7230]/45"
              delay={0.12}
            />
          </div>

          <FlowConnector />

          {/* Layer 5 */}
          <LayerBlock
            layer={ARCHITECTURE_LAYERS.layer5}
            surfaceClass="bg-[#f6f1ea] border border-[#d9c7b4]/80 shadow-sm hover:border-[#FF7230]/45"
            delay={0.15}
          />

          <FlowConnector />

          {/* Layer 6 */}
          <LayerBlock
            layer={ARCHITECTURE_LAYERS.layer6}
            surfaceClass="bg-[#fdefe6] border border-[#FF7230]/30 shadow-sm hover:border-[#FF7230]/55"
            delay={0.18}
          />
        </div>
      </div>
    </section>
  );
}
