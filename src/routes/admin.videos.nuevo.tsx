import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { VideoForm } from "@/components/video-form";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/admin/videos/nuevo")({
  component: NewVideoPage,
  head: () => ({ meta: [{ title: "Nuevo vídeo — Admin U.C.O K-9" }] }),
});

function NewVideoPage() {
  const { saveVideo } = useStore();
  const navigate = useNavigate();

  return (
    <>
      <p className="text-stencil text-xs text-primary">Alta</p>
      <h1 className="mt-2 text-3xl">Añadir vídeo</h1>
      <div className="mt-8">
        <VideoForm
          submitLabel="Crear programa"
          onSubmit={(video) => {
            saveVideo(video);
            toast.success("Vídeo creado");
            void navigate({ to: "/admin/videos" });
          }}
        />
      </div>
    </>
  );
}
