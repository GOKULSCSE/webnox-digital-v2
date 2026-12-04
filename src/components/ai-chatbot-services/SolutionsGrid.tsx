"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  MessageSquareText,
  Database,
  Languages,
  Workflow,
  Headset,
} from "lucide-react";

type CardVariant = "obsidian" | "solar" | "metallic" | "cream" | "light";

interface ChatbotFeatureItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  spanClass: string;
  variant: CardVariant;
}

const CHATBOT_FEATURES: ChatbotFeatureItem[] = [
  {
    id: "nlu-intent",
    label: "Intent & Entity Parsing",
    icon: BrainCircuit,
    title: "01. Natural Language Understanding",
    description:
      "Our chatbots accurately interpret customer intent, identify key details like order numbers, and filter out common typos. This ensures your customers get fast, accurate answers even when their questions are incomplete or casual.",
    spanClass: "lg:col-span-7",
    variant: "obsidian",
  },
  {
    id: "context-aware",
    label: "Multi-Turn Memory",
    icon: MessageSquareText,
    title: "02. Context-Aware AI Chatbot Conversations",
    description:
      "The bot remembers past interactions and follows multi-step dialogues without losing track of user context. Customers can ask natural follow up questions and explore complex topics without ever having to repeat their previous answers.",
    spanClass: "lg:col-span-5",
    variant: "light",
  },
  {
    id: "enterprise-rag",
    label: "Cited Knowledge Base",
    icon: Database,
    title: "03. Enterprise RAG & Knowledge Base Integration",
    description:
      "Your chatbot connects securely to internal company files, product manuals, cloud documents, and private relational databases. It dynamically pulls verified information and adds clear document citations so users can trust every single answer.",
    spanClass: "lg:col-span-6",
    variant: "cream",
  },
  {
    id: "multilingual-indic",
    label: "Indic & Hinglish Fluency",
    icon: Languages,
    title: "04. Multilingual & Indic AI Chatbot Support",
    description:
      "Our conversational bots understand and respond fluently in English, Hindi, Tamil, Telugu, and mixed conversational Hinglish. This allows your business to deliver personal, accessible customer self-service to regional buyers across India completely effortlessly.",
    spanClass: "lg:col-span-6",
    variant: "solar",
  },
  {
    id: "crm-erp-whatsapp",
    label: "Omnichannel Sync",
    icon: Workflow,
    title: "05. CRM, ERP & WhatsApp Chatbot Integration",
    description:
      "We integrate your chatbot into daily tools like WhatsApp, Zoho CRM, Salesforce, LeadSquared, and internal ERP systems. Your bot can update records, create support tickets, and check inventory without any manual human intervention.",
    spanClass: "lg:col-span-5",
    variant: "light",
  },
  {
    id: "analytics-handoff",
    label: "Sentiment & Escalation",
    icon: Headset,
    title: "06. Real-Time AI Analytics & Human Agent Handoff",
    description:
      "Our system tracks conversation quality, sentiment, and user satisfaction while detecting when customer frustration occurs in real time. The chatbot instantly routes tricky threads to human agents, providing a full summary and context.",
    spanClass: "lg:col-span-7",
    variant: "metallic",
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
        labelPill: "bg-white/[0.08] border border-white/12 text-[#FF945E]",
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
        desc: "text-white/95",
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
          "bg-[#fdfaf6] border border-[#FF7230]/25 text-[#12141a] shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:border-[#FF7230]/60 hover:shadow-[0_18px_44px_rgba(255,114,48,0.12)]",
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
      id="capabilities"
      className="relative w-full py-24 sm:py-32 bg-[#fcf8f2] border-t border-b border-neutral-200/80 overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[760px] rounded-full bg-[#FF7230]/[0.06] blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ff5e00]/10 border border-[#ff5e00]/25 text-[#ff5e00] text-xs font-semibold uppercase tracking-wider mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff5e00]" />
            CORE CONVERSATIONAL CAPABILITIES
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#12141a] leading-[1.14]">
            Intelligent AI Chatbot Features Built to Automate Business Workflows
          </h2>
          <p className="mt-3 sm:mt-4 text-neutral-600 text-sm sm:text-base md:text-lg leading-relaxed">
            Every custom AI chatbot we engineer combines natural language understanding, verified
            knowledge retrieval, Indic language fluency, and real-time CRM orchestration.
          </p>
        </motion.div>

        {/* Architectural 12-Column Asymmetric Bento Grid (7+5, 6+6, 5+7) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
          {CHATBOT_FEATURES.map((item, idx) => {
            const Icon = item.icon;
            const styles = getCardStyles(item.variant);

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (idx % 2) * 0.08 }}
                style={styles.style}
                className={`group relative overflow-hidden rounded-[26px] p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${item.spanClass} ${styles.wrapper}`}
              >
                {styles.isDark && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full bg-white/[0.08] blur-3xl transition-opacity duration-500 opacity-60 group-hover:opacity-100"
                  />
                )}

                <div className="relative z-10">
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

                  <div
                    className={`h-px w-12 mb-5 transition-all duration-500 group-hover:w-full ${styles.divider}`}
                  />

                  <h3
                    className={`text-xl sm:text-[22px] font-bold tracking-tight leading-snug mb-3 ${styles.title}`}
                  >
                    {item.title}
                  </h3>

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
