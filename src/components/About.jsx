"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BlurText from "./BlurText";
import { SECTION, HEADING, BIO, TECH, CREATIVE, EXPERIENCE } from "@/app/about/content";

gsap.registerPlugin(ScrollTrigger);

export default function About({ standalone = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (standalone) {
        gsap.from(".about-label", { y: 25, opacity: 0, duration: 0.6, delay: 0.4 });
        gsap.from(".about-h", { y: 70, opacity: 0, duration: 0.9, ease: "power4.out", delay: 0.6 });
        gsap.from(".about-p", { y: 40, opacity: 0, duration: 0.7, delay: 0.8 });
        gsap.from(".about-skill", { x: -20, opacity: 0, stagger: 0.08, duration: 0.5, delay: 1.0 });
        gsap.from(".about-img", { scale: 0.9, opacity: 0, duration: 1.2, ease: "power3.out", delay: 0.8 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          toggleActions: "play none none none",
          once: true,
        },
      });

      tl.from(".about-label", { y: 14, opacity: 0, duration: 0.3, ease: "power3.out" })
        .from(".about-h", { y: 35, opacity: 0, duration: 0.4, ease: "power4.out" }, 0.05)
        .from(".about-p", { y: 20, opacity: 0, duration: 0.35, ease: "power3.out" }, 0.15)
        .from(".about-skill", { x: -10, opacity: 0, stagger: 0.03, duration: 0.25, ease: "power2.out" }, 0.22);

      gsap.to(ref.current, {
        scrollTrigger: {
          trigger: ref.current,
          start: "bottom 80%",
          end: "bottom 15%",
          scrub: 1.2,
        },
        opacity: 0,
        y: -45,
      });

      setTimeout(() => ScrollTrigger.refresh(), 300);
    }, ref);
    return () => ctx.revert();
  }, [standalone]);

  return (
    <section
      id="about-section"
      ref={ref}
      className={`relative w-full min-h-screen px-10 md:px-20 ${standalone ? "" : "z-20"}`}
    >
      {standalone && (
        <div className="about-img absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('/portfolio-placeholders/ai-filmmaking.png')] bg-cover bg-center opacity-40" role="img" aria-label="Temporary cinematic visual study" />
          <div className="absolute inset-0 bg-gradient-to-l from-[#080808] via-[#080808]/80 to-[#080808]/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/60" />
        </div>
      )}

      <div className="relative z-10 w-full min-h-screen flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 py-32">

        {/* Left Bio */}
        <div className={`w-full lg:w-[26%] max-w-2xl flex flex-col ${standalone ? "ml-auto lg:pr-10 text-right items-end" : "mr-auto text-left items-start"}`}>
          <p className="about-label mb-5 font-sans text-sm font-medium uppercase tracking-[0.38em] text-[#F26B38]">
            {SECTION.label}
          </p>

          <h2
            className="about-h mb-8 font-black tracking-[-0.045em] leading-[0.92]"
            style={{ fontSize: "clamp(2.5rem, 4.8vw, 6.5rem)", fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            <span className="block text-white">{HEADING.line1}</span>
            <span className="block text-white">{HEADING.line2}</span>
            <span className="block ghost">{HEADING.line3}</span>
          </h2>

          {BIO.map((text, i) => (
            <BlurText
              key={i}
              text={text}
              delay={25}
              animateBy="words"
              direction="bottom"
              stepDuration={0.22}
              className={`about-p max-w-xl font-sans text-base font-normal leading-[1.8] text-white/80 md:text-lg ${i < BIO.length - 1 ? "mb-6" : "mb-4"} ${standalone ? "text-right" : ""}`}
            />
          ))}

        </div>

        {/* Right Information Panel */}
        <div className={`mt-10 flex w-full max-w-md flex-col lg:mt-80 lg:w-[20%] xl:mt-0 ${standalone ? "mr-auto lg:items-start lg:text-left" : "ml-auto items-start text-left"}`}>
          <div className="about-p mb-7 h-px w-full bg-white/15 lg:mb-8" />

          <div className="flex w-full flex-col gap-8 lg:gap-10">
            <div className="w-full">
              <h3 className="about-p mb-3 flex items-center gap-3 font-sans text-sm font-medium uppercase tracking-[0.18em] text-white/70">
                <span aria-hidden="true" className="h-px w-5 shrink-0 bg-[#F26B38]" />
                Creative Disciplines
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 lg:grid-cols-1 2xl:grid-cols-2">
                {TECH.map(({ name }) => (
                  <li key={name} className="about-skill border-t border-white/15 py-3 font-sans text-sm font-medium text-white/90 md:text-base">
                    {name}
                  </li>
                ))}
              </ul>
            </div>

            <div className="w-full">
              <h3 className="about-p mb-3 flex items-center gap-3 font-sans text-sm font-medium uppercase tracking-[0.18em] text-white/70">
                <span aria-hidden="true" className="h-px w-5 shrink-0 bg-[#F26B38]" />
                Technical Expertise
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 lg:grid-cols-1 2xl:grid-cols-2">
                {CREATIVE.map(({ name }) => (
                  <li key={name} className="about-skill border-t border-white/15 py-3 font-sans text-sm font-medium text-white/90 md:text-base">
                    {name}
                  </li>
                ))}
              </ul>
            </div>

            <div className="w-full">
              <h3 className="about-p mb-3 flex items-center gap-3 font-sans text-sm font-medium uppercase tracking-[0.18em] text-white/70">
                <span aria-hidden="true" className="h-px w-5 shrink-0 bg-[#F26B38]" />
                Experience
              </h3>
              <ul>
                {EXPERIENCE.map((exp, i) => (
                  <li key={i} className="about-skill border-t border-white/15 pt-4">
                    <p className="font-sans text-base font-medium leading-relaxed text-white/95 md:text-lg" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>{exp.role}</p>
                    <p className="mt-2 font-sans text-sm uppercase tracking-[0.16em] text-[#F26B38]">{exp.period}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
