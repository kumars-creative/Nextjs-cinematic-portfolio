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
        <div className={`w-full lg:w-[55%] max-w-2xl flex flex-col ${standalone ? "ml-auto lg:pr-10 text-right items-end" : "mr-auto text-left items-start"}`}>
          <p className="about-label text-[10px] text-[#F26B38] tracking-[0.5em] uppercase mb-6 font-medium">
            {SECTION.label}
          </p>

          <h2
            className="about-h mb-8 font-black tracking-[-0.045em] leading-[0.92]"
            style={{ fontSize: "clamp(2.5rem, 7vw, 6.5rem)", fontFamily: "var(--font-space-grotesk), sans-serif" }}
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
              className={`about-p max-w-xl text-base font-normal leading-[1.75] text-white/75 md:text-lg ${i < BIO.length - 1 ? "mb-6" : "mb-4"} ${standalone ? "text-right" : ""}`}
            />
          ))}

        </div>

        {/* Right Skills & Experience */}
        <div className={`w-full lg:w-[40%] max-w-md mt-10 lg:mt-0 flex flex-col ${standalone ? "mr-auto lg:items-start lg:text-left" : "ml-auto items-end text-right"}`}>
          <div className="about-p w-12 h-px bg-white/15 mb-8 lg:mb-10" />

          <div className="flex w-full flex-col gap-8 lg:gap-12">
            <div className="w-full">
              <p className={`about-p mb-5 text-[11px] uppercase tracking-[0.28em] text-white/75 lg:mb-6 ${standalone ? "text-left" : "text-right"}`}>
                <span className="inline-block border-b border-[#F26B38]/45 pb-2 text-white/85" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>Creative Disciplines</span>
              </p>
              <div className={`flex flex-wrap gap-x-2 gap-y-3 lg:gap-2 ${standalone ? "justify-start" : "justify-end"}`}>
                {TECH.map((s) => (
                  <span key={s.name} className="group about-skill flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-[11px] uppercase tracking-[0.12em] text-white/75 transition-colors duration-300 hover:border-[#F26B38] hover:bg-[#F26B38] hover:text-black cursor-default">
                    <s.icon className="w-3 h-3 transition-all duration-300 fill-transparent stroke-current stroke-[1.5px] group-hover:fill-current group-hover:stroke-transparent" />
                    {s.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="w-full">
              <p className={`about-p mb-5 text-[11px] uppercase tracking-[0.28em] text-white/75 lg:mb-6 ${standalone ? "text-left" : "text-right"}`}>
                <span className="inline-block border-b border-[#F26B38]/45 pb-2 text-white/85" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>Selected Capabilities</span>
              </p>
              <div className={`flex flex-wrap gap-x-2 gap-y-3 lg:gap-2 ${standalone ? "justify-start" : "justify-end"}`}>
                {CREATIVE.map((s) => (
                  <span key={s.name} className="group about-skill flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-[11px] uppercase tracking-[0.12em] text-white/75 transition-colors duration-300 hover:border-[#F26B38] hover:bg-[#F26B38] hover:text-black cursor-default">
                    <s.icon className="w-3 h-3 transition-all duration-300 fill-transparent stroke-current stroke-[1.5px] group-hover:fill-current group-hover:stroke-transparent" />
                    {s.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="w-full">
              <p className={`about-p mb-5 text-[11px] uppercase tracking-[0.28em] text-white/75 lg:mb-6 ${standalone ? "text-left" : "text-right"}`}>
                <span className="inline-block border-b border-[#F26B38]/45 pb-2 text-white/85" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>Experience</span>
              </p>
              <div className={`flex flex-col gap-4 mt-2 ${standalone ? "items-start" : "items-end"}`}>
                {EXPERIENCE.map((exp, i) => (
                  <div key={i} className="about-skill">
                    <p className="text-base font-medium text-white/95 md:text-lg" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>{exp.role}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#F26B38]">{exp.period}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
