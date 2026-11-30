import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "onDark";

const styles: Record<Variant, string> = {
  primary: "bg-deep text-ivory hover:bg-ink",
  secondary: "border-2 border-flame text-ink-strong hover:bg-flame",
  onDark: "bg-deep text-ivory hover:bg-ink",
};

export function ButtonLink({
  href,
  variant = "primary",
  external = false,
  children,
}: {
  href: string;
  variant?: Variant;
  external?: boolean;
  children: ReactNode;
}) {
  const cls = `inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 text-base font-bold transition-colors ${styles[variant]}`;
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
