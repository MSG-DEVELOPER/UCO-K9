import { createFileRoute, Link } from "@tanstack/react-router";
import { PlayCircle } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { PageLoader } from "@/components/page-state";
import { VideoCard } from "@/components/video-card";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/mis-videos")({
  component: MyVideosPage,
  head: () => ({ meta: [{ title: "Mis vídeos — U.C.O K-9" }] }),
});

function MyVideosPage() {
  const { ready, user, videos, purchased } = useStore();
  const owned = videos.filter((v) => purchased.includes(v.id));

  if (!ready) {
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <PageLoader />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-5 py-12">
        <p className="text-stencil text-xs text-primary">Biblioteca</p>
        <h1 className="mt-2 text-4xl">Mis vídeos</h1>
        <p className="mt-3 max-w-xl text-sm text-muted-foreground">
          {user
            ? `Acceso de ${user.email}. Reproduce los programas que has adquirido en esta demo.`
            : "Los programas comprados en este navegador aparecen aquí. Entra con un email para asociarlos a un alumno."}
        </p>

        {owned.length === 0 ? (
          <div className="surface-panel mt-12 max-w-lg p-10">
            <PlayCircle className="h-8 w-8 text-primary" />
            <h2 className="mt-4 text-2xl">Aún no hay programas</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Compra un vídeo del catálogo para ver el flujo completo hasta el reproductor.
            </p>
            <Button asChild className="mt-6 text-stencil">
              <Link to="/">Ir al catálogo</Link>
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {owned.map((v) => (
              <VideoCard key={v.id} video={v} owned />
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
