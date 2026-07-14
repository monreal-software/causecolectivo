"use client";

import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { activities } from "@/lib/data/activities";
import { getMonthDay } from "@/lib/utils";
import { MapPin, Clock, Users, ArrowRight } from "lucide-react";

function statusVariant(status: string) {
  switch (status) {
    case "abierto": return "success";
    case "completo": return "danger";
    case "proximo": return "info";
    default: return "default";
  }
}

function statusLabel(status: string) {
  switch (status) {
    case "abierto": return "Inscripciones abiertas";
    case "completo": return "Cupos agotados";
    case "proximo": return "Próximamente";
    default: return status;
  }
}

export default function Activities() {
  return (
    <section id="actividades" className="py-24 md:py-32 bg-fondo">
      <Container>
        <AnimatedSection>
          <SectionHeader
            title="Próximas actividades"
            subtitle="Sumate a las próximas iniciativas del colectivo. Todas las actividades son abiertas y gratuitas."
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6">
          {activities.map((activity, i) => {
            const { month, day } = getMonthDay(activity.date);
            const spotsLeft = activity.spots - activity.spotsTaken;
            const spotsPercent = (activity.spotsTaken / activity.spots) * 100;

            return (
              <AnimatedSection key={activity.id} delay={i * 0.08}>
                <div className="group flex bg-white rounded-2xl border border-selva/5 overflow-hidden hover:shadow-lg hover:border-selva/10 transition-all duration-300">
                  <div className="flex-shrink-0 w-20 sm:w-24 flex flex-col items-center justify-center bg-selva/5 border-r border-selva/5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-selva/60">
                      {month}
                    </span>
                    <span className="font-serif text-3xl sm:text-4xl text-fondo-oscuro leading-none">
                      {day}
                    </span>
                  </div>

                  <div className="flex-1 p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <Badge variant={statusVariant(activity.status)}>
                          {statusLabel(activity.status)}
                        </Badge>
                        <span className="ml-2 text-xs text-texto-secundario">
                          {activity.category}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-serif text-lg sm:text-xl text-fondo-oscuro mt-2 mb-2 group-hover:text-selva transition-colors">
                      {activity.title}
                    </h3>

                    <div className="flex flex-col gap-1 text-sm text-texto-secundario mb-3">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 flex-shrink-0 text-selva/50" />
                        {activity.time}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-selva/50" />
                        {activity.location}
                      </div>
                    </div>

                    <p className="text-sm text-texto-secundario leading-relaxed line-clamp-2 mb-4">
                      {activity.description}
                    </p>

                    {activity.status !== "completo" && (
                      <div>
                        <div className="flex items-center justify-between text-xs text-texto-secundario mb-1.5">
                          <span className="flex items-center gap-1">
                            <Users className="w-3.5 h-3.5" />
                            {spotsLeft} cupos disponibles
                          </span>
                          <span>{Math.round(spotsPercent)}% completo</span>
                        </div>
                        <div className="w-full h-1.5 bg-selva/10 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              spotsPercent > 80 ? "bg-terracota" : "bg-primavera"
                            }`}
                            style={{ width: `${spotsPercent}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        <AnimatedSection delay={0.3}>
          <div className="mt-12 text-center">
            <Button variant="outline" size="md">
              Ver todas las actividades
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
