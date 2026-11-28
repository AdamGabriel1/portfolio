import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Currículo | Adam Gabriel",
  description: "Currículo técnico de Adam Gabriel: formação, competências e projetos.",
};

const education = [
  "TypeScript Fullstack Developer",
  "Cybersecurity Specialist",
  "Microsoft Azure AI Fundamentals (Microsoft)",
];

const skills = [
  { label: "Linguagens", items: "C#, JavaScript (ES6+), TypeScript, Python, Go, C" },
  { label: "Web", items: "React, Next.js, HTML5, CSS3, Node.js" },
  { label: "Ferramentas & SO", items: "Git/GitHub, Linux (Terminal/Bash), Docker, CMake" },
  { label: "Segurança", items: "Fundamentos de PenTest, criptografia, segurança de redes" },
];

export default function CurriculoPage() {
  return (
    <main className="min-h-screen bg-void text-white pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <span className="text-neon font-mono text-sm tracking-widest">[CURRÍCULO]</span>
        <h1 className="text-5xl md:text-6xl font-bold mt-4 mb-2">Adam Gabriel</h1>
        <p className="text-electric font-mono mb-12">Desenvolvedor Full Stack · Entusiasta de Segurança &amp; DevOps</p>

        <section className="mb-12">
          <h2 className="font-mono text-sm text-neon tracking-widest mb-6">[FORMAÇÃO]</h2>
          <ul className="space-y-3">
            {education.map((e) => (
              <li key={e} className="text-ghost border-l-2 border-neon/40 pl-4">{e}</li>
            ))}
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="font-mono text-sm text-neon tracking-widest mb-6">[COMPETÊNCIAS]</h2>
          <dl className="grid gap-4 md:grid-cols-2">
            {skills.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <dt className="font-mono text-xs text-white/50 mb-2">{s.label}</dt>
                <dd className="text-ghost text-sm leading-relaxed">{s.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className="font-mono text-sm text-neon tracking-widest mb-6">[EXPERIÊNCIA]</h2>
          <p className="text-ghost leading-relaxed">
            Foco atual em projetos pessoais e acadêmicos, aplicando conhecimentos em cenários reais.
            Contribuições e documentação de projetos disponíveis no{" "}
            <a href="https://github.com/AdamGabriel1" target="_blank" rel="noopener noreferrer" className="text-neon hover:underline">GitHub</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
