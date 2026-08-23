import obediencia from "@/assets/course-obediencia.jpg";
import proteccion from "@/assets/course-proteccion.jpg";
import deteccion from "@/assets/course-deteccion.jpg";
import cachorros from "@/assets/course-cachorros.jpg";

export type Video = {
  id: string;
  title: string;
  slugTag: string;
  category: "Obediencia" | "Protección" | "Detección" | "Cachorros";
  level: "Iniciación" | "Intermedio" | "Avanzado";
  duration: string;
  price: number;
  description: string;
  thumbnail: string;
  videoUrl: string;
  instructor: string;
  published: boolean;
  lessons: string[];
};

const SAMPLE_A =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4";
const SAMPLE_B =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";

export const initialVideos: Video[] = [
  {
    id: "uco-001",
    title: "Obediencia operativa nivel 1",
    slugTag: "UCO-001",
    category: "Obediencia",
    level: "Iniciación",
    duration: "48 min",
    price: 49,
    description:
      "Construye la base de control real: junto, sentado a distancia, quieto bajo distracción y llamada infalible. Metodología de unidad canina aplicada al perro de familia, con criterios claros de refuerzo y corrección justa.",
    thumbnail: obediencia,
    videoUrl: SAMPLE_A,
    instructor: "Sgto. Álvaro Ruiz",
    published: true,
    lessons: [
      "Marcaje y timing del refuerzo",
      "Posiciones estáticas bajo distracción",
      "Junto con cambios de ritmo",
      "Llamada de emergencia",
    ],
  },
  {
    id: "uco-002",
    title: "Trabajo de protección y mordida",
    slugTag: "UCO-002",
    category: "Protección",
    level: "Avanzado",
    duration: "62 min",
    price: 89,
    description:
      "Programa avanzado de defensa deportiva: desarrollo de presa, entrada limpia, mordida plena y suelta bajo control. Incluye protocolos de seguridad para figurante y manejo del umbral de estrés del perro.",
    thumbnail: proteccion,
    videoUrl: SAMPLE_B,
    instructor: "Cabo Nerea Vidal",
    published: true,
    lessons: [
      "Desarrollo de presa y calma",
      "Entrada y mordida plena",
      "Suelta y guarda",
      "Seguridad del figurante",
    ],
  },
  {
    id: "uco-003",
    title: "Detección de olor: fundamentos",
    slugTag: "UCO-003",
    category: "Detección",
    level: "Intermedio",
    duration: "55 min",
    price: 69,
    description:
      "Del imprinting al marcaje pasivo. Cómo construir una búsqueda sistemática, leer el cono de olor y evitar la contaminación del handler en escenarios reales.",
    thumbnail: deteccion,
    videoUrl: SAMPLE_A,
    instructor: "Sgto. Álvaro Ruiz",
    published: true,
    lessons: ["Imprinting del olor objetivo", "Marcaje pasivo", "Patrones de búsqueda", "Escenarios reales"],
  },
  {
    id: "uco-004",
    title: "Cachorros: primeros 120 días",
    slugTag: "UCO-004",
    category: "Cachorros",
    level: "Iniciación",
    duration: "37 min",
    price: 39,
    description:
      "Socialización estructurada, gestión de la mordida blanda, higiene del descanso y las primeras rutinas de obediencia sin arruinar la motivación del cachorro.",
    thumbnail: cachorros,
    videoUrl: SAMPLE_B,
    instructor: "Cabo Nerea Vidal",
    published: false,
    lessons: ["Socialización por etapas", "Control de la boca", "Rutinas de descanso", "Primeras órdenes"],
  },
];

export type Sale = {
  id: string;
  videoId: string;
  videoTitle: string;
  customer: string;
  amount: number;
  date: string;
  status: "Completado" | "Reembolsado";
};

export const initialSales: Sale[] = [
  { id: "TX-1042", videoId: "uco-002", videoTitle: "Trabajo de protección y mordida", customer: "marta.lopez@mail.com", amount: 89, date: "2026-08-19", status: "Completado" },
  { id: "TX-1041", videoId: "uco-001", videoTitle: "Obediencia operativa nivel 1", customer: "jdiaz@mail.com", amount: 49, date: "2026-08-18", status: "Completado" },
  { id: "TX-1040", videoId: "uco-003", videoTitle: "Detección de olor: fundamentos", customer: "carlos.m@mail.com", amount: 69, date: "2026-08-17", status: "Completado" },
  { id: "TX-1039", videoId: "uco-001", videoTitle: "Obediencia operativa nivel 1", customer: "laura.sanz@mail.com", amount: 49, date: "2026-08-16", status: "Reembolsado" },
  { id: "TX-1038", videoId: "uco-002", videoTitle: "Trabajo de protección y mordida", customer: "pablo.gil@mail.com", amount: 89, date: "2026-08-15", status: "Completado" },
  { id: "TX-1037", videoId: "uco-003", videoTitle: "Detección de olor: fundamentos", customer: "irene.b@mail.com", amount: 69, date: "2026-08-13", status: "Completado" },
];

export const revenueByMonth = [
  { month: "Mar", ingresos: 1240 },
  { month: "Abr", ingresos: 1810 },
  { month: "May", ingresos: 1590 },
  { month: "Jun", ingresos: 2470 },
  { month: "Jul", ingresos: 3120 },
  { month: "Ago", ingresos: 3860 },
];

export const eur = (n: number) =>
  new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
