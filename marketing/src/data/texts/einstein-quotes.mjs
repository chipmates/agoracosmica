// Einstein's own published words of 1905 and 1917 in German with our English reading, six real lines Wikiquote sources, and lines it lists as misattributed or disputed.
// Generated from the research sources: regenerate it, never edit it by hand. Plain ESM, not
// TypeScript: the Node sitemap script imports the registry, which imports this.

/** The page's own path. Its crawl status follows the registry's flag. */
export const EINSTEIN_QUOTES_PATH = '/figures/albert-einstein/quotes';

/** The three works; each hash is of the file read. */
export const einsteinSources = {
  "book": {
    "title": "Über die spezielle und die allgemeine Relativitätstheorie (Gemeinverständlich), Braunschweig: Friedr. Vieweg & Sohn, 1917",
    "gutenbergEbook": 77850,
    "url": "https://www.gutenberg.org/cache/epub/77850/pg77850.txt",
    "sha256": "bc9adb3481c6c19689bf9c38170f98a1f8bdac577df51368f86dc8bf3e35198b"
  },
  "rel": {
    "title": "Zur Elektrodynamik bewegter Körper, Annalen der Physik, 4. Folge, Band 17 (1905), pp. 891 to 921",
    "site": "de.wikisource.org",
    "url": "https://de.wikisource.org/wiki/Zur_Elektrodynamik_bewegter_K%C3%B6rper",
    "sha256": "af47fe3a5e69822bd4dc81b281ed7d6e0d67b341d1dc88ab01ac22715e390fe1"
  },
  "emc": {
    "title": "Ist die Trägheit eines Körpers von seinem Energieinhalt abhängig?, Annalen der Physik, 4. Folge, Band 18 (1905), pp. 639 to 641",
    "site": "de.wikisource.org",
    "url": "https://de.wikisource.org/wiki/Seite:Einstein-Energieinhalt.djvu/3",
    "sha256": "eaaa3ba1b261d612636c265c92c15e3332e5ebf7625c35bf7c3ab5e37996f693",
    "indexUrl": "https://de.wikisource.org/wiki/Index:Einstein-Energieinhalt.djvu"
  }
};

/** The Wikiquote page the real lines and the false lines come from. */
export const einsteinWikiquote = {
  "title": "Wikiquote, “Albert Einstein”",
  "url": "https://en.wikiquote.org/wiki/Albert_Einstein"
};

