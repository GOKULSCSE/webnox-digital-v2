"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Target,
  Cpu,
  Layers,
} from "lucide-react";

interface ProjectItem {
  id: string;
  tag: string;
  title: string;
  capabilities: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  image: string;
  mockup: {
    badge: string;
    appName: string;
    tagline: string;
    rating: string;
  };
  details: {
    impactBadge: string;
    overview: string;
    challenge: string;
    solution: string;
    keyFeatures: string[];
    outcomes: string[];
    stack: string[];
  };
}

const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "01",
    tag: "AI Automation · Procurement & Inventory",
    title: "Bull Machine",
    capabilities: "Procurement automation, inventory visibility, vendor follow-ups.",
    description:
      "An AI-native procurement workflow that automates purchase-order processes, vendor communication, stock monitoring and follow-ups to reduce manual coordination.",
    ctaText: "View Project",
    ctaLink: "#contact",
    image: "/images/projects/bull-machine.webp",
    mockup: {
      badge: "BULL MACHINE",
      appName: "Procurement AI",
      tagline: "AutoPO Engine",
      rating: "5.0 ★",
    },
    details: {
      impactBadge: "70% Less Manual Procurement Work",
      overview:
        "Webnox engineered an autonomous AI procurement and inventory coordination workflow for Bull Machine. Rather than relying on fragmented spreadsheets and manual vendor chasing, the platform tracks stock thresholds in real time, drafts and dispatches purchase orders, and orchestrates timely vendor follow-ups end-to-end.",
      challenge:
        "Procurement and stock management involved repetitive manual work across purchase orders, vendor communication, stock monitoring, and internal approvals. Delays occurred frequently whenever vendors missed response deadlines.",
      solution:
        "Built an AI-native AutoPO workflow engine integrated with stock monitoring rules. The system continuously watches inventory positions, initiates structured vendor requests, and triggers automated follow-up sequences until confirmations are logged.",
      keyFeatures: [
        "Automated purchase-order generation & approval routing",
        "Real-time stock level visibility & reorder alerts",
        "Automated multi-step vendor communication & follow-ups",
        "Centralized procurement status dashboard for operations teams",
      ],
      outcomes: [
        "70% reduction in manual procurement workflow effort",
        "Eliminated missed vendor follow-ups and delayed confirmations",
        "Faster coordination between manufacturing teams and suppliers",
      ],
      stack: [
        "AI Workflow Agents",
        "ERP & Inventory Sync",
        "Automated Messaging",
        "Human-in-the-Loop Approvals",
      ],
    },
  },
  {
    id: "02",
    tag: "AI Software · Digital Marketing",
    title: "SEO Copilot",
    capabilities: "Keyword analysis, content workflows, SEO execution.",
    description:
      "An internal AI-powered workflow that connects keyword research, content generation, optimisation, deployment and ongoing SEO tasks in one coordinated process.",
    ctaText: "View Project",
    ctaLink: "#contact",
    image: "/images/projects/seo-copilot.jpg",
    mockup: {
      badge: "SEO COPILOT",
      appName: "Content Engine",
      tagline: "Automated SEO Ops",
      rating: "4.9 ★",
    },
    details: {
      impactBadge: "Up to 200x Faster Multi-Step Execution",
      overview:
        "SEO Copilot is Webnox's proprietary AI orchestration platform built to unify every stage of technical and content SEO. It turns multi-day manual coordination across research, brief creation, optimization, and deployment into a single repeatable AI-assisted pipeline.",
      challenge:
        "Enterprise SEO execution normally splits across disconnected tools for keyword clustering, competitor audits, content drafting, on-page optimization, backlink tracking, and sprint reporting—creating severe bottlenecks.",
      solution:
        "Engineered an end-to-end multi-agent pipeline connecting keyword intelligence, structured brief & content generation, technical metadata validation, task/story tracking, and publishing readiness checks inside one system.",
      keyFeatures: [
        "Automated keyword clustering & SERP intent mapping",
        "Structured content drafting with on-page SEO validation",
        "Integrated workflow orchestration from brief to deployment",
        "Consistent technical audit, metadata & schema checks",
      ],
      outcomes: [
        "Up to 200x faster multi-step SEO workflow execution",
        "Eliminated repetitive manual coordination across marketing ops",
        "Consistent quality governance across large multi-page launches",
      ],
      stack: [
        "Multi-Agent Orchestration",
        "LLM Content Pipelines",
        "Technical SEO Audits",
        "Workflow Automation",
      ],
    },
  },
  {
    id: "03",
    tag: "Mobile Application · Field Service Management",
    title: "Easy Field Services",
    capabilities: "Work orders, technician tracking, expense management.",
    description:
      "A field service management application that helps teams schedule jobs, dispatch technicians, track work orders and manage service operations from a central platform.",
    ctaText: "View Project",
    ctaLink: "#contact",
    image: "/images/projects/easy-field.jpg",
    mockup: {
      badge: "EASY FIELD",
      appName: "JobDispatch IQ",
      tagline: "Live Fleet Tracking",
      rating: "4.9 ★",
    },
    details: {
      impactBadge: "Unified Dispatch & Field Operations",
      overview:
        "Easy Field Services is a cross-platform mobile and operations management system built for distributed service organizations. Dispatchers assign jobs dynamically while field technicians receive real-time schedules, digital checklists, and instant expense logging on the move.",
      challenge:
        "Service teams struggled with disconnected phone-based dispatching, delayed paper job sheets, unclear technician location visibility, and slow reimbursement and billing cycles.",
      solution:
        "Developed a centralized dispatch console paired with a technician-first mobile application supporting live work-order status updates, route & attendance tracking, digital customer sign-offs, and integrated expense capture.",
      keyFeatures: [
        "Real-time job scheduling & smart technician dispatch",
        "Live work-order lifecycle tracking from assignment to closure",
        "On-site expense logging, receipt capture & approval flow",
        "Centralized service history & SLA performance reporting",
      ],
      outcomes: [
        "Faster technician response times with clear route visibility",
        "Zero lost job cards with standardized digital field reporting",
        "Streamlined service billing and field expense reconciliation",
      ],
      stack: [
        "Mobile App Development",
        "Live Geolocation Sync",
        "Admin Dispatch Portal",
        "Cloud REST APIs",
      ],
    },
  },
  {
    id: "04",
    tag: "FinTech · Mobile Application",
    title: "Amaramba",
    capabilities: "KYC workflows, wallet transactions, market tracking.",
    description:
      "A stock market application supporting user registration, KYC, digital transactions, wallet management and market information within a security-conscious interface.",
    ctaText: "View Project",
    ctaLink: "#contact",
    image: "/images/projects/amaramba.jpg",
    mockup: {
      badge: "AMARAMBA",
      appName: "TradeVault",
      tagline: "Secure KYC Core",
      rating: "5.0 ★",
    },
    details: {
      impactBadge: "Security-First FinTech Architecture",
      overview:
        "Amaramba is a mobile FinTech and stock market platform engineered with strict identity verification, encrypted digital wallet operations, and responsive market data presentation so retail participants can onboard and manage transactions safely.",
      challenge:
        "Financial onboarding and wallet workflows require frictionless user experience without compromising regulatory KYC verification accuracy, transaction auditability, or account security.",
      solution:
        "Architected a structured digital onboarding flow with guided KYC document verification, safeguarded wallet ledger operations, real-time market feed views, and hardened API authentication boundaries.",
      keyFeatures: [
        "Guided user registration & multi-step KYC verification",
        "Encrypted digital wallet balance, deposits & ledger history",
        "Live market watchlists, price movement & portfolio insights",
        "Role-governed authentication & transaction audit trails",
      ],
      outcomes: [
        "Smooth digital onboarding with compliant KYC document workflows",
        "Reliable wallet transaction integrity and instant balance tracking",
        "High user confidence driven by a clean, security-first mobile UX",
      ],
      stack: [
        "FinTech Mobile App",
        "Digital KYC Flow",
        "Payment & Wallet Core",
        "Encrypted APIs",
      ],
    },
  },
  {
    id: "05",
    tag: "eCommerce · Mobile Application",
    title: "Make U Easy",
    capabilities: "Product catalogue, checkout, shipping integration.",
    description:
      "A custom shopping application with product browsing, cart management, checkout, order history and shipping integration for a mechanical-sector business.",
    ctaText: "View Project",
    ctaLink: "#contact",
    image: "/images/projects/make-u-easy.jpg",
    mockup: {
      badge: "MAKE U EASY",
      appName: "ShopFlow Pro",
      tagline: "Integrated Checkout",
      rating: "4.8 ★",
    },
    details: {
      impactBadge: "End-to-End Industrial Commerce App",
      overview:
        "Make U Easy transforms complex mechanical-sector catalog ordering into an intuitive mobile shopping experience. Buyers can quickly search technical SKUs, configure quantities, complete secure payments, and track shipment milestones right from their phone.",
      challenge:
        "Mechanical and industrial buyers faced friction locating exact parts across manual price lists and placing repeat orders without real-time stock or shipping status updates.",
      solution:
        "Delivered a tailored mobile eCommerce application featuring structured category filtering, persistent cart management, streamlined checkout with payment gateway support, and automated shipping carrier integration.",
      keyFeatures: [
        "Structured technical product catalog with fast SKU search",
        "Smart cart management, bulk ordering & quick reorder history",
        "Seamless checkout flow with online payment confirmation",
        "Automated courier integration & real-time shipment tracking",
      ],
      outcomes: [
        "Simplified repeat purchasing for B2B and mechanical customers",
        "Reduced manual phone/email order-taking workload for sales staff",
        "Transparent post-purchase tracking across dispatch and delivery",
      ],
      stack: [
        "Custom Mobile Commerce",
        "Catalog & Cart Engine",
        "Payment Gateway",
        "Shipping API Integration",
      ],
    },
  },
  {
    id: "06",
    tag: "Travel Technology · Car Rental",
    title: "Onroadz",
    capabilities: "Vehicle selection, rental bookings, trip scheduling.",
    description:
      "A self-drive car rental application that simplifies vehicle selection, location-based bookings, pickup and drop-off scheduling, and customer support.",
    ctaText: "View Project",
    ctaLink: "#contact",
    image: "/images/projects/onroadz.webp",
    mockup: {
      badge: "ONROADZ",
      appName: "Self-Drive Rental",
      tagline: "Instant Booking",
      rating: "4.9 ★",
    },
    details: {
      impactBadge: "Frictionless Self-Drive Fleet Booking",
      overview:
        "Onroadz is a travel-tech self-drive car rental platform designed to make city and outstation vehicle booking effortless. Customers can filter cars by location, schedule exact pickup/drop-off slots, manage active trips, and reach support seamlessly.",
      challenge:
        "Coordinating fleet availability across multiple pickup hubs, transparent pricing windows, and customer support verification often slowed down self-drive reservation completion.",
      solution:
        "Built a responsive booking and fleet-scheduling application connecting real-time vehicle availability, hub-based pickup/drop-off selection, instant booking confirmation, and in-app trip assistance.",
      keyFeatures: [
        "Smart vehicle filtering by class, transmission & hub availability",
        "Location-based pickup and flexible drop-off scheduling",
        "Instant reservation confirmation & transparent fare breakdown",
        "Dedicated in-app trip management & customer support touchpoints",
      ],
      outcomes: [
        "Faster self-drive booking completion across multiple city hubs",
        "Clear fleet utilization visibility for operations managers",
        "Higher customer satisfaction through seamless pickup coordination",
      ],
      stack: [
        "Booking & Scheduling Engine",
        "Location Services",
        "Mobile Travel App",
        "Fleet Operations Backend",
      ],
    },
  },
];

