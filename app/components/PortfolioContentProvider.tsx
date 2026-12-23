"use client";

import { createContext, useContext, useEffect, useState, useTransition } from "react";
import { collection, limit, onSnapshot, query } from "firebase/firestore";
import { firebaseDb } from "@/app/lib/firebaseClient";
import { getActiveThemeMode } from "@/app/lib/themeResolver";
import type { PortfolioContent } from "@/app/lib/types";

interface PortfolioContentContextType {
  content: PortfolioContent | null;
  loading: boolean;
  error: Error | null;
}

const PortfolioContentContext = createContext<PortfolioContentContextType>({
  content: null,
  loading: true,
  error: null,
});

export function PortfolioContentProvider({
  children,
  overrideContent,
  initialContent,
}: {
  children: React.ReactNode;
  overrideContent?: PortfolioContent | null;
  initialContent?: PortfolioContent | null;
}) {
  const [content, setContent] = useState<PortfolioContent | null>(initialContent ?? null);
  const [loading, setLoading] = useState(!initialContent);
  const [error, setError] = useState<Error | null>(null);
  const [, startTransition] = useTransition();

  useEffect(() => {
    if (!firebaseDb) {
      // Fallback if client config is missing (e.g. dev environment without env vars)
      fetch("/api/admin/content")
        .then((res) => {
          if (!res.ok) throw new Error("Failed to load content from fallback API");
          return res.json();
        })
        .then((data) => {
          startTransition(() => {
            setContent(data.content || null);
            setLoading(false);
          });
        })
        .catch((err) => {
          console.error("Content fallback fetch error:", err);
          startTransition(() => {
            setError(err instanceof Error ? err : new Error("Failed to load content"));
            setLoading(false);
          });
        });
      return;
    }

    const q = query(collection(firebaseDb, "portfolio_content"), limit(1));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        startTransition(() => {
          if (snapshot.empty) {
            setContent(null);
          } else {
            const doc = snapshot.docs[0];
            setContent({ id: doc.id, ...doc.data() } as PortfolioContent);
          }
          setLoading(false);
          setError(null);
        });
      },
      (err) => {
        console.error("Firestore onSnapshot error, falling back to REST API:", err);
        fetch("/api/admin/content")
          .then((res) => {
            if (!res.ok) throw new Error("Failed to load content from fallback API");
            return res.json();
          })
          .then((data) => {
            startTransition(() => {
              setContent(data.content || null);
              setLoading(false);
              setError(null);
            });
          })
          .catch((fetchErr) => {
            console.error("Content fallback fetch error:", fetchErr);
            startTransition(() => {
              setError(fetchErr instanceof Error ? fetchErr : new Error("Failed to load content"));
              setLoading(false);
            });
          });
      }
    );

    return () => unsubscribe();
  }, []);

  const activeContent = overrideContent !== undefined ? overrideContent : content;
  const activeLoading = overrideContent !== undefined ? false : loading;

  useEffect(() => {
    if (!activeContent || typeof window === "undefined") return;
    try {
      const mode = getActiveThemeMode(activeContent.themeConfig);
      window.localStorage.setItem("portfolio_theme_mode", mode);
      if (!window.location.pathname.startsWith("/admin")) {
        document.documentElement.dataset.themeMode = mode;
      }
    } catch {
      // ignore storage errors
    }
  }, [activeContent]);

  return (
    <PortfolioContentContext.Provider value={{ content: activeContent, loading: activeLoading, error }}>
      {children}
    </PortfolioContentContext.Provider>
  );
}

export function usePortfolioContent() {
  return useContext(PortfolioContentContext);
}
