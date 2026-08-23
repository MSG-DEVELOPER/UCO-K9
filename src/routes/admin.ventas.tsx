import { createFileRoute } from "@tanstack/react-router";
import { PageLoader } from "@/components/page-state";
import { Badge } from "@/components/ui/badge";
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

export const Route = createFileRoute("/admin/ventas")({
  component: AdminSalesPage,
  head: () => ({ meta: [{ title: "Ventas — Admin U.C.O K-9" }] }),
});

function AdminSalesPage() {
  const { ready, sales } = useStore();
  if (!ready) return <PageLoader />;

  const total = sales.filter((s) => s.status === "Completado").reduce((sum, s) => sum + s.amount, 0);

  return (
    <>
      <p className="text-stencil text-xs text-primary">Cobros</p>
      <h1 className="mt-2 text-3xl">Ventas</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Completadas: {eur(total)} · {sales.length} movimientos (mock + compras de esta demo)
      </p>
      <div className="surface-panel mt-8 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Programa</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Importe</TableHead>
              <TableHead>Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sales.map((s) => (
              <TableRow key={s.id}>
                <TableCell className="text-stencil text-xs">{s.id}</TableCell>
                <TableCell>{s.videoTitle}</TableCell>
                <TableCell className="text-muted-foreground">{s.customer}</TableCell>
                <TableCell>{s.date}</TableCell>
                <TableCell>{eur(s.amount)}</TableCell>
                <TableCell>
                  <Badge variant={s.status === "Completado" ? "default" : "destructive"}>{s.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
