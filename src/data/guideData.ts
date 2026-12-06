export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideLink {
  label: string;
  path?: string;
  url?: string;
}

export interface GuideArticle {
  slug: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  category: "Kosten" | "Ausbildung" | "Prüfung" | "Führerscheinklassen" | "Wechsel & Umschreibung";
  readingMinutes: number;
  updatedAt: string;
  path?: string;
  sections: GuideSection[];
  sources?: GuideLink[];
  related: GuideLink[];
}

const FEV = "https://www.gesetze-im-internet.de/fev_2010/FeV.pdf";
const AUSBILDUNG = "https://www.gesetze-im-internet.de/fahrschausbo_2012/";

export const guideArticles: GuideArticle[] = [
  {
    slug: "fuehrerschein-kosten-2027",
    title: "Was kostet ein Führerschein 2027?",
    shortTitle: "Führerscheinkosten 2027",
    seoTitle: "Was kostet ein Führerschein 2027? Kosten transparent berechnen",
    description: "Führerscheinkosten 2027 verständlich erklärt und mit aktuellen Standortpreisen für Hannover, Garbsen und Bremen berechnen.",
    excerpt: "Grundbetrag, Fahrstunden, Sonderfahrten und Prüfungsgebühren: So setzt sich dein Budget wirklich zusammen.",
    category: "Kosten", readingMinutes: 6, updatedAt: "2026-12-06", path: "/fuehrerschein-kosten",
    sections: [
      { heading: "Warum es keinen seriösen Festpreis für alle gibt", paragraphs: ["Die größte Variable sind die Übungsfahrten. Vorkenntnisse, Lernfortschritt und private Übungsmöglichkeiten beeinflussen, wie viele Stunden du bis zur Prüfungsreife brauchst. Deshalb ist ein besonders günstig wirkender Komplettpreis nur dann vergleichbar, wenn alle enthaltenen Leistungen klar aufgeschlüsselt sind.", "Bei Metropol kannst du stattdessen mit den tatsächlich veröffentlichten Standortpreisen rechnen. Der Kostenrechner zeigt Fahrschulgebühren und externe Prüfungsgebühren getrennt."] },
      { heading: "Diese Kosten gehören in deine Planung", paragraphs: ["Neben dem Grundbetrag fallen je nach Angebot Kosten für Lernmaterial, Übungs- und Sonderfahrten sowie die Anmeldung zu den Prüfungen an."], bullets: ["Grundbetrag und gegebenenfalls Lernmaterial", "Übungsfahrten entsprechend deinem Lernfortschritt", "Vorgeschriebene besondere Ausbildungsfahrten", "Fahrschulgebühren für Theorie- und Praxisprüfung", "Externe Prüfungs-, Behörden-, Sehtest- und Erste-Hilfe-Kosten"] },
      { heading: "Für 2027 richtig kalkulieren", paragraphs: ["Der Rechner verwendet die aktuell hinterlegten Preise, zuletzt mit Gültigkeit ab Juli 2026. Für eine Planung im Jahr 2027 solltest du die Berechnung als aktuelle Orientierung verstehen und die Preise bei deiner Anmeldung erneut bestätigen lassen.", "Plane zusätzlich eine Reserve für weitere Übungsfahrten ein. So vermeidest du, dass dein Budget nur im Idealfall ausreicht."] },
    ],
    related: [{ label: "Kostenrechner öffnen", path: "/fuehrerschein-kosten" }, { label: "Preise nach Standort", path: "/preise" }],
  },
  {
    slug: "wie-lange-dauert-fuehrerschein",
    title: "Wie lange dauert ein Führerschein?",
    shortTitle: "Dauer der Ausbildung",
    seoTitle: "Wie lange dauert der Führerschein? Realistische Zeitplanung",
    description: "Wie lange die Führerscheinausbildung dauert und welche Faktoren Theorie, Fahrstunden und Prüfungstermine beeinflussen.",
    excerpt: "Welche Schritte Zeit brauchen und wie du deine Ausbildung realistisch planst, ohne falsche Schnellversprechen.",
    category: "Ausbildung", readingMinutes: 5, updatedAt: "2026-12-06",
    sections: [
      { heading: "Der Ablauf besteht aus mehreren Bausteinen", paragraphs: ["Anmeldung und behördliche Bearbeitung, Theorieunterricht, praktische Ausbildung und Prüfungstermine greifen ineinander. Du kannst Theorie und erste Fahrstunden häufig parallel absolvieren. Die Gesamtdauer hängt trotzdem davon ab, wie regelmäßig du Termine wahrnehmen kannst.", "Eine pauschale Garantie für wenige Wochen wäre nicht seriös, weil Behörden- und Prüfungstermine sowie dein individueller Lernfortschritt nicht vollständig in der Hand der Fahrschule liegen."] },
      { heading: "Das kannst du selbst beeinflussen", paragraphs: ["Plane möglichst früh und reserviere regelmäßige Termine. Bereite dich kontinuierlich auf die Theorie vor und sag frei werdende Fahrstunden frühzeitig ab, damit sie anderweitig genutzt werden können."], bullets: ["Unterlagen frühzeitig vollständig einreichen", "Theorie und Praxis parallel planen", "Regelmäßige Fahrstunden statt langer Pausen", "Prüfungsanmeldung erst bei ausreichender Prüfungsreife"] },
      { heading: "Dein persönlicher Zeitplan", paragraphs: ["Beim Beratungsgespräch klären wir deine Vorkenntnisse, deine verfügbare Zeit und die passende Führerscheinklasse. Darauf aufbauend lässt sich ein realistischer Rahmen besprechen, ohne einen festen Endtermin zu versprechen."] },
    ],
    sources: [{ label: "Fahrschüler-Ausbildungsordnung", url: AUSBILDUNG }],
    related: [{ label: "Beratung anfragen", path: "/anmeldung" }, { label: "Wie viele Fahrstunden brauche ich?", path: "/ratgeber/wie-viele-fahrstunden" }],
  },
  {
    slug: "unterlagen-fuehrerscheinanmeldung",
    title: "Welche Unterlagen brauche ich für den Führerschein?",
    shortTitle: "Unterlagen für die Anmeldung",
    seoTitle: "Führerschein Anmeldung: Diese Unterlagen brauchst du",
    description: "Checkliste für die Führerscheinanmeldung: Ausweis, Foto, Sehtest, Erste Hilfe und weitere Nachweise nach Führerscheinklasse.",
    excerpt: "Die praktische Checkliste für deinen Antrag – mit Hinweisen für BF17, Motorrad, LKW und Bus.",
    category: "Ausbildung", readingMinutes: 5, updatedAt: "2026-12-06",
    sections: [
      { heading: "Die übliche Grundausstattung", paragraphs: ["Für den Antrag bei der zuständigen Fahrerlaubnisbehörde brauchst du in der Regel einen gültigen Personalausweis oder Reisepass, ein aktuelles biometrisches Passfoto sowie die geforderten Nachweise zu Sehtest und Erste Hilfe. Die genaue Form und Aktualität der Nachweise solltest du vor dem Termin prüfen."], bullets: ["Gültiger Personalausweis oder Reisepass", "Biometrisches Passfoto", "Sehtestnachweis", "Nachweis über einen Erste-Hilfe-Kurs", "Bei Minderjährigen die erforderliche Zustimmung der gesetzlichen Vertreter"] },
      { heading: "Zusätzliche Nachweise nach Klasse", paragraphs: ["Für bestimmte Klassen kommen weitere Dokumente hinzu. Bei LKW- und Busklassen können ärztliche und augenärztliche Nachweise erforderlich sein. Bei einem Aufstieg oder einer Umschreibung muss die bereits vorhandene Fahrerlaubnis nachgewiesen werden."] },
      { heading: "Erst beraten, dann einreichen", paragraphs: ["Bringe deine vorhandenen Dokumente zur Anmeldung mit. Wir klären, welche Nachweise für deinen konkreten Antrag noch fehlen. Die zuständige Behörde entscheidet letztlich über Vollständigkeit und Anerkennung."] },
    ],
    sources: [{ label: "Fahrerlaubnis-Verordnung (FeV)", url: FEV }],
    related: [{ label: "Unverbindlich anmelden", path: "/anmeldung" }, { label: "Erste-Hilfe-Kurs", path: "/erste-hilfe" }],
  },
  {
    slug: "unterschied-b-b197",
    title: "Was ist der Unterschied zwischen B und B197?",
    shortTitle: "B oder B197?",
    seoTitle: "Unterschied B und B197: Schaltung oder Automatik?",
    description: "B197 einfach erklärt: Automatik-Ausbildung, mindestens 10 Schaltstunden, Testfahrt und Berechtigung für beide Getriebearten.",
    excerpt: "Wie du mit einer Automatikprüfung trotzdem später Schaltfahrzeuge fahren darfst und welche Nachweise nötig sind.",
    category: "Führerscheinklassen", readingMinutes: 6, updatedAt: "2026-12-06",
    sections: [
      { heading: "Klasse B mit Schaltgetriebe", paragraphs: ["Beim klassischen Weg wirst du auf einem Fahrzeug mit manuellem Schaltgetriebe ausgebildet und legst die praktische Prüfung darauf ab. Damit darfst du anschließend Fahrzeuge mit Schalt- und Automatikgetriebe fahren."] },
      { heading: "B197 kombiniert Automatik und Schaltkompetenz", paragraphs: ["Bei B197 kann die Ausbildung überwiegend auf Automatik stattfinden. Zusätzlich sind mindestens zehn Stunden zu je 45 Minuten auf einem Schaltfahrzeug vorgeschrieben. In einer mindestens 15-minütigen Testfahrt innerhalb und außerhalb geschlossener Ortschaften weist du die sichere Bedienung nach.", "Die praktische Führerscheinprüfung findet auf Automatik statt. Die Schlüsselzahl 197 dokumentiert diesen Weg; die Berechtigung umfasst anschließend beide Getriebearten."] },
      { heading: "Welche Variante passt zu dir?", paragraphs: ["B197 kann den Einstieg erleichtern, weil du dich in vielen Fahrsituationen zunächst nicht auf Kupplung und Schaltvorgang konzentrieren musst. Trotzdem bleibt die Schaltausbildung ein fester Bestandteil. Entscheidend ist, mit welchem Fahrzeug du dich sicher lernen möchtest."] },
    ],
    sources: [{ label: "§ 5a Fahrschüler-Ausbildungsordnung", url: "https://www.gesetze-im-internet.de/fahrschausbo_2012/__5a.html" }, { label: "§ 17a FeV", url: "https://www.gesetze-im-internet.de/fev_2010/__17a.html" }],
    related: [{ label: "B197 im Detail", path: "/fuehrerschein/klasse-b197" }, { label: "Klasse B", path: "/fuehrerschein/klasse-b" }],
  },
  {
    slug: "begleitetes-fahren-ab-17",
    title: "Wie funktioniert begleitetes Fahren ab 17?",
    shortTitle: "Begleitetes Fahren ab 17",
    seoTitle: "BF17: Begleitetes Fahren ab 17 – Voraussetzungen & Ablauf",
    description: "Begleitetes Fahren ab 17 erklärt: Ausbildung, Begleitpersonen, Fahrerlaubnis und wichtige Regeln für den Start.",
    excerpt: "Vom frühen Ausbildungsstart bis zur eingetragenen Begleitperson: die wichtigsten BF17-Grundlagen.",
    category: "Führerscheinklassen", readingMinutes: 5, updatedAt: "2026-12-06",
    sections: [
      { heading: "Früh beginnen, begleitet Erfahrung sammeln", paragraphs: ["Beim begleiteten Fahren kannst du die Ausbildung bereits vor deinem 17. Geburtstag beginnen und die Prüfungen im gesetzlich möglichen Zeitraum ablegen. Nach bestandener Prüfung erhältst du eine Prüfbescheinigung; bis zum 18. Geburtstag fährst du nur mit eingetragenen Begleitpersonen."] },
      { heading: "Anforderungen an Begleitpersonen", paragraphs: ["Begleitpersonen müssen die gesetzlichen Voraussetzungen erfüllen und werden im Antrag benannt. Dazu zählen insbesondere Mindestalter, ausreichender Führerscheinbesitz und Begrenzungen bei Punkten. Vor der ersten Fahrt sollten Aufgaben und Verantwortung klar besprochen werden."], bullets: ["Nur benannte und eingetragene Personen dürfen begleiten", "Die Begleitperson muss die gesetzlichen Voraussetzungen erfüllen", "Die Prüfbescheinigung und Ausweispapiere mitführen", "Die besonderen Regeln für Fahrten im Ausland vorher prüfen"] },
      { heading: "Ab 18 Jahren", paragraphs: ["Mit dem 18. Geburtstag endet die Begleitpflicht nach den gesetzlichen Regeln. Der weitere Schritt zur Fahrerlaubnis wird mit der zuständigen Stelle abgestimmt. Die Probezeit und allgemeinen Verkehrsregeln gelten selbstverständlich weiter."] },
    ],
    sources: [{ label: "§ 48a FeV", url: "https://www.gesetze-im-internet.de/fev_2010/__48a.html" }],
    related: [{ label: "Klasse B ansehen", path: "/fuehrerschein/klasse-b" }, { label: "Anmeldung vorbereiten", path: "/anmeldung" }],
  },
  {
    slug: "wie-viele-fahrstunden",
    title: "Wie viele Fahrstunden brauche ich?",
    shortTitle: "Anzahl der Fahrstunden",
    seoTitle: "Wie viele Fahrstunden brauche ich für den Führerschein?",
    description: "Wovon die Zahl der Fahrstunden abhängt, welche Sonderfahrten Pflicht sind und wie du realistisch kalkulierst.",
    excerpt: "Warum Durchschnittswerte nur orientieren und welche Übungsfahrten wirklich zu deiner Ausbildung gehören.",
    category: "Ausbildung", readingMinutes: 5, updatedAt: "2026-12-06",
    sections: [
      { heading: "Übungsfahrten richten sich nach deinem Fortschritt", paragraphs: ["Es gibt für die Klasse B keine gesetzlich festgelegte Zahl normaler Übungsfahrten. Die Ausbildung endet nicht nach einer bestimmten Stundenzahl, sondern wenn du das Fahrzeug sicher und verantwortungsvoll führen kannst und prüfungsreif bist.", "Vorkenntnisse, Lernrhythmus, Verkehrsumgebung und der Abstand zwischen den Terminen spielen eine große Rolle. Deshalb kann die tatsächliche Zahl deutlich von einem Durchschnittswert abweichen."] },
      { heading: "Besondere Ausbildungsfahrten sind separat", paragraphs: ["Zusätzlich zu den Übungsfahrten schreibt die Ausbildungsordnung für viele Klassen besondere Ausbildungsfahrten vor. Für den Ersterwerb der Klasse B sind dies zwölf Stunden zu je 45 Minuten: fünf Überland-, vier Autobahn- und drei Nachtfahrten."] },
      { heading: "Mit einer Spanne statt einem Festpreis planen", paragraphs: ["Nutze den Kostenrechner mit einer vorsichtigen Annahme und passe die Zahl im Beratungsgespräch an. Eine ehrliche Fahrschule verspricht dir keine feste Zahl, bevor dein Lernstand eingeschätzt werden kann."] },
    ],
    sources: [{ label: "Anlage 4 Fahrschüler-Ausbildungsordnung", url: "https://www.gesetze-im-internet.de/fahrschausbo_2012/anlage_4.html" }],
    related: [{ label: "Kosten berechnen", path: "/fuehrerschein-kosten" }, { label: "Sonderfahrten erklärt", path: "/ratgeber/sonderfahrten" }],
  },
  {
    slug: "sonderfahrten",
    title: "Welche Sonderfahrten sind vorgeschrieben?",
    shortTitle: "Pflicht-Sonderfahrten",
    seoTitle: "Sonderfahrten beim Führerschein: Anzahl & Ablauf",
    description: "Besondere Ausbildungsfahrten für Klasse B: Überland, Autobahn und Nacht. Umfang, Ziele und Unterschiede verständlich erklärt.",
    excerpt: "Überland, Autobahn und Nacht: Was du in den besonderen Ausbildungsfahrten lernst und wie viele Pflicht sind.",
    category: "Ausbildung", readingMinutes: 5, updatedAt: "2026-12-06",
    sections: [
      { heading: "Zwölf besondere Ausbildungsfahrten bei Klasse B", paragraphs: ["Beim Ersterwerb der Klasse B umfasst die vorgeschriebene praktische Mindestausbildung zwölf Stunden zu je 45 Minuten. Davon entfallen fünf auf Überlandfahrten, vier auf Autobahnfahrten und drei auf Nachtfahrten.", "Diese Stunden kommen zu den individuell benötigten Übungsfahrten hinzu. Bei Vorbesitz oder anderen Klassen können abweichende Regeln gelten."] },
      { heading: "Das lernst du in den einzelnen Fahrten", paragraphs: ["Überlandfahrten trainieren wechselnde Streckenverläufe, Geschwindigkeiten und Verkehrssituationen außerhalb geschlossener Ortschaften. Auf der Autobahn stehen unter anderem Auffahren, Geschwindigkeitsanpassung und Abstand im Vordergrund.", "Bei Nachtfahrten geht es um eingeschränkte Sicht, richtige Beleuchtung, Blendwirkung und besonders vorausschauendes Fahren."] },
      { heading: "Voraussetzung ist die nötige Fahrpraxis", paragraphs: ["Deine Fahrlehrkraft plant die besonderen Ausbildungsfahrten so, dass du die jeweiligen Situationen sicher bewältigen kannst. Die Reihenfolge richtet sich deshalb nach dem Ausbildungsstand und den tatsächlichen Bedingungen."] },
    ],
    sources: [{ label: "Anlage 4 Fahrschüler-Ausbildungsordnung", url: "https://www.gesetze-im-internet.de/fahrschausbo_2012/anlage_4.html" }],
    related: [{ label: "Theorieunterricht", path: "/theorieunterricht" }, { label: "Kosten berechnen", path: "/fuehrerschein-kosten" }],
  },
  {
    slug: "theoriepruefung-ablauf",
    title: "Wie läuft die Theorieprüfung ab?",
    shortTitle: "Ablauf der Theorieprüfung",
    seoTitle: "Theorieprüfung Ablauf: Anmeldung, Fragen & Bestehen",
    description: "Theorieprüfung verständlich erklärt: Voraussetzungen, digitaler Ablauf, Auswertung und sinnvolle Vorbereitung.",
    excerpt: "Von der Anmeldung bis zum Ergebnis: Was dich am Tag der theoretischen Führerscheinprüfung erwartet.",
    category: "Prüfung", readingMinutes: 5, updatedAt: "2026-12-06",
    sections: [
      { heading: "Anmeldung und Voraussetzungen", paragraphs: ["Die Fahrschule meldet dich zur Theorieprüfung an, wenn die erforderliche Ausbildung vorliegt und der Fahrerlaubnisantrag bearbeitet werden kann. Am Prüfungstag brauchst du den vorgeschriebenen Identitätsnachweis und die von der Prüfstelle verlangten Unterlagen.", "Komme rechtzeitig, damit du die Hinweise in Ruhe aufnehmen kannst. Die konkrete Organisation teilt dir deine Fahrschule oder die Prüfstelle mit."] },
      { heading: "Digitale Prüfung mit klassenspezifischem Fragebogen", paragraphs: ["Die Prüfung wird am Computer oder Tablet mit einem zufällig zusammengestellten Fragebogen durchgeführt. Sie enthält Grundstoff und klassenspezifische Fragen. Neben Textfragen können Bild- und Videofragen vorkommen.", "Nach Abgabe erhältst du das Ergebnis. Für das Bestehen darf die zulässige Fehlerpunktegrenze nicht überschritten werden; bestimmte Bewertungskombinationen sind ebenfalls ausschlaggebend."] },
      { heading: "Wenn es nicht beim ersten Mal klappt", paragraphs: ["Eine nicht bestandene Theorieprüfung ist kein Grund, die Ausbildung aufzugeben. Besprich die Themenbereiche mit deiner Fahrschule und bereite dich gezielt vor. Für eine neue Anmeldung fallen erneut die jeweils geltenden Gebühren an."] },
    ],
    sources: [{ label: "Fahrerlaubnis-Verordnung (FeV)", url: FEV }],
    related: [{ label: "Theorie lernen", path: "/ratgeber/theoriepruefung-vorbereiten" }, { label: "Theorieunterricht", path: "/theorieunterricht" }],
  },
  {
    slug: "praktische-pruefung-ablauf",
    title: "Wie läuft die praktische Prüfung ab?",
    shortTitle: "Ablauf der praktischen Prüfung",
    seoTitle: "Praktische Führerscheinprüfung: Ablauf und Vorbereitung",
    description: "Praktische Fahrprüfung verständlich erklärt: Start, Fahraufgaben, Verhalten im Verkehr und Ergebnis.",
    excerpt: "Was Prüferinnen und Prüfer bewerten und wie du dich auf einen ruhigen, sicheren Prüfungsablauf vorbereitest.",
    category: "Prüfung", readingMinutes: 5, updatedAt: "2026-12-06",
    sections: [
      { heading: "Start mit Fahrzeugkontrolle und Einweisung", paragraphs: ["Nach Begrüßung und Dokumentenkontrolle kann die Prüfung mit Fragen zur Fahrzeugbedienung oder einer kleinen Kontrollaufgabe beginnen. Danach erklärt die Prüfungsperson den Ablauf. Deine Fahrlehrkraft fährt üblicherweise mit, ohne in die Prüfung einzugreifen."] },
      { heading: "Bewertet wird sicheres Fahren im echten Verkehr", paragraphs: ["Du fährst eine abwechslungsreiche Strecke mit verschiedenen Verkehrssituationen. Dazu können Grundfahraufgaben, Einparken, Gefahrenbremsung oder klassenspezifische Aufgaben gehören. Entscheidend sind vorausschauendes Fahren, Verkehrsbeobachtung, Regelkenntnis und sichere Fahrzeugbeherrschung.", "Ein kleiner Fehler bedeutet nicht automatisch das Ende. Schwere oder wiederholte Sicherheitsfehler können jedoch zum Nichtbestehen führen."] },
      { heading: "Ergebnis und nächste Schritte", paragraphs: ["Am Ende wird dir das Ergebnis mitgeteilt. Bei bestandener Prüfung erfährst du, wie du die Fahrerlaubnis beziehungsweise die Prüfbescheinigung erhältst. Falls es nicht gereicht hat, besprich die Rückmeldung konkret mit deiner Fahrlehrkraft und plane gezielte Übung."] },
    ],
    sources: [{ label: "Fahrerlaubnis-Verordnung (FeV)", url: FEV }],
    related: [{ label: "Prüfungskosten berechnen", path: "/fuehrerschein-kosten" }, { label: "Durchgefallen – was nun?", path: "/ratgeber/durch-fahrpruefung-gefallen" }],
  },
  {
    slug: "fahrschule-wechseln",
    title: "Kann ich meine Fahrschule wechseln?",
    shortTitle: "Fahrschule wechseln",
    seoTitle: "Fahrschule wechseln: Ablauf, Unterlagen & Kosten",
    description: "Fahrschule wechseln leicht gemacht: Ausbildungsnachweis, Vertrag, Fahrerlaubnisakte und unverbindliche Beratung bei Metropol.",
    excerpt: "Was du vor dem Wechsel klären solltest und wie deine bisherige Ausbildung berücksichtigt werden kann.",
    category: "Wechsel & Umschreibung", readingMinutes: 6, updatedAt: "2026-12-06", path: "/fahrschule-wechseln",
    sections: [
      { heading: "Ein Wechsel ist grundsätzlich möglich", paragraphs: ["Du darfst die Fahrschule wechseln. Wichtig ist, deinen bestehenden Ausbildungsvertrag zu prüfen und die bereits erbrachten Leistungen dokumentieren zu lassen. Offene Vergütung oder vertraglich vereinbarte Positionen solltest du direkt mit der bisherigen Fahrschule klären.", "Lass dir einen Ausbildungsstand geben. Dazu gehören insbesondere nachgewiesener Theorieunterricht, besondere Ausbildungsfahrten und gegebenenfalls vorhandene Bescheinigungen."] },
      { heading: "Fahrerlaubnisakte und neuer Ausbildungsvertrag", paragraphs: ["Bei der neuen Fahrschule schließt du einen neuen Ausbildungsvertrag. Je nach Ausgangslage muss auch die Fahrerlaubnisakte oder ein Wechsel der zuständigen Stelle organisiert werden. Die neue Fahrschule kann dir sagen, welche Schritte im konkreten Fall nötig sind."], bullets: ["Ausbildungsnachweis und vorhandene Vertragsunterlagen", "Ausweis und Informationen zum Fahrerlaubnisantrag", "Bisherige Prüfungs- oder Kursbescheinigungen", "Klären, welche Leistungen bereits abgerechnet wurden"] },
      { heading: "So startest du bei Metropol", paragraphs: ["Wir besprechen deinen bisherigen Ausbildungsstand, deine gewünschte Klasse und den passenden Standort. Danach kann eingeschätzt werden, welche Übungsfahrten noch sinnvoll sind. Eine pauschale Übernahme oder ein bestimmter Restumfang lässt sich ohne Unterlagen nicht seriös versprechen."] },
    ],
    sources: [{ label: "Fahrerlaubnis-Verordnung (FeV)", url: FEV }],
    related: [{ label: "Wechsel unverbindlich besprechen", path: "/kontakt?quelle=fahrschulwechsel" }, { label: "Standorte ansehen", path: "/standorte" }],
  },
  {
    slug: "durch-fahrpruefung-gefallen",
    title: "Was passiert, wenn ich durch die Fahrprüfung falle?",
    shortTitle: "Prüfung nicht bestanden",
    seoTitle: "Durch die Fahrprüfung gefallen? Das sind die nächsten Schritte",
    description: "Nach nicht bestandener Fahrprüfung: Feedback nutzen, gezielt üben, erneut anmelden und Kosten realistisch planen.",
    excerpt: "Warum ein Rückschlag nicht das Ende deiner Ausbildung ist und wie du gezielt weitermachst.",
    category: "Prüfung", readingMinutes: 4, updatedAt: "2026-12-06",
    sections: [
      { heading: "Das Ergebnis konkret auswerten", paragraphs: ["Nach einer nicht bestandenen praktischen Prüfung solltest du mit deiner Fahrlehrkraft besprechen, welche Situationen zum Ergebnis geführt haben. Entscheidend ist nicht nur der einzelne Fehler, sondern welches Fahrverhalten dahinterstand.", "Aus dieser Auswertung ergibt sich ein sinnvoller Übungsplan: etwa Verkehrsbeobachtung, Fahrzeugbedienung, Grundfahraufgaben oder der sichere Umgang mit komplexen Situationen."] },
      { heading: "Gezielt üben statt sofort wiederholen", paragraphs: ["Eine erneute Prüfung sollte erst erfolgen, wenn du die kritischen Situationen sicher beherrschst. Wie viele Fahrstunden dafür nötig sind, lässt sich nicht pauschal sagen. Auch Prüfungsstress kann ein Thema sein; ruhige, wiederholte Abläufe helfen dabei, Sicherheit zu gewinnen."] },
      { heading: "Neue Anmeldung und Kosten", paragraphs: ["Für die erneute Prüfung ist eine neue Anmeldung erforderlich. Dabei können wieder Fahrschul- und externe Prüfungsgebühren anfallen, zusätzlich zu weiteren Übungsfahrten. Deine Fahrschule erklärt dir die aktuellen Positionen vor der Anmeldung."] },
    ],
    sources: [{ label: "Fahrerlaubnis-Verordnung (FeV)", url: FEV }],
    related: [{ label: "Prüfungsablauf ansehen", path: "/ratgeber/praktische-pruefung-ablauf" }, { label: "Kosten neu berechnen", path: "/fuehrerschein-kosten" }],
  },
  {
    slug: "auslaendischen-fuehrerschein-umschreiben",
    title: "Wie kann ich einen ausländischen Führerschein umschreiben?",
    shortTitle: "Führerschein umschreiben",
    seoTitle: "Ausländischen Führerschein umschreiben: Voraussetzungen",
    description: "Umschreibung ausländischer Führerscheine: Unterlagen, Übersetzung, mögliche Prüfungen und Beratung in Hannover, Garbsen und Bremen.",
    excerpt: "Warum Herkunftsland und Fahrerlaubnis entscheidend sind und welche Unterlagen du für die erste Einschätzung brauchst.",
    category: "Wechsel & Umschreibung", readingMinutes: 7, updatedAt: "2026-12-06", path: "/fuehrerschein-umschreiben",
    sections: [
      { heading: "Der Einzelfall entscheidet", paragraphs: ["Ob eine Umschreibung ohne Prüfungen möglich ist, hängt vor allem vom ausstellenden Staat, der Fahrerlaubnisklasse und deinem konkreten Aufenthalt beziehungsweise gewöhnlichen Aufenthalt ab. Anlage 11 der Fahrerlaubnis-Verordnung enthält Regelungen für bestimmte Staaten.", "Eine allgemeine Aussage wie „EU immer ohne Prüfung“ oder „Nicht-EU immer mit Prüfung“ greift zu kurz. Die zuständige Fahrerlaubnisbehörde prüft und entscheidet den Antrag."] },
      { heading: "Diese Unterlagen sind häufig relevant", paragraphs: ["Für eine erste Einschätzung solltest du den Original-Führerschein, Ausweisdokumente und ein aktuelles Foto bereithalten. Je nach Fall werden weitere Nachweise verlangt."], bullets: ["Original der ausländischen Fahrerlaubnis", "Gegebenenfalls beglaubigte Übersetzung", "Personalausweis oder Reisepass und Meldenachweis", "Biometrisches Passfoto", "Sehtest, Erste Hilfe und klassenspezifische Nachweise", "Gegebenenfalls Nachweis über Erteilungsdatum und frühere Aufenthalte"] },
      { heading: "Prüfungen und Ausbildung vorbereiten", paragraphs: ["Wenn Theorie- oder Praxisprüfungen erforderlich sind, bereiten wir dich gezielt darauf vor. Der Umfang der Übungsfahrten richtet sich nach deiner Fahrpraxis und den deutschen Prüfungsanforderungen. Nutze für die Kalkulation die Kategorie „Umschreiber“ im Kostenrechner, sofern sie am gewählten Standort angeboten wird."] },
    ],
    sources: [{ label: "§ 31 FeV", url: "https://www.gesetze-im-internet.de/fev_2010/__31.html" }, { label: "Anlage 11 FeV", url: "https://www.gesetze-im-internet.de/fev_2010/anlage_11.html" }],
    related: [{ label: "Umschreibung besprechen", path: "/kontakt?klasse=Umschreiber&quelle=umschreibung" }, { label: "Preise ansehen", path: "/preise" }],
  },
  {
    slug: "motorradfuehrerschein-kosten",
    title: "Was kostet ein Motorradführerschein?",
    shortTitle: "Motorradführerschein Kosten",
    seoTitle: "Motorradführerschein Kosten berechnen | A, A1 & A2",
    description: "Motorradführerschein Kosten für A, A1 und A2 kalkulieren: Grundbetrag, Übungsfahrten, Sonderfahrten und Prüfung.",
    excerpt: "So kalkulierst du deine Ausbildung für A, A1 oder A2 mit den tatsächlichen Preisen deines Standorts.",
    category: "Kosten", readingMinutes: 5, updatedAt: "2026-12-06",
    sections: [
      { heading: "Klasse und Vorbesitz beeinflussen den Umfang", paragraphs: ["Ob du direkt mit A1 oder A2 beginnst, die unbeschränkte Klasse A direkt erwirbst oder von einer anderen Klasse aufsteigst, verändert den Ausbildungsbedarf. Maßgeblich sind dein Vorbesitz, dein Alter und deine bisherige Fahrpraxis.", "Die Zahl der normalen Übungsfahrten ist individuell. Hinzu kommen die für die jeweilige Ausbildung vorgeschriebenen besonderen Ausbildungsfahrten."] },
      { heading: "Diese Positionen gehören zur Rechnung", paragraphs: ["Neben dem Grundbetrag können Lernmaterial, Übungsfahrten, Sonderfahrten und die Vorstellung zu den Prüfungen anfallen. Externe Prüfungsgebühren sind gesondert zu beachten. Auch passende Schutzausrüstung gehört in deine persönliche Budgetplanung, sofern du sie nicht bereits besitzt."] },
      { heading: "Standortpreise vergleichen", paragraphs: ["Die hinterlegten Preise unterscheiden sich zwischen Hannover/Garbsen und Bremen. Mit dem Rechner wählst du deinen tatsächlichen Ausbildungsstandort und siehst die einzelnen Positionen. Eine Schätzung ersetzt nicht die individuelle Einschätzung deines Übungsbedarfs."] },
    ],
    sources: [{ label: "Fahrschüler-Ausbildungsordnung", url: AUSBILDUNG }],
    related: [{ label: "Motorradkosten berechnen", path: "/fuehrerschein-kosten" }, { label: "Klasse A", path: "/fuehrerschein/klasse-a" }],
  },
  {
    slug: "b196-erklaert",
    title: "Wie funktioniert die Erweiterung B196?",
    shortTitle: "B196 einfach erklärt",
    seoTitle: "B196 Erweiterung: 125er mit Autoführerschein fahren",
    description: "B196 Voraussetzungen: ab 25, fünf Jahre Klasse B, neun Unterrichtseinheiten und Gültigkeit nur im Inland.",
    excerpt: "125 ccm ohne zusätzliche Prüfung: Voraussetzungen, Schulungsumfang und die wichtige Einschränkung im Ausland.",
    category: "Führerscheinklassen", readingMinutes: 5, updatedAt: "2026-12-06",
    sections: [
      { heading: "Voraussetzungen für die Schlüsselzahl 196", paragraphs: ["Du musst mindestens 25 Jahre alt sein und seit mindestens fünf Jahren die Fahrerlaubnis der Klasse B besitzen. Die Erweiterung gilt für bestimmte Krafträder bis 125 cm³ Hubraum und höchstens 11 kW mit einem Verhältnis von Leistung zu Gewicht bis 0,1 kW/kg.", "Wichtig: Die Berechtigung durch die nationale Schlüsselzahl 196 gilt nur im Inland."] },
      { heading: "Fahrerschulung statt Führerscheinprüfung", paragraphs: ["Eine theoretische oder praktische Fahrerlaubnisprüfung ist nicht vorgesehen. Erforderlich ist eine Fahrerschulung von mindestens neun Unterrichtseinheiten zu je 90 Minuten: vier Unterrichtseinheiten theoretischer und fünf praktischer Schulungsstoff.", "Nach erfolgreicher Schulung wird die Bescheinigung für die Eintragung bei der zuständigen Stelle vorgelegt."] },
      { heading: "B196 ist kein vollwertiger A1-Führerschein", paragraphs: ["Die Erweiterung ist ein praktischer Weg für bestimmte 125er im Inland, ersetzt aber nicht die international anerkannte Klasse A1. Wenn du im Ausland fahren oder später mit den üblichen Aufstiegsregelungen weitermachen möchtest, solltest du die Alternativen beraten lassen."] },
    ],
    sources: [{ label: "§ 6b FeV", url: "https://www.gesetze-im-internet.de/fev_2010/__6b.html" }, { label: "Anlage 7b FeV", url: "https://www.gesetze-im-internet.de/fev_2010/anlage_7b.html" }],
    related: [{ label: "B196 Leistungsseite", path: "/fuehrerschein/klasse-b196" }, { label: "Kosten berechnen", path: "/fuehrerschein-kosten" }],
  },
  {
    slug: "aufbauseminar",
    title: "Was ist ein Aufbauseminar?",
    shortTitle: "Aufbauseminar ASF",
    seoTitle: "Aufbauseminar ASF: Ablauf und Voraussetzungen",
    description: "Aufbauseminar verständlich erklärt: Wann es angeordnet wird, wie es abläuft und warum Fristen wichtig sind.",
    excerpt: "Wenn ein ASF angeordnet wird, zählen Frist, verbindliche Teilnahme und eine verlässliche Kursorganisation.",
    category: "Ausbildung", readingMinutes: 5, updatedAt: "2026-12-06",
    sections: [
      { heading: "Wann ein Aufbauseminar erforderlich wird", paragraphs: ["Ein Aufbauseminar kann für Fahranfängerinnen und Fahranfänger in der Probezeit nach bestimmten schweren oder wiederholten Verkehrsverstößen angeordnet werden. Maßgeblich ist die behördliche Verfügung, nicht eine eigene Einschätzung oder ein vorzeitiger Kursbesuch.", "Lies das Schreiben sorgfältig. Darin stehen Anlass und die Frist, innerhalb derer du teilnehmen und den Nachweis erbringen musst."] },
      { heading: "Worauf es bei der Teilnahme ankommt", paragraphs: ["Das Seminar soll helfen, das eigene Fahrverhalten zu reflektieren und riskante Situationen künftig sicherer zu bewältigen. Für die erfolgreiche Teilnahme sind die vorgeschriebenen Sitzungen und eine aktive Mitarbeit wichtig.", "Melde dich frühzeitig an, damit innerhalb deiner Frist ein passender Kurstermin möglich ist."] },
      { heading: "Nachweis rechtzeitig erbringen", paragraphs: ["Nach erfolgreicher Teilnahme erhältst du die entsprechende Bescheinigung. Wie und bei wem sie vorzulegen ist, entnimmst du der behördlichen Verfügung. Verschiebe diesen Schritt nicht auf den letzten Tag."] },
    ],
    sources: [{ label: "§ 2a Straßenverkehrsgesetz", url: "https://www.gesetze-im-internet.de/stvg_2013/__2a.html" }],
    related: [{ label: "Aufbauseminar bei Metropol", path: "/aufbauseminar" }, { label: "Termin anfragen", path: "/kontakt?quelle=aufbauseminar" }],
  },
  {
    slug: "wann-ausbildung-beginnen",
    title: "Wann kann ich mit der Führerscheinausbildung beginnen?",
    shortTitle: "Richtiger Startzeitpunkt",
    seoTitle: "Wann mit der Führerscheinausbildung beginnen?",
    description: "Der richtige Start für deine Führerscheinausbildung: Mindestalter, frühzeitige Anmeldung und sinnvolle Planung.",
    excerpt: "Du musst nicht bis zum Geburtstag warten: Warum frühzeitige Planung bei Unterlagen und Theorie hilft.",
    category: "Ausbildung", readingMinutes: 4, updatedAt: "2026-12-06",
    sections: [
      { heading: "Mindestalter und Ausbildungsbeginn unterscheiden", paragraphs: ["Das Mindestalter für die Erteilung einer Fahrerlaubnis ist nicht dasselbe wie der frühestmögliche Termin für Anmeldung oder Ausbildung. Je nach Klasse kannst du bereits Monate vor dem entsprechenden Geburtstag mit der Vorbereitung beginnen.", "Für Prüfungen und Erteilung gelten eigene zeitliche Vorgaben. Deshalb lohnt sich eine frühzeitige Beratung, besonders wenn du zu einem bestimmten Lebensabschnitt mobil sein möchtest."] },
      { heading: "Frühzeitig um Unterlagen kümmern", paragraphs: ["Sehtest, Erste-Hilfe-Kurs, Foto und behördliche Bearbeitung brauchen Zeit. Wer diese Schritte früh angeht, kann Theorie und Praxis später besser aufeinander abstimmen. Bei Minderjährigen gehört auch die erforderliche Zustimmung dazu."] },
      { heading: "Start nach deinem Alltag planen", paragraphs: ["Der beste Startpunkt ist, wenn du regelmäßig Unterricht und Fahrstunden einplanen kannst. Ein realistischer Rhythmus ist hilfreicher als ein sehr ambitionierter Beginn mit langen Unterbrechungen."] },
    ],
    sources: [{ label: "§ 23 FeV – Mindestalter", url: "https://www.gesetze-im-internet.de/fev_2010/__23.html" }],
    related: [{ label: "Anmeldung starten", path: "/anmeldung" }, { label: "Unterlagen-Checkliste", path: "/ratgeber/unterlagen-fuehrerscheinanmeldung" }],
  },
  {
    slug: "theoriepruefung-vorbereiten",
    title: "Wie kann ich mich auf die Theorieprüfung vorbereiten?",
    shortTitle: "Theorieprüfung vorbereiten",
    seoTitle: "Auf die Theorieprüfung vorbereiten: 7 effektive Tipps",
    description: "Theorieprüfung effektiv vorbereiten: regelmäßig lernen, Fehler auswerten, Videofragen üben und Prüfungsreife erkennen.",
    excerpt: "Mit einem klaren Lernrhythmus und ehrlicher Fehleranalyse gehst du sicherer in die Theorieprüfung.",
    category: "Prüfung", readingMinutes: 5, updatedAt: "2026-12-06",
    sections: [
      { heading: "Verstehen statt nur Antworten memorieren", paragraphs: ["Regelmäßige, kürzere Lerneinheiten sind meist hilfreicher als ein langes Lernen kurz vor der Prüfung. Nutze den Unterricht, um Regeln und Zusammenhänge zu verstehen. Bei Bild- und Videofragen zählt außerdem, Situationen richtig einzuschätzen."], bullets: ["Jeden Tag eine überschaubare Lerneinheit planen", "Fehler nach Themenbereichen auswerten", "Unklare Fragen im Unterricht klären", "Bild- und Videofragen aktiv erklären", "Prüfungssimulationen unter realistischen Bedingungen machen"] },
      { heading: "Fehlerprotokoll statt Frustration", paragraphs: ["Notiere, warum eine Antwort falsch war: Regel nicht verstanden, Frage zu schnell gelesen oder Gefahrensituation übersehen? So trainierst du gezielt statt denselben Fragebogen immer wieder durchzuklicken.", "Lies alle Antwortmöglichkeiten aufmerksam und achte besonders auf Formulierungen wie „müssen“, „dürfen“ oder „besonders“."] },
      { heading: "Wann bist du bereit?", paragraphs: ["Stabile Ergebnisse über mehrere neue Prüfungssimulationen sind ein besseres Signal als ein einmalig fehlerfreier Bogen. Deine Fahrschule beurteilt gemeinsam mit dir, ob die Voraussetzungen für die Anmeldung erfüllt sind."] },
    ],
    sources: [{ label: "Fahrschüler-Ausbildungsordnung", url: AUSBILDUNG }],
    related: [{ label: "Theorieunterricht ansehen", path: "/theorieunterricht" }, { label: "Ablauf der Theorieprüfung", path: "/ratgeber/theoriepruefung-ablauf" }],
  },
];

export const getGuideArticle = (slug: string) => guideArticles.find((article) => article.slug === slug);
