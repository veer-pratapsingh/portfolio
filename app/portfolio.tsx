/* eslint-disable @next/next/no-img-element */
import { Arrow } from "./arrow";
import { HeaderTone } from "./header-tone";
import { Letters } from "./letters";
import { PixelTransition } from "./pixel-transition";

export type Lang = "en" | "de";
type Translate = (en: string, de: string) => string;

function getContent(t: Translate) {
  // Content follows the curated "Selected work" on the GitHub profile and the generic CV.
  // Live demos and projects with a walkthrough video get a full-width panel; the rest are listed in the index.
  const featured = [
    {
      title: "AFS In-line Spectroscopy Assistant",
      type: "National AI Hackathon 2026",
      stack: "Python, LangGraph, FAISS, FastAPI, React",
      description:
        t("A four-agent LangGraph system (Clarifier, ReAct Researcher, Writer, Critic) turns a customer’s process description into a cited technical assessment. Hybrid FAISS + BM25 retrieval with page-level citations and an LLM critic for verification; shipped full-stack with FastAPI streaming on Render, React and TypeScript on Vercel, and Supabase login. The demo needs a sign-in, so email me for access; its server can take up to a minute to wake up.", "Ein LangGraph-System mit vier Agenten (Clarifier, ReAct Researcher, Writer, Critic) macht aus der Prozessbeschreibung eines Kunden eine technische Bewertung mit Quellenangaben. Hybride Suche mit FAISS und BM25, seitengenaue Zitate und ein LLM-Critic zur Prüfung; full-stack umgesetzt mit FastAPI-Streaming auf Render, React und TypeScript auf Vercel und Supabase-Login. Die Demo erfordert eine Anmeldung, den Zugang gebe ich gern per E-Mail; der Server braucht bis zu einer Minute zum Starten."),
      image: "afs-national-ai-hackathon",
      url: "https://afsnationalaihackathon.vercel.app/",
      code: "https://github.com/Adarshpandey2003/afs_national_ai_hackathon",
      award: "schubKI Founders’ Award",
      awardNote: t("One of two winning teams among 63 · Team ZeroOne with Adarsh Pandey, for OVGU", "Eines von zwei Siegerteams unter 63 · Team ZeroOne mit Adarsh Pandey, für die OVGU"),
      stats: [
        { value: "14/14", label: t("Benchmark reports passed every check", "Benchmark-Berichte bestanden alle Prüfungen") },
        { value: "728", label: t("Valid citations", "Gültige Zitate") },
        { value: "0", label: t("Unsupported numbers", "Unbelegte Zahlen") },
        { value: t("2–4 min", "2–4 Min."), label: t("Per cited assessment", "Pro Bewertung mit Quellen") },
      ],
    },
    {
      title: "Time Is Brain",
      type: "MedTech & More Hackathon 2026",
      stack: "Python, FastAPI, React, MedGemma",
      description:
        t("A decision aid for stroke emergencies in Saxony-Anhalt, from the 112 call to the hospital door. Whisper and MedGemma run locally to turn the call into facts; a deterministic routing engine then picks the hospital and explains why, and the pre-alert is encrypted for that hospital only. A team of five built it end to end in three days; I worked mainly on ML, the frontend and the pitch. Synthetic data only; a prototype, not a medical device.", "Eine Entscheidungshilfe für Schlaganfall-Notfälle in Sachsen-Anhalt, vom 112-Anruf bis zur Krankenhaustür. Whisper und MedGemma laufen lokal und machen aus dem Anruf strukturierte Fakten; eine deterministische Routing-Engine wählt das Krankenhaus und begründet die Wahl, und die Voranmeldung wird nur für dieses Krankenhaus verschlüsselt. Ein fünfköpfiges Team hat den Prototyp in drei Tagen komplett umgesetzt; mein Schwerpunkt lag auf ML, Frontend und Pitch. Nur synthetische Daten; ein Prototyp, kein Medizinprodukt."),
      image: "time-is-brain",
      // Runs on local models, so there is no public demo; see the note on the biogas simulator.
      video: "https://drive.google.com/file/d/1WXhPEXHK6N9zvPswX1BCP9rt7cYsaRf6/view?usp=sharing",
      code: "https://github.com/Adarshpandey2003/team-tiramisu",
      badge: t("Demo video", "Demo-Video"),
      gallery: [
        {
          image: "time-is-brain/dispatch",
          label: t("Dispatch", "Leitstelle"),
          caption: t("The 112 call is transcribed live, and stroke signs, timing and address fill in.", "Der 112-Anruf wird live transkribiert; Schlaganfallzeichen, Zeitpunkt und Adresse werden automatisch erfasst."),
          alt: t("Dispatch screen with a call transcript, extracted stroke signs and a map", "Leitstellen-Ansicht mit Gesprächsprotokoll, erkannten Schlaganfallzeichen und Karte"),
        },
        {
          image: "time-is-brain/crew-app",
          label: t("Crew app", "App für die Rettungskräfte"),
          caption: t("The Android app: alarm, navigation, stroke score, route and an on-device assistant.", "Die Android-App: Alarm, Navigation, Schlaganfall-Score, Route und ein Assistent direkt auf dem Gerät."),
          alt: t("Five phone screens of the ambulance crew app, from the alarm to the case assistant", "Fünf Ansichten der App für die Rettungskräfte, vom Alarm bis zum Fall-Assistenten"),
        },
        {
          image: "time-is-brain/routing",
          label: t("Routing decision", "Routenentscheidung"),
          caption: t("One case near Salzwedel: flying direct reaches thrombectomy 90 minutes sooner.", "Ein Fall bei Salzwedel: Der Direktflug ermöglicht die Thrombektomie 90 Minuten früher."),
          alt: t("Map of Saxony-Anhalt comparing the nearest stroke unit with a direct flight to Magdeburg", "Karte von Sachsen-Anhalt mit dem Vergleich zwischen nächster Stroke Unit und Direktflug nach Magdeburg"),
        },
        {
          image: "time-is-brain/prealert",
          label: t("Hospital pre-alert", "Voranmeldung im Krankenhaus"),
          caption: t("The receiving hospital sees the arrival time, stroke score and what to prepare.", "Das Zielkrankenhaus sieht Ankunftszeit, Schlaganfall-Score und was vorzubereiten ist."),
          alt: t("Hospital screen with an arrival countdown, a stroke score of 7 of 9 and a checklist", "Krankenhaus-Ansicht mit Ankunfts-Countdown, Schlaganfall-Score 7 von 9 und Checkliste"),
        },
        {
          image: "time-is-brain/ciphertext",
          label: t("Privacy", "Datenschutz"),
          caption: t("Every other hospital sees only ciphertext.", "Alle anderen Krankenhäuser sehen nur verschlüsselten Text."),
          alt: t("Another hospital’s screen showing a padlock and an unreadable, encrypted pre-alert", "Ansicht eines anderen Krankenhauses mit Schloss-Symbol und unlesbarer, verschlüsselter Voranmeldung"),
        },
        {
          image: "time-is-brain/results",
          label: t("Results", "Ergebnisse"),
          caption: t("Median time to thrombectomy fell by 33 minutes across 61 simulated large-vessel strokes, compared with always going to the nearest stroke unit.", "In 61 simulierten Fällen mit Verschluss eines großen Hirngefäßes sank die mediane Zeit bis zur Thrombektomie um 33 Minuten, verglichen mit der Fahrt zur jeweils nächsten Stroke Unit."),
          alt: t("Evaluation on 208 synthetic cases: 33 minutes less to thrombectomy, no missed treatment windows", "Auswertung mit 208 synthetischen Fällen: 33 Minuten weniger bis zur Thrombektomie, kein verpasstes Behandlungsfenster"),
        },
      ],
    },
    {
      title: "md forge",
      type: t("Web tool", "Web-Tool"),
      stack: "JavaScript, pdf.js, SheetJS, gpt-tokenizer",
      description:
        t("Converts PDF, Word, Excel, PowerPoint, HTML and more to clean Markdown in the browser, and shows how many tokens and dollars that saves before a file goes to an LLM. Nothing is uploaded.", "Wandelt PDF, Word, Excel, PowerPoint, HTML und mehr direkt im Browser in sauberes Markdown um und zeigt, wie viele Tokens und Dollar das spart, bevor eine Datei an ein LLM geht. Nichts wird hochgeladen."),
      image: "md-forge",
      url: "https://md-forge-teal.vercel.app/",
      code: "https://github.com/veer-pratapsingh/md-forge",
      // The md forge UI is light, so it gets a pale overlay and a black title.
      light: true,
    },
    {
      title: "Smart Biogas Plant Simulator",
      type: t("Team project · OVGU 2026", "Teamprojekt · OVGU 2026"),
      stack: t("Unity 6, C#, process simulation", "Unity 6, C#, Prozesssimulation"),
      description:
        t("A walkable 3D biogas plant that teaches anaerobic digestion. A narrated tour leads through six stations: choose a feedstock, prepare the slurry, set the digester, store the gas, separate the digestate and turn biogas into power and heat. Every setting changes the estimated gas output live. In a team of six, I built the Unity application and the 3D models.", "Eine begehbare 3D-Biogasanlage, die anaerobe Vergärung verständlich macht. Eine gesprochene Tour führt durch sechs Stationen: Substrat wählen, Gärsubstrat vorbereiten, Fermenter einstellen, Gas speichern, Gärrest trennen und Biogas in Strom und Wärme umwandeln. Jede Einstellung verändert die geschätzte Gasausbeute live. Im sechsköpfigen Team habe ich die Unity-Anwendung und die 3D-Modelle entwickelt."),
      image: "biogas-simulator",
      // A Windows app with no public demo: the panel opens a walkthrough video instead, and
      // screenshots replace the demo links. Not named `url`, so capture-previews.mjs skips it.
      video: "https://drive.google.com/file/d/1XJvr3XGzMu6auL3XcvDhj-LL_fNnRuxe/view?usp=sharing",
      badge: t("Windows app", "Windows-App"),
      gallery: [
        {
          image: "biogas/feedstock",
          label: t("Station 1 · Feedstock", "Station 1 · Substrat"),
          caption: t("Pick one of five feedstocks, compared by gas yield, cost and sustainability.", "Fünf Substrate zur Wahl, verglichen nach Gasausbeute, Kosten und Nachhaltigkeit."),
          alt: t("Feedstock selection table in front of the storage tank and hopper", "Tabelle zur Substratauswahl vor Lagertank und Einfülltrichter"),
        },
        {
          image: "biogas/pretreatment",
          label: t("Station 2 · Pretreatment", "Station 2 · Vorbehandlung"),
          caption: t("Add process water until the slurry is pumpable, at about 10% solids.", "Prozesswasser zugeben, bis das Substrat bei etwa 10 % Trockensubstanz pumpfähig ist."),
          alt: t("Pretreatment control panel with a water slider and slurry readings", "Bedienfeld der Vorbehandlung mit Wasserregler und Messwerten"),
        },
        {
          image: "biogas/digester-settings",
          label: t("Station 3 · Digester settings", "Station 3 · Fermenter-Einstellungen"),
          caption: t("Set temperature, pH, organic loading and retention time; the estimates update live.", "Temperatur, pH-Wert, Raumbelastung und Verweilzeit einstellen; die Schätzwerte ändern sich live."),
          alt: t("Digester settings with four sliders, process readings and estimated outputs", "Fermenter-Einstellungen mit vier Reglern, Prozesswerten und geschätzten Erträgen"),
        },
        {
          image: "biogas/digester-run",
          label: t("Station 3 · Digester run", "Station 3 · Fermenter im Betrieb"),
          caption: t("A cutaway shows the fill level, heating and mixing while a monitor tracks the gas.", "Ein Schnittmodell zeigt Füllstand, Heizung und Rührwerk, während ein Monitor das Gas verfolgt."),
          alt: t("Night view of the digester cutaway with heating coils and a live monitor", "Nachtansicht des Fermenter-Schnittmodells mit Heizschlangen und Live-Monitor"),
        },
        {
          image: "biogas/separator",
          label: "Station 5 · Separator",
          caption: t("A screw press splits the leftover digestate into solid fibre and liquid.", "Eine Schneckenpresse trennt den Gärrest in feste Fasern und Flüssigkeit."),
          alt: t("Digestate separator with a screw press and labelled solid and liquid outputs", "Gärrest-Separator mit Schneckenpresse und beschrifteten Ausgängen für Feststoff und Flüssigkeit"),
        },
        {
          image: "biogas/run-comparison",
          label: t("Results", "Ergebnisse"),
          caption: t("Every run is saved, ranked and charted, and can be exported as CSV.", "Jeder Durchlauf wird gespeichert, eingestuft und als Diagramm dargestellt; der Export erfolgt als CSV."),
          alt: t("Run comparison dashboard with yield charts, a radar chart and a ranked table", "Vergleichs-Dashboard mit Ertragsdiagrammen, Netzdiagramm und Rangliste"),
        },
      ],
    },
  ];

  const projects = [
    {
      title: t("Fairness in LLM-based learning recommendation", "Fairness bei LLM-basierten Lernempfehlungen"),
      type: "Human-Centred AI · OVGU 2026",
      result: t("10.6M events", "10,6 Mio. Events"),
      description:
        t("Retrieve-then-rerank on 10.6M OULAD clickstream events: collaborative filtering retrieves 50 candidates, LLMs rerank the top 10, benchmarked against ALS and SASRec over 5 seeds. Post-hoc reranking cut the equal-opportunity gap by 10% at a 13% recall cost.", "Retrieve-then-Rerank auf 10,6 Mio. OULAD-Clickstream-Events: Kollaboratives Filtern liefert 50 Kandidaten, LLMs sortieren die Top 10 neu, verglichen mit ALS und SASRec über 5 Seeds. Nachträgliches Reranking verringerte die Equal-Opportunity-Lücke um 10 % bei 13 % weniger Recall."),
      stack: "Python, PyTorch, Gemini, Mistral, DeepSeek, GPT-4o-mini, pytest",
      code: "https://github.com/veer-pratapsingh/HCAI-fairness-recsys",
    },
    {
      title: t("Airline satisfaction MLOps pipeline", "MLOps-Pipeline zur Fluggastzufriedenheit"),
      type: t("MLOps team project · OVGU 2026", "MLOps-Teamprojekt · OVGU 2026"),
      result: t("~130k records", "~130.000 Datensätze"),
      description:
        t("Nine-step pipeline behind a four-stage GitLab CI/CD: Feast feature store, Optuna-tuned models tracked in MLflow, a ROC-AUC gate for champion and challenger promotion, FastAPI serving with an 80/20 traffic split, Grafana monitoring.", "Pipeline mit neun Schritten hinter einer vierstufigen GitLab CI/CD: Feature Store mit Feast, mit Optuna optimierte Modelle in MLflow, ein ROC-AUC-Gate für die Freigabe von Champion und Challenger, Bereitstellung über FastAPI mit 80/20-Traffic-Split und Monitoring in Grafana."),
      stack: "Python, Feast, MLflow, Docker, FastAPI, Grafana",
      code: "https://github.com/veer-pratapsingh/airline-satisfaction-mlops",
    },
    {
      title: "Focus Guardian",
      type: t("Windows desktop app · v0.2", "Windows-Desktop-App · v0.2"),
      result: t("Local-first", "Lokal"),
      description:
        t("You choose the apps and websites a session needs, and anything else is interrupted with a full-screen reminder of what you meant to finish. Companion Chrome extension, tray mode, no account, no cloud.", "Für jede Sitzung legt man die nötigen Apps und Websites fest; alles andere wird mit einer bildschirmfüllenden Erinnerung an das eigentliche Ziel unterbrochen. Mit Chrome-Erweiterung und Tray-Modus, ohne Konto, ohne Cloud."),
      stack: t("JavaScript, Electron, Chrome extension", "JavaScript, Electron, Chrome-Erweiterung"),
      code: "https://github.com/veer-pratapsingh/focus-guardian",
    },
    {
      title: t("Sign-language detection", "Gebärdensprach-Erkennung"),
      type: t("B.Tech research · Published", "B.Tech-Forschung · Veröffentlicht"),
      result: t("99.7% accuracy", "99,7 % Genauigkeit"),
      description:
        t("Real-time sign-language and hand-gesture recognition with deep learning and OpenCV, trained and evaluated on 34,000+ images.", "Erkennung von Gebärdensprache und Handgesten in Echtzeit mit Deep Learning und OpenCV, trainiert und evaluiert mit über 34.000 Bildern."),
      stack: t("Python, OpenCV, deep learning", "Python, OpenCV, Deep Learning"),
      code: "https://github.com/veer-pratapsingh/Final-Year-Project-Sign-Language-Detection",
    },
  ];

  const experience = [
    {
      role: "Software Engineer",
      company: "Swaja Robotics",
      period: "Jul 2024 – Sep 2025",
      text: t("In India, then remote from Germany from April 2025: real-time MQTT pipelines in Python and SQL for 100+ connected devices, a home-automation platform on Raspberry Pi (Python, Electron, REST APIs, PostgreSQL), and Power BI and Tableau dashboards that improved monitoring efficiency by 30%.", "In Indien, ab April 2025 remote aus Deutschland: MQTT-Echtzeit-Pipelines in Python und SQL für 100+ vernetzte Geräte, eine Hausautomationsplattform auf Raspberry Pi (Python, Electron, REST APIs, PostgreSQL) sowie Dashboards in Power BI und Tableau, die die Monitoring-Effizienz um 30 % verbesserten."),
    },
    {
      role: "Team Lead",
      company: "talk2move",
      period: "Jul 2025 – Jul 2026",
      text: t("Part-time in Germany alongside my M.Sc.: promoted from fundraiser after three months, then led a team raising funds for Plan International, SOS-Kinderdörfer, CARE and WWF.", "In Teilzeit in Deutschland neben dem M.Sc.: nach drei Monaten vom Fundraiser zum Team Lead befördert, danach Leitung eines Teams, das Spenden für Plan International, SOS-Kinderdörfer, CARE und WWF sammelte."),
    },
    {
      role: "Technology Intern",
      company: "UMUN Tech",
      period: "Jul 2023 – Apr 2024",
      text: t("Client websites and web apps deployed on Azure, a real-time library space booking system from stakeholder interviews to launch, and a company website that contributed to a 35% increase in digital visibility across solutions for 50+ clients.", "Kundenwebsites und Web-Apps auf Azure, ein Echtzeit-Buchungssystem für Bibliotheksplätze von den Stakeholder-Interviews bis zum Start und eine Unternehmenswebsite, die zu 35 % mehr digitaler Sichtbarkeit über Lösungen für 50+ Kunden beitrug."),
    },
    {
      role: t("Intern", "Praktikant"),
      company: "IIT Kanpur",
      period: "2023",
      text: t("An interactive virtual fluid-chemistry lab with 15+ animated experiments, used remotely by 500+ students.", "Ein interaktives virtuelles Labor für Fluidchemie mit 15+ animierten Experimenten, online genutzt von 500+ Studierenden."),
    },
  ];

  const education = [
    {
      degree: "M.Sc. Data and Knowledge Engineering",
      detail: t("Otto von Guericke University Magdeburg · since 2025, expected 2028", "Otto-von-Guericke-Universität Magdeburg · seit 2025, voraussichtlich bis 2028"),
    },
    {
      degree: "B.Tech Computer Science and Engineering (AI & ML)",
      detail: "AKTU, MIET Meerut · 2020–24 · First Division with Distinction",
    },
  ];

  const beyondCode = [
    {
      role: t("Founder and President, Intellia AI & ML Society", "Gründer und Präsident, Intellia AI & ML Society"),
      detail: t("2022–24 · Built it to 60+ members; ran 5+ hackathons and 10+ hands-on trainings reaching 1,000+ students.", "2022–24 · Auf 60+ Mitglieder aufgebaut; 5+ Hackathons und 10+ Praxistrainings für über 1.000 Studierende organisiert."),
    },
    {
      role: "Cloud Computing Head, Microsoft Learn Student Ambassadors",
      detail: t("2023–24 · Trained 150+ students in Azure fundamentals through 10+ workshops.", "2023–24 · 150+ Studierende in 10+ Workshops in den Azure-Grundlagen geschult."),
    },
  ];

  const toolbox = [
    {
      label: t("AI & LLM", "KI & LLM"),
      items: "LangChain, LangGraph, FAISS, LLM APIs (OpenAI, Gemini, DeepSeek, Mistral, NVIDIA NIM), retrieve-then-rerank, prompt engineering, SASRec, NLP, computer vision",
    },
    {
      label: t("Machine learning", "Machine Learning"),
      items: t("PyTorch, scikit-learn, TensorFlow/Keras, XGBoost, LightGBM, Optuna, statistical testing", "PyTorch, scikit-learn, TensorFlow/Keras, XGBoost, LightGBM, Optuna, statistische Tests"),
    },
    { label: "MLOps", items: "MLflow, Feast, Docker, GitLab CI/CD, FastAPI, Prometheus, Grafana" },
    { label: t("Data & cloud", "Daten & Cloud"), items: "SQL, PostgreSQL, Supabase, ETL/ELT, MQTT, AWS, Azure, Power BI, Tableau" },
    {
      label: t("Languages & web", "Programmierung & Web"),
      items: "Python, TypeScript, JavaScript, C/C++, C# (Unity), React, Next.js, Node.js, Express, Electron",
    },
    {
      label: t("Certifications", "Zertifizierungen"),
      items: "AWS Certified AI Practitioner · AWS Certified Cloud Practitioner · Microsoft Power BI Data Analyst Associate (PL-300) · Azure Fundamentals (AZ-900) · Azure AI Fundamentals (AI-900) · Azure Data Fundamentals (DP-900)",
    },
    {
      label: t("Awards", "Auszeichnungen"),
      items: t("schubKI Founders’ Award, National AI Hackathon 2026 (one of two winning teams among 63) · Gold Medal in AI (Wipro TalentNext) · 1st place, Cisco ThingQbator competition", "schubKI Founders’ Award, National AI Hackathon 2026 (eines von zwei Siegerteams unter 63) · Goldmedaille in KI (Wipro TalentNext) · 1. Platz, Cisco-ThingQbator-Wettbewerb"),
    },
    { label: t("Languages", "Sprachen"), items: t("English (C1) · German (A2, improving) · Hindi (native)", "Englisch (C1) · Deutsch (A2, im Ausbau) · Hindi (Muttersprache)") },
  ];

  return { featured, projects, experience, education, beyondCode, toolbox };
}

