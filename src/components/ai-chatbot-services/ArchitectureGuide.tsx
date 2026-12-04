"use client";

import React from "react";

interface ArchitectureTier {
  id: string;
  number: string;
  tierName: string;
  tag: string;
  whenToChoose: string;
  engineeringScope: string;
  costProfile: string;
}

const ARCHITECTURE_TIERS: ArchitectureTier[] = [
  {
    id: "tier-1",
    number: "01",
    tierName: "1. Off-the-Shelf SaaS Chat Widget",
    tag: "BASIC WIDGET",
    whenToChoose: "Basic website FAQs and simple lead forms without backend database access.",
    engineeringScope: "No-code setup, static help-center scraping, standard live chat widget.",
    costProfile:
      "Low initial setup; high ongoing monthly per-seat or per-resolution subscription fees.",
  },
  {
    id: "tier-2",
    number: "02",
    tierName: "2. Custom RAG Knowledge Chatbot",
    tag: "GROUNDED RAG",
    whenToChoose:
      "Complex product catalogs, internal SOPs, multi-department permission levels, and cited answers.",
    engineeringScope:
      "Hybrid vector + BM25 search, automated ingestion pipelines, neural reranking, web chat interface.",
    costProfile:
      "Moderate one-time engineering; highly cost-effective per-query token spend via semantic caching.",
  },
  {
    id: "tier-3",
    number: "03",
    tierName: "3. Omnichannel WhatsApp & CRM Bot",
    tag: "MOST POPULAR",
    whenToChoose:
      "High-volume customer support on WhatsApp, automated order status lookups, CRM sync, and human handoff.",
    engineeringScope:
      "Official WhatsApp Cloud API, HMAC SHA-256 webhooks, Redis session state, Zoho/Salesforce connectors, guardrails.",
    costProfile:
      "Mid-tier engineering; scales smoothly with business growth without per-seat SaaS penalties.",
  },
  {
    id: "tier-4",
    number: "04",
    tierName: "4. Private VPC / Voice Enterprise Bot",
    tag: "SOVEREIGN ENTERPRISE",
    whenToChoose:
      "Strict DPDP Act/BFSI regulatory compliance, on-premise data residency, and multilingual voice self-service.",
    engineeringScope:
      "Self-hosted open weights via vLLM, speech-to-text / text-to-speech pipelines, localized VPC deployments, full auditing.",
    costProfile:
      "Higher upfront engineering and private GPU infrastructure; 100% data sovereignty and total operational control.",
  },
];

export default function ArchitectureGuide() {
  return (
    <section
      id="architecture-guide"
      className="relative w-full py-20 sm:py-28 bg-[#fcf8f2] text-neutral-900 border-t border-neutral-200/70 overflow-hidden"
    >
      {/* Background Accent Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[400px] bg-[#ff5e00]/[0.035] rounded-full blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ff5e00]/10 border border-[#ff5e00]/25 text-[#ff5e00] text-xs font-semibold uppercase tracking-wider mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff5e00]" />
            DECISION MATRIX
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#12141a] leading-tight mb-4">
            4-Tier AI Chatbot Architecture Guide: From Simple Widgets to Enterprise Bots
          </h2>

          <p className="text-neutral-600 text-sm sm:text-base md:text-lg leading-relaxed font-normal">
            When planning AI chatbot development services in India, we help you pick the simplest architecture tier that balances your budget, data security and integration requirements:
          </p>
        </div>

        {/* Single Unified Responsive Matrix (Desktop 4-Column Grid + Mobile Stacked View) */}
        <div className="rounded-3xl border border-neutral-200/90 bg-white shadow-[0_16px_50px_rgba(0,0,0,0.04)] overflow-hidden">
          {/* Desktop Column Headers */}
          <div className="hidden lg:grid lg:grid-cols-[24%_25%_27%_24%] border-b border-neutral-200 bg-neutral-50/90 text-xs font-mono font-bold tracking-wider text-neutral-500 uppercase">
            <div className="py-5 px-6">Chatbot Architecture Tier</div>
            <div className="py-5 px-6">When to Choose</div>
            <div className="py-5 px-6">Engineering &amp; Integration Scope</div>
            <div className="py-5 px-6">Cost &amp; Operating Profile</div>
          </div>

          {/* Single Tiers List */}
          <div className="divide-y divide-neutral-200/80">
            {ARCHITECTURE_TIERS.map((tier) => (
              <div
                key={tier.id}
                className="group grid grid-cols-1 lg:grid-cols-[24%_25%_27%_24%] hover:bg-orange-50/[0.15] transition-colors"
              >
                {/* Col 1: Tier Name & Tag */}
                <div className="p-6 pb-3 lg:py-6 lg:px-6">
                  <div className="flex items-center justify-between lg:justify-start gap-2 mb-2 lg:mb-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#ff7230] bg-[#ff7230]/10 px-2 py-0.5 rounded">
                      {tier.tag}
                    </span>
                    <span className="lg:hidden font-mono text-xs font-bold text-neutral-400">
                      {tier.number}
                    </span>
                  </div>
                  <h3 className="text-lg lg:text-base font-bold text-neutral-900 group-hover:text-[#ff7230] transition-colors leading-snug">
                    {tier.tierName}
                  </h3>
                </div>

                {/* Col 2: When to Choose */}
                <div className="px-6 py-2 lg:py-6 lg:px-6 text-xs sm:text-sm text-neutral-700 leading-relaxed">
                  <span className="lg:hidden block font-bold uppercase tracking-wider text-neutral-900 text-[11px] mb-1">
                    When to Choose:
                  </span>
                  <p className="text-neutral-600 font-normal">{tier.whenToChoose}</p>
                </div>

                {/* Col 3: Engineering Scope */}
                <div className="px-6 py-2 lg:py-6 lg:px-6 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  <span className="lg:hidden block font-bold uppercase tracking-wider text-neutral-900 text-[11px] mb-1">
                    Engineering &amp; Integration Scope:
                  </span>
                  <p className="font-normal">{tier.engineeringScope}</p>
                </div>

                {/* Col 4: Cost & Operating Profile */}
                <div className="px-6 pt-2 pb-6 lg:py-6 lg:px-6 text-xs sm:text-sm text-neutral-600 leading-relaxed lg:bg-neutral-50/40">
                  <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200/70 lg:p-0 lg:rounded-none lg:bg-transparent lg:border-0">
                    <span className="lg:hidden block font-bold uppercase tracking-wider text-neutral-900 text-[11px] mb-1">
                      Cost &amp; Operating Profile:
                    </span>
                    <span>{tier.costProfile}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
