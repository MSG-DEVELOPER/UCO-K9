import { Link } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";

export function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="hazard-stripe h-1.5 w-28 animate-pulse" />
    </div>
  );
}

export function MissingVideo() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <div className="mx-auto flex max-w-lg flex-col items-center px-5 py-24 text-center">
        <p className="text-stencil text-xs text-primary">UCO-404</p>
        <h1 className="mt-3 text-3xl">Vídeo no encontrado</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Este programa no existe o se ha retirado del catálogo.
        </p>
        <Button asChild className="mt-8 text-stencil">
          <Link to="/">Volver al catálogo</Link>
        </Button>
      </div>
      <SiteFooter />
    </div>
  );
}
