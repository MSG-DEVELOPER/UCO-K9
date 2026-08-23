import { createFileRoute, useNavigate, useRouter } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ShieldCheck } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageLoader } from "@/components/page-state";
import { useStore } from "@/lib/store";

type LoginSearch = { next?: string };

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>): LoginSearch => ({
    next: typeof search.next === "string" ? search.next : undefined,
  }),
  component: LoginPage,
  head: () => ({ meta: [{ title: "Acceder — U.C.O K-9" }] }),
});

function LoginPage() {
  const { ready, user, login } = useStore();
  const navigate = useNavigate();
  const router = useRouter();
  const { next } = Route.useSearch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const goAfterLogin = () => {
    if (next) router.history.push(next);
    else void navigate({ to: "/" });
  };

  useEffect(() => {
    if (ready && user) goAfterLogin();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when session appears
  }, [ready, user]);

  if (!ready || user) {
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <PageLoader />
      </div>
    );
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Introduce un email válido.";
    }
    if (password.length < 6) {
      nextErrors.password = "Mínimo 6 caracteres.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    login(email.trim());
    goAfterLogin();
  };

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto flex max-w-md flex-col px-5 py-16">
        <div className="mb-8 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center bg-primary text-primary-foreground">
            <ShieldCheck className="h-6 w-6" />
          </span>
          <div>
            <p className="text-stencil text-xs text-primary">Acceso alumno</p>
            <h1 className="text-3xl">Identifícate</h1>
          </div>
        </div>
        <form className="surface-panel space-y-5 p-6" onSubmit={onSubmit} noValidate>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-stencil text-[11px] text-muted-foreground">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="text-stencil text-[11px] text-muted-foreground">
              Contraseña
            </Label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
          </div>
          <Button type="submit" className="w-full text-stencil">
            Entrar
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Demo: cualquier email válido y una contraseña de 6+ caracteres. No hay backend.
          </p>
        </form>
      </main>
      <SiteFooter />
    </div>
  );
}
