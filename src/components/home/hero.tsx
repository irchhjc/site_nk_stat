"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/shared/button-link";
import { LogoMark } from "@/components/shared/logo";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { stats } from "@/data/stats";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const blobGoldRef = useRef<HTMLDivElement>(null);
  const blobNavyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.to(blobGoldRef.current, {
        y: 160,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(blobNavyRef.current, {
        y: -120,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-gradient-brand text-white"
    >
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <div
        ref={blobGoldRef}
        className="absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-gold/20 blur-[120px]"
      />
      <div
        ref={blobNavyRef}
        className="absolute -bottom-40 -left-20 h-[420px] w-[420px] rounded-full bg-navy-light/40 blur-[120px]"
      />

      <div className="section-inner relative z-10 w-full px-6 md:px-10 lg:px-16 pt-16 pb-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-light backdrop-blur"
            >
              <Sparkles className="size-3.5" />
              Cabinet de conseil en Data Science & IA
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-6 font-heading text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl"
            >
              L&apos;excellence de la donnée
              <br />
              au service de{" "}
              <span className="text-gradient-gold">votre décision</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 max-w-xl text-lg text-white/80"
            >
              NK STAT CONSULTING accompagne entreprises, institutions et ONG
              dans leur transformation par la donnée : data science,
              intelligence artificielle, statistiques et business
              intelligence, au service de décisions plus justes et plus
              rapides.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <ButtonLink
                href="/contact"
                size="lg"
                className="rounded-full bg-gold text-[#1a1200] hover:bg-gold-light font-semibold"
              >
                Démarrer un projet <ArrowRight className="size-4" />
              </ButtonLink>
              <ButtonLink
                href="/portfolio"
                size="lg"
                variant="outline"
                className="rounded-full border-white/25 bg-white/5 text-white hover:bg-white/10 hover:text-white"
              >
                <PlayCircle className="size-4" /> Voir nos réalisations
              </ButtonLink>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4"
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-heading text-2xl font-bold text-gold-light sm:text-3xl">
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-1 text-xs text-white/65 sm:text-sm">
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="absolute h-[420px] w-[420px] rounded-full border border-white/10" />
            <div className="absolute h-[320px] w-[320px] rounded-full border border-white/10" />
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative flex h-56 w-56 items-center justify-center rounded-3xl glass glow-gold"
            >
              <LogoMark className="h-24 w-24" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
