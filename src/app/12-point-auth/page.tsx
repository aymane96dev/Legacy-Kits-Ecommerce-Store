import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  BadgeCheck,
  Tag,
  Type,
  Layers,
  Scissors,
  Shirt,
  Palette,
  Ruler,
  SearchCheck,
  ClipboardCheck,
  PackageCheck,
  ArrowLeft,
  Shield,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

const categories = [
  {
    title: "Identity & Branding",
    points: [
      {
        number: "01",
        title: "Crest & Badge Verification",
        description:
          "Examination of the club or national-team crest, including shape, colors, positioning and embroidery.",
        icon: ShieldCheck,
      },
      {
        number: "02",
        title: "Manufacturer Identity",
        description:
          "Inspection of manufacturer logos, branding elements and their consistency with the stated product edition.",
        icon: BadgeCheck,
      },
      {
        number: "03",
        title: "Labels & Tags",
        description:
          "Examination of neck labels, care labels, product codes and sizing information.",
        icon: Tag,
      },
    ],
  },
  {
    title: "Graphics & Materials",
    points: [
      {
        number: "04",
        title: "Sponsor & Printing",
        description:
          "Checking sponsor graphics, lettering, numbering and printing quality.",
        icon: Type,
      },
      {
        number: "05",
        title: "Fabric & Material",
        description:
          "Assessment of fabric composition, texture, breathability and material quality.",
        icon: Layers,
      },
      {
        number: "06",
        title: "Stitching & Construction",
        description:
          "Inspection of seams, stitching consistency, finishing and structural integrity.",
        icon: Scissors,
      },
    ],
  },
  {
    title: "Design & Specifications",
    points: [
      {
        number: "07",
        title: "Design & Details",
        description:
          "Verification of collar design, sleeve patterns, panels and distinctive design features.",
        icon: Shirt,
      },
      {
        number: "08",
        title: "Colors & Patterns",
        description:
          "Assessment of color accuracy, patterns, graphic placement and visual consistency with the referenced design.",
        icon: Palette,
      },
      {
        number: "09",
        title: "Sizing & Fit",
        description:
          "Checking measurements, size labeling and consistency with the published size guide.",
        icon: Ruler,
      },
    ],
  },
  {
    title: "Condition & Dispatch",
    points: [
      {
        number: "10",
        title: "Condition Assessment",
        description:
          "Checking for defects, stains, fabric damage, loose threads and other imperfections.",
        icon: SearchCheck,
      },
      {
        number: "11",
        title: "Final Quality Inspection",
        description:
          "A final review of the entire shirt to identify inconsistencies or manufacturing defects.",
        icon: ClipboardCheck,
      },
      {
        number: "12",
        title: "Packaging & Dispatch",
        description:
          "Final product confirmation, presentation and packaging inspection before dispatch.",
        icon: PackageCheck,
      },
    ],
  },
];

