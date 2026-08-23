import { Link } from "@tanstack/react-router";
import { Clock, Play } from "lucide-react";
import { eur, type Video } from "@/lib/mock-data";

export function VideoCard({ video, owned }: { video: Video; owned?: boolean }) {
  return (
    <Link
      to={owned ? "/ver/$id" : "/video/$id"}
      params={{ id: video.id }}
      className="group relative block overflow-hidden border border-border bg-card transition-colors hover:border-primary/70"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={video.thumbnail}
          alt={video.title}
          loading="lazy"
          width={1280}
          height={720}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-thumb)" }} />
        <span className="text-stencil absolute left-3 top-3 bg-primary px-2 py-1 text-[10px] text-primary-foreground">
          {video.category}
        </span>
        {owned && (
          <span className="text-stencil absolute right-3 top-3 bg-accent px-2 py-1 text-[10px] text-accent-foreground">
            Adquirido
          </span>
        )}
        <span className="absolute bottom-3 right-3 flex items-center gap-1 text-[11px] text-muted-foreground">
          <Clock className="h-3 w-3" /> {video.duration}
        </span>
        <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Play className="h-6 w-6 fill-current" />
          </span>
        </span>
      </div>
      <div className="space-y-2 p-4">
        <div className="text-[10px] tracking-widest text-muted-foreground">
          {video.slugTag} · {video.level}
        </div>
        <h3 className="text-base leading-tight">{video.title}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{video.description}</p>
        <div className="flex items-center justify-between pt-2">
          <span className="text-stencil text-lg text-primary">{owned ? "Ver ahora" : eur(video.price)}</span>
          <span className="text-xs text-muted-foreground">{video.instructor}</span>
        </div>
      </div>
    </Link>
  );
}
