"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MessageSquare,
  FileText,
  Workflow,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  Handshake,
  Search,
  Bot,
  Layers,
  Cpu,
} from "lucide-react";

type CardVariant = "obsidian" | "solar" | "metallic" | "cream" | "light";

interface SolutionItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  spanClass: string;
  variant: CardVariant;
}

const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: "customer-support",
    label: "Support & CX",
    icon: MessageSquare,
    title: "Customer Support Applications",
    description:
      "Develop AI-powered customer support applications that answer common questions, retrieve approved information, categorise enquiries and route complex requests to the appropriate support team.",
    spanClass: "lg:col-span-7",
    variant: "obsidian",
  },
  {
    id: "document-processing",
    label: "Document Intelligence",
    icon: FileText,
    title: "Intelligent Document Processing Applications",
    description:
      "Build applications that extract, classify, summarise and validate information from invoices, contracts, forms and business records, with human review for uncertain results.",
    spanClass: "lg:col-span-5",
    variant: "light",
  },
  {
    id: "workflow-automation",
    label: "Workflow Orchestration",
    icon: Workflow,
    title: "AI Workflow Automation Applications",
    description:
      "Automate repetitive business tasks, approval processes and information handoffs by connecting AI capabilities with existing applications, APIs and operational workflows.",
    spanClass: "lg:col-span-4",
    variant: "solar",
  },
  {
    id: "enterprise-knowledge",
    label: "Enterprise Access & Policy",
    icon: ShieldCheck,
    title: "Enterprise Knowledge Applications",
    description:
      "Create AI-powered knowledge systems that help employees search internal documents, policies and business records to retrieve relevant information with appropriate access controls.",
    spanClass: "lg:col-span-4",
    variant: "light",
  },
  {
    id: "business-analytics",
    label: "Predictive Analytics",
    icon: TrendingUp,
    title: "AI-Powered Business Analytics Applications",
    description:
      "Develop applications that analyse business data, identify trends and generate forecasts, reports and actionable insights to support operational planning and decision-making.",
    spanClass: "lg:col-span-4",
    variant: "cream",
  },
  {
    id: "search-apps",
    label: "Semantic Retrieval",
    icon: Search,
    title: "AI-Powered Search Applications",
    description:
      "Develop intelligent search experiences that retrieve contextually relevant results from websites, databases, documents and internal knowledge sources using semantic search and retrieval techniques.",
    spanClass: "lg:col-span-5",
    variant: "light",
  },
  {
    id: "assistants-copilots",
    label: "Human-AI Collaboration",
    icon: Handshake,
    title: "AI Assistants and Copilots",
    description:
      "Build AI assistants that help employees retrieve information, draft content, navigate business workflows and complete approved tasks using relevant organisational context.",
    spanClass: "lg:col-span-7",
    variant: "obsidian",
  },
  {
    id: "agent-apps",
    label: "Autonomous Agents",
    icon: Bot,
    title: "AI Agent Applications",
    description:
      "Create AI agent applications that use connected tools, access approved information and execute defined multi-step tasks, with permission controls and human approval where needed.",
    spanClass: "lg:col-span-4",
    variant: "cream",
  },
  {
    id: "saas-apps",
    label: "SaaS Ecosystem",
    icon: Layers,
    title: "AI-Enabled SaaS Applications",
    description:
      "Integrate AI features such as intelligent recommendations, conversational interfaces, automated processing and contextual search into SaaS products and existing business software.",
    spanClass: "lg:col-span-4",
    variant: "metallic",
  },
  {
    id: "multimodal-apps",
    label: "Vision & Speech",
    icon: Cpu,
    title: "Multimodal AI Applications",
    description:
      "Build applications that process combinations of text, images, audio and documents to support use cases such as visual analysis, speech interaction and cross-format information retrieval.",
    spanClass: "lg:col-span-4",
    variant: "light",
  },
];

