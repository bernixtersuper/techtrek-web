"use client";

import Image from "next/image";
import Link from "next/link";
import { events } from "@/data/content";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n";

const eventMedia: Record<string, { src: string; alt: string }> = {
  hub: { src: "/images/hub/2026/hub26-cover.jpg", alt: "Tech Trek Hub" },
  talks: { src: "/images/events/talks/jeremy-kraayenbrink/cover.jpg", alt: "TT Talks" },
  ideathon: { src: "/images/ideathon-picante-soon.jpg", alt: "TT Ideathon x Picante" },
  visits: { src: "/images/events/visits/belo/auditorio.jpg", alt: "TT Visits" },
};

const eventNumbers: Record<string, string> = {
  hub: "01",
  visits: "02",
  talks: "03",
  ideathon: "04",
};

export default function Events() {
  const { lang, t } = useLanguage();
  const base = lang === "en" ? "/en" : "";

  const eventLinks: Record<string, string> = {
    hub: `${base}/events/hub`,
    visits: `${base}/events/visits`,
    talks: `${base}/events/talks`,
  };

  return (
    <section id="eventos" className="py-24 md:py-32 px-6 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection className="mb-4">
          <p
            className="text-[#eec416] text-xs uppercase tracking-[0.3em]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {t.events.eyebrow}
          </p>
        </AnimatedSection>
        <AnimatedSection delay={0.1} className="mb-16">
          <h2
            className="text-white uppercase text-4xl md:text-7xl leading-none tracking-tighter"
            style={{ fontFamily: "var(--font-syne)", fontWeight: 600 }}
          >
            {t.events.heading1}
            <br />
            <span className="text-[#eec416]">{t.events.heading2}</span>
          </h2>
        </AnimatedSection>

        {/* Events — vertical stack */}
        <div className="flex flex-col gap-4">
          {events.map((event, i) => {
            const media = eventMedia[event.id];
            const num = eventNumbers[event.id];
            const href = eventLinks[event.id];
            const tag = lang === "en" ? (event.tagEn ?? event.tag) : event.tag;
            const description = lang === "en" ? (event.descriptionEn ?? event.description) : event.description;
            const date = lang === "en" ? (event.dateEn ?? event.date) : event.date;

            const card = (
              <motion.div
                whileHover={{ y: -3, borderColor: "rgba(238,196,22,0.4)" }}
                transition={{ duration: 0.25 }}
                style={{ borderColor: "rgba(31,31,31,1)" }}
                className={`relative border rounded-2xl overflow-hidden flex flex-col md:flex-row group ${href ? "cursor-pointer" : "cursor-default"} min-h-[280px]`}
              >
                <div className="absolute inset-0 bg-[#eec416]/0 group-hover:bg-[#eec416]/[0.04] transition-colors duration-300 pointer-events-none z-30" />

                <div className="relative w-full md:w-[45%] min-h-[200px] md:min-h-0 shrink-0">
                  <Image
                    src={media.src}
                    alt={media.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 45vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0f0f0f] hidden md:block" />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0f0f0f] md:hidden" />
                </div>

                <div className="relative z-10 flex flex-col justify-between p-8 md:p-10 bg-[#0f0f0f] flex-1">
                  <div className="flex items-start justify-between mb-6">
                    <span
                      className="text-[10px] uppercase tracking-[0.25em] bg-[#eec416] text-[#0d0d0d] rounded-full px-3 py-1 font-semibold"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      {tag}
                    </span>
                    <span
                      className="text-[#eec416]/15 select-none leading-none"
                      style={{ fontFamily: "var(--font-syne)", fontWeight: 600, fontSize: "4rem", lineHeight: 1 }}
                    >
                      {num}
                    </span>
                  </div>

                  <div className="flex-1">
                    <h3
                      className="text-white uppercase leading-none tracking-tight mb-4 text-2xl md:text-4xl"
                      style={{ fontFamily: "var(--font-syne)", fontWeight: 600 }}
                    >
                      {event.name}
                    </h3>
                    <p
                      className="text-[#999999] leading-relaxed max-w-md"
                      style={{ fontFamily: "var(--font-inter)", fontSize: "0.95rem" }}
                    >
                      {description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#1f1f1f]">
                    <div className="flex items-center gap-4">
                      <span
                        className="text-xs text-[#555] uppercase tracking-wider"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        {date}
                      </span>
                      <span className="text-[#333] text-xs">·</span>
                      <span
                        className="text-xs text-[#555]"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        {event.location}
                      </span>
                    </div>
                    {href && (
                      <span
                        className="flex items-center gap-1.5 text-[#eec416] text-xs uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        {t.events.cta}
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14" /><path d="M12 5l7 7-7 7" />
                        </svg>
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );

            return (
              <AnimatedSection key={event.id} delay={i * 0.12}>
                {href ? <Link href={href}>{card}</Link> : card}
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
