"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Container from "@/components/ui/Container";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { impactStats } from "@/lib/data/stats";
import { useEffect, useState } from "react";

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString("es-CL")}
      {suffix}
    </span>
  );
}

export default function ImpactStats() {
  return (
    <section id="impacto" className="relative py-24 md:py-32 bg-bosque overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #52B788 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-primavera/5 -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-rio/5 translate-x-1/2 translate-y-1/2 blur-3xl" />

      <Container>
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white leading-tight text-balance">
              Nuestro impacto en <span className="text-primavera italic">números</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-verde-suave/70 max-w-xl mx-auto">
              Cada número representa personas, historias y transformaciones en nuestro territorio.
            </p>
            <div className="mt-6 h-1 w-16 mx-auto rounded-full bg-terracota" />
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-6">
          {impactStats.map((stat, i) => (
            <AnimatedSection key={stat.label} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="text-center"
              >
                <div className="font-serif text-4xl sm:text-5xl md:text-6xl text-white mb-2 leading-none">
                  <CountUp target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-sm text-verde-suave/60 font-medium">{stat.label}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}
