import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { initialSales, initialVideos, type Sale, type Video } from "./mock-data";

type User = { name: string; email: string };

type StoreValue = {
  ready: boolean;
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
  videos: Video[];
  saveVideo: (video: Video) => void;
  deleteVideo: (id: string) => void;
  purchased: string[];
  purchase: (video: Video) => void;
  sales: Sale[];
};

const StoreContext = createContext<StoreValue | null>(null);

const KEY = "uco-k9-demo";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [videos, setVideos] = useState<Video[]>(initialVideos);
  const [purchased, setPurchased] = useState<string[]>([]);
  const [sales, setSales] = useState<Sale[]>(initialSales);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.user) setUser(parsed.user);
        if (Array.isArray(parsed.videos) && parsed.videos.length) setVideos(parsed.videos);
        if (Array.isArray(parsed.purchased)) setPurchased(parsed.purchased);
        if (Array.isArray(parsed.sales) && parsed.sales.length) setSales(parsed.sales);
      }
    } catch {
      /* demo only */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(KEY, JSON.stringify({ user, videos, purchased, sales }));
  }, [ready, user, videos, purchased, sales]);

  const login = useCallback((email: string) => {
    const name = (email.split("@")[0] ?? "usuario").replace(/[._-]/g, " ");
    setUser({ email, name: name.charAt(0).toUpperCase() + name.slice(1) });
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const saveVideo = useCallback((video: Video) => {
    setVideos((prev) =>
      prev.some((v) => v.id === video.id) ? prev.map((v) => (v.id === video.id ? video : v)) : [video, ...prev],
    );
  }, []);

  const deleteVideo = useCallback((id: string) => {
    setVideos((prev) => prev.filter((v) => v.id !== id));
  }, []);

  const purchase = useCallback(
    (video: Video) => {
      setPurchased((prev) => (prev.includes(video.id) ? prev : [...prev, video.id]));
      setSales((prev) => [
        {
          id: `TX-${Date.now().toString().slice(-6)}`,
          videoId: video.id,
          videoTitle: video.title,
          customer: user?.email ?? "demo@uco-k9.com",
          amount: video.price,
          date: new Date().toISOString().slice(0, 10),
          status: "Completado",
        },
        ...prev,
      ]);
    },
    [user],
  );

  const value = useMemo(
    () => ({ ready, user, login, logout, videos, saveVideo, deleteVideo, purchased, purchase, sales }),
    [ready, user, login, logout, videos, saveVideo, deleteVideo, purchased, purchase, sales],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