/** His passages by group. `german` is his text, `reading` our English. `cut`: ends at a semicolon, the full stop ours. */
export const einsteinQuotes = [
  {
    "id": "mass-energy",
    "group": "energy",
    "paper": "emc",
    "where": "Ist die Trägheit eines Körpers von seinem Energieinhalt abhängig?, Annalen der Physik 18 (1905), p. 641",
    "german": "Die Masse eines Körpers ist ein Maß für dessen Energieinhalt.",
    "reading": "The mass of a body is a measure of its energy content.",
    "knownAs": "E = mc²",
    "cut": true
  },
  {
    "id": "radium",
    "group": "energy",
    "paper": "emc",
    "where": "Ist die Trägheit eines Körpers von seinem Energieinhalt abhängig?, Annalen der Physik 18 (1905), p. 641",
    "german": "Es ist nicht ausgeschlossen, daß bei Körpern, deren Energieinhalt in hohem Maße veränderlich ist (z. B. bei den Radiumsalzen), eine Prüfung der Theorie gelingen wird.",
    "reading": "It is not out of the question that the theory may be put to a successful test with bodies whose energy content is variable to a high degree (for example with the radium salts).",
    "knownAs": null,
    "cut": false
  },
  {
    "id": "radiation-inertia",
    "group": "energy",
    "paper": "emc",
    "where": "Ist die Trägheit eines Körpers von seinem Energieinhalt abhängig?, Annalen der Physik 18 (1905), p. 641",
    "german": "Wenn die Theorie den Tatsachen entspricht, so überträgt die Strahlung Trägheit zwischen den emittierenden und absorbierenden Körpern.",
    "reading": "If the theory corresponds to the facts, radiation carries inertia between the emitting and the absorbing bodies.",
    "knownAs": null,
    "cut": false
  },
  {
    "id": "two-laws",
    "group": "energy",
    "paper": "book",
    "where": "Über die spezielle und die allgemeine Relativitätstheorie (1917), § 15, Allgemeine Ergebnisse der Theorie",
    "german": "Die vorrelativistische Physik kennt zwei Erhaltungssätze von grundlegender Bedeutung, nämlich den Satz von der Erhaltung der Energie und den Satz von der Erhaltung der Masse; diese beiden Fundamentalsätze erscheinen als ganz unabhängig voneinander. Durch die Relativitätstheorie werden sie zu einem Satze verschmolzen.",
    "reading": "Pre-relativity physics knows two conservation laws of basic importance, the law of the conservation of energy and the law of the conservation of mass. These two fundamental laws appear to be quite independent of each other. Through the theory of relativity they are fused into one law.",
    "knownAs": null,
    "cut": false
  },
  {
    "id": "inertial-mass",
    "group": "energy",
    "paper": "book",
    "where": "Über die spezielle und die allgemeine Relativitätstheorie (1917), § 15, Allgemeine Ergebnisse der Theorie",
    "german": "Die träge Masse eines Körpersystems kann geradezu als Maß für seine Energie angesehen werden. Der Satz von der Erhaltung der Masse eines Systems fällt mit dem Satze von der Erhaltung der Energie zusammen und gilt nur insoweit, als das System keine Energie aufnimmt und abgibt.",
    "reading": "The inertial mass of a system of bodies can even be regarded as a measure of its energy. The law of the conservation of the mass of a system coincides with the law of the conservation of energy, and holds only insofar as the system neither takes in nor gives out energy.",
    "knownAs": null,
    "cut": false
  },
  {
    "id": "preface-elegance",
    "group": "book",
    "paper": "book",
    "where": "Über die spezielle und die allgemeine Relativitätstheorie (1917), preface, December 1916",
    "german": "Im Interesse der Deutlichkeit erschien es mir unvermeidlich, mich oft zu wiederholen, ohne auf die Eleganz der Darstellung die geringste Rücksicht zu nehmen; ich hielt mich gewissenhaft an die Vorschrift des genialen Theoretikers L. Boltzmann, man solle die Eleganz Sache der Schneider und Schuster sein lassen.",
    "reading": "For the sake of clarity it seemed unavoidable to me to repeat myself often, without paying the slightest attention to elegance of presentation. I kept faithfully to the rule of the brilliant theoretician L. Boltzmann, that one should leave elegance to the tailor and the cobbler.",
    "knownAs": "Leave elegance to the tailor",
    "cut": false
  },
  {
    "id": "preface-forest",
    "group": "book",
    "paper": "book",
    "where": "Über die spezielle und die allgemeine Relativitätstheorie (1917), preface, December 1916",
    "german": "Dagegen habe ich die empirischen physikalischen Unterlagen der Theorie absichtlich stiefmütterlich behandelt, damit es dem der Physik ferner stehenden Leser nicht ergehe wie dem Wanderer, der vor lauter Bäumen keinen Wald sieht.",
    "reading": "On the other hand I have deliberately treated the empirical physical foundations of the theory like a stepchild, so that the reader who stands further from physics may not fare like the wanderer who cannot see the forest for the trees.",
    "knownAs": null,
    "cut": false
  },
  {
    "id": "preface-hours",
    "group": "book",
    "paper": "book",
    "where": "Über die spezielle und die allgemeine Relativitätstheorie (1917), preface, December 1916",
    "german": "Möge das Büchlein manchem einige frohe Stunden der Anregung bringen!",
    "reading": "May the little book bring some people a few happy hours of stimulation!",
    "knownAs": null,
    "cut": false
  },
  {
    "id": "euclid",
    "group": "book",
    "paper": "book",
    "where": "Über die spezielle und die allgemeine Relativitätstheorie (1917), § 1, Physikalischer Inhalt geometrischer Sätze",
    "german": "Gewiß hast auch du, lieber Leser, als Knabe oder Mädchen mit dem stolzen Gebäude der Geometrie Euklids Bekanntschaft gemacht und erinnerst dich vielleicht mit mehr Achtung als Liebe an den stolzen Bau, auf dessen hohen Treppen du von gewissenhaften Fachlehrern in ungezählten Stunden umhergejagt wurdest.",
    "reading": "Surely you too, dear reader, made the acquaintance of the proud edifice of Euclid’s geometry as a boy or a girl, and you remember, perhaps with more respect than love, the proud building on whose high stairs conscientious teachers chased you around for countless hours.",
    "knownAs": null,
    "cut": false
  },
  {
    "id": "simultaneity",
    "group": "book",
    "paper": "book",
    "where": "Über die spezielle und die allgemeine Relativitätstheorie (1917), § 9, Die Relativität der Gleichzeitigkeit",
    "german": "Wir kommen also zu dem wichtigen Ergebnis: Ereignisse, welche in bezug auf den Bahndamm gleichzeitig sind, sind in bezug auf den Zug nicht gleichzeitig und umgekehrt (Relativität der Gleichzeitigkeit). Jeder Bezugskörper (Koordinatensystem) hat seine besondere Zeit; eine Zeitangabe hat nur dann einen Sinn, wenn der Bezugskörper angegeben ist, auf den sich die Zeitangabe bezieht.",
    "reading": "We thus arrive at the important result: events which are simultaneous with reference to the embankment are not simultaneous with reference to the train, and vice versa (relativity of simultaneity). Every body of reference (coordinate system) has its own particular time. A statement of time has meaning only when the body of reference to which it refers is named.",
    "knownAs": null,
    "cut": false
  },
  {
    "id": "electrodynamics-opening",
    "group": "paper",
    "paper": "rel",
    "where": "Zur Elektrodynamik bewegter Körper, Annalen der Physik 17 (1905), p. 891",
    "german": "Daß die Elektrodynamik Maxwells – wie dieselbe gegenwärtig aufgefaßt zu werden pflegt – in ihrer Anwendung auf bewegte Körper zu Asymmetrien führt, welche den Phänomenen nicht anzuhaften scheinen, ist bekannt.",
    "reading": "It is well known that Maxwell’s electrodynamics, as it is usually understood at present, leads in its application to moving bodies to asymmetries which do not seem to be inherent in the phenomena.",
    "knownAs": null,
    "cut": false
  },
  {
    "id": "ether",
    "group": "paper",
    "paper": "rel",
    "where": "Zur Elektrodynamik bewegter Körper, Annalen der Physik 17 (1905), introduction",
    "german": "Die Einführung eines „Lichtäthers“ wird sich insofern als überflüssig erweisen, als nach der zu entwickelnden Auffassung weder ein mit besonderen Eigenschaften ausgestatteter „absolut ruhender Raum“ eingeführt, noch einem Punkte des leeren Raumes, in welchem elektromagnetische Prozesse stattfinden, ein Geschwindigkeitsvektor zugeordnet wird.",
    "reading": "The introduction of a “light ether” will prove superfluous, inasmuch as the view to be developed here will neither introduce an “absolutely resting space” endowed with special properties, nor assign a velocity vector to a point of empty space in which electromagnetic processes take place.",
    "knownAs": null,
    "cut": false
  },
  {
    "id": "besso",
    "group": "paper",
    "paper": "rel",
    "where": "Zur Elektrodynamik bewegter Körper, Annalen der Physik 17 (1905), p. 921, the last paragraph",
    "german": "Zum Schlusse bemerke ich, daß mir beim Arbeiten an dem hier behandelten Probleme mein Freund und Kollege M. Besso treu zur Seite stand und daß ich demselben manche wertvolle Anregung verdanke.",
    "reading": "In conclusion I note that in working on the problem treated here my friend and colleague M. Besso stood faithfully by my side, and that I owe him several valuable suggestions.",
    "knownAs": null,
    "cut": false
  }
];

