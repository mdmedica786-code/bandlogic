/**
 * Topic pools for the Sprechen exam, drawn without repeats for each exam.
 * B1/B2: themes students reported from real exams (2025/26); A2: the everyday
 * fields of the A2 Wortliste. Only the themes are taken over; every task text
 * is written new by the generator.
 */
const POOLS = {
  A2: {
    1: ["Person und Familie", "Alltag", "Wohnen", "Freizeit", "Lernen und Arbeit", "Essen und Trinken", "Reisen", "Einkaufen"],
    2: [
      "Wochenende", "Geld ausgeben", "Urlaub", "Freunde treffen", "Essen und Kochen", "Wohnung", "Arbeitstag oder Schultag",
      "Sport", "Fernsehen und Internet", "Geburtstag feiern", "Einkaufen", "Deutsch lernen", "Musik", "Kleidung", "Stadt oder Dorf", "Familie",
    ],
    3: [
      "ein Geschenk für eine Freundin kaufen", "zusammen ins Schwimmbad gehen", "einen Kuchen für den Deutschkurs backen",
      "zusammen für die Prüfung lernen", "ein Museum besuchen", "einem Freund beim Umzug helfen", "einen Fahrradausflug machen",
      "zusammen ins Kino gehen", "auf dem Markt einkaufen und kochen", "eine Freundin im Krankenhaus besuchen", "Fußball spielen", "zusammen Möbel kaufen",
    ],
  },
  B1: {
    1: [
      "Abschiedsparty für die Lehrerin", "Kennenlernparty mit den neuen Nachbarn", "Präsentation über eine deutsche Stadt", "Konzertbesuch zum Kursabschluss",
      "Veranstaltung für den Sportverein", "Video über die eigene Stadt für Touristen", "Klassentreffen", "Ausflug mit der Volleyballmannschaft",
      "zweitägiger Fahrradausflug", "Party mit Kindern", "Straßenfest", "Pausenraum im Büro neu einrichten", "gemeinsames Kochen im Deutschkurs",
      "Lerngruppe für die Prüfung", "Überraschung für einen Kollegen nach der Hochzeit", "soziales Projekt im Stadtviertel",
    ],
    2: [
      "Kino oder Fernsehen", "Wie viel Fernsehen ist gesund?", "Kinder oder Karriere", "Leben in der Stadt oder auf dem Land", "Öffentliche Verkehrsmittel oder Auto",
      "E-Book oder gedrucktes Buch", "Allein wohnen oder in einer WG", "Mit 25 noch bei den Eltern wohnen", "Berufstätige Eltern", "Wie viel Handykonsum ist normal?",
      "Die große Liebe im Internet finden", "Fertigessen", "Wie viel Sport ist gesund?", "Urlaub im Ausland oder in der Heimat", "Reisen online oder im Reisebüro buchen",
      "Studieren oder gleich arbeiten", "Traumberuf", "Sind Schulnoten notwendig?", "Sollten Eltern streng sein?", "Sollen Kinder im Haushalt helfen?",
      "Kontakt mit Nachbarn", "Ein Musikinstrument lernen", "Stress im Beruf", "Freiwillige Arbeit", "Einkaufen im Internet", "Vegetarisch essen",
      "Essen bestellen oder selbst kochen", "Mit dem Fahrrad zur Arbeit", "Soziale Netzwerke", "Feste feiern",
    ],
  },
  B2: {
    1: [
      "Stress vermeiden", "Sprachkenntnisse verbessern", "Kinder betreuen", "Umweltschutz am Arbeitsplatz", "Umweltbewusst einkaufen", "Eine neue Sportart lernen",
      "Eine Stadt kennenlernen", "Geld sparen", "Teamarbeit", "Wahl des Studiums", "Fit bleiben", "Ehrenamtliche Arbeit", "Werbung und Konsum", "Müll vermeiden",
      "Neue Freunde finden", "Konflikte am Arbeitsplatz lösen", "Gebrauchte Produkte", "Freizeitgestaltung", "Berufserfahrung während des Studiums", "Arbeitsmodelle",
      "Soziale Netzwerke", "Unterkunft auf einer Reise", "Öffentliche Verkehrsmittel", "Berufliche Weiterbildung", "Wohnformen im Studium", "Sich um eine Stelle bewerben",
      "Vorbereitung auf ein Bewerbungsgespräch", "Eine andere Kultur kennenlernen", "Zeitmanagement", "In einer Fremdsprache studieren", "Privatsphäre im Internet",
      "Arbeiten im Ausland", "Bio-Produkte", "Wege nach der Schule", "Bewegung im Alltag",
    ],
    2: [
      "Leben in der Stadt oder auf dem Land", "Arbeitserfahrung im Ausland", "Großraumbüros", "Abschaffung von Schulnoten", "E-Books statt gedruckter Bücher", "Kürzere Arbeitswoche",
      "Wohnung kaufen statt mieten", "Haustiere für Kinder", "Markenkleidung", "Junge Leute in einer WG", "Kostenpflichtige Nachrichten im Internet", "Arbeiten von zu Hause",
      "Nur noch bargeldlos bezahlen", "Auto mieten statt kaufen", "Aktiv in sozialen Netzwerken", "Online studieren", "Selbstständig arbeiten", "Filme in Originalsprache",
      "Höhere Steuern auf Flugreisen", "Fernbeziehungen", "Online-Meetings statt Präsenztreffen", "Kostenloses Studium", "Geschäfte jeden Tag offen",
    ],
  },
};
// B1 Teil 3 is the partner's own presentation, so it draws from the same themes.
POOLS.B1[3] = POOLS.B1[2];

/** `count` different themes for a Teil; [] when the level has no pool (C1). */
function drawTopics(level, teil, count) {
  const pool = [...(POOLS[level]?.[teil] || [])];
  return Array.from({ length: Math.min(count, pool.length) }, () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
}

module.exports = { POOLS, drawTopics };
