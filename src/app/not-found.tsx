import Link from 'next/link';
import { Glow } from '@/components/layout/glow';
import { notFound } from '@/content/not-found';

export default function NotFound() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 text-center">
      <Glow className="top-1/3 left-1/2 size-[40rem]" />

      <p className="mb-4 text-sm font-medium tracking-widest text-muted-foreground">
        {notFound.code}
      </p>

      <h1 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
        {notFound.title}
      </h1>

      <p className="mt-6 max-w-md text-balance text-base text-muted-foreground">
        {notFound.text}
      </p>

      <Link
        href="/"
        className="mt-8 inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
      >
        {notFound.home}
      </Link>
    </main>
  );
}
