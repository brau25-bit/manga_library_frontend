import { Suspense } from "react";
import { OnlineDetail } from "@/components/online/OnlineDetail";

// useSearchParams necesita un límite de Suspense para no bloquear el prerender.
export default function OnlinePage() {
  return (
    <Suspense>
      <OnlineDetail />
    </Suspense>
  );
}
