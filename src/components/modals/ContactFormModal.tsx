"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Rocket,
  BrainCircuit,
  Cog,
  SquareTerminal,
  ChartNoAxesCombined,
  Database,
  Check,
  ArrowRight,
  Lock,
  CheckCircle2,
  X,
} from "lucide-react";

interface ContactFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CONTACT_SOLUTION_OPTIONS = [
  {
    id: "new-product",
    number: "01.",
    title: "I'm starting a new product",
    description:
      "I have an idea but need a website, app, SaaS product, or AI solution.",
    icon: Rocket,
  },
  {
    id: "build-ai",
    number: "02.",
    title: "I want to build with AI",
    description:
      "I need AI agents, chatbots, LLM applications, or generative AI.",
    icon: BrainCircuit,
  },
  {
    id: "repetitive-work",
    number: "03.",
    title: "My team has repetitive work",
    description:
      "I want to automate operations, approvals, customer support, or workflows.",
    icon: Cog,
  },
  {
    id: "existing-software",
    number: "04.",
    title: "I need AI in existing software",
    description:
      "I want to connect AI with my applications, APIs, databases, or ERP.",
    icon: SquareTerminal,
  },
  {
    id: "digital-growth",
    number: "05.",
    title: "I need more digital growth",
    description:
      "I want to improve SEO, AI search visibility, advertising, and lead generation.",
    icon: ChartNoAxesCombined,
  },
  {
    id: "custom-system",
    number: "06.",
    title: "I need a custom business system",
    description:
      "I need enterprise software, an internal platform, or a connected business solution.",
    icon: Database,
  },
];

interface ContactUsFormState {
  fullName: string;
  email: string;
  phone: string;
  requirements: string;
}

const INITIAL_FORM_STATE: ContactUsFormState = {
  fullName: "",
  email: "",
  phone: "",
  requirements: "",
};

/**
 * Pop-up modal replicating the Contact Us page's 6-card Interactive Architect Solution UI.
 * Triggered when clicking "Build Your AI Solution" in the Home page Hero section.
 */
