import type { ReactNode } from "react";

import Container from "@/components/ui/container";

interface ContentPageProps {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}

const ContentPage: React.FC<ContentPageProps> = ({
  eyebrow,
  title,
  intro,
  children,
}) => (
  <main className="bg-white">
    <Container>
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <header className="border-b border-neutral-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-600">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-7 text-neutral-600">{intro}</p>
          <p className="mt-5 text-xs text-neutral-500">
            Last updated: December 7, 2026
          </p>
        </header>
        <div className="mt-10 space-y-9 text-sm leading-7 text-neutral-700">
          {children}
        </div>
      </article>
    </Container>
  </main>
);

export default ContentPage;