export default function AuthenticationPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Header */}
      <section className="border-b border-border bg-card/50 py-14 md:py-20">
        <Container size="wide" className="space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.2em] text-muted-foreground hover:text-primary-red transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-vintage-gold/15 border border-vintage-gold/40">
              <Shield className="w-3.5 h-3.5 text-vintage-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#6E5528]">
                12-Point Authentication
              </span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tight text-charcoal leading-[1.05]">
              The 12 verification points
            </h1>

            <p className="font-editorial italic text-lg sm:text-xl text-muted-foreground leading-relaxed">
              Divided into four categories to verify every shirt from crest to dispatch.
            </p>
          </div>
        </Container>
      </section>

      {/* Showcase Card on top of content */}
      <section className="pt-12 md:pt-16">
        <Container size="wide">
          <div className="max-w-3xl mx-auto border border-border shadow-xl overflow-hidden bg-card">
            {/* Dark Top Section (adapted to store charcoal & vintage gold palette) */}
            <div className="bg-charcoal text-cream p-5 sm:p-6 space-y-5">
              {/* Card Top Bar */}
              <div className="flex items-center justify-between gap-4">
                <span className="font-heading text-sm sm:text-base tracking-[0.2em] uppercase text-cream">
                  Legacy Kits
                </span>
                <span className="px-3 py-1 rounded-full bg-vintage-gold/20 border border-vintage-gold/50 text-vintage-gold text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.18em]">
                  Our Standard
                </span>
              </div>

              {/* Hero Image Container */}
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-black overflow-hidden border border-white/10">
                <Image
                  src="/images/12-points-auth.jpg"
                  alt="Vintage football shirt authentication showcase"
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-contain sm:object-cover object-center"
                  priority
                />
              </div>

              {/* Headline & Subtitle */}
              <div className="space-y-1.5">
                <h2 className="font-heading text-2xl sm:text-3xl tracking-wide text-cream uppercase">
                  Authenticity is in the details.
                </h2>
                <p className="font-sans text-xs sm:text-sm text-cream/75">
                  12 points. One standard. A deeper respect for football heritage.
                </p>
              </div>

              {/* 12 / 12 Highlight Box */}
              <div className="bg-white/5 border border-vintage-gold/30 p-4 space-y-1">
                <p className="font-heading text-2xl sm:text-3xl tracking-wider text-vintage-gold leading-none">
                  12 / 12
                </p>
                <p className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-cream/70">
                  Our Product Verification Framework
                </p>
              </div>
            </div>

            {/* Light Bottom Section */}
            <div className="bg-card p-5 sm:p-6 space-y-4">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal">
                The Verification Process
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { range: "01–03", label: "Identity" },
                  { range: "04–06", label: "Materials" },
                  { range: "07–09", label: "Design & Fit" },
                  { range: "10–12", label: "Quality Control" },
                ].map((step) => (
                  <div
                    key={step.range}
                    className="border border-border bg-background/60 p-4 space-y-1"
                  >
                    <p className="font-heading text-lg text-charcoal tracking-wider">
                      {step.range}
                    </p>
                    <p className="font-sans text-xs text-muted-foreground">
                      {step.label}
                    </p>
                  </div>
                ))}
              </div>

              <p className="font-sans text-[11px] text-muted-foreground pt-1">
                Every product is reviewed against the applicable criteria before dispatch.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Four Categories Grid */}
      <section className="py-14 md:py-20">
        <Container size="wide" className="space-y-16">
          {categories.map((category, categoryIndex) => (
            <div key={category.title} className="space-y-6">
              <div className="flex items-center gap-3 border-b border-border pb-3">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-vintage-gold">
                  0{categoryIndex + 1}
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl tracking-wide text-charcoal">
                  {category.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {category.points.map((point) => {
                  const Icon = point.icon;
                  return (
                    <article
                      key={point.number}
                      className="group bg-card border border-border p-6 space-y-4 hover:border-vintage-gold/70 hover:shadow-md transition-all"
                    >
                      <div className="flex items-start justify-between">
                        <div className="w-12 h-12 bg-[#EFE6D5] border border-vintage-gold/40 flex items-center justify-center text-charcoal group-hover:text-primary-red group-hover:border-primary-red/40 transition-colors">
                          <Icon className="w-6 h-6" strokeWidth={1.75} />
                        </div>
                        <span className="font-heading text-2xl text-vintage-gold/80 tracking-wider">
                          {point.number}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-heading text-xl text-charcoal tracking-wide leading-snug">
                          {point.number}. {point.title}
                        </h3>
                        <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                          {point.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Bottom CTA */}
          <div className="pt-8 border-t border-border flex flex-wrap items-center justify-between gap-4">
            <p className="font-editorial italic text-lg text-muted-foreground">
              Every relic in the archive passes all 12 verification points before listing.
            </p>
            <Link href="/products">
              <Button variant="primary" size="lg">
                Explore the Archive
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
