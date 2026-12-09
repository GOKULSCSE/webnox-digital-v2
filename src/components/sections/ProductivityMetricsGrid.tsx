"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useInView, useReducedMotion } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

interface MetricCardItem {
  id: string;
  tag: string;
  target: number;
  decimals?: number;
  suffix: string;
  description: string;
  highlighted?: boolean;
}

const METRICS_ITEMS: MetricCardItem[] = [
  {
    id: "issues-resolved",
    tag: "Issue Resolution",
    target: 13.8,
    decimals: 1,
    suffix: "%",
    description: "More Issues Resolved per Hour",
    highlighted: true,
  },
  {
    id: "productivity-uplift",
    tag: "Workforce Impact",
    target: 35,
    decimals: 0,
    suffix: "%",
    description: "Higher Productivity for Less-Experienced Workers",
  },
  {
    id: "first-release",
    tag: "Delivery Speed",
    target: 2,
    decimals: 0,
    suffix: " Weeks",
    description: "to First Release",
  },
  {
    id: "workflows-automated",
    tag: "Automation Scale",
    target: 50,
    decimals: 0,
    suffix: "+",
    description: "Workflows Automated",
  },
  {
    id: "eval-pass-rate",
    tag: "Model Reliability",
    target: 95,
    decimals: 0,
    suffix: "%",
    description: "AI Evaluation Pass Rate",
  },
  {
    id: "processing-time",
    tag: "Cycle Efficiency",
    target: 40,
    decimals: 0,
    suffix: "%",
    description: "Reduction in Processing Time",
    highlighted: true,
  },
];

function AnimatedMetricValue({
  target,
  decimals = 0,
  suffix,
  active,
  reducedMotion,
}: {
  target: number;
  decimals?: number;
  suffix: string;
  active: boolean;
  reducedMotion: boolean;
}) {
  const [displayValue, setDisplayValue] = useState<string>(() =>
    (0).toFixed(decimals)
  );

  useEffect(() => {
    if (reducedMotion || !active) return;

    let rafId = 0;
    const duration = 1200;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplayValue(current.toFixed(decimals));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplayValue(target.toFixed(decimals));
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, target, decimals, reducedMotion]);

  const shownValue = reducedMotion ? target.toFixed(decimals) : displayValue;

  return (
    <span className="tabular-nums">
      {shownValue}
      {suffix}
    </span>
  );
}

