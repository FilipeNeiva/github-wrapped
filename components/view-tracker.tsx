"use client";

import { useEffect, useRef } from "react";

export function ViewTracker({ username }: { username: string }) {
  const lastTrackedUsername = useRef<string | null>(null);

  useEffect(() => {
    if (lastTrackedUsername.current === username) return;
    lastTrackedUsername.current = username;
    void fetch(`/api/wrapped/${encodeURIComponent(username)}/view`, { method: "POST" }).catch(() => {
      // View tracking is secondary; it should not interrupt the Wrapped page.
    });
  }, [username]);

  return null;
}
