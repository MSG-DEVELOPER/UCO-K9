import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Clock, PlayCircle, ShieldCheck, User } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { MissingVideo, PageLoader } from "@/components/page-state";
import { eur } from "@/lib/mock-data";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/video/$id")({
  component: VideoDetailPage,
  head: ({ params }) => ({ meta: [{ title: `${params.id} — U.C.O K-9` }] }),
});

function VideoDetailPage() {
  const { id } = Route.useParams();
  const { ready, videos, purchased, user } = useStore();
  const navigate = useNavigate();
  const video = videos.find((v) => v.id === id);
  const owned = video ? purchased.includes(video.id) : false;

  if (!ready) {
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <PageLoader />
      </div>
    );
  }
  if (!video) return <MissingVideo />;

  const goCheckout = () => {
    if (owned) {
      void navigate({ to: "/ver/$id", params: { id: video.id } });
      return;
    }
    if (!user) {
      void navigate({ to: "/login", search: { next: `/checkout/${video.id}` } });
      return;
    }
    void navigate({ to: "/checkout/$id", params: { id: video.id } });
  };

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-5 py-10">
        <p className="text-stencil text-xs text-muted-foreground">
          <Link to="/" className="hover:text-primary">
            Catálogo
          </Link>{" "}
          / {video.slugTag}
        </p>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="overflow-hidden border border-border">
            <div className="relative aspect-video">
              <img src={video.thumbnail} alt={video.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0" style={{ background: "var(--gradient-thumb)" }} />
              <span className="text-stencil absolute left-4 top-4 bg-primary px-2 py-1 text-[10px] text-primary-foreground">
                {video.category}
              </span>
            </div>
          </div>

          <div className="flex flex-col">
            <div className="hazard-stripe mb-6 h-1.5 w-20" />
            <p className="text-stencil text-xs text-primary">
              {video.slugTag} · {video.level}
            </p>
            <h1 className="mt-2 text-4xl leading-none">{video.title}</h1>
            <p className="mt-4 text-sm text-muted-foreground">{video.description}</p>
            <div className="mt-6 flex flex-wrap gap-5 text-xs text-muted-foreground">
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" /> {video.duration}
              </span>
              <span className="flex items-center gap-2">
                <User className="h-4 w-4 text-primary" /> {video.instructor}
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" /> Acceso de por vida
              </span>
            </div>
            <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-border pt-6">
              <div>
                <p className="text-stencil text-[11px] text-muted-foreground">Precio</p>
                <p className="text-stencil text-3xl text-primary">{owned ? "Adquirido" : eur(video.price)}</p>
              </div>
              <Button size="lg" className="text-stencil" onClick={goCheckout} disabled={!video.published && !owned}>
                {owned ? (
                  <>
                    <PlayCircle className="h-4 w-4" /> Ver ahora
                  </>
                ) : video.published ? (
                  "Comprar acceso"
                ) : (
                  "Próximamente"
                )}
              </Button>
            </div>
          </div>
        </div>

        <section className="mt-14">
          <h2 className="text-2xl">Contenido del programa</h2>
          <ol className="mt-6 divide-y divide-border border border-border">
            {video.lessons.map((lesson, i) => (
              <li key={lesson} className="flex items-center gap-4 px-4 py-3 text-sm">
                <span className="text-stencil w-8 text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                {lesson}
              </li>
            ))}
          </ol>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
