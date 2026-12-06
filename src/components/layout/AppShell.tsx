"use client";

import { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { routes } from "@/lib/routes";

interface AppShellProps {
  children: ReactNode;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  /** Solo en la biblioteca: el filtro del navbar es el mismo de la página. */
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
}

export function AppShell({ children, loading, error, onRetry, searchQuery, onSearchChange }: AppShellProps) {
  const router = useRouter();
  const isHome = onSearchChange !== undefined;

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] flex flex-col justify-between">
      <Navbar
        searchQuery={searchQuery ?? ""}
        // Fuera de la biblioteca, escribir en el filtro lleva a la biblioteca filtrada.
        onSearchChange={onSearchChange ?? ((q) => router.push(routes.home(q)))}
        onResetView={() => router.push(routes.home())}
        isDetailOrReaderActive={!isHome}
      />
      <main className="flex-1">
        <StatusBar loading={loading} error={error} onRetry={onRetry} />
        {children}
      </main>
      <Footer />
    </div>
  );
}

export function StatusBar({ loading, error, onRetry }: Pick<AppShellProps, "loading" | "error" | "onRetry">) {
  if (!loading && !error) return null;
  return (
    <div className="mx-auto max-w-6xl px-4 md:px-6 pt-4">
      <div className="border-2 border-[var(--color-dark)] bg-[var(--color-surface)] px-4 py-3 font-mono text-xs flex items-center justify-between gap-4">
        {error ? (
          <>
            <span className="text-[var(--color-primary)] font-bold">ERROR: {error}</span>
            {onRetry && (
              <button onClick={onRetry} className="underline font-bold cursor-pointer">
                RETRY
              </button>
            )}
          </>
        ) : (
          <span className="text-[var(--color-muted)]">LOADING…</span>
        )}
      </div>
    </div>
  );
}
