import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";

export default function NotFound() {
  return (
    <div className="container-site flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <BrandMark tone="forest" compact />
      <p className="eyebrow mt-8">Page Not Found</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-forest-deep sm:text-5xl">
        This forest trail leads nowhere.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
        The page you were looking for may have moved. Head back to explore our
        hill pavilion and misty stilt cabin.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          Return Home
        </Link>
        <Link href="/stays" className="btn-outline">
          Explore Stays
        </Link>
      </div>
    </div>
  );
}