function getCardStyles(variant: CardVariant): {
  wrapper: string;
  style?: React.CSSProperties;
  iconBox: string;
  iconColor: string;
  labelPill: string;
  divider: string;
  title: string;
  desc: string;
  isDark: boolean;
} {
  switch (variant) {
    case "obsidian":
      return {
        wrapper:
          "bg-[#160a04] border border-white/10 text-white shadow-[0_20px_50px_rgba(22,10,4,0.18)] hover:border-[#FF7230]/50",
        iconBox:
          "bg-white/10 border border-white/15 group-hover:bg-[#FF7230] group-hover:border-[#FF7230]",
        iconColor: "text-[#FF7230] group-hover:text-white",
        labelPill:
          "bg-white/[0.08] border border-white/12 text-[#FF945E]",
        divider: "bg-white/15 group-hover:bg-[#FF7230]/70",
        title: "text-white",
        desc: "text-neutral-300",
        isDark: true,
      };
    case "solar":
      return {
        wrapper:
          "border border-[#FF8935]/40 text-white shadow-[0_20px_50px_rgba(255,83,43,0.28)]",
        style: {
          background:
            "linear-gradient(135deg, #FF7230 0%, #FF6A2F 35%, #FF8935 68%, #FF532B 100%)",
        },
        iconBox:
          "bg-white/20 border border-white/30 backdrop-blur-sm group-hover:bg-white",
        iconColor: "text-white group-hover:text-[#FF532B]",
        labelPill: "bg-black/15 border border-white/25 text-white",
        divider: "bg-white/30 group-hover:bg-white/80",
        title: "text-white",
        desc: "text-white/90",
        isDark: true,
      };
    case "metallic":
      return {
        wrapper:
          "border border-[#FF7230]/20 text-white shadow-[0_20px_50px_rgba(20,11,6,0.22)] hover:border-[#FF7230]/55",
        style: {
          background: "linear-gradient(152.18deg, #60290B -16.91%, #140B06 99.34%)",
        },
        iconBox:
          "bg-white/10 border border-white/15 group-hover:bg-[#FF7230] group-hover:border-[#FF7230]",
        iconColor: "text-[#FF945E] group-hover:text-white",
        labelPill: "bg-white/10 border border-white/15 text-[#FFB085]",
        divider: "bg-white/15 group-hover:bg-[#FF7230]/70",
        title: "text-white",
        desc: "text-neutral-200",
        isDark: true,
      };
    case "cream":
      return {
        wrapper:
          "bg-[#fdfaf6] border border-[#FF7230]/20 text-[#12141a] shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:border-[#FF7230]/60 hover:shadow-[0_18px_44px_rgba(255,114,48,0.12)]",
        iconBox:
          "bg-[#FF7230]/12 border border-[#FF7230]/20 group-hover:bg-[#FF532B] group-hover:border-[#FF532B]",
        iconColor: "text-[#FF532B] group-hover:text-white",
        labelPill: "bg-[#FF7230]/10 border border-[#FF7230]/20 text-[#FF532B]",
        divider: "bg-neutral-200 group-hover:bg-[#FF7230]/60",
        title: "text-[#12141a]",
        desc: "text-neutral-600",
        isDark: false,
      };
    case "light":
    default:
      return {
        wrapper:
          "bg-white border border-neutral-200/85 text-[#12141a] shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:border-[#FF7230]/50 hover:shadow-[0_18px_44px_rgba(255,114,48,0.1)]",
        iconBox:
          "bg-[#fcf8f2] border border-neutral-200/80 group-hover:bg-[#FF532B] group-hover:border-[#FF532B]",
        iconColor: "text-[#FF532B] group-hover:text-white",
        labelPill: "bg-[#fcf8f2] border border-neutral-200/80 text-[#FF532B]",
        divider: "bg-neutral-200/90 group-hover:bg-[#FF7230]/60",
        title: "text-[#12141a]",
        desc: "text-neutral-600",
        isDark: false,
      };
  }
}

export default function SolutionsGrid() {
  return (
    <section
      id="solutions"
      className="relative w-full py-24 sm:py-32 bg-[#fcf8f2] border-t border-b border-neutral-200/80 overflow-hidden"
    >
      {/* Subtle Ambient Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[760px] rounded-full bg-[#FF7230]/[0.06] blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Exact Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ff5e00]/10 border border-[#ff5e00]/20 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#ff5e00]" />
            <span className="text-xs font-semibold text-[#ff5e00] tracking-wide uppercase">
              Proven Solutions
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#12141a] leading-[1.14]">
            AI Application Development Solutions We’ve Built for Businesses
          </h2>
        </motion.div>

        {/* Architectural 12-Column Dual-Theme Bento Layout (2 + 3 + 2 + 3) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
          {SOLUTIONS_DATA.map((item, idx) => {
            const Icon = item.icon;
            const styles = getCardStyles(item.variant);

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
                style={styles.style}
                className={`group relative overflow-hidden rounded-[26px] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${item.spanClass} ${styles.wrapper}`}
              >
                {/* Corner Ambient Glow for Dark/Accent Cards */}
                {styles.isDark && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full bg-white/[0.08] blur-3xl transition-opacity duration-500 opacity-60 group-hover:opacity-100"
                  />
                )}

                <div className="relative z-10">
                  {/* Card Top Row: Icon + Label Pill */}
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl transition-all duration-300 ${styles.iconBox}`}
                    >
                      <Icon className={`w-5 h-5 transition-colors duration-300 ${styles.iconColor}`} />
                    </span>

                    <span
                      className={`inline-flex items-center rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider ${styles.labelPill}`}
                    >
                      {item.label}
                    </span>
                  </div>

                  {/* Animated Architectural Hairline */}
                  <div className={`h-px w-12 mb-5 transition-all duration-500 group-hover:w-full ${styles.divider}`} />

                  {/* Exact Title */}
                  <h3
                    className={`text-xl sm:text-[22px] font-bold tracking-tight leading-snug mb-3 ${styles.title}`}
                  >
                    {item.title}
                  </h3>

                  {/* Exact Description */}
                  <p className={`text-sm sm:text-[15px] leading-relaxed ${styles.desc}`}>
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
