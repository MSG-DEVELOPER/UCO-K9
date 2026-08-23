import { Link } from "@tanstack/react-router";
import { Clapperboard, LayoutDashboard, Plus, Receipt } from "lucide-react";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/admin" as const, label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/videos" as const, label: "Vídeos", icon: Clapperboard, exact: false },
  { to: "/admin/ventas" as const, label: "Ventas", icon: Receipt, exact: false },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const itemClass =
    "text-stencil flex items-center gap-2 border border-transparent px-3 py-2 text-[11px] text-muted-foreground transition-colors hover:text-primary";
  const activeClass = "border-primary/40 bg-primary/10 text-primary";

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <div className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <p className="text-[11px] text-muted-foreground">
            Panel de administración <span className="text-primary">· mock</span> — sin autenticación real
          </p>
          <Button asChild size="sm" className="text-stencil text-[11px]">
            <Link to="/admin/videos/nuevo">
              <Plus className="h-3.5 w-3.5" /> Nuevo vídeo
            </Link>
          </Button>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-8 md:flex-row">
        <aside className="flex shrink-0 gap-2 overflow-x-auto md:w-48 md:flex-col md:overflow-visible">
          {links.map(({ to, label, icon: Icon, exact }) => (
            <Link
              key={to}
              to={to}
              className={itemClass}
              activeProps={{ className: `${itemClass} ${activeClass}` }}
              activeOptions={{ exact }}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </aside>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
