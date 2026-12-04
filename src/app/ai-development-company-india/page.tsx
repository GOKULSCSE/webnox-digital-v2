import type { Metadata } from "next";
import { buildPageMetadata, getServicePageSchema } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/ai-india-services/Navbar";
import Hero from "@/components/ai-india-services/Hero";
import OverviewMetrics from "@/components/ai-india-services/OverviewMetrics";
import ServicesRange from "@/components/ai-india-services/ServicesRange";
import Testimonials from "@/components/ai-services/Testimonials";
import ProjectsShowcase from "@/components/ai-services/ProjectsShowcase";
import SolutionsGrid from "@/components/ai-india-services/SolutionsGrid";
import WhyChooseUs from "@/components/ai-india-services/WhyChooseUs";
import ProcessTimeline from "@/components/ai-india-services/ProcessTimeline";
import ConversionCta from "@/components/ai-india-services/ConversionCta";
import TechStack from "@/components/ai-india-services/TechStack";
import IndustryApplications from "@/components/ai-india-services/IndustryApplications";
import FaqAccordion from "@/components/ai-india-services/FaqAccordion";
import Footer from "@/components/ai-services/Footer";

const PAGE_TITLE = "AI Development Company in India | Webnox Digital";
const PAGE_DESC =
  "Webnox Digital is an AI development company in India. We combine 15+ years of software engineering to build custom AI software, AI agents and GenAI solutions.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/ai-development-company-india/",
});

export default function AiDevelopmentCompanyIndiaPage() {
  return (
    <SmoothScroll>
      <JsonLd
        data={getServicePageSchema({
          name: PAGE_TITLE,
          description: PAGE_DESC,
          path: "/ai-development-company-india/",
          serviceType: "AI Development Services in India",
          areaServed: "IN",
        })}
      />
      <main className="w-full min-h-screen bg-[#fdfaf6] text-neutral-900 selection:bg-[#ff5e00] selection:text-white">
        {/* Navigation Bar */}
        <Navbar />

        {/* Hero Section with H1, Description, CTAs, and Awards */}
        <Hero />

        {/* Moving Beyond Simple Demos: We Build AI That Actually Works in Production & Key Metrics */}
        <OverviewMetrics />

        {/* 4-Week AI Development Process with Interactive Stepper */}
        <ProcessTimeline />
         {/* 6-Layer AI Development Architecture with Magic Bento */}
        <SolutionsGrid />
        {/* 12 Core AI Development Services with Feature Carousel & Mid-Page CTA */}
        <ServicesRange />

        {/* Google Client Testimonials */}
        <Testimonials />

        {/* Featured Case Studies with Signature Projects Showcase Slider */}
        <ProjectsShowcase />

       

        {/* Why Choose Webnox - Dark Obsidian Section with 3-Column Interactive Layout */}
        <WhyChooseUs />


        {/* Mid-Page Call-To-Action Banner with Halftone Dot Matrix & PatternWaves */}
        <ConversionCta />

        {/* AI Technologies and Frameworks We Use with FolderFloat Interactive Explorer */}
        <TechStack />

        {/* Industry Specific Applications with CardSwap 3D Interactive Stack */}
        <IndustryApplications />

        {/* Frequently Asked Questions Accordion (Questions in H5) */}
        <FaqAccordion />

        {/* Footer */}
        <Footer />
      </main>
    </SmoothScroll>
  );
}
