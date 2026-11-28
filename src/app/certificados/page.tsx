import type { Metadata } from "next";
import { certificates } from "@/data/certificates";

export const metadata: Metadata = {
  title: "Certificados | Adam Gabriel",
  description: "Certificações de Adam Gabriel: Rocketseat, Udemy, IFRS, IBSEC, Intelbras e outras.",
};

export default function CertificadosPage() {
  const groups = certificates.reduce<Record<string, typeof certificates>>((acc, c) => {
    (acc[c.issuer] ??= []).push(c);
    return acc;
  }, {});
  const issuers = Object.keys(groups).sort((a, b) => a.localeCompare(b, "pt-BR"));

  return (
    <main className="min-h-screen bg-void text-white pt-32 pb-24 px-6">
      <div className="max-w-5xl mx-auto">
        <span className="text-neon font-mono text-sm tracking-widest">[CERTIFICADOS]</span>
        <h1 className="text-5xl md:text-6xl font-bold mt-4 mb-4">Certificações</h1>
        <p className="text-ghost mb-14">
          {certificates.length} certificados organizados por instituição. Os certificados da DIO estão no projeto
          <a href="https://github.com/AdamGabriel1/portfolio-dio" target="_blank" rel="noopener noreferrer" className="text-neon hover:underline"> portfolio-dio</a>.
        </p>

        {issuers.map((issuer) => (
          <section key={issuer} className="mb-12">
            <h2 className="font-mono text-sm text-electric tracking-widest mb-4">
              {issuer.toUpperCase()} <span className="text-white/40">({groups[issuer].length})</span>
            </h2>
            <ul className="grid gap-3 md:grid-cols-2">
              {groups[issuer].map((c) => (
                <li key={c.file}>
                  <a
                    href={c.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 px-5 py-4 hover:border-neon/40 transition-colors"
                  >
                    <span className="text-sm text-ghost">{c.title}</span>
                    <span className="font-mono text-xs text-white/40 uppercase">{c.kind}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
