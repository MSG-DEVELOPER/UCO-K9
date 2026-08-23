import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { initialVideos, type Video } from "@/lib/mock-data";

const CATEGORIES: Video["category"][] = ["Obediencia", "Protección", "Detección", "Cachorros"];
const LEVELS: Video["level"][] = ["Iniciación", "Intermedio", "Avanzado"];

const empty = (partial?: Partial<Video>): Video => ({
  id: partial?.id ?? `uco-${Date.now().toString(36)}`,
  title: partial?.title ?? "",
  slugTag: partial?.slugTag ?? "UCO-NEW",
  category: partial?.category ?? "Obediencia",
  level: partial?.level ?? "Iniciación",
  duration: partial?.duration ?? "30 min",
  price: partial?.price ?? 49,
  description: partial?.description ?? "",
  thumbnail: partial?.thumbnail ?? initialVideos[0]?.thumbnail ?? "",
  videoUrl: partial?.videoUrl ?? initialVideos[0]?.videoUrl ?? "",
  instructor: partial?.instructor ?? "",
  published: partial?.published ?? false,
  lessons: partial?.lessons ?? [],
});

export function VideoForm({
  initial,
  submitLabel,
  onSubmit,
}: {
  initial?: Video;
  submitLabel: string;
  onSubmit: (video: Video) => void;
}) {
  const [form, setForm] = useState<Video>(() => empty(initial));
  const [lessonsText, setLessonsText] = useState((initial?.lessons ?? []).join("\n"));

  const set = <K extends keyof Video>(key: K, value: Video[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <form
      className="surface-panel space-y-6 p-6"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({
          ...form,
          title: form.title.trim(),
          instructor: form.instructor.trim(),
          lessons: lessonsText
            .split("\n")
            .map((l) => l.trim())
            .filter(Boolean),
        });
      }}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Título">
          <Input required value={form.title} onChange={(e) => set("title", e.target.value)} />
        </Field>
        <Field label="Código">
          <Input required value={form.slugTag} onChange={(e) => set("slugTag", e.target.value)} />
        </Field>
        <Field label="Categoría">
          <select
            className="flex h-9 w-full rounded-md border border-input bg-card px-3 text-sm"
            value={form.category}
            onChange={(e) => set("category", e.target.value as Video["category"])}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Nivel">
          <select
            className="flex h-9 w-full rounded-md border border-input bg-card px-3 text-sm"
            value={form.level}
            onChange={(e) => set("level", e.target.value as Video["level"])}
          >
            {LEVELS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Duración">
          <Input required value={form.duration} onChange={(e) => set("duration", e.target.value)} />
        </Field>
        <Field label="Precio (€)">
          <Input
            required
            type="number"
            min={0}
            value={form.price}
            onChange={(e) => set("price", Number(e.target.value))}
          />
        </Field>
        <Field label="Instructor">
          <Input required value={form.instructor} onChange={(e) => set("instructor", e.target.value)} />
        </Field>
        <div className="flex items-end gap-3 pb-1">
          <Switch checked={form.published} onCheckedChange={(v) => set("published", v)} id="published" />
          <Label htmlFor="published">Publicado en catálogo</Label>
        </div>
      </div>

      <Field label="Descripción">
        <Textarea
          required
          rows={4}
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
        />
      </Field>
      <Field label="URL del thumbnail">
        <Input required value={form.thumbnail} onChange={(e) => set("thumbnail", e.target.value)} />
      </Field>
      <Field label="URL del vídeo (MP4)">
        <Input required value={form.videoUrl} onChange={(e) => set("videoUrl", e.target.value)} />
      </Field>
      <Field label="Lecciones (una por línea)">
        <Textarea rows={5} value={lessonsText} onChange={(e) => setLessonsText(e.target.value)} />
      </Field>

      <div className="flex justify-end">
        <Button type="submit" className="text-stencil">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <Label className="text-stencil text-[11px] text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}
