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
import { eur } from "@/lib/mock-data";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/admin/videos/")({
  component: AdminVideosPage,
  head: () => ({ meta: [{ title: "Vídeos — Admin U.C.O K-9" }] }),
});

function AdminVideosPage() {
  const { ready, videos, deleteVideo } = useStore();
  if (!ready) return <PageLoader />;

  return (
    <>
      <p className="text-stencil text-xs text-primary">Catálogo interno</p>
      <h1 className="mt-2 text-3xl">Vídeos</h1>
      <div className="surface-panel mt-8 overflow-hidden">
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
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      if (window.confirm(`¿Eliminar “${v.title}”?`)) {
                        deleteVideo(v.id);
                        toast.success("Vídeo eliminado");
                      }
                    }}
                  >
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