export function ContactFormModal({ isOpen, onClose }: ContactFormModalProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(["build-ai"]);
  const [formData, setFormData] = useState<ContactUsFormState>(INITIAL_FORM_STATE);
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

  const toggleSelection = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_STATE);
    setSelectedIds(["build-ai"]);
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
          aria-labelledby="contact-form-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 14 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative w-full max-w-6xl rounded-3xl border border-[#eadfd4] bg-[#fcf8f2] p-5 sm:p-8 shadow-[0_32px_100px_rgba(0,0,0,0.45)] my-auto max-h-[92vh] overflow-y-auto"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close contact form"
              className="absolute top-4 right-4 sm:top-5 sm:right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e5d8cb] bg-white text-neutral-600 hover:border-[#ff7230] hover:text-[#ff532b] transition-colors cursor-pointer z-10"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-5 pr-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#ff5e00]">
                Architect Your Next AI Solution
              </p>
              <h2
                id="contact-form-modal-title"
                className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[#141414]"
              >
                Tell us where you want to start — we&apos;ll architect the right solution
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
              {/* Left Side: 6-Card Grid (2x3) from Contact Us UI */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                {CONTACT_SOLUTION_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const isSelected = selectedIds.includes(option.id);

                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => toggleSelection(option.id)}
                      className={`relative text-center rounded-2xl border p-5 transition-all duration-200 flex flex-col items-center cursor-pointer ${
                        isSelected
                          ? "border-[#FF7230] bg-[#FFF4EE] shadow-[0_10px_28px_rgba(255,114,48,0.12)]"
                          : "border-[#eae0d6] bg-white hover:border-[#ff7230]/50 hover:shadow-sm"
                      }`}
                    >
                      {isSelected && (
                        <span className="absolute top-3 right-3 inline-flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-[#FF7230] to-[#FF532B] text-white shadow-sm">
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                      )}

                      <div
                        className={`mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                          isSelected ? "text-[#FF532B]" : "text-neutral-500"
                        }`}
                      >
                        <Icon className="h-6 w-6 stroke-[1.75]" />
                      </div>

                      <h3
                        className={`text-sm sm:text-[15px] font-bold leading-snug mb-1.5 ${
                          isSelected ? "text-[#C84312]" : "text-[#141414]"
                        }`}
                      >
                        <span
                          className={`mr-1 font-mono text-xs ${
                            isSelected ? "text-[#FF532B]" : "text-neutral-400"
                          }`}
                        >
                          {option.number}
                        </span>
                        {option.title}
                      </h3>

                      <p className="text-xs leading-relaxed text-neutral-600 max-w-[260px]">
                        {option.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Right Side: Tell us about your requirement form */}
              <div className="lg:col-span-5 rounded-2xl border border-[#f2dfd0] bg-white p-5 sm:p-6 shadow-[0_12px_36px_rgba(20,20,20,0.06)]">
                {isSubmitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF4EE] text-[#FF532B]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="text-xl font-bold text-[#141414]">
                      Blueprint Request Submitted
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      Thank you, <span className="font-semibold text-[#141414]">{formData.fullName || "there"}</span>. We&apos;ve captured your{" "}
                      <span className="font-semibold text-[#141414]">
                        {selectedIds.length || 1}
                      </span>{" "}
                      selected focus area{selectedIds.length === 1 ? "" : "s"} and our architect will reach out to{" "}
                      <span className="font-semibold text-[#141414]">
                        {formData.email || "you"}
                      </span>{" "}
                      within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF7230] to-[#FF532B] px-5 py-2.5 text-sm font-bold text-white shadow-md hover:opacity-95 transition-opacity cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="text-lg sm:text-xl font-bold text-[#141414]">
                        Tell us about your requirement
                      </h3>
                      <span className="shrink-0 rounded-full border border-[#ffd8c2] bg-[#fff5ee] px-2.5 py-0.5 text-[11px] font-mono font-semibold text-[#ff532b]">
                        {selectedIds.length} selected
                      </span>
                    </div>
                    <p className="text-xs text-neutral-500 leading-relaxed mb-4">
                      Share as much or as little detail as you have. You don&apos;t need a fully defined project to get started.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-3.5">
                      <div>
                        <label
                          htmlFor="contact-modal-fullname"
                          className="block text-xs font-bold text-[#141414] mb-1"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-modal-fullname"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, fullName: e.target.value }))
                          }
                          placeholder="e.g. John Doe"
                          className="w-full rounded-xl border border-[#eadfd4] bg-[#fcf8f2] px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-neutral-400 focus:border-[#ff7230] focus:bg-white focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-modal-email"
                          className="block text-xs font-bold text-[#141414] mb-1"
                        >
                          Work Email
                        </label>
                        <input
                          id="contact-modal-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder="john@company.com"
                          className="w-full rounded-xl border border-[#eadfd4] bg-[#fcf8f2] px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-neutral-400 focus:border-[#ff7230] focus:bg-white focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-modal-phone"
                          className="block text-xs font-bold text-[#141414] mb-1"
                        >
                          Phone / WhatsApp
                        </label>
                        <input
                          id="contact-modal-phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, phone: e.target.value }))
                          }
                          placeholder="+91 98765 43210"
                          className="w-full rounded-xl border border-[#eadfd4] bg-[#fcf8f2] px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-neutral-400 focus:border-[#ff7230] focus:bg-white focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-modal-requirements"
                          className="block text-xs font-bold text-[#141414] mb-1"
                        >
                          Project Requirements
                        </label>
                        <textarea
                          id="contact-modal-requirements"
                          rows={3}
                          value={formData.requirements}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              requirements: e.target.value,
                            }))
                          }
                          placeholder="Outline your goal, existing tech stack, or challenges..."
                          className="w-full rounded-xl border border-[#eadfd4] bg-[#fcf8f2] px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-neutral-400 focus:border-[#ff7230] focus:bg-white focus:outline-none transition-colors resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="group w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF7230] to-[#FF532B] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(255,94,0,0.28)] hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer"
                      >
                        <span>Get Your AI Solution Blueprint</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </button>

                      <div className="flex items-center justify-center gap-1.5 pt-1 text-[11px] text-neutral-500">
                        <Lock className="h-3 w-3 text-[#ff7230]" />
                        <span>24-hr response • NDA protected</span>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
