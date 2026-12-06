import { Suspense } from "react";
import { OnlineReader } from "@/components/online/OnlineReader";

// useSearchParams necesita un límite de Suspense para no bloquear el prerender.
export default function OnlineReadPage() {
  return (
    <Suspense>
      <OnlineReader />
    </Suspense>
  );
}
