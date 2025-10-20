import { For } from "solid-js";

interface Case {
  icon: string;
  title: string;
  description: string;
  problem: string;
  decision: "bewilligt" | "teilweise bewilligt" | "nicht bewilligt";
  result: string;
}

const cases: Case[] = [
  // Klassische Typen
  {
    icon: "👩‍🏫",
    title: "Die Lehrerin",
    description:
      "Überfordert von 32 Schüler:innen, 64 Elternchats und 0 Stunden Ruhe.",
    problem:
      "Nach drei Wochen nur noch mit der Kaffeemaschine gesprochen – eindeutige Diagnose.",
    decision: "bewilligt",
    result:
      "2 000 € und ein Gutschein für einen stillen Nachmittag – Auszahlung aufs Lehrerzimmer.",
  },
  {
    icon: "🧢",
    title: "Der Teenie",
    description:
      "17, existenzmüde, TikTok hat keine Antworten und das WLAN ist schwach.",
    problem:
      "Nach vier Tagen Offline-Modus völlige Orientierungslosigkeit – Notfallantrag gestellt.",
    decision: "teilweise bewilligt",
    result:
      "1 500 € für Detox-Reha und 10 Gespräche mit echten Menschen (optional mit Filter).",
  },
  {
    icon: "🚗",
    title: "Der Autofahrer",
    description:
      "45, dachte, der Blinker sei optional und das Navi die Stimme des Schicksals.",
    problem:
      "Nach 200 Stunden Stau-Meditation kam es zur existenziellen Entladung.",
    decision: "bewilligt",
    result:
      "Tankgutschein und lebenslange Ruheversicherung für alle zukünftigen Kreisverkehre.",
  },
  {
    icon: "🧱",
    title: "Der Mauer",
    description:
      "53, spricht mehr mit Steinen als mit Menschen. Baut, aber lebt nicht.",
    problem:
      "Drei Wochen lang Mörtel umgerührt, ohne zu wissen warum – eindeutiger Befund.",
    decision: "bewilligt",
    result:
      "2 000 € monatlich und ein Kurs in Sinnstiftung mit Schwerpunkt Betonpsychologie.",
  },
  {
    icon: "📄",
    title: "Der Rechnungsempfänger",
    description:
      "Konnte die Nebenkostenabrechnung nicht mehr emotional verarbeiten.",
    problem:
      "Versuchte sie zweimal zu verstehen, dann direkt Antrag auf Lebensunfähigkeit.",
    decision: "bewilligt",
    result:
      "Übernahme aller Rechnungen bis zur nächsten Klarheit und eine Lesebrille fürs Kleingedruckte.",
  },
  {
    icon: "🗣️",
    title: "Die Kommunikations-Unfähige",
    description:
      "Begrüßt fremde Menschen mit „Wie war dein Wochenende?“ – auch am Dienstag.",
    problem:
      "Aufgrund niedriger Sprachkenntnisse mehrfach in Missverständnisse geraten.",
    decision: "teilweise bewilligt",
    result:
      "Sprachkurs, Empathietraining und 1 200 € Übergangshilfe (inkl. Smalltalk-Verbot für 3 Monate).",
  },

  // Neue absurditäten
  {
    icon: "📦",
    title: "Der Online-Retourenphilosoph",
    description:
      "Kaufte 12 Paar Schuhe, um sie alle zurückzuschicken – weil der Karton nicht schön genug war.",
    problem:
      "Nach drei Wochen intensiver Reflexion über Retourenetiketten geistig kollabiert.",
    decision: "bewilligt",
    result:
      "1 800 € Entschädigung und ein Gutschein für 'mentale Versandkostenfreiheit'.",
  },
  {
    icon: "🧾",
    title: "Die Rechnungspoesistin",
    description:
      "Versuchte, ihre Stromabrechnung lyrisch zu interpretieren – fand aber keinen Reim auf Kilowattstunden.",
    problem:
      "Sah in den Nachkommastellen eine spirituelle Botschaft und rief beim Finanzamt an, um darüber zu sprechen.",
    decision: "teilweise bewilligt",
    result: "Ein Jahr Meditations-App und ein Taschenrechner ohne Zahlen.",
  },
  {
    icon: "🍝",
    title: "Der Pastafari",
    description:
      "Kochte täglich Spaghetti, bis er glaubte, vom Nudelgott auserwählt zu sein.",
    problem: "Wollte die Küche taufen und erhob das Nudelsieb zur Reliquie.",
    decision: "teilweise bewilligt",
    result:
      "500 € und ein Gutschein für glutenfreie Realität mit Pasta-Entwöhnung.",
  },
  {
    icon: "🚪",
    title: "Die Türverwechslerin",
    description:
      "Verwechselte seit Wochen ihre Haustür mit der vom Nachbarn – der nahm es persönlich.",
    problem:
      "Nach 12 Falschversuchen stand sie vor der Polizei und bat höflich um Einlass.",
    decision: "bewilligt",
    result: "2 000 € Schmerzensgeld und ein Türschild mit Navi-Anschluss.",
  },
  {
    icon: "💼",
    title: "Der PowerPoint-Prokrastinator",
    description:
      "Fügte 68 Folien ein, aber keinen Inhalt – weil das Design noch 'nicht perfekt' war.",
    problem: "Nach vier Wochen Foliengestaltung hatte er weder Job noch Thema.",
    decision: "nicht bewilligt",
    result:
      "Ein digitales Schulterklopfen und ein unbezahltes Praktikum im Präsentationshimmel.",
  },
  {
    icon: "🪟",
    title: "Der Fensterputzer ohne Fenster",
    description:
      "Selbstständig, 20 Jahre im Beruf, bis er merkte: Er besitzt gar keine Fenster.",
    problem: "Putzte tagelang die Luft – behauptete, er sehe trotzdem klarer.",
    decision: "bewilligt",
    result:
      "3 Monate Auszeit in einer verglasten Klinik und ein Scheinwerfer zur Sinnstiftung.",
  },
];

export default function ContentSamples() {
  return (
    <section id="faelle" class="py-16 max-w-6xl mx-auto px-4">
      <h2 class="text-3xl font-semibold text-center mb-10">
        Typische Lebensunfähigkeiten
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <For each={cases}>
          {(item) => (
            <div class="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all text-left">
              <h3 class="text-xl font-semibold mb-1">
                {item.icon} {item.title}
              </h3>
              <p class="text-zinc-700 mb-2">{item.description}</p>
              <p class="text-zinc-500 text-sm mb-3 italic">{item.problem}</p>

              <div
                class={`text-sm font-semibold mb-2 ${
                  item.decision === "bewilligt"
                    ? "text-green-600"
                    : item.decision === "teilweise bewilligt"
                    ? "text-amber-600"
                    : "text-red-600"
                }`}
              >
                Leistung: {item.decision}
              </div>

              <p class="text-zinc-500 text-sm">{item.result}</p>
            </div>
          )}
        </For>
      </div>
    </section>
  );
}
