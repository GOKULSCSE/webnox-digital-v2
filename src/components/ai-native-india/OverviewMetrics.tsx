"use client";

import React from "react";
import {
  Settings,
  Users,
  Layers,
  Globe2,
  Award,
  ArrowRight,
} from "lucide-react";

const MILESTONES = [
  {
    number: "01",
    stat: "15+ Years",
    label: "Software Development Experience",
    icon: Settings,
  },
  {
    number: "02",
    stat: "2,570+",
    label: "Clients Served",
    icon: Users,
  },
  {
    number: "03",
    stat: "20+",
    label: "Own Digital Products",
    icon: Layers,
  },
  {
    number: "04",
    stat: "20+",
    label: "Countries Served",
    icon: Globe2,
  },
  {
    number: "05",
    stat: "15+",
    label: "Awards and Recognition",
    icon: Award,
  },
];

export default function OverviewMetrics() {
  return (
    <section
      id="overview"
      className="relative w-full py-16 sm:py-24 lg:py-28 bg-[#fdfaf6] border-t border-neutral-200/70 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Top Header: Left Title, Right Description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start mb-10 sm:mb-16">
          <div className="lg:col-span-6 flex flex-col">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#12141a] leading-[1.18]">
              Custom AI Development Company in India for Business Innovation
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center lg:pt-1 text-neutral-600 text-xs sm:text-sm md:text-base leading-relaxed">
            <p>
              An AI native approach makes software smarter by integrating artificial intelligence into everyday business operations. At Webnox Digital, we develop AI-powered applications and intelligent agents that automatically process data, handle repetitive tasks, respond to requests, manage workflows and connect different business systems. From understanding your requirements and identifying automation opportunities to developing, integrating, testing and deploying AI solutions, we manage the process end to end. Our solutions combine Generative AI, LLMs, AI agents and workflow automation to reduce manual effort, improve operational efficiency and help businesses complete tasks faster with greater accuracy.
            </p>
          </div>
        </div>

        {/* Middle Feature Banner: Webnox Orange Gradient Card for 4-Week AI Idea Launch */}
        <div
          className="relative w-full rounded-[22px] sm:rounded-[34px] p-6 sm:p-10 lg:p-14 text-white shadow-[0_16px_40px_rgba(255,114,48,0.22)] overflow-hidden border border-white/20 mb-14 sm:mb-20"
          style={{
            background:
              "linear-gradient(96.82deg, #FF7230 8.11%, #FF6A2F 28.74%, #FF7631 43.14%, #FF8935 63.76%, #FF532B 87.55%)",
          }}
        >
          {/* Subtle Ambient Sheen */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="relative flex-shrink-0 w-12 h-12 rounded-full p-[1.5px] bg-gradient-to-b from-white/50 via-white/20 to-white/5 shadow-[0_6px_20px_rgba(0,0,0,0.18),inset_0_1px_2px_rgba(255,255,255,0.7)] backdrop-blur-md flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-white/15 border border-white/35 flex items-center justify-center shadow-inner">
                    <span className="font-mono text-xs font-black text-white tracking-widest drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]">
                      4W
                    </span>
                  </div>
                  <span className="absolute -top-0.5 right-1 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
                </div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                  Turn Your AI Idea into Reality in 4 Weeks
                </h3>
              </div>

              <p className="text-white/95 text-sm sm:text-base md:text-lg leading-relaxed font-normal">
                Ready to build smarter? Partner with Webnox Digital to transform your idea into an AI-powered product with expert development, intelligent automation and seamless integration.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 bg-white hover:bg-neutral-100 text-[#12141a] font-bold text-sm sm:text-base px-7 py-4 rounded-full shadow-[0_8px_28px_rgba(0,0,0,0.18)] hover:shadow-[0_12px_34px_rgba(0,0,0,0.26)] transition-all duration-300 hover:-translate-y-0.5 group cursor-pointer"
              >
                <span>Let&apos;s Build Your AI Product</span>
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FF7230] to-[#FF532B] text-white flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Part 2: Milestones That Define Our AI Expertise */}
        <div className="mb-10 sm:mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#12141a] leading-[1.18]">
                Milestones That Define Our AI Expertise
              </h2>
            </div>
            <div className="lg:col-span-5 text-neutral-600 text-xs sm:text-sm md:text-base leading-relaxed">
              <p>
                Our experience across software development, digital products and technology solutions provides a strong foundation for AI engineering.
              </p>
            </div>
          </div>
        </div>

        {/* Semantic Unordered List (<ul>) Displayed in a Single Horizontal Row on Desktop */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 xl:gap-5 list-none p-0 m-0">
          {MILESTONES.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.number}
                className="group relative bg-white rounded-[24px] p-6 border border-neutral-200/85 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_14px_36px_rgba(255,114,48,0.12)] hover:border-[#FF7230]/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Top Row: Icon Badge + Index Number */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF7230]/10 border border-[#FF7230]/20 text-[#FF532B] transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-[#FF7230] group-hover:to-[#FF532B] group-hover:text-white group-hover:border-transparent shadow-2xs">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-xs font-bold text-neutral-400 group-hover:text-[#FF532B] transition-colors">
                      {item.number}
                    </span>
                  </div>

                  {/* Subtle Accent Divider */}
                  <div className="h-px w-10 bg-[#FF7230]/35 group-hover:w-full transition-all duration-500 mb-4" />

                  {/* Metric Number */}
                  <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#FF7230] to-[#FF532B] tracking-tight whitespace-nowrap">
                    {item.stat}
                  </div>
                  <span className="sr-only"> – </span>

                  {/* Label */}
                  <p className="mt-2 text-sm xl:text-[15px] font-bold text-[#12141a] leading-snug">
                    {item.label}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
