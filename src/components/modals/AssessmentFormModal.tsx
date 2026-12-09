"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  X,
} from "lucide-react";

interface AssessmentFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MODAL_TESTIMONIALS = [
  {
    initials: "SJ",
    name: "Sarah Jenkins",
    role: "Head of Operations, FinEdge",
    quote:
      "Partnering with Webnox was one of the best decisions we made for our brand. From the very first discovery call, the team took the time to understand our complex workflows and delivered a resilient AI system.",
  },
  {
    initials: "ER",
    name: "Elena Rostova",
    role: "VP of Product, NexusAI",
    quote:
      "Webnox engineered our enterprise AI pipeline with incredible precision. They took our proprietary logic and turned it into an autonomous, production-ready system in just four weeks.",
  },
  {
    initials: "DC",
    name: "David Chen",
    role: "CTO, HyperScale Systems",
    quote:
      "Most agencies talk about AI hype. Webnox actually builds scalable infrastructure. Zero data retention, full source code delivery, and flawless execution from day one.",
  },
  {
    initials: "MV",
    name: "Marcus Vance",
    role: "Co-Founder, Aura Health",
    quote:
      "From requirement discovery to final testing, Webnox showed unparalleled engineering rigor. Truly the most capable and reliable AI development partner we've ever worked with.",
  },
];

const COUNTRY_CODES = [
  "+91",
  "+1",
  "+44",
  "+971",
  "+61",
  "+65",
];

interface RequirementFormState {
  name: string;
  email: string;
  countryCode: string;
  contactNumber: string;
  companyName: string;
  projectDescription: string;
}

const INITIAL_FORM_STATE: RequirementFormState = {
  name: "",
  email: "",
  countryCode: "+91",
  contactNumber: "",
  companyName: "",
  projectDescription: "",
};

/**
 * Secondary split-panel pop-up form styled after the reference screenshot
 * and adapted to Webnox Digital's Obsidian + Warm Cream + Solar Orange theme.
 * Triggered by secondary CTA buttons across the site.
 */
