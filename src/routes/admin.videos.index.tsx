import { createFileRoute, Link } from "@tanstack/react-router";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageLoader } from "@/components/page-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { eur, type Video } from "@/lib/mock-data";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/admin/videos/")({
  component: AdminVideosPage,
  head: () => ({ meta: [{ title: "Vídeos — Admin U.C.O K-9" }] }),
});

function AdminVideosPage() {
  const { ready, videos, deleteVideo } = useStore();
  if (!ready) return <PageLoader />;

  const remove = (video: Video) => {
    if (window.confirm(`¿Eliminar “${video.title}”?`)) {
      deleteVideo(video.id);
      toast.success("Vídeo eliminado");
    }
  };

  return (
    <>
      <p className="text-stencil text-xs text-primary">Catálogo interno</p>
      <h1 className="mt-2 text-3xl">Vídeos</h1>

      <div className="mt-8 space-y-3 md:hidden">
        {videos.map((v) => (
          <article key={v.id} className="surface-panel overflow-hidden">
            <div className="flex gap-3 p-4">
              <img src={v.thumbnail} alt="" className="h-16 w-24 shrink-0 object-cover" />
              <div className="min-w-0 flex-1">
                <p className="font-medium leading-snug">{v.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {v.slugTag} · {v.category}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="text-stencil text-sm text-primary">{eur(v.price)}</span>
                  <Badge variant={v.published ? "default" : "secondary"}>
                    {v.published ? "Publicado" : "Borrador"}
                  </Badge>
                </div>
              </div>
            </div>
            <div className="flex border-t border-border">
              <Button asChild size="sm" variant="ghost" className="flex-1 rounded-none">
                <Link to="/admin/videos/$id" params={{ id: v.id }}>
                  <Pencil className="h-4 w-4" /> Editar
                </Link>
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="flex-1 rounded-none text-destructive"
                onClick={() => remove(v)}
              >
                <Trash2 className="h-4 w-4" /> Eliminar
              </Button>
            </div>
          </article>
        ))}
      </div>

      <div className="surface-panel mt-8 hidden overflow-x-auto md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Programa</TableHead>
              <TableHead>Precio</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {videos.map((v) => (
              <TableRow key={v.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <img src={v.thumbnail} alt="" className="h-12 w-20 object-cover" />
                    <div>
                      <p className="font-medium">{v.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {v.slugTag} · {v.category}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{eur(v.price)}</TableCell>
                <TableCell>
                  <Badge variant={v.published ? "default" : "secondary"}>
                    {v.published ? "Publicado" : "Borrador"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button asChild size="sm" variant="ghost">
                    <Link to="/admin/videos/$id" params={{ id: v.id }}>
                      <Pencil className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => remove(v)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
