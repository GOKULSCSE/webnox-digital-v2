"use client";


import dynamic from "next/dynamic";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
const PatternWaves = dynamic(() => import("@/components/PatternWaves"), { ssr: false });

/**
 * Halftone Dot Matrix Band
 * Renders the glowing diagonal amber/orange band with dynamic PatternWaves silk dots.
 */
function HalftoneDotBand({
  className = "",
  style = {},
  columns = 160,
  rows = 7,
  spacing = 24,
}: {
  className?: string;
  style?: React.CSSProperties;
  columns?: number;
  rows?: number;
  spacing?: number;
}) {
  const width = columns * spacing;
  const height = rows * spacing;

  return (
    <div
      className={`absolute pointer-events-none select-none ${className}`}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        ...style,
      }}
      aria-hidden="true"
    >
      {/* Dynamic Animated Silk Waves of Dots */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <PatternWaves
          preset="silk"
          pattern="dot"
          wave="silk"
          characters=".:-=+*#%@"
          shadowColor="#442508"
          color="#c06b2e"
          accentColor="#f69653"
          highlightColor="#ffb87a"
          backgroundColor="transparent"
          spacing={15}
          markSize={0.96}
          depth={0.42}
          light={0}
          shine={0.85}
          contrast={1.05}
          speed={0.35}
          scale={1.2}
          direction={20}
          fade="none"
          fadeSize={0}
          opacity={1}
          interactive={true}
          cursorSize={100}
          cursorStrength={1.0}
          intro={false}
          paused={false}
          className="w-full h-full"
        />
      </div>
    </div>
  );
}

export default function ConversionCta() {
  return (
    <section
      id="contact"
      className="relative w-full bg-[#160a04] text-white overflow-hidden py-16 sm:py-20 lg:py-24 xl:py-28 selection:bg-[#ff5e00] selection:text-white"
    >
      {/* Deep Background Gradient Base */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 82% 50%, #2e1307 0%, #1a0b04 45%, #130702 100%)",
        }}
        aria-hidden="true"
      />

      {/* Ambient Orange Glow behind the 3D sculpture */}
      <div
        className="absolute right-0 lg:right-[-4%] top-[52%] sm:top-[55%] lg:top-[57%] -translate-y-1/2 w-[750px] lg:w-[1100px] h-[750px] lg:h-[1100px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 114, 48, 0.48) 0%, rgba(255, 94, 0, 0.24) 36%, transparent 70%)",
          filter: "blur(70px)",
        }}
        aria-hidden="true"
      />

      {/* Subtle Top-Left Warm Vignette */}
      <div
        className="absolute left-[-10%] top-[-10%] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 114, 48, 0.08) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
        aria-hidden="true"
      />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left Column: Logo, Heading, Description, CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left relative z-20">
            {/* Webnox Logo */}
            <div className="mb-6 sm:mb-9">
              <Image
                src="/images/Webnox logo White.svg"
                alt="Webnox"
                width={140}
                height={28}
                className="h-6 sm:h-7 w-auto object-contain"
                style={{ width: "auto" }}
                priority
              />
            </div>

            {/* Headline */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[46px] xl:text-[50px] font-bold tracking-tight text-white leading-[1.15]">
              Ready to Build a Custom AI{" "}
              <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF7230] via-[#FF6A2F] to-[#FF8935]">
                for Your Business?
              </span>
            </h2>

            {/* Description */}
            <p className="mt-4 sm:mt-6 text-neutral-200 text-xs sm:text-sm md:text-base font-light leading-relaxed max-w-xl">
              Talk with our senior AI team to see how a custom LLM can automate your daily operations, cut manual costs, and protect your company data. In a quick 30-minute call, we will review your business goals, discuss realistic costs and give you a clear project roadmap with zero obligation.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-6 mt-7 sm:mt-10 w-full sm:w-auto">
              {/* Primary White Button */}
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-[0_4px_20px_rgba(255,255,255,0.15)] hover:shadow-[0_6px_25px_rgba(255,114,48,0.35)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <span>Book a Free AI Consultation</span>
                <ArrowRight className="w-4 h-4 text-[#FF7230]" />
              </Link>

              {/* Secondary Link */}
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-1.5 text-white hover:text-[#FF7230] font-semibold text-sm sm:text-base transition-colors duration-200 group cursor-pointer text-center px-4 py-3"
              >
                <span>Request a 2-Week Sandbox PoC</span>
                <ArrowUpRight className="w-4 h-4 text-white/90 group-hover:text-[#FF7230] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: 3D Infinity Sculpture & Pedestal with locked Halftone Dot Band */}
          <div className="lg:col-span-5 relative flex items-center lg:items-end justify-center lg:justify-end z-10 mt-6 lg:mt-0">
            <div className="relative w-full max-w-[440px] sm:max-w-[620px] lg:max-w-[920px] xl:max-w-[1020px] 2xl:max-w-[1120px] lg:translate-x-6 xl:translate-x-12 translate-y-4 sm:translate-y-12 lg:translate-y-24">
              {/* Halftone Dot Matrix Band anchored in same coordinate space */}
              <HalftoneDotBand
                columns={160}
                rows={7}
                spacing={24}
                className="opacity-85 sm:opacity-95 z-0"
                style={{
                  left: "50%",
                  top: "84.95%",
                  transform: "translate(-50%, -100%) rotate(-8.494deg)",
                  transformOrigin: "50% 100%",
                }}
              />

              <Image
                src="/images/startyouraiproject.webp"
                alt="Webnox LLM Development Partner"
                width={800}
                height={533}
                style={{
                  clipPath: "polygon(-10% -10%, 110% -10%, 110% 71.5%, -10% 98.4%)",
                  WebkitClipPath: "polygon(-10% -10%, 110% -10%, 110% 71.5%, -10% 98.4%)",
                  transformOrigin: "50% 84.95%",
                }}
                className="relative z-10 w-full h-auto object-contain scale-110 sm:scale-145 lg:scale-170 xl:scale-185 2xl:scale-195 transform transition-transform duration-500 hover:brightness-110"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