export default function ProductivityMetricsGrid() {
  const gridRef = useRef<HTMLDivElement>(null);
  const cardMotionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isInView = useInView(gridRef, { once: true, amount: 0.15 });
  const prefersReducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const container = gridRef.current;
    if (!container || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = cardMotionRefs.current.filter(Boolean) as HTMLDivElement[];
      if (!cards.length) return;

      // Scroll-driven up/down motion: scrolling down lifts cards up, scrolling up returns them down
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top 95%",
          end: "bottom 20%",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      cards.forEach((card, idx) => {
        const row = Math.floor(idx / 3); // 0 = top row, 1 = bottom row
        const col = idx % 3; // 0, 1, 2
        // Column stagger for staircase wave: col 0 -> col 2 -> col 1
        const colDelay = col === 0 ? 0 : col === 2 ? 0.06 : 0.12;
        const startOffset = row * 0.18 + colDelay;
        const startY = row === 0 ? (col === 1 ? 110 : 80) : (col === 1 ? 150 : 120);
        const endParallaxY = col === 1 ? -14 : -28;

        gsap.set(card, {
          y: startY,
          opacity: 0.15,
          scale: 0.96,
        });

        // Rise into place smoothly on scroll down (reverses back down on scroll up)
        tl.to(
          card,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.45,
            ease: "power2.out",
          },
          startOffset
        ).to(
          card,
          {
            y: endParallaxY,
            duration: 0.55,
            ease: "none",
          },
          startOffset + 0.45
        );
      });
    }, gridRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div ref={gridRef} className="relative w-full pt-4 pb-8 lg:pb-14">
      {/* Subtle Ambient Glow behind Cards for Depth */}
      <div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[420px] pointer-events-none -z-10"
        style={{
          background:
            "radial-gradient(ellipse 72% 58% at 50% 50%, rgba(255, 114, 48, 0.085) 0%, rgba(255, 137, 53, 0.03) 48%, transparent 74%)",
        }}
        aria-hidden="true"
      />

      {/* 3 + 3 Grid (2 rows of 3 cards on desktop) with Floating Staircase Offset */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 items-stretch">
        {METRICS_ITEMS.map((item, idx) => {
          const isStaggeredDown = idx % 3 === 1;
          const staircaseOffsetClass = isStaggeredDown
            ? "lg:translate-y-8"
            : "lg:-translate-y-2";

          return (
            <div key={item.id} className={`${staircaseOffsetClass} flex`}>
              {/* Scroll-Scrubbed Vertical Motion Wrapper */}
              <div
                ref={(el) => {
                  cardMotionRefs.current[idx] = el;
                }}
                className="w-full flex will-change-transform"
              >
                {/* Interactive Hover Card */}
                <div
                  className={`relative w-full rounded-[22px] p-6 sm:p-7 flex flex-col justify-between min-h-[250px] sm:min-h-[285px] overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.015] ${
                    item.highlighted
                      ? "text-white border border-[#ff8935]/40 shadow-[0_18px_45px_-14px_rgba(255,94,0,0.42)] hover:shadow-[0_26px_60px_-14px_rgba(255,94,0,0.55)]"
                      : "bg-white/95 text-[#12141a] border border-neutral-200/80 shadow-[0_10px_32px_-14px_rgba(18,20,26,0.08)] hover:border-[#FF7230]/35 hover:shadow-[0_22px_48px_-14px_rgba(18,20,26,0.14)]"
                  }`}
                  style={
                    item.highlighted
                      ? {
                          background:
                            "linear-gradient(135deg, #FF7230 0%, #FF6A2F 32%, #FF8935 68%, #FF532B 100%)",
                        }
                      : undefined
                  }
                >
                  {/* Subtle Animated Light Reflection on Highlighted Orange Card */}
                  {item.highlighted && !prefersReducedMotion && (
                    <motion.div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-y-12 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      initial={{ x: "-140%" }}
                      animate={{ x: ["-140%", "320%"] }}
                      transition={{
                        duration: 4.8,
                        repeat: Infinity,
                        repeatDelay: 2.6,
                        ease: "easeInOut",
                      }}
                    />
                  )}

                  {/* Top Dot + Label */}
                  <div className="relative z-10 flex items-center gap-2.5">
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        item.highlighted ? "bg-white" : "bg-[#FF7230]"
                      }`}
                    />
                    <span
                      className={`text-xs sm:text-[13px] font-medium tracking-tight ${
                        item.highlighted ? "text-white/95" : "text-neutral-700"
                      }`}
                    >
                      {item.tag}
                    </span>
                  </div>

                  {/* Bottom Metric + Divider + Description */}
                  <div className="relative z-10 mt-12 sm:mt-16">
                    <div
                      className={`text-3xl sm:text-[40px] font-semibold tracking-tight leading-none ${
                        item.highlighted ? "text-white" : "text-[#12141a]"
                      }`}
                    >
                      <AnimatedMetricValue
                        target={item.target}
                        decimals={item.decimals}
                        suffix={item.suffix}
                        active={isInView}
                        reducedMotion={prefersReducedMotion}
                      />
                    </div>

                    <div
                      className={`h-px w-full my-4 ${
                        item.highlighted ? "bg-white/25" : "bg-neutral-200/90"
                      }`}
                    />

                    <p
                      className={`text-xs sm:text-[13.5px] leading-relaxed font-normal ${
                        item.highlighted ? "text-white/90" : "text-neutral-600"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
