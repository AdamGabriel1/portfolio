import type { Metadata } from "next";
import { timeline } from "@/data/timeline";

export const metadata: Metadata = {
  title: "Linha do tempo | Adam Gabriel",
  description: "Cronologia de cursos e certificações concluídos, a partir dos certificados DIO.",
};

const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${String(d).padStart(2, "0")} ${MONTHS[m - 1]} ${y}`;
}

export default function LinhaDoTempoPage() {
  const byYear = new Map<string, typeof timeline>();
  for (const item of timeline) {
    const year = item.date.slice(0, 4);
    byYear.set(year, [...(byYear.get(year) ?? []), item]);
  }
  const years = [...byYear.keys()].sort().reverse();
  const maxPerYear = Math.max(...[...byYear.values()].map((v) => v.length));
  const totalHours = timeline.reduce((acc, i) => acc + i.hours, 0);

  return (
    <main className="min-h-screen bg-void text-white pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <span className="text-neon font-mono text-sm tracking-widest">[LINHA DO TEMPO]</span>
        <h1 className="text-5xl md:text-6xl font-bold mt-4 mb-4">Aprendizado</h1>
        <p className="text-ghost mb-10">
          {timeline.length} certificados entre {years[years.length - 1]} e {years[0]}, somando {totalHours} horas de carga horária.
        </p>

        <div className="grid grid-cols-3 gap-4 mb-14">
          {years.map((year) => {
            const count = byYear.get(year)!.length;
            return (
              <a key={year} href={`#ano-${year}`} className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-neon/40 transition-colors">
                <div className="font-mono text-xs text-white/40 mb-2">{year}</div>
                <div className="text-3xl font-bold text-white mb-3">{count}</div>
                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-neon" style={{ width: `${(count / maxPerYear) * 100}%` }} />
                </div>
              </a>
            );
          })}
        </div>

        <ol className="relative border-l border-white/10 ml-2 space-y-14">
          {years.map((year) => (
            <li key={year} id={`ano-${year}`} className="pl-8">
              <h2 className="font-mono text-lg text-electric mb-6">
                {year} <span className="text-white/40">({byYear.get(year)!.length})</span>
              </h2>
              <ul className="space-y-3">
                {byYear.get(year)!.slice().reverse().map((item) => (
                  <li key={`${item.date}-${item.title}`} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                    <div className="flex flex-wrap gap-x-4 font-mono text-xs text-white/40 mb-1">
                      <span>{formatDate(item.date)}</span>
                      <span>{item.type}</span>
                      <span>{item.hours}h</span>
                    </div>
                    <p className="text-sm text-ghost">{item.title}</p>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
