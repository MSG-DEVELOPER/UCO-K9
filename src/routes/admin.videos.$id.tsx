import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { PageLoader } from "@/components/page-state";
import { VideoForm } from "@/components/video-form";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/admin/videos/$id")({
  component: EditVideoPage,
  head: () => ({ meta: [{ title: "Editar vídeo — Admin U.C.O K-9" }] }),
});

function EditVideoPage() {
  const { id } = Route.useParams();
  const { ready, videos, saveVideo } = useStore();
  const navigate = useNavigate();
  const video = videos.find((v) => v.id === id);

  if (!ready) return <PageLoader />;
  if (!video) {
    return (
      <div className="surface-panel max-w-lg p-8">
        <h1 className="text-2xl">Vídeo no encontrado</h1>
        <Button asChild className="mt-6 text-stencil">
          <Link to="/admin/videos">Volver al listado</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <p className="text-stencil text-xs text-primary">{video.slugTag}</p>
      <h1 className="mt-2 text-3xl">Editar vídeo</h1>
      <div className="mt-8">
        <VideoForm
          key={video.id}
          initial={video}
          submitLabel="Guardar cambios"
          onSubmit={(next) => {
            saveVideo(next);
            toast.success("Cambios guardados");
            void navigate({ to: "/admin/videos" });
          }}
        />
      </div>
    </>
  );
}