const email = "veerrpratapsingh@gmail.com";
const github = "https://github.com/veer-pratapsingh";
const linkedin = "https://www.linkedin.com/in/veer-pratap-singh07/";
const studio = "https://sivave.vercel.app/";
const orange = "#ff5500";
const ink = "#0b0b0b";

// Every preview ships in three widths; the browser picks the sharpest one it needs.
const previewWidths = [640, 1280, 2000];

function previewSrcSet(image: string, widths = previewWidths) {
  return widths.map((width) => `/projects/${image}-${width}.webp ${width}w`).join(", ");
}

const pad = (n: number) => String(n).padStart(2, "0");

/** The whole page. Each text sits next to its German version, so the two stay in step. */
export function Portfolio({ lang }: { lang: Lang }) {
  const t: Translate = (en, de) => (lang === "de" ? de : en);
  const { featured, projects, experience, education, beyondCode, toolbox } = getContent(t);
  const cvHref = t("/Veer_Pratap_Singh_CV.pdf", "/Veer_Pratap_Singh_CV_DE.pdf");
  const contactHref = `mailto:${email}?subject=${t("Hello", "Hallo")}%20Veer`;
  const navLinks = (
    <>
      <a href="#work">{t("Work", "Projekte")}</a>
      <a href="#experience">{t("Experience", "Erfahrung")}</a>
      <a href="#about">{t("About", "Profil")}</a>
      <a href="#contact">{t("Contact", "Kontakt")}</a>
      <a href={t("/de", "/")} hrefLang={t("de", "en")} lang={t("de", "en")} aria-label={t("Deutsche Version", "English version")}>
        {t("DE", "EN")}
      </a>
    </>
  );

  return (
    <>
      <a className="skip-link" href="#work">{t("Skip to selected work", "Zu den Projekten springen")}</a>
      {/* CSS-only intro: plays once per load in about 1.6 s and never blocks clicks. */}
      <div className="loader" aria-hidden="true">
        <p className="loader-text"><Letters text={t("I build AI that ships", "Ich baue KI, die läuft")} /></p>
        <p className="loader-count" />
      </div>
      <div className="progress" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top" aria-label={t("Veer Pratap Singh, back to top", "Veer Pratap Singh, zum Seitenanfang")}>
          <span className="brand-mark" aria-hidden="true" />
          Veer Pratap Singh
        </a>
        <nav aria-label={t("Primary navigation", "Hauptnavigation")}>
          {navLinks}
        </nav>
      </header>
      {/* Outside the blended header so it stays orange over every section. */}
      <a className="cv-button" href={cvHref} download>
        {t("Download CV", "Lebenslauf")} <Arrow direction="down" />
      </a>
      <HeaderTone />
      {/* Phones hide the header links; this bar sits outside the blended header so it can be solid. */}
      <nav className="mobile-nav" aria-label={t("Primary navigation", "Hauptnavigation")}>
        {navLinks}
      </nav>

      <main>
        <section className="hero" id="top">
          <h1 className="hero-name" aria-label="Veer Pratap Singh">
            <span><Letters text="Veer Pratap" /></span>{" "}
            <span><Letters text="Singh" seed={11} /></span>
          </h1>
          <div className="hero-columns">
            <p>
              {t("AI & full-stack engineer", "KI- & Full-Stack-Entwickler")}<br />
              M.Sc. Data &amp; Knowledge Engineering, OVGU<br />
              {t("Based in Magdeburg, Germany", "Wohnhaft in Magdeburg")}
            </p>
            <p>
              <strong>{t("Winner of the schubKI Founders’ Award", "Gewinner des schubKI Founders’ Award")}</strong>{" "}
              {t(
                "at the National AI Hackathon 2026. Fifteen months as a software engineer, building IoT data pipelines for 100+ devices.",
                "beim National AI Hackathon 2026. 15 Monate als Software Engineer mit IoT-Datenpipelines für 100+ Geräte.",
              )}
            </p>
          </div>
          <div className="hero-bar">
            <a href="#work">{t("Scroll to explore", "Mehr entdecken")} <Arrow direction="down" /></a>
            <p>
              <span className="status-dot" aria-hidden="true" />
              {t("Open to Werkstudent roles · up to 20 h/week, from now", "Offen für Werkstudentenstellen · bis 20 Std./Woche, ab sofort")}
            </p>
            <p>{t("English C1 · German A2", "Englisch C1 · Deutsch A2")}</p>
          </div>
        </section>

        <section className="statement" aria-label={t("What I do", "Was ich mache")}>
          <p className="statement-label">({t("What I do", "Was ich mache")})</p>
          <p className="statement-text">
            <em>{t("I build AI that ships:", "Ich baue KI, die läuft:")}</em>{" "}
            {t(
              "LLM applications, retrieval and reranking pipelines, MLOps systems and real-time IoT data pipelines. I like owning the whole path, from raw data to a deployed, monitored service.",
              "LLM-Anwendungen, Retrieval- und Reranking-Pipelines, MLOps-Systeme und IoT-Datenpipelines in Echtzeit. Ich übernehme gern den ganzen Weg, von den Rohdaten bis zum überwachten Service im Betrieb.",
            )}
          </p>
        </section>

        <section className="work" id="work" aria-labelledby="work-title">
          <div className="label-row">
            <h2 id="work-title">({t("Selected work", "Ausgewählte Projekte")})</h2>
            <span>{pad(featured.length + projects.length)} {t("projects", "Projekte")}</span>
            <span>2023–26</span>
          </div>

          {featured.map((project, index) => (
            <article className="feature" key={project.title}>
              <a
                className={project.light ? "feature-panel is-light" : "feature-panel"}
                href={project.url ?? project.video}
                target="_blank"
                rel="noreferrer"
                aria-label={
                  project.url
                    ? t(`Open the live demo of ${project.title}`, `Live-Demo von ${project.title} öffnen`)
                    : t(`Watch the ${project.title} video`, `Video zu ${project.title} ansehen`)
                }
              >
                <img
                  src={`/projects/${project.image}-1280.webp`}
                  srcSet={previewSrcSet(project.image)}
                  sizes="100vw"
                  alt=""
                  width="1280"
                  height="800"
                  loading="lazy"
                  decoding="async"
                />
                <h3><Letters text={project.title} /></h3>
                <span className="feature-meta">
                  <span>{pad(index + 1)} / {project.type}</span>
                  <span className="sq">{project.stack}</span>
                  <span className="sq">{project.badge ?? t("Live demo", "Live-Demo")}</span>
                </span>
                {/* The award panel dissolves into the orange band below it. */}
                {project.award && <PixelTransition fill={orange} />}
              </a>

              {project.award ? (
                <div className="award">
                  <div className="award-head">
                    <p className="sq">{t("Winner", "Gewinner")}</p>
                    <p>{project.type}</p>
                    <p>{project.awardNote}</p>
                  </div>
                  <p className="award-title">{project.award}</p>
                  <dl className="award-stats">
                    {project.stats?.map((stat) => (
                      <div key={stat.label}>
                        <dt>{stat.label}</dt>
                        <dd>{stat.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="award-body">
                    <p>{project.description}</p>
                    <div className="feature-links">
                      <a className="text-link" href={project.url} target="_blank" rel="noreferrer">
                        {t("Live demo", "Live-Demo")} <Arrow />
                      </a>
                      <a className="text-link" href={project.code} target="_blank" rel="noreferrer">
                        Code <Arrow />
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="feature-body">
                  <p>{project.description}</p>
                  {project.code && (
                    <div className="feature-links">
                      <a className="text-link" href={project.url ?? project.video} target="_blank" rel="noreferrer">
                        {project.url ? t("Live demo", "Live-Demo") : t("Demo video", "Demo-Video")} <Arrow />
                      </a>
                      <a className="text-link" href={project.code} target="_blank" rel="noreferrer">
                        Code <Arrow />
                      </a>
                    </div>
                  )}
                </div>
              )}

              {project.gallery && (
                <ul className="gallery" aria-label={t(`Screenshots of the ${project.title}`, `Screenshots: ${project.title}`)}>
                  {project.gallery.map((shot) => (
                    <li key={shot.image}>
                      <figure>
                        <img
                          src={`/projects/${shot.image}-1280.webp`}
                          srcSet={previewSrcSet(shot.image, [640, 1280])}
                          sizes="(max-width: 760px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          alt={shot.alt}
                          width="1280"
                          height="720"
                          loading="lazy"
                          decoding="async"
                        />
                        <figcaption>
                          <span>{shot.label}</span>
                          {shot.caption}
                        </figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}

          <ul className="index">
            {projects.map((project, index) => {
              const content = (
                <>
                  <span className="index-number">{pad(featured.length + index + 1)}</span>
                  <div className="index-main">
                    <h3>{project.title}</h3>
                    <p className="index-description">{project.description}</p>
                    <p className="index-stack">{project.stack}</p>
                  </div>
                  <div className="index-side">
                    <p>{project.type}</p>
                    <p className="index-result">{project.result}</p>
                    <p className="index-cta">Code <Arrow /></p>
                  </div>
                </>
              );
              return (
                <li key={project.title}>
                  <a className="index-row" href={project.code} target="_blank" rel="noreferrer">
                    {content}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="work-more">
            <a className="see-more" href={t(`${studio}en`, studio)} target="_blank" rel="noreferrer">
              {t("See my studio work at Sivave", "Meine Studio-Arbeit bei Sivave")} <Arrow />
            </a>
            <p>{t("Websites, design and content for businesses in every industry, from hotels and healthcare to logistics and software.", "Websites, Design und Content für Unternehmen jeder Branche, von Hotellerie und Gesundheit bis Logistik und Software.")}</p>
          </div>
        </section>

        <section className="experience" id="experience" aria-labelledby="experience-title">
          <div className="label-row">
            <h2 id="experience-title">({t("Experience", "Berufserfahrung")})</h2>
            <span>{t("Industry", "Praxis")}</span>
            <span>2023–26</span>
          </div>
          <ul className="experience-list">
            {experience.map((job) => (
              <li key={job.company}>
                <h3>{job.role}</h3>
                <p className="experience-company">{job.company}</p>
                <p className="experience-period">{job.period}</p>
                <p className="experience-text">{job.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="about" id="about" aria-labelledby="about-title">
          <div className="label-row">
            <h2 id="about-title">({t("About", "Profil")})</h2>
            <span>{t("Profile", "Über mich")}</span>
            <span>{t("Magdeburg, Germany", "Magdeburg")}</span>
          </div>
          <div className="about-intro">
            {/* Lines drift in from alternate sides as the section scrolls into view. */}
            <p className="about-heading">
              <span>{t("From raw data", "Von Rohdaten")}</span> <span>{t("to a monitored", "zum stabilen")}</span> <span>{t("service.", "Service.")}</span>
            </p>
            <p>
              {t(
                "I spent 15 months as a software engineer at Swaja Robotics, building data pipelines for 100+ connected devices. I’m open to working-student (Werkstudent) roles in AI, data, cloud and full-stack engineering, starting now.",
                "Bei Swaja Robotics habe ich 15 Monate als Software Engineer Datenpipelines für 100+ vernetzte Geräte entwickelt. Ich suche ab sofort eine Werkstudentenstelle in den Bereichen KI, Daten, Cloud oder Full-Stack-Entwicklung. Ich spreche Englisch auf C1- und Deutsch auf A2-Niveau.",
              )}
            </p>
          </div>
          <dl className="spec">
            <div>
              <dt>{t("Education", "Ausbildung")}</dt>
              <dd>
                <ul className="spec-list">
                  {education.map((item) => (
                    <li key={item.degree}><strong>{item.degree}</strong><span>{item.detail}</span></li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt>{t("Beyond code", "Engagement")}</dt>
              <dd>
                <ul className="spec-list">
                  {beyondCode.map((item) => (
                    <li key={item.role}><strong>{item.role}</strong><span>{item.detail}</span></li>
                  ))}
                </ul>
              </dd>
            </div>
            {toolbox.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* The page dissolves into the dark contact section. */}
        <div className="pixel-strip" aria-hidden="true">
          <PixelTransition fill={ink} />
        </div>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <p className="contact-kicker">({t("Get in touch", "Kontakt aufnehmen")})</p>
          <h2 id="contact-title">{t("Let’s build", "Bauen wir")}<br />{t("something", "etwas")} <em>{t("useful.", "Nützliches.")}</em></h2>
          <a className="contact-email" href={contactHref}>
            {email} <Arrow />
          </a>
          <ul className="contact-links">
            <li>
              <a className="contact-cv" href={cvHref} download>
                {t("Download CV (PDF)", "Lebenslauf (PDF)")} <Arrow direction="down" />
              </a>
            </li>
            <li><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a></li>
            <li><a href={github} target="_blank" rel="noreferrer">GitHub <Arrow /></a></li>
          </ul>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 Veer Pratap Singh</span>
        <a href={t(`${studio}en`, studio)} target="_blank" rel="noreferrer">Sivave <Arrow /></a>
        <a href="#top">{t("Back to top", "Nach oben")} <Arrow direction="up" /></a>
      </footer>
    </>
  );
}
