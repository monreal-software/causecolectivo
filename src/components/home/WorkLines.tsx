"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { workLines } from "@/lib/data/work-lines";
import { Users, Palette, Leaf, BookOpen, MapPin } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Users,
  Palette,
  Leaf,
  BookOpen,
  MapPin,
};

export default function WorkLines() {
  return (
    <section id="lineas" className="py-24 md:py-32 bg-fondo-oscuro">
      <Container>
        <AnimatedSection>
          <SectionHeader
            title="Líneas de trabajo"
            subtitle="Cinco ejes estratégicos que guían nuestro accionar comunitario en la Región de Los Ríos."
            light
          />
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {workLines.map((line, i) => {
            const Icon = iconMap[line.icon] || Users;
            return (
              <AnimatedSection key={line.slug} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="group relative h-full rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={line.image}
                      alt={`Línea de trabajo: ${line.title}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-fondo-oscuro/90 via-transparent to-transparent" />
                  </div>

                  <div className="relative p-6 -mt-8">
                    <div className={`inline-flex p-2.5 rounded-xl ${line.color} mb-3`}>
                      <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-xl text-white mb-2">{line.title}</h3>
                    <p className="text-sm text-verde-suave/60 leading-relaxed">
                      {line.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatedSection>
            );
          })}

          <AnimatedSection delay={0.4}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="group h-full rounded-2xl border-2 border-dashed border-white/15 hover:border-primavera/40 flex flex-col items-center justify-center p-8 text-center transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-primavera/10 transition-colors">
                <span className="text-2xl" aria-hidden="true">+</span>
              </div>
              <h3 className="font-serif text-xl text-white mb-2">Más líneas por venir</h3>
              <p className="text-sm text-verde-suave/60">
                Seguimos creciendo. Nuevas iniciativas se suman al cauce colectivo.
              </p>
            </motion.div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
