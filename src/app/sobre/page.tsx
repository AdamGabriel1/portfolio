import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre | Adam Gabriel",
  description: "Quem é Adam Gabriel: Full Stack, entusiasta de Linux e segurança.",
};

const motivations = [
  { title: "Segurança por design", text: "Acredito que segurança não deve ser um adicional, mas a base de qualquer software." },
  { title: "Exploração", text: "Testo novas distros Linux e exploro o potencial da Web3." },
  { title: "Resolução de problemas", text: "Gosto de desafios que me forçam a aprender algo novo em pouco tempo." },
];

export default function SobrePage() {
  return (
    <main className="min-h-screen bg-void text-white pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <span className="text-neon font-mono text-sm tracking-widest">[SOBRE]</span>
        <h1 className="text-5xl md:text-6xl font-bold mt-4 mb-8">Sobre mim</h1>

        <p className="text-ghost text-lg leading-relaxed mb-6">
          Olá! Eu sou o <span className="text-white font-semibold">Adam Gabriel</span>. Minha jornada na tecnologia
          começou pela curiosidade em entender como as coisas funcionam &quot;por baixo do capô&quot;, o que me levou a uma
          paixão profunda pelo ecossistema <span className="text-neon">Linux</span> e pela liberdade do software de código aberto.
        </p>
        <p className="text-ghost text-lg leading-relaxed mb-12">
          Atualmente foco no desenvolvimento <span className="text-white">Full Stack</span>, unindo a lógica do backend
          (Python, Node.js, Go, C#) com a interatividade do frontend (TypeScript e React).
        </p>

        <h2 className="font-mono text-sm text-neon tracking-widest mb-6">[O QUE ME MOVE]</h2>
        <div className="grid gap-4 md:grid-cols-3 mb-12">
          {motivations.map((m) => (
            <div key={m.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold text-white mb-2">{m.title}</h3>
              <p className="text-sm text-ghost leading-relaxed">{m.text}</p>
            </div>
          ))}
        </div>

        <h2 className="font-mono text-sm text-neon tracking-widest mb-6">[INTERESSES]</h2>
        <p className="text-ghost leading-relaxed">
          Além do código, sou entusiasta de hardware e acompanho de perto as novidades sobre IA e o futuro da
          descentralização na internet.
        </p>

        <p className="mt-8 font-mono text-sm">
          <a href="/linha-do-tempo" className="text-neon hover:underline">Ver linha do tempo de aprendizado →</a>
        </p>
      </div>
    </main>
  );
}
