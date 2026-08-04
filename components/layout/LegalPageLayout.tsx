import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { ReactNode } from "react";

export function LegalPageLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <main id="main-content" className="bg-white">
        <div className="container-app py-16 lg:py-24">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-purple hover:text-purple-deep">
            <ArrowLeft size={16} aria-hidden="true" />
            Voltar para o início
          </Link>
          <h1 className="mt-8 max-w-2xl text-3xl text-purple-deep sm:text-4xl">{title}</h1>
          <div className="mt-10 max-w-2xl space-y-6 text-base leading-relaxed text-graphite/80 [&_h2]:mt-8 [&_h2]:font-serif [&_h2]:text-xl [&_h2]:text-purple-deep [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mt-1">
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