/** Lines that are his but not from his published works of the time; given with what Wikiquote reports. */
export const einsteinRealLines = [
  {
    "id": "imagination",
    "line": "Imagination is more important than knowledge.",
    "german": null
  },
  {
    "id": "dice",
    "line": "God does not play dice.",
    "german": "Jedenfalls bin ich überzeugt, daß der nicht würfelt."
  },
  {
    "id": "subtle",
    "line": "Subtle is the Lord, but malicious He is not.",
    "german": "Raffiniert ist der Herrgott, aber boshaft ist er nicht."
  },
  {
    "id": "science-religion",
    "line": "Science without religion is lame, religion without science is blind.",
    "german": null
  },
  {
    "id": "bicycle",
    "line": "Life is like riding a bicycle. To keep your balance you must keep moving.",
    "german": null
  },
  {
    "id": "comprehensible",
    "line": "The most incomprehensible thing about the world is that it is comprehensible.",
    "german": null
  }
];

/** Popular lines Wikiquote lists as misattributed or disputed. `lead`: the real origin is not traced. */
export const notByEinstein = [
  {
    "id": "insanity",
    "line": "The definition of insanity is doing the same thing over and over and expecting different results.",
    "lead": false,
    "section": "misattributed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  },
  {
    "id": "fish",
    "line": "Everyone is a genius. But if you judge a fish by its ability to climb a tree...",
    "lead": true,
    "section": "misattributed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  },
  {
    "id": "explain-simply",
    "line": "If you can't explain it simply, you don't understand it well enough.",
    "lead": true,
    "section": "misattributed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  },
  {
    "id": "counted-counts",
    "line": "Not everything that can be counted counts, and not everything that counts can be counted.",
    "lead": false,
    "section": "misattributed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  },
  {
    "id": "two-things-infinite",
    "line": "Two things are infinite: the universe and human stupidity.",
    "lead": true,
    "section": "disputed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  },
  {
    "id": "same-thinking",
    "line": "We cannot solve our problems with the same thinking we used when we created them.",
    "lead": true,
    "section": "disputed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  },
  {
    "id": "education-remains",
    "line": "Education is what remains after one has forgotten what one has learned in school.",
    "lead": false,
    "section": "misattributed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  },
  {
    "id": "mind-new-idea",
    "line": "The mind that opens to a new idea never returns to its original size.",
    "lead": false,
    "section": "misattributed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  },
  {
    "id": "intelligent-fool",
    "line": "Any intelligent fool can make things bigger, more complex, and more violent...",
    "lead": false,
    "section": "misattributed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  },
  {
    "id": "generation-of-idiots",
    "line": "I fear the day that technology will surpass our human interaction. The world will have a generation of idiots.",
    "lead": true,
    "section": "misattributed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  },
  {
    "id": "measure-of-intelligence",
    "line": "The measure of intelligence is the ability to change.",
    "lead": true,
    "section": "misattributed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  },
  {
    "id": "education-interferes",
    "line": "The only thing that interferes with my learning is my education.",
    "lead": true,
    "section": "misattributed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  },
  {
    "id": "information-knowledge",
    "line": "Information is not knowledge. The only source of knowledge is experience.",
    "lead": false,
    "section": "misattributed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  },
  {
    "id": "fifty-five-minutes",
    "line": "If I had an hour to solve a problem I'd spend 55 minutes thinking about the problem...",
    "lead": true,
    "section": "disputed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  },
  {
    "id": "compound-interest",
    "line": "Compound interest is the most powerful force in the universe.",
    "lead": true,
    "section": "disputed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  },
  {
    "id": "coincidence",
    "line": "Coincidence is God's way of remaining anonymous.",
    "lead": true,
    "section": "disputed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  },
  {
    "id": "church",
    "line": "Only the church stood squarely across the path of Hitler's campaign for suppressing truth...",
    "lead": false,
    "section": "misattributed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  },
  {
    "id": "astrology",
    "line": "Astrology is a science in itself... (Die Astrologie ist eine Wissenschaft für sich)",
    "lead": false,
    "section": "misattributed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  },
  {
    "id": "bees",
    "line": "If the bee disappears from the surface of the earth, man would have no more than four years to live.",
    "lead": true,
    "section": "misattributed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  },
  {
    "id": "elegance-tailor",
    "line": "If you are out to describe the truth, leave elegance to the tailor.",
    "lead": false,
    "section": "misattributed",
    "wikiquote": "https://en.wikiquote.org/wiki/Albert_Einstein",
    "other": []
  }
];
