import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center bg-[#08090A] py-20">
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <p className="font-mono text-xs tracking-[0.2em] text-[#C5F467] uppercase">
          404 / Route Not Found
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold text-[#F4F5F3] sm:text-5xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-4 text-base text-[#969B99]">
          The route you requested could not be located on sarthakshaw.in.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm bg-[#C5F467] px-5 py-3 text-sm font-semibold text-[#08090A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-sm border border-[#282D2B] bg-[#101214] px-5 py-3 text-sm font-medium text-[#F4F5F3] hover:border-[#C5F467]"
          >
            Browse Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