export function AssessmentFormModal({ isOpen, onClose }: AssessmentFormModalProps) {
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [formData, setFormData] = useState<RequirementFormState>(INITIAL_FORM_STATE);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleClose]);

  const currentTestimonial = MODAL_TESTIMONIALS[testimonialIndex];

  const handlePrevTestimonial = () => {
    setTestimonialIndex((prev) =>
      prev === 0 ? MODAL_TESTIMONIALS.length - 1 : prev - 1,
    );
  };

  const handleNextTestimonial = () => {
    setTestimonialIndex((prev) =>
      prev === MODAL_TESTIMONIALS.length - 1 ? 0 : prev + 1,
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_STATE);
    setIsSubmitted(false);
    handleClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={handleClose}
          data-lenis-prevent
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/75 p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="requirement-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 14 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative w-full max-w-5xl rounded-3xl overflow-hidden border border-white/10 shadow-[0_32px_100px_rgba(0,0,0,0.55)] my-auto max-h-[92vh] overflow-y-auto grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Left Side: Dark Obsidian + Webnox Solar Orange Ambient Panel */}
            <div className="relative lg:col-span-6 bg-[#070403] px-6 sm:px-9 py-8 sm:py-10 flex flex-col justify-between overflow-hidden text-white">
              {/* Flowing Solar Orange diagonal light streaks matching reference SS in Webnox palette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-20 h-[420px] w-[420px] rounded-full opacity-75 blur-[95px]"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,114,48,0.82) 0%, rgba(255,83,43,0.45) 45%, transparent 75%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 h-[320px] w-[320px] rounded-full opacity-50 blur-[90px]"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,137,53,0.55) 0%, rgba(255,94,0,0.2) 55%, transparent 80%)",
                }}
              />

              <div className="relative z-10 mb-6 sm:mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Ready to Build Smarter?
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-white/85 leading-relaxed">
                  Hear from our clients and why 2,570+ businesses trust Webnox Digital
                </p>
              </div>

              {/* Glass Testimonial Card */}
              <div className="relative z-10 rounded-2xl border border-white/15 bg-black/65 backdrop-blur-md p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                {/* Orange Quote Mark */}
                <div
                  aria-hidden="true"
                  className="text-4xl font-black leading-none text-[#FF7230] mb-3 select-none font-serif"
                >
                  &ldquo;
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-white/90 min-h-[92px]">
                  {currentTestimonial.quote}
                </p>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-[#FF7230] to-[#FF532B] text-xs font-bold text-white shadow-md">
                      {currentTestimonial.initials}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white leading-tight">
                        {currentTestimonial.name}
                      </p>
                      <p className="text-xs text-white/65 mt-0.5">
                        {currentTestimonial.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrevTestimonial}
                      aria-label="Previous client testimonial"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-[#FF7230] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextTestimonial}
                      aria-label="Next client testimonial"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-[#FF7230] transition-colors cursor-pointer"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Clean Warm Cream / White Requirement Form Panel */}
            <div className="relative lg:col-span-6 bg-[#fdfaf6] px-6 sm:px-9 py-7 sm:py-9 text-[#141414]">
              {/* Top Right Close Button */}
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close requirement form"
                className="absolute top-5 right-5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#e6dcd2] bg-white text-neutral-600 hover:border-[#FF7230] hover:text-[#FF532B] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center py-12 text-center space-y-4">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF4EE] text-[#FF532B]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#141414]">
                    Requirements Received
                  </h3>
                  <p className="max-w-sm text-sm text-neutral-600 leading-relaxed">
                    Thank you, <span className="font-semibold text-[#141414]">{formData.name || "there"}</span>. Our technical experts will review your objectives and respond to{" "}
                    <span className="font-semibold text-[#141414]">{formData.email}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#FF7230] to-[#FF532B] px-8 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(255,94,0,0.28)] hover:brightness-105 transition-all cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <h3
                    id="requirement-modal-title"
                    className="text-base sm:text-[17px] leading-snug text-[#141414] pr-9 mb-6"
                  >
                    <span className="font-bold">Share Your Requirements</span>{" "}
                    <span className="text-neutral-700 font-normal">
                      to help our experts understand your business objectives and create your customized plan.
                    </span>
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Row 1: Name & Email* */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <input
                          type="text"
                          aria-label="Name"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, name: e.target.value }))
                          }
                          placeholder="Name"
                          className="w-full border-b border-[#d8cec4] bg-transparent py-2 text-sm text-[#141414] placeholder:text-neutral-500 focus:border-[#FF7230] focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <input
                          type="email"
                          required
                          aria-label="Email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder="Email*"
                          className="w-full border-b border-[#d8cec4] bg-transparent py-2 text-sm text-[#141414] placeholder:text-neutral-500 focus:border-[#FF7230] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Row 2: Country Code + Contact Number* & Company Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-end">
                      <div className="flex items-end gap-2 border-b border-[#d8cec4] focus-within:border-[#FF7230] transition-colors">
                        <select
                          aria-label="Country code"
                          value={formData.countryCode}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              countryCode: e.target.value,
                            }))
                          }
                          className="bg-transparent py-2 pr-1 text-sm font-medium text-[#141414] focus:outline-none cursor-pointer"
                        >
                          {COUNTRY_CODES.map((code) => (
                            <option key={code} value={code}>
                              {code}
                            </option>
                          ))}
                        </select>
                        <input
                          type="tel"
                          required
                          aria-label="Contact Number"
                          value={formData.contactNumber}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              contactNumber: e.target.value,
                            }))
                          }
                          placeholder="Contact Number*"
                          className="w-full bg-transparent py-2 text-sm text-[#141414] placeholder:text-neutral-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <input
                          type="text"
                          aria-label="Company Name"
                          value={formData.companyName}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              companyName: e.target.value,
                            }))
                          }
                          placeholder="Company Name"
                          className="w-full border-b border-[#d8cec4] bg-transparent py-2 text-sm text-[#141414] placeholder:text-neutral-500 focus:border-[#FF7230] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Row 3: Describe your project */}
                    <div>
                      <textarea
                        rows={2}
                        aria-label="Describe your project"
                        value={formData.projectDescription}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            projectDescription: e.target.value,
                          }))
                        }
                        placeholder="Describe your project (Help us come back better prepared)"
                        className="w-full border-b border-[#d8cec4] bg-transparent py-2 text-sm text-[#141414] placeholder:text-neutral-500 focus:border-[#FF7230] focus:outline-none transition-colors resize-y"
                      />
                    </div>

                    {/* Submit Row */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full rounded-full bg-gradient-to-r from-[#FF7230] to-[#FF532B] px-9 py-3.5 text-sm font-bold text-white shadow-[0_10px_28px_rgba(255,94,0,0.3)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
                      >
                        Submit
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
