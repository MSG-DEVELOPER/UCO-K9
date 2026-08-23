import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Lock } from "lucide-react";
import { toast } from "sonner";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MissingVideo, PageLoader } from "@/components/page-state";
import { eur } from "@/lib/mock-data";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/checkout/$id")({
  component: CheckoutPage,
  head: () => ({ meta: [{ title: "Checkout — U.C.O K-9" }] }),
});

function CheckoutPage() {
  const { id } = Route.useParams();
  const { ready, user, videos, purchased, purchase } = useStore();
  const navigate = useNavigate();
  const video = videos.find((v) => v.id === id);

  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    if (!ready) return;
    if (!user) {
      void navigate({ to: "/login", search: { next: `/checkout/${id}` } });
    }
  }, [ready, user, id, navigate]);

  useEffect(() => {
    if (!ready || !video) return;
    if (purchased.includes(video.id)) {
      void navigate({ to: "/ver/$id", params: { id: video.id } });
    }
  }, [ready, video, purchased, navigate]);

  if (!ready || !user) {
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <PageLoader />
      </div>
    );
  }
  if (!video) return <MissingVideo />;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = number.replace(/\s/g, "");
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 3) nextErrors.name = "Nombre del titular.";
    if (!/^\d{16}$/.test(digits)) nextErrors.number = "16 dígitos (prueba 4242 4242 4242 4242).";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) nextErrors.expiry = "Formato MM/AA.";
    if (!/^\d{3,4}$/.test(cvc)) nextErrors.cvc = "CVC de 3 dígitos.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setPaying(true);
    window.setTimeout(() => {
      purchase(video);
      toast.success("Pago simulado correcto. Acceso activado.");
      void navigate({ to: "/ver/$id", params: { id: video.id } });
    }, 1200);
  };

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto grid max-w-5xl gap-10 px-5 py-12 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="surface-panel overflow-hidden">
          <img src={video.thumbnail} alt={video.title} className="aspect-video w-full object-cover" />
          <div className="space-y-3 p-6">
            <p className="text-stencil text-xs text-primary">{video.slugTag}</p>
            <h1 className="text-2xl">{video.title}</h1>
            <p className="text-sm text-muted-foreground">{video.duration} · {video.instructor}</p>
            <div className="flex items-center justify-between border-t border-border pt-4">
              <span className="text-xs text-muted-foreground">Total</span>
              <span className="text-stencil text-2xl text-primary">{eur(video.price)}</span>
            </div>
          </div>
        </section>

        <section>
          <p className="text-stencil text-xs text-muted-foreground">Pago simulado</p>
          <h2 className="mt-2 text-3xl">Checkout</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            No se cobra nada. Cualquier tarjeta de 16 dígitos vale — usa <span className="text-foreground">4242…</span>
          </p>
          <form className="mt-8 space-y-4" onSubmit={onSubmit} noValidate>
            <Field label="Titular" error={errors.name}>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre y apellidos" />
            </Field>
            <Field label="Número de tarjeta" error={errors.number}>
              <Input
                inputMode="numeric"
                value={number}
                placeholder="4242 4242 4242 4242"
                onChange={(e) => setNumber(formatCard(e.target.value))}
              />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Caducidad" error={errors.expiry}>
                <Input
                  placeholder="MM/AA"
                  value={expiry}
                  onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                />
              </Field>
              <Field label="CVC" error={errors.cvc}>
                <Input
                  inputMode="numeric"
                  placeholder="123"
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                />
              </Field>
            </div>
            <Button type="submit" size="lg" className="mt-4 w-full text-stencil" disabled={paying}>
              <Lock className="h-4 w-4" />
              {paying ? "Procesando…" : `Pagar ${eur(video.price)}`}
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              Al pagar accedes al instante a{" "}
              <Link to="/mis-videos" className="text-primary hover:underline">
                Mis vídeos
              </Link>
              .
            </p>
          </form>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <Label className="text-stencil text-[11px] text-muted-foreground">{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

function formatCard(value: string) {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ")
    .trim();
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}
