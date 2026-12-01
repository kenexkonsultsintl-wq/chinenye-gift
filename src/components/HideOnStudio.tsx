"use client";

import { Suspense, type ReactNode } from "react";
import { usePathname } from "next/navigation";

function Inner({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/studio")) return null;
  return <>{children}</>;
}

export function HideOnStudio({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <Inner>{children}</Inner>
    </Suspense>
  );
}