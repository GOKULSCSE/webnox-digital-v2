"use client";

import React from "react";
import {
  Sparkles,
  Settings,
  HelpCircle,
  Cloud,
  DollarSign,
  Percent,
  BarChart3,
  Lock,
  ArrowRight,
  Database,
  Cpu,
  Brain,
  ShieldCheck,
  Layers,
  Workflow,
  CheckCircle2,
} from "lucide-react";

export default function OverviewMetrics() {
  return (
    <section className="relative w-full py-16 sm:py-24 lg:py-28 bg-[#fdfaf6] border-t border-neutral-200/70 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Top Header: Left Title, Right Description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start mb-10 sm:mb-16">
          <div className="lg:col-span-7 flex flex-col">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/80 border border-orange-200 text-[#ff5e00] text-xs font-semibold uppercase tracking-wider mb-3 w-fit">
              Production Engineering Benchmark
            </div>
            {/* Main Heading H2 */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#12141a] leading-[1.18]">
              Moving Beyond Simple Demos: We Build AI That Actually Works in Production
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center lg:pt-2 text-neutral-600 text-xs sm:text-sm md:text-base leading-relaxed space-y-3 sm:space-y-4">
            <p>
              Anyone can connect a basic AI chatbot. The real challenge is making AI work
              reliably inside your everyday business systems without crashing, leaking
              confidential data, or slowing down your team.
            </p>
            <p className="font-medium text-neutral-700">
              As an established artificial intelligence development company in india, Webnox Digital
              builds production grade software designed to scale:
            </p>
          </div>
        </div>

        {/* Middle Feature Banner: Measured Impact & Engineering Milestones */}
        <div
          className="relative w-full rounded-[22px] sm:rounded-[34px] p-6 sm:p-10 lg:p-12 text-white shadow-[0_16px_40px_rgba(255,114,48,0.22)] overflow-hidden border border-white/20 mb-8 sm:mb-10"
          style={{
            background:
              "linear-gradient(96.82deg, #FF7230 8.11%, #FF6A2F 28.74%, #FF7631 43.14%, #FF8935 63.76%, #FF532B 87.55%)",
          }}
        >
          {/* Subtle Ambient Sheen */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-[100px] pointer-events-none" />

          {/* Banner Heading */}
          <div className="relative z-10 pb-6 mb-7 sm:mb-8 border-b border-white/25">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white">
              Measured Impact &amp; Engineering Milestones
            </h3>
          </div>

          {/* 6 Milestones Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 relative z-10">
            {[
              {
                num: "01",
                metric: "15+ Years",
                label: "Software Engineering Heritage",
              },
              {
                num: "02",
                metric: "2,570+",
                label: "Global Clients Served Across 20+ Countries",
              },
              {
                num: "03",
                metric: "2.8B+ Hours",
                label: "of Manual Operational Work Automated",
              },
              {
                num: "04",
                metric: "75%",
                label: "Average Query Resolution via Custom AI Systems",
              },
              {
                num: "05",
                metric: "35%",
                label: "Higher Conversions via Contextual Personalization",
              },
              {
                num: "06",
                metric: "100% In-House Team",
                label: "Coimbatore Headquarters + Global Delivery",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="flex items-start gap-4 rounded-2xl bg-white/[0.1] border border-white/20 p-5 sm:p-6 backdrop-blur-sm"
              >
                <div className="relative flex-shrink-0 w-11 h-11 rounded-full p-[1.5px] bg-gradient-to-b from-white/50 via-white/20 to-white/5 shadow-[0_6px_20px_rgba(0,0,0,0.18),inset_0_1px_2px_rgba(255,255,255,0.7)] backdrop-blur-md flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-white/15 border border-white/35 flex items-center justify-center shadow-inner">
                    <span className="font-mono text-xs font-black text-white tracking-widest drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]">
                      {item.num}
                    </span>
                  </div>
                  <span className="absolute -top-0.5 right-1 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
                </div>

                <div>
                  <span className="text-xl sm:text-2xl font-bold text-white tracking-tight block leading-tight">
                    {item.metric}
                  </span>
                  <span className="mt-1.5 block text-xs sm:text-sm text-white/90 font-medium leading-snug">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scoped CSS Keyframes for Rich Graphical Action */}
        <style>{`
          @keyframes floatGentle {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-7px); }
          }
          @keyframes floatReverse {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(7px); }
          }
          @keyframes streamPulse {
            0% { transform: translateX(-100%); opacity: 0; }
            20% { opacity: 1; }
            80% { opacity: 1; }
            100% { transform: translateX(350%); opacity: 0; }
          }
        `}</style>

        {/* Bottom 4 Cards with Neumorphic/Embossed Visual Top Graphic matching existing page layouts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {/* Card 1: Connected to Your Existing Software */}
          <div className="group bg-white rounded-[26px] sm:rounded-[30px] p-6 sm:p-7 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.06)] hover:border-orange-500/30 transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div>
              {/* Graphic 1: Concentric Cog Rings & Connected Floating Chips */}
              <div className="w-full h-40 rounded-2xl bg-gradient-to-b from-[#f8fafc] to-[#eef2f6] border border-neutral-200/60 relative overflow-hidden flex items-center justify-center mb-6">
                <div className="absolute w-32 h-32 rounded-full border border-neutral-200/80 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full border border-neutral-300/70 border-dashed flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white shadow-md border border-neutral-200 flex items-center justify-center text-[#FF7230]">
                      <Settings className="w-8 h-8 animate-spin [animation-duration:12s]" />
                    </div>
                  </div>
                </div>

                <div
                  className="absolute left-5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl bg-white shadow-md border border-neutral-200 flex items-center justify-center text-neutral-400 z-10"
                  style={{ animation: "floatGentle 4s ease-in-out infinite" }}
                >
                  <Database className="w-4 h-4 text-neutral-600" />
                </div>

                <div
                  className="absolute right-5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl bg-white shadow-md border border-neutral-200 flex items-center justify-center text-neutral-400 z-10"
                  style={{ animation: "floatReverse 4.5s ease-in-out 0.5s infinite" }}
                >
                  <Cloud className="w-4 h-4 text-neutral-600" />
                </div>

                <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 h-px bg-neutral-200/80 -z-0 overflow-hidden">
                  <div
                    className="w-16 h-full bg-gradient-to-r from-transparent via-[#FF7230]/70 to-transparent"
                    style={{ animation: "streamPulse 3s linear infinite" }}
                  />
                </div>
              </div>

              {/* H3 Title */}
              <h3 className="text-lg sm:text-xl font-bold text-[#12141a] tracking-tight leading-snug mb-3">
                Connected to Your Existing Software
              </h3>

              {/* Description */}
              <p className="text-sm text-neutral-600 leading-relaxed font-normal">
                We connect AI models directly to your current websites, mobile apps, CRM, and
                internal databases so your team can use AI without changing how they work.
              </p>
            </div>
          </div>

          {/* Card 2: Complete, Ready-to-Use Software */}
          <div className="group bg-white rounded-[26px] sm:rounded-[30px] p-6 sm:p-7 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.06)] hover:border-orange-500/30 transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div>
              {/* Graphic 2: Embossed Grid Tiles with Live Action */}
              <div className="w-full h-40 rounded-2xl bg-gradient-to-b from-[#f8fafc] to-[#eef2f6] border border-neutral-200/60 relative overflow-hidden flex items-center justify-center mb-6">
                <div className="grid grid-cols-3 gap-2.5 z-10">
                  <div className="w-11 h-11 rounded-xl bg-white shadow-sm border border-neutral-200 flex items-center justify-center text-[#FF7230]">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-white shadow-sm border border-neutral-200 flex items-center justify-center text-blue-500">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-white shadow-sm border border-neutral-200 flex items-center justify-center text-emerald-500">
                    <Lock className="w-5 h-5" />
                  </div>
                </div>

                <div className="absolute inset-0 bg-radial from-orange-500/10 to-transparent pointer-events-none" />
              </div>

              {/* H3 Title */}
              <h3 className="text-lg sm:text-xl font-bold text-[#12141a] tracking-tight leading-snug mb-3">
                Complete, Ready-to-Use Software
              </h3>

              {/* Description */}
              <p className="text-sm text-neutral-600 leading-relaxed font-normal">
                You get a fully tested, production-ready product with clean user screens, secure
                logins, and dependable performance from day one, not an unfinished demo.
              </p>
            </div>
          </div>

          {/* Card 3: Engineers Who Work With Your Team */}
          <div className="group bg-white rounded-[26px] sm:rounded-[30px] p-6 sm:p-7 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.06)] hover:border-orange-500/30 transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div>
              {/* Graphic 3: Engineering Review & Workflow Sync */}
              <div className="w-full h-40 rounded-2xl bg-gradient-to-b from-[#f8fafc] to-[#eef2f6] border border-neutral-200/60 relative overflow-hidden flex items-center justify-center mb-6">
                <div className="relative flex items-center gap-3 z-10">
                  <div
                    className="w-11 h-11 rounded-xl bg-white shadow-sm border border-neutral-200 flex items-center justify-center text-[#FF7230]"
                    style={{ animation: "floatGentle 4s ease-in-out infinite" }}
                  >
                    <Cpu className="w-5 h-5" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-neutral-400" />
                  <div
                    className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF7230] to-[#FF532B] shadow-md flex items-center justify-center text-white"
                    style={{ animation: "floatReverse 4s ease-in-out 0.3s infinite" }}
                  >
                    <Workflow className="w-5 h-5" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-neutral-400" />
                  <div
                    className="w-11 h-11 rounded-xl bg-white shadow-sm border border-neutral-200 flex items-center justify-center text-emerald-500"
                    style={{ animation: "floatGentle 4s ease-in-out 0.6s infinite" }}
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* H3 Title */}
              <h3 className="text-lg sm:text-xl font-bold text-[#12141a] tracking-tight leading-snug mb-3">
                Engineers Who Work With Your Team
              </h3>

              {/* Description */}
              <p className="text-sm text-neutral-600 leading-relaxed font-normal">
                Our senior developers review your business processes and clean your data first,
                making sure the AI solves the right problems before writing code.
              </p>
            </div>
          </div>

          {/* Card 4: Working Software in 4 to 8 Weeks */}
          <div className="group bg-white rounded-[26px] sm:rounded-[30px] p-6 sm:p-7 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.06)] hover:border-orange-500/30 transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div>
              {/* Graphic 4: Radar Pulse & Speed Badge */}
              <div className="w-full h-40 rounded-2xl bg-gradient-to-b from-[#f8fafc] to-[#eef2f6] border border-neutral-200/60 relative overflow-hidden flex items-center justify-center mb-6">
                <div className="relative flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full border border-orange-500/30 animate-ping [animation-duration:3s]" />
                  <div className="absolute w-14 h-14 rounded-full bg-gradient-to-br from-[#FF7230] to-[#FF532B] shadow-md flex items-center justify-center text-white font-bold text-xs">
                    4-8 Wks
                  </div>
                </div>
              </div>

              {/* H3 Title */}
              <h3 className="text-lg sm:text-xl font-bold text-[#12141a] tracking-tight leading-snug mb-3">
                Working Software in 4 to 8 Weeks
              </h3>

              {/* Description */}
              <p className="text-sm text-neutral-600 leading-relaxed font-normal">
                Using our AI-assisted development workflow, we build and deploy your custom solution
                in clear, fixed stages so you see progress every week.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
