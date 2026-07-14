import type { Activity } from "@/types";

export const activities: Activity[] = [
  {
    id: "1",
    title: "Taller de Participación Vecinal",
    date: "2026-07-26",
    time: "10:00 - 13:00",
    location: "Centro Comunitario Isla Teja",
    description:
      "Aprende herramientas para incidir en las decisiones de tu barrio. Taller abierto a toda la comunidad.",
    spots: 30,
    spotsTaken: 18,
    status: "abierto",
    category: "Taller",
  },
  {
    id: "2",
    title: "Jornada de Reforestación Cerro",
    date: "2026-08-02",
    time: "08:00 - 14:00",
    location: "Parque Saval, Valdivia",
    description:
      "Sumate a plantar 500 árboles nativos en el cerro. Incluye almuerzo y herramientas.",
    spots: 50,
    spotsTaken: 42,
    status: "abierto",
    category: "Medio Ambiente",
  },
  {
    id: "3",
    title: "Festival Cultural del Barrio",
    date: "2026-08-15",
    time: "16:00 - 22:00",
    location: "Plaza de Armas, Valdivia",
    description:
      "Música, arte callejero, comida local y encuentro comunitario. Una noche para celebrar nuestra identidad.",
    spots: 200,
    spotsTaken: 200,
    status: "completo",
    category: "Cultura",
  },
  {
    id: "4",
    title: "Asamblea General del Colectivo",
    date: "2026-08-20",
    time: "18:00 - 20:00",
    location: "Sede Cauce Colectivo",
    description:
      "Encuentro abierto para socios y aliados. Revisión de cuentas, planificación del semestre y nuevas propuestas.",
    spots: 40,
    spotsTaken: 12,
    status: "proximo",
    category: "Asamblea",
  },
];