export default function ProjectsShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const startXRef = useRef(0);
  const dragPosRef = useRef(0);
  const singleWidthRef = useRef(0);
  const animFrameRef = useRef<number | null>(null);

  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(null);

  const selectedProject =
    selectedProjectIndex !== null ? PROJECTS_DATA[selectedProjectIndex] : null;

  const openProjectModal = useCallback((projectId: string) => {
    const idx = PROJECTS_DATA.findIndex((p) => p.id === projectId);
    if (idx !== -1) {
      setSelectedProjectIndex(idx);
    }
  }, []);

  const closeProjectModal = useCallback(() => {
    setSelectedProjectIndex(null);
  }, []);

  const showPrevProject = useCallback(() => {
    setSelectedProjectIndex((prev) =>
      prev === null ? null : (prev - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length
    );
  }, []);

  const showNextProject = useCallback(() => {
    setSelectedProjectIndex((prev) =>
      prev === null ? null : (prev + 1) % PROJECTS_DATA.length
    );
  }, []);

  // Keyboard navigation and body scroll lock when modal is open
  useEffect(() => {
    if (selectedProjectIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeProjectModal();
      if (e.key === "ArrowLeft") showPrevProject();
      if (e.key === "ArrowRight") showNextProject();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProjectIndex, closeProjectModal, showPrevProject, showNextProject]);

  // Triple array to guarantee a seamless, infinite loop
  const displayItems = [...PROJECTS_DATA, ...PROJECTS_DATA, ...PROJECTS_DATA];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const computeWidth = () => {
      const firstSetLength = PROJECTS_DATA.length;
      const children = Array.from(track.children) as HTMLElement[];
      if (children.length >= firstSetLength) {
        let width = 0;
        for (let i = 0; i < firstSetLength; i++) {
          width += children[i].offsetWidth;
          // Add gap (gap-6 = 24px)
          width += 24;
        }
        singleWidthRef.current = width;
        // Start offset at one full period so cards already emerge from behind the badge
        if (posRef.current === 0 && width > 0) {
          posRef.current = width;
          track.style.transform = `translate3d(${-posRef.current}px, 0, 0)`;
        }
      }
    };

    computeWidth();
    window.addEventListener("resize", computeWidth);

    // Continuous infinite scroll loop matching landing page speed
    const speed = 0.85;

    const tick = () => {
      if (
        !isHoveredRef.current &&
        !isDraggingRef.current &&
        selectedProjectIndex === null
      ) {
        posRef.current += speed;
        if (singleWidthRef.current > 0 && posRef.current >= singleWidthRef.current * 2) {
          posRef.current -= singleWidthRef.current;
        }
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(${-posRef.current}px, 0, 0)`;
        }
      }
      animFrameRef.current = requestAnimationFrame(tick);
    };

    animFrameRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", computeWidth);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [selectedProjectIndex]);

  // Controls for manual next / prev buttons
  const scrollNext = () => {
    const cardStep =
      singleWidthRef.current > 0 ? singleWidthRef.current / PROJECTS_DATA.length : 394;
    if (singleWidthRef.current > 0 && posRef.current + cardStep >= singleWidthRef.current * 2) {
      posRef.current -= singleWidthRef.current;
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${-posRef.current}px, 0, 0)`;
      }
    }
    const target = posRef.current + cardStep;
    gsap.to(posRef, {
      current: target,
      duration: 0.6,
      ease: "power2.out",
      onUpdate: () => {
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(${-posRef.current}px, 0, 0)`;
        }
      },
    });
  };

  const scrollPrev = () => {
    const cardStep =
      singleWidthRef.current > 0 ? singleWidthRef.current / PROJECTS_DATA.length : 394;
    if (singleWidthRef.current > 0 && posRef.current - cardStep < singleWidthRef.current) {
      posRef.current += singleWidthRef.current;
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${-posRef.current}px, 0, 0)`;
      }
    }
    const target = posRef.current - cardStep;
    gsap.to(posRef, {
      current: target,
      duration: 0.6,
      ease: "power2.out",
      onUpdate: () => {
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(${-posRef.current}px, 0, 0)`;
        }
      },
    });
  };

  // Drag-to-scrub handlers
  const onPointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    startXRef.current = e.clientX;
    dragPosRef.current = posRef.current;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const delta = startXRef.current - e.clientX;
    if (Math.abs(delta) > 6) {
      hasDraggedRef.current = true;
    }
    let nextPos = dragPosRef.current + delta;
    if (singleWidthRef.current > 0) {
      while (nextPos >= singleWidthRef.current * 2) nextPos -= singleWidthRef.current;
      while (nextPos < singleWidthRef.current) nextPos += singleWidthRef.current;
    }
    posRef.current = nextPos;
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${-posRef.current}px, 0, 0)`;
    }
  };

  const onPointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <section
      id="projects"
      className="relative w-full bg-[#fcf8f2] text-neutral-900 py-16 sm:py-24 lg:py-28 overflow-hidden select-none"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-10 lg:px-16">
        {/* Top Header Row with Exact H2 */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10 sm:mb-16">
          <div className="max-w-4xl">
            <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#1c1b18] leading-[1.2]">
              Projects Showcasing Our Application Development Expertise
            </h2>
          </div>

          {/* Navigation Slider Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={scrollPrev}
              type="button"
              aria-label="Previous Project"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-neutral-300 bg-white hover:border-neutral-400 hover:bg-neutral-50 text-neutral-600 flex items-center justify-center transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={scrollNext}
              type="button"
              aria-label="Next Project"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#ff5e00] hover:bg-[#e65500] text-white flex items-center justify-center transition-all shadow-md active:scale-95 cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Carousel Area with Left Floating Trust Badge */}
        <div
          ref={containerRef}
          className="relative w-full overflow-hidden cursor-grab active:cursor-grabbing px-1 py-3.5 sm:px-3 sm:py-3.5"
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {/* Left Floating Trust Badge Card (Full-bleed height/left coverage over scrolling cards) */}
          <div
            className="hidden lg:block absolute left-0 inset-y-0 w-[345px] xl:w-[385px] z-20 select-none pointer-events-none rounded-r-[22px] overflow-hidden shadow-[14px_0_32px_rgba(255,94,0,0.28)]"
            style={{
              background:
                "linear-gradient(155deg, #FF532B 0%, #FF6A2F 28%, #FF8935 48%, #FF7631 70%, #FF7230 100%)",
            }}
          >
            <img
              src="/images/Frame 109.svg"
              alt="2.5K+ Solution Delivered - 15+ Years of Trust"
              className="absolute inset-0 w-full h-full object-cover scale-[1.12] pointer-events-none"
              draggable={false}
            />

            {/* Overlaid Badge Typography & Avatars */}
            <div className="relative z-10 flex flex-col justify-between h-full p-7 sm:p-8 xl:p-9 text-white">
              <div>
                <div className="flex items-center gap-1.5 text-white text-lg sm:text-xl">
                  {"★★★★★"}
                </div>
                <p className="text-white font-bold text-lg sm:text-xl xl:text-[22px] tracking-tight mt-2 drop-shadow-sm">
                  2.5K+ Solution Delivered
                </p>
              </div>

              <div className="flex items-end gap-2.5 sm:gap-3 xl:gap-3.5">
                <div className="flex items-center -space-x-2.5 sm:-space-x-3 mb-6 sm:mb-7 flex-shrink-0 z-10">
                  <img
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80"
                    alt="Team 1"
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-white object-cover shadow-md"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80"
                    alt="Team 2"
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-white object-cover shadow-md"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80"
                    alt="Team 3"
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-white object-cover shadow-md"
                  />
                </div>

                <div className="flex flex-col flex-1 min-w-0">
                  <div
                    className="text-[68px] sm:text-[76px] xl:text-[86px] font-black leading-[0.88] tracking-tight select-none"
                    style={{
                      background:
                        "linear-gradient(180deg, #FFFFFF 25%, rgba(255, 255, 255, 0.75) 55%, rgba(255, 255, 255, 0.05) 92%, rgba(255, 255, 255, 0) 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    15+
                  </div>
                  <div className="text-lg sm:text-xl xl:text-2xl font-bold text-white tracking-tight mt-1 drop-shadow-sm whitespace-nowrap">
                    Years of Trust
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Continuous Infinite Scrolling Slider Track */}
          <div className="overflow-hidden w-full">
            <div
              ref={trackRef}
              className="flex items-stretch gap-6 will-change-transform lg:pl-[330px] xl:pl-[370px]"
              style={{ width: "max-content" }}
            >
              {displayItems.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="w-[295px] sm:w-[345px] md:w-[375px] min-h-[445px] xl:min-h-[460px] rounded-[24px] bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_14px_40px_rgba(255,114,48,0.12)] hover:border-[#FF7230]/35 transition-all duration-300 p-4 sm:p-6 flex flex-col justify-between flex-shrink-0 group"
                >
                  {/* Top Tablet/Screen UI Mockup Preview */}
                  <div className="w-full h-[162px] rounded-[18px] bg-gradient-to-br from-[#fcf2e8] via-[#faeae0] to-[#f7dfd0] relative overflow-hidden flex items-center justify-center p-2.5 border border-orange-500/10 shadow-inner">
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
                      <div className="w-48 h-48 rounded-full border border-orange-400/25" />
                      <div className="w-32 h-32 rounded-full border border-orange-400/35" />
                    </div>

                    {/* Realistic Landscape Tablet Mockup Frame enclosing App UI */}
                    <div className="relative w-full max-w-[236px] aspect-[1260/862] transform rotate-[-2deg] group-hover:rotate-0 group-hover:scale-[1.03] transition-all duration-500 drop-shadow-[0_12px_24px_rgba(0,0,0,0.18)]">
                      <div className="absolute top-[5.2%] bottom-[5.2%] left-[3.6%] right-[3.6%] rounded-[4px] overflow-hidden bg-neutral-950 z-0">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 pointer-events-none" />
                      </div>

                      <img
                        src="/images/Transparent Landscape Tablet Mockup.webp"
                        alt="Tablet Mockup Frame"
                        className="absolute inset-0 w-full h-full object-fill pointer-events-none z-10 select-none"
                        draggable={false}
                      />
                    </div>
                  </div>

                  {/* Full Text Details without mid-description ellipsis cutoff */}
                  <div className="flex-1 flex flex-col justify-start pt-4 pb-3">
                    <span className="text-[#ff5e00] font-bold text-[11px] sm:text-xs uppercase tracking-wider block leading-snug">
                      {item.tag}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight mt-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] font-semibold text-neutral-800 mt-1 leading-snug">
                      {item.capabilities}
                    </p>
                    <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed mt-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Interactive View Project Trigger */}
                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => {
                      if (!hasDraggedRef.current) {
                        openProjectModal(item.id);
                      }
                    }}
                    className="w-full flex items-center justify-between pt-3 border-t border-neutral-100 text-left cursor-pointer group/btn"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-neutral-900 group-hover/btn:text-[#FF532B] transition-colors">
                      {item.ctaText}
                    </span>
                    <span className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center group-hover/btn:scale-110 transition-transform">
                      <img
                        src="/images/arrow.svg"
                        alt="View project details"
                        className="w-full h-full object-contain"
                        draggable={false}
                      />
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Rich Project Details Modal Dialog */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeProjectModal}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md select-text"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              key={selectedProject.id}
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#fdfaf6] border border-white/20 shadow-[0_32px_90px_rgba(0,0,0,0.45)] text-[#160a04]"
            >
              {/* Dark Obsidian Top Showcase Header */}
              <div className="relative overflow-hidden bg-[#160a04] text-white p-6 sm:p-9">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gradient-to-br from-[#FF7230]/30 to-[#FF532B]/10 blur-3xl"
                />

                {/* Close Button */}
                <button
                  type="button"
                  onClick={closeProjectModal}
                  aria-label="Close project details"
                  className="absolute top-5 right-5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-[#FF532B] hover:border-[#FF532B] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-7 items-center pr-0 md:pr-8">
                  <div className="md:col-span-7">
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FF945E]">
                        Project {selectedProject.id}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-neutral-300">
                        {selectedProject.tag}
                      </span>
                    </div>

                    <h3
                      id="project-modal-title"
                      className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-3"
                    >
                      {selectedProject.title}
                    </h3>

                    <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mb-5">
                      {selectedProject.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-white shadow-md"
                        style={{
                          background:
                            "linear-gradient(90deg, #FF7230 0%, #FF6A2F 40%, #FF532B 100%)",
                        }}
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        {selectedProject.details.impactBadge}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-neutral-200">
                        {selectedProject.mockup.appName} &bull; {selectedProject.mockup.rating}
                      </span>
                    </div>
                  </div>

                  {/* Right Visual Frame */}
                  <div className="md:col-span-5">
                    <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-black/40 shadow-2xl aspect-[16/10]">
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.title}
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[11px] text-white/90 font-semibold">
                        <span>{selectedProject.mockup.badge}</span>
                        <span className="text-[#FF945E]">{selectedProject.mockup.tagline}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Body Content */}
              <div className="p-6 sm:p-9 space-y-7">
                {/* Full Overview */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF532B] mb-2">
                    Project Overview
                  </h4>
                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                    {selectedProject.details.overview}
                  </p>
                </div>

                {/* Challenge vs Solution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="rounded-2xl border border-neutral-200/90 bg-white p-5 sm:p-6 shadow-sm">
                    <div className="flex items-center gap-2.5 text-sm font-bold text-[#160a04] mb-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-neutral-100 text-[#FF532B]">
                        <Target className="h-4 w-4" />
                      </span>
                      The Operational Challenge
                    </div>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {selectedProject.details.challenge}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#FF7230]/25 bg-gradient-to-br from-[#FF7230]/[0.06] to-white p-5 sm:p-6 shadow-sm">
                    <div className="flex items-center gap-2.5 text-sm font-bold text-[#160a04] mb-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF7230] to-[#FF532B] text-white">
                        <Cpu className="h-4 w-4" />
                      </span>
                      Webnox Engineering Solution
                    </div>
                    <p className="text-sm text-neutral-700 leading-relaxed">
                      {selectedProject.details.solution}
                    </p>
                  </div>
                </div>

                {/* Capabilities & Outcomes */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-2xl border border-neutral-200/80 bg-white p-5 sm:p-6">
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#160a04] mb-4">
                      <Layers className="h-4 w-4 text-[#FF532B]" />
                      Core System Capabilities
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedProject.details.keyFeatures.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-neutral-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF532B]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-neutral-200/80 bg-white p-5 sm:p-6 flex flex-col justify-between">
                    <div>
                      <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#160a04] mb-4">
                        <Sparkles className="h-4 w-4 text-[#FF532B]" />
                        Measured Business Outcomes
                      </h4>
                      <ul className="space-y-2.5 mb-5">
                        {selectedProject.details.outcomes.map((outcome) => (
                          <li
                            key={outcome}
                            className="flex items-start gap-2.5 text-sm font-medium text-[#160a04]"
                          >
                            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FF7230]" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-neutral-100">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 mb-2">
                        Architecture &amp; Stack
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.details.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-neutral-200 bg-[#fcf8f2] px-3 py-1 text-xs font-semibold text-neutral-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sticky/Clean Footer Bar */}
              <div className="border-t border-neutral-200/80 bg-[#fcf8f2] px-6 sm:px-9 py-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrevProject}
                    className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-neutral-800 hover:border-[#FF7230] hover:text-[#FF532B] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={showNextProject}
                    className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-neutral-800 hover:border-[#FF7230] hover:text-[#FF532B] transition-colors cursor-pointer"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={closeProjectModal}
                    className="rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold text-neutral-600 hover:text-neutral-900 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <a
                    href={selectedProject.ctaLink}
                    onClick={closeProjectModal}
                    className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_24px_rgba(255,83,43,0.35)] hover:scale-[1.02] transition-transform"
                    style={{
                      background:
                        "linear-gradient(90deg, #FF7230 0%, #FF6A2F 35%, #FF532B 100%)",
                    }}
                  >
                    Build a Similar Solution
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
