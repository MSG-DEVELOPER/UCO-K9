import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut, ShieldCheck, User } from "lucide-react";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const { user, logout } = useStore();
  const navigate = useNavigate();

  const navLink = "text-stencil text-xs text-muted-foreground transition-colors hover:text-primary";

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-8 px-5">
        <Link to="/" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center bg-primary text-primary-foreground">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <span className="text-stencil text-lg leading-none">
            U.C.O <span className="text-primary">K-9</span>
          </span>
        </Link>

        <nav className="flex items-center gap-4 md:gap-7">
          <Link to="/" className={navLink} activeProps={{ className: "text-primary" }} activeOptions={{ exact: true }}>
            Catálogo
          </Link>
          <Link to="/mis-videos" className={navLink} activeProps={{ className: "text-primary" }}>
            Mis vídeos
          </Link>
          <Link to="/admin" className={navLink} activeProps={{ className: "text-primary" }}>
            Admin
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
                <User className="h-3.5 w-3.5 text-primary" />
                {user.email}
              </span>
              <Button
                variant="ghost"
                size="sm"
                className="text-stencil text-xs"
                onClick={() => {
                  logout();
                  navigate({ to: "/" });
                }}
              >
                <LogOut className="h-4 w-4" /> Salir
              </Button>
            </>
          ) : (
            <Button asChild size="sm" className="text-stencil text-xs">
              <Link to="/login">Acceder</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span className="text-stencil">U.C.O K-9 — Unidad Canina Operativa</span>
        <span>Demo de presentación. Datos y pagos simulados.</span>
      </div>
    </footer>
  );
}
