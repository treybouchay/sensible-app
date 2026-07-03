import { Suspense } from "react";
import { AppSkeleton } from "@/components/AppSkeleton";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { SensibleApp } from "@/components/SensibleApp";

export default function Home() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<AppSkeleton />}>
        <SensibleApp />
      </Suspense>
    </ErrorBoundary>
  );
}
