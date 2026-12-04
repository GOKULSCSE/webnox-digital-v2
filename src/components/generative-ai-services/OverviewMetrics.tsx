"use client";

import React from "react";
import { Lock } from "lucide-react";

interface MultiplierItem {
  number: string;
  title: string;
  description: string;
}

const MULTIPLIERS: MultiplierItem[] = [
  {
    number: "01",
    title: "10× Faster Knowledge Discovery",
    description:
      "Connect enterprise data, documents and knowledge bases with RAG powered AI to retrieve relevant information through natural language queries.",
  },
  {
    number: "02",
    title: "50%+ Automation Potential",
    description:
      "Automate repetitive and knowledge intensive workflows using Generative AI, intelligent agents and AI powered process automation.",
  },
  {
    number: "03",
    title: "24/7 Always On AI Assistance",
    description:
      "Deploy AI assistants that continuously support customers and employees across websites, applications and digital channels.",
  },
  {
    number: "04",
    title: "5× Faster Workflow Execution",
    description:
      "Combine LLMs, AI agents, APIs, and automation to streamline multi-step workflows and accelerate task execution.",
  },
  {
    number: "05",
    title: "90%+ Information Processing Potential",
    description:
      "Use Generative AI to classify, summarise, extract, transform and analyse large volumes of documents and business information.",
  },
  {
    number: "06",
    title: "360° End to End AI Transformation",
    description:
      "Connect AI strategy, application development, integration, deployment, evaluation and optimisation across the complete technology lifecycle.",
  },
];

export default function OverviewMetrics() {
  return (
    <section className="relative w-full py-20 sm:py-28 bg-[#fdfaf6] border-t border-neutral-200/70 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Top Header: Left Title, Right Description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12 sm:mb-16">
          <div className="lg:col-span-7 flex flex-col">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#12141a] leading-[1.18]">
              Generative AI Solutions Backed by Deep Technology Experience
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center lg:pt-1 text-neutral-600 text-sm sm:text-base leading-relaxed space-y-3">
            <p>
              Webnox Digital develops Generative AI solutions that turn foundation models into
              practical applications for real business requirements. With 15+ years of technology
              experience, 2,570+ clients, 20+ own products and experience across 20+ countries, we
              bring established engineering expertise to Generative AI implementation.
            </p>
            <p>
              We connect large language models with business data, applications, APIs and enterprise
              systems to build AI solutions that understand the right context and support real
              business needs. Depending on the use case, we use RAG, model customisation, multimodal
              AI, tool integration and workflow automation.
            </p>
            <p>
              We also focus on security, testing, scalability and deployment to ensure Generative AI
              applications are reliable, practical and ready for business use.
            </p>
          </div>
        </div>

        {/* Subtitle */}
        <div className="mb-8">
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#12141a]">
            Business Focused Generative AI Solutions That Multiply Productivity
          </h3>
        </div>

        {/* Middle Feature Banner: Webnox Orange Gradient 6-Item Card */}
        <div
          className="relative w-full rounded-[28px] sm:rounded-[34px] p-8 sm:p-10 lg:p-12 text-white shadow-[0_16px_40px_rgba(255,114,48,0.22)] overflow-hidden border border-white/20 mb-8 sm:mb-10"
          style={{
            background:
              "linear-gradient(96.82deg, #FF7230 8.11%, #FF6A2F 28.74%, #FF7631 43.14%, #FF8935 63.76%, #FF532B 87.55%)",
          }}
        >
          {/* Subtle Ambient Sheen */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-[100px] pointer-events-none" />

          {/* 6 Multipliers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 relative z-10">
            {MULTIPLIERS.map((item) => (
              <div key={item.number} className="flex flex-col">
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="relative flex-shrink-0 w-11 h-11 rounded-full p-[1.5px] bg-gradient-to-b from-white/50 via-white/20 to-white/5 shadow-[0_6px_20px_rgba(0,0,0,0.18)] backdrop-blur-md flex items-center justify-center">
                    <div className="w-full h-full rounded-full bg-white/15 border border-white/35 flex items-center justify-center shadow-inner">
                      <span className="font-mono text-xs font-black text-white tracking-wider">
                        {item.number}
                      </span>
                    </div>
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
                    {item.title}
                  </h4>
                </div>
                <p className="text-sm text-white/90 leading-relaxed font-normal pl-[54px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Bottom Interactive Architecture Visual Cards */}
      
      </div>
    </section>
  );
}
