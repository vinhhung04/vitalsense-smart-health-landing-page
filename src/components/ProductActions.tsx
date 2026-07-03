"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

const FAVORITE_KEY = "vitalsense-favorite";
const VIEWED_KEY = "vitalsense-viewed-at";

function safeStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function ProductActions() {
  const [favorite, setFavorite] = useState(false);
  const [viewLabel, setViewLabel] = useState("Freshly opened in this browser");

  useEffect(() => {
    const storage = safeStorage();
    const now = Date.now();

    if (storage) {
      const savedFavorite = storage.getItem(FAVORITE_KEY) === "true";
      const previousView = storage.getItem(VIEWED_KEY);

      setFavorite(savedFavorite);
      if (previousView) {
        const diff = now - Number(previousView);
        const recentlyViewed = Number.isFinite(diff) && diff < 1000 * 60 * 60 * 24 * 30;
        setViewLabel(recentlyViewed ? "Recently viewed in this browser" : "Freshly opened in this browser");
      }

      storage.setItem(VIEWED_KEY, String(now));
    }
  }, []);

  const toggleFavorite = () => {
    const nextValue = !favorite;
    setFavorite(nextValue);

    const storage = safeStorage();
    storage?.setItem(FAVORITE_KEY, String(nextValue));
  };

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-[28px] border border-border/60 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(255,255,255,0.74))] p-4 shadow-soft backdrop-blur-xl dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.96),rgba(15,23,42,0.82))]">
      <Button
        type="button"
        onClick={toggleFavorite}
        variant="secondary"
        className="gap-2 bg-transparent px-4"
        aria-pressed={favorite}
      >
        <span aria-hidden="true" className={favorite ? "text-amber-500" : "text-muted"}>
          {favorite ? "★" : "☆"}
        </span>
        {favorite ? "Saved locally" : "Save VitalSense"}
      </Button>
      <div className="rounded-full border border-border/70 bg-background/85 px-4 py-2 text-sm text-muted">
        {viewLabel}
      </div>
    </div>
  );
}
