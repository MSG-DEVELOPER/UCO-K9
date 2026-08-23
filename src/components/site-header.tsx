import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut, Menu, ShieldCheck, User } from "lucide-react";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const NAV_ITEMS = [
  { to: "/" as const, label: "Catálogo", exact: true },
  { to: "/mis-videos" as const, label: "Mis vídeos", exact: false },
  { to: "/admin" as const, label: "Admin", exact: false },
];

export function SiteHeader() {
  const { user, logout } = useStore();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const navLink = "text-stencil text-xs text-muted-foreground transition-colors hover:text-primary";
  const mobileNavLink =
    "text-stencil border-b border-border py-3 text-sm text-muted-foreground transition-colors hover:text-primary";

  const signOut = () => {
    logout();
    setOpen(false);
    navigate({ to: "/" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl min-w-0 items-center gap-4 px-5">
        <Link to="/" className="group flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-primary text-primary-foreground">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <span className="text-stencil truncate text-lg leading-none">
            U.C.O <span className="text-primary">K-9</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={navLink}
              activeProps={{ className: "text-primary" }}
              activeOptions={{ exact: item.exact }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="hidden items-center gap-2 text-xs text-muted-foreground lg:flex">
                <User className="h-3.5 w-3.5 text-primary" />
                {user.email}
              </span>
              <Button variant="ghost" size="sm" className="text-stencil text-xs" onClick={signOut}>
                <LogOut className="h-4 w-4" /> Salir
              </Button>
            </>
          ) : (
            <Button asChild size="sm" className="text-stencil text-xs">
              <Link to="/login">Acceder</Link>
            </Button>
          )}
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="ml-auto shrink-0 md:hidden"
              aria-label="Abrir menú"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="flex w-[min(20rem,88vw)] flex-col">
            <SheetHeader className="text-left">
              <SheetTitle className="text-stencil text-base">
                U.C.O <span className="text-primary">K-9</span>
              </SheetTitle>
            </SheetHeader>
            <nav className="mt-6 flex flex-col">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={mobileNavLink}
                  activeProps={{ className: `${mobileNavLink} text-primary` }}
                  activeOptions={{ exact: item.exact }}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto space-y-3 pt-8">
              {user ? (
                <>
                  <p className="flex items-center gap-2 truncate text-xs text-muted-foreground">
                    <User className="h-3.5 w-3.5 shrink-0 text-primary" />
                    {user.email}
                  </p>
                  <Button variant="outline" className="w-full text-stencil text-xs" onClick={signOut}>
                    <LogOut className="h-4 w-4" /> Salir
                  </Button>
                </>
              ) : (
                <Button asChild className="w-full text-stencil text-xs">
                  <Link to="/login" onClick={() => setOpen(false)}>
                    Acceder
                  </Link>
                </Button>
              )}
            </div>
          </SheetContent>
        </Sheet>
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
