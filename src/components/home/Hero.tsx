"use client";

import { motion } from "framer-motion";
import { ChevronDown, Users, Calendar, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      role="banner"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1448375240586-882707db888b?w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-fondo-oscuro/70 via-fondo-oscuro/50 to-fondo-oscuro/80" />
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-selva/10 to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-verde-suave border border-verde-suave/30 rounded-full mb-8 backdrop-blur-sm bg-white/5">
            Organización Ciudadana
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white leading-[0.95] tracking-tight text-balance"
        >
          Somos el{" "}
          <span className="text-primavera italic">cauce</span>{" "}
          que une
          <br />
          <span className="text-verde-suave">voluntades</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 md:mt-8 text-base sm:text-lg md:text-xl text-verde-suave/80 max-w-2xl mx-auto leading-relaxed text-balance"
        >
          Construimos comunidad desde el territorio. Participación, cultura, ambiente y educación
          como herramientas de transformación social en la Región de Los Ríos.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button variant="primary" size="lg">
            <Users className="w-5 h-5" />
            Conoce el colectivo
          </Button>
          <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 hover:border-white/50">
            <Calendar className="w-5 h-5" />
            Próximas actividades
          </Button>
          <Button variant="ghost" size="lg" className="text-verde-suave hover:bg-white/5">
            <ArrowRight className="w-5 h-5" />
            Participa
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <a
          href="#manifesto"
          className="flex flex-col items-center gap-2 text-white/50 hover:text-white transition-colors duration-300"
          aria-label="Desplazarse hacia abajo"
        >
          <span className="text-xs uppercase tracking-widest">Descubre</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
