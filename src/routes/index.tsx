import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Award, PlayCircle, Radio, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import heroImg from "@/assets/hero.jpg";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { VideoCard } from "@/components/video-card";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "U.C.O K-9 — Formación canina profesional en vídeo" },
      {
        name: "description",
        content:
          "Cursos en vídeo de adiestramiento canino operativo: obediencia, protección y detección. Compra online y accede al instante.",
      },
      { property: "og:title", content: "U.C.O K-9 — Formación canina profesional en vídeo" },
      {
        property: "og:description",
        content: "Cursos en vídeo de adiestramiento canino operativo. Compra online y accede al instante.",
      },
    ],
  }),
  component: Index,
});

const CATEGORIES = ["Todos", "Obediencia", "Protección", "Detección", "Cachorros"] as const;

function Index() {
  const { videos, purchased } = useStore();
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("Todos");

  const visible = videos.filter((v) => v.published);
  const list = filter === "Todos" ? visible : visible.filter((v) => v.category === filter);

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <section className="relative overflow-hidden border-b border-border">
        <img
          src={heroImg}
          alt="Guía canino trabajando con un pastor belga malinois"
          width={1600}
          height={1008}
          className="absolute inset-0 h-full w-full object-cover object-right"
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="relative mx-auto flex max-w-7xl flex-col justify-center px-5 py-28 md:py-36">
          <div className="hazard-stripe mb-8 h-1.5 w-28" />
          <p className="text-stencil mb-4 max-w-full text-xs text-primary">
            Unidad Canina Operativa · Formación online
          </p>
          <h1 className="max-w-2xl text-4xl leading-[0.95] sm:text-5xl md:text-7xl">
            Adiestra como una
            <br />
            <span className="text-primary">unidad K-9</span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
            Protocolos reales de guías profesionales, grabados en alta definición y explicados paso a paso. Compra el
            curso, accede al instante y entrena desde el primer día.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button asChild size="lg" className="text-stencil">
              <a href="#catalogo">
                Ver catálogo <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-stencil">
              <Link to="/mis-videos">Mis vídeos</Link>
            </Button>
          </div>
          <div className="mt-14 flex flex-wrap gap-8 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" /> Instructores en activo
            </span>
            <span className="flex items-center gap-2">
              <PlayCircle className="h-4 w-4 text-primary" /> Acceso inmediato y de por vida
            </span>
            <span className="flex items-center gap-2">
              <Award className="h-4 w-4 text-primary" /> Metodología homologada
            </span>
          </div>
        </div>
      </section>

      <section id="catalogo" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-stencil text-xs text-accent">Catálogo</p>
            <h2 className="mt-2 text-3xl md:text-4xl">Programas disponibles</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`text-stencil border px-4 py-2 text-[11px] transition-colors ${
                  filter === c
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((v) => (
            <VideoCard key={v.id} video={v} owned={purchased.includes(v.id)} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-8">
        <div className="surface-panel flex flex-col items-start gap-6 p-6 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-xl">
            <h2 className="text-2xl md:text-3xl">
              ¿Formación para tu <span className="text-primary">unidad</span>?
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Licencias de equipo, seguimiento de progreso y sesiones en directo con nuestros instructores.
            </p>
          </div>
          <Button
            size="lg"
            variant="destructive"
            className="text-stencil"
            onClick={() => toast.message("Demo: en producción esto abriría un formulario de contacto.")}
          >
            <Radio className="h-4 w-4" /> Solicitar propuesta
          </Button>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
