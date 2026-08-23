import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { MissingVideo, PageLoader } from "@/components/page-state";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/ver/$id")({
  component: PlayerPage,
  head: ({ params }) => ({ meta: [{ title: `Reproduciendo ${params.id} — U.C.O K-9` }] }),
});

function PlayerPage() {
  const { id } = Route.useParams();
  const { ready, videos, purchased } = useStore();
  const navigate = useNavigate();
  const video = videos.find((v) => v.id === id);
  const owned = video ? purchased.includes(video.id) : false;
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!ready || !video) return;
    if (!owned) void navigate({ to: "/video/$id", params: { id: video.id } });
  }, [ready, video, owned, navigate]);

  if (!ready) {
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <PageLoader />
      </div>
    );
  }
  if (!video) return <MissingVideo />;
  if (!owned) {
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
      <main className="mx-auto max-w-7xl px-5 py-8">
        <p className="text-stencil text-xs text-muted-foreground">
          <Link to="/mis-videos" className="hover:text-primary">
            Mis vídeos
          </Link>{" "}
          / {video.slugTag}
        </p>
        <h1 className="mt-3 text-3xl md:text-4xl">{video.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {video.instructor} · {video.duration}
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="overflow-hidden border border-border bg-black">
            <video
              key={video.videoUrl}
              className="aspect-video w-full"
              controls
              playsInline
              poster={video.thumbnail}
              src={video.videoUrl}
            >
              Tu navegador no reproduce este vídeo.
            </video>
          </div>
          <aside className="surface-panel p-5">
            <p className="text-stencil text-xs text-primary">Lecciones</p>
            <p className="mt-2 text-xs text-muted-foreground">
              En el prototipo todas las lecciones usan el mismo vídeo de prueba.
            </p>
            <ol className="mt-4 space-y-1">
              {video.lessons.map((lesson, i) => (
                <li key={lesson}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm transition-colors ${
                      active === i ? "bg-primary/15 text-foreground" : "text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    {active === i ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                    ) : (
                      <span className="text-stencil w-5 shrink-0 text-[10px] text-primary">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    )}
                    {lesson}
                  </button>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
