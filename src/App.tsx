import ContentSamples from "./ContentSamples";

export default function App() {
  return (
    <main class="min-h-screen flex flex-col items-center bg-gradient-to-b from-zinc-50 to-zinc-200 text-zinc-800">
      {/* Hero Section */}
      <section class="py-20 text-center max-w-3xl px-4">
        <h1 class="text-5xl md:text-6xl font-bold mb-6">
          Lebensunfähigkeits­versicherung
        </h1>
        <p class="text-lg md:text-xl text-zinc-600 leading-relaxed mb-8">
          Wenn du wieder mit voller Überzeugung scheiterst – kein Problem.
          <br />
          Wir übernehmen. (Zumindest teilweise.)
        </p>
        <a
          href="#faelle"
          class="inline-block bg-black text-white text-lg font-semibold px-8 py-3 rounded-full hover:bg-zinc-800 transition-all"
        >
          Jetzt herausfinden
        </a>
      </section>

      {/* Erklärung */}
      <section class="bg-white/60 backdrop-blur-sm py-16 w-full text-center">
        <div class="max-w-4xl mx-auto px-4">
          <h2 class="text-3xl font-semibold mb-6">
            Warum diese Versicherung existiert
          </h2>
          <p class="text-zinc-700 text-lg leading-relaxed">
            Weil niemand perfekt ist. Und manche besonders nicht. Unsere
            Lebensunfähigkeits­versicherung schützt dich vor den alltäglichen
            Katastrophen deines Verstands – von spontaner Existenzverweigerung
            bis hin zu kreativer Orientierungslosigkeit.
          </p>
        </div>
      </section>

      {/* Content Samples */}
      <ContentSamples />

      {/* CTA */}
      <section class="py-20 text-center">
        <h2 class="text-3xl font-semibold mb-4">
          Bereit, wenn du’s nicht mehr bist?
        </h2>
        <a
          href="#"
          class="bg-black text-white text-lg px-8 py-3 rounded-full hover:bg-zinc-800 transition-all"
        >
          Vertrag abschließen
        </a>
        <p class="mt-4 text-zinc-500 text-sm">
          Kein echtes Versicherungsprodukt. Nur bittere Wahrheit mit Stil.
        </p>
      </section>

      {/* Footer */}
      <footer class="py-10 text-xs text-zinc-500 text-center">
        © 2025 Lebensunfähigkeitsversicherung GmbH – Wir verstehen dich. Leider.
      </footer>
    </main>
  );
}
