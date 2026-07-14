"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { Mail, ArrowRight, Check } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="py-20 md:py-24 bg-selva">
      <Container>
        <AnimatedSection>
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex p-3 rounded-full bg-white/10 mb-6">
              <Mail className="w-6 h-6 text-white" />
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-white leading-tight text-balance">
              Mantente en el <span className="text-primavera italic">cauce</span>
            </h2>
            <p className="mt-4 text-base text-verde-suave/70 max-w-lg mx-auto">
              Recibe noticias, actividades y convocatorias directamente en tu correo.
              Sin spam, solo lo que importa.
            </p>

            {submitted ? (
              <div className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-primavera/20 rounded-full text-white">
                <Check className="w-5 h-5 text-primavera" />
                <span className="font-medium">Gracias por suscribirte. Te escribiremos pronto.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <label className="sr-only" htmlFor="newsletter-email">
                  Correo electrónico
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-primavera/50 focus:border-primavera/50 transition-all text-sm"
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-full bg-terracota text-white font-semibold text-sm hover:bg-terracota/90 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  Suscribirme
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            <p className="mt-4 text-xs text-white/30">
              Puedes darte de baja en cualquier momento. Respetamos tu privacidad.
            </p>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
