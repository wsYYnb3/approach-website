import { useEffect } from "react";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import approachLogo from "@/assets/approach-logo-new.png";

interface InfoPageProps {
  title: string;
  children: ReactNode;
}

/** The frame of the text pages (terms, privacy, support, child safety, account deletion): the logo home, the text, the footer. */
const InfoPage = ({ title, children }: InfoPageProps) => {
  useEffect(() => {
    document.title = `${title} · Approach`;
  }, [title]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="container mx-auto px-6 h-16 md:h-20 flex items-center">
        <a href="/" className="flex items-center gap-2 text-xl md:text-2xl font-bold tracking-tighter text-foreground">
          <img src={approachLogo} alt="" className="w-8 h-8 rounded-lg" />
          Approach
        </a>
      </header>
      <main className="container mx-auto px-6 pb-16 flex-1">
        <article className="max-w-2xl text-muted-foreground leading-relaxed space-y-4 [&_h1]:text-4xl [&_h1]:font-bold [&_h1]:tracking-tighter [&_h1]:text-foreground [&_h1]:mb-6 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_h2]:pt-6 [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_a]:text-primary [&_a]:underline [&_a:hover]:text-primary/90">
          {children}
        </article>
      </main>
      <Footer />
    </div>
  );
};

/** A part of the text that is not final yet. */
export const Draft = ({ children }: { children: ReactNode }) => (
  <p className="rounded-lg border border-dashed border-border p-3 text-sm">
    <strong>PLACEHOLDER:</strong> {children}
  </p>
);

export default InfoPage;
