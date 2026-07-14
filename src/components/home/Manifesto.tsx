"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import { manifesto } from "@/lib/data/manifesto";

export default function ManifestoPreview() {
  return (
    <section
      id="manifesto"
      className="relative py-24 md:py-32 bg-fondo-oscuro overflow-hidden"
      role="region"
      aria-label="Manifiesto"
    >
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, #52B788 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <Container>
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-[120px] sm:text-[160px] md:text-[200px] leading-none text-primavera/15 select-none absolute -top-16 sm:-top-20 left-1/2 -translate-x-1/2"
            aria-hidden="true"
          >
            &ldquo;
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <p className="font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white leading-relaxed md:leading-relaxed text-balance italic">
              {manifesto.quote}
            </p>
          </motion.blockquote>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10"
          >
            <div className="h-px w-16 mx-auto bg-terracota/60 mb-6" />
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-verde-suave/60">
              {manifesto.author} &middot; {manifesto.year}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12"
          >
            <a
              href="#nosotros"
              className="inline-flex items-center gap-2 text-sm font-medium text-primavera hover:text-verde-suave transition-colors duration-300"
            >
              Lee el manifiesto completo
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
