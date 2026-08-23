import { createFileRoute, Link } from "@tanstack/react-router";
import { Clapperboard, Euro, ShoppingBag, Users } from "lucide-react";
import { PageLoader } from "@/components/page-state";
import { eur, revenueByMonth } from "@/lib/mock-data";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
  head: () => ({ meta: [{ title: "Admin — U.C.O K-9" }] }),
});

function AdminDashboard() {
  const { ready, videos, sales } = useStore();
  if (!ready) return <PageLoader />;

  const completed = sales.filter((s) => s.status === "Completado");
  const revenue = completed.reduce((sum, s) => sum + s.amount, 0);
  const max = Math.max(...revenueByMonth.map((r) => r.ingresos), 1);
  const customers = new Set(completed.map((s) => s.customer)).size;

  const stats = [
    { label: "Ingresos", value: eur(revenue), icon: Euro },
    { label: "Ventas", value: String(completed.length), icon: ShoppingBag },
    { label: "Publicados", value: String(videos.filter((v) => v.published).length), icon: Clapperboard },
    { label: "Alumnos", value: String(customers), icon: Users },
  ];

  return (
    <>
      <p className="text-stencil text-xs text-primary">Operaciones</p>
      <h1 className="mt-2 text-3xl">Dashboard</h1>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="surface-panel p-5">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-stencil text-[11px]">{label}</span>
              <Icon className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-3 text-2xl">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section className="surface-panel p-6">
          <h2 className="text-xl">Ingresos 6 meses</h2>
          <div className="mt-6 space-y-3">
            {revenueByMonth.map((row) => (
              <div key={row.month} className="grid grid-cols-[2.5rem_1fr_4.5rem] items-center gap-3 text-sm">
                <span className="text-muted-foreground">{row.month}</span>
                <div className="h-2 bg-muted">
                  <div className="h-2 bg-primary" style={{ width: `${(row.ingresos / max) * 100}%` }} />
                </div>
                <span className="text-right text-xs text-muted-foreground">{eur(row.ingresos)}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="surface-panel p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl">Últimas ventas</h2>
            <Link to="/admin/ventas" className="text-stencil text-[11px] text-primary hover:underline">
              Ver todas
            </Link>
          </div>
          <ul className="mt-5 divide-y divide-border">
            {sales.slice(0, 5).map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                <div className="min-w-0">
                  <p className="truncate">{s.videoTitle}</p>
                  <p className="text-xs text-muted-foreground">{s.customer}</p>
                </div>
                <span className="shrink-0 text-primary">{eur(s.amount)}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
