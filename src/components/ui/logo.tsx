import { Plane } from "lucide-react";
import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2"
      aria-label="Yaloo homepage"
    >
      <div className="rounded-full bg-primary p-2">
        <Plane className="h-6 w-6 text-primary-foreground" />
      </div>
      <span className="text-2xl font-bold tracking-tight text-foreground font-headline">
        Yaloo
      </span>
    </Link>
  );
}
