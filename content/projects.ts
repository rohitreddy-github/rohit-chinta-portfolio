import { z } from 'zod';
import { projectSchema } from './schema';

// Five projects, in the order Rohit chose. Facts and numbers come from each repository's README and code.
export const projects = z.array(projectSchema).parse([
  {
    slug: 'k8s-observability',
    dir: 'k8s-observability-slo',
    code: 'PRJ-01',
    title: 'Kubernetes Observability Stack with SLO-Based Alerting on Azure AKS',
    subtitle: {
      en: 'SLO Engineering, Burn-Rate Alerting and Fault Injection',
      de: 'SLO-Engineering, Burn-Rate-Alerting und Fault Injection',
    },
    category: { en: 'Cloud DevOps', de: 'Cloud DevOps' },
    featured: true,
    repo: 'https://github.com/rohitreddy-github/Kubernetes-Observability-Stack-with-SLO-Based-Alerting-Azure-AKS',
    problem: {
      en: 'SLO-driven observability for a FastAPI and PostgreSQL service on Azure Kubernetes Service (AKS): page on how fast the error budget burns, not only on how busy a machine is.',
      de: 'SLO-basierte Observability für einen Service mit FastAPI und PostgreSQL auf Azure Kubernetes Service (AKS): Alarmiert wird danach, wie schnell das Error Budget verbraucht wird, nicht nur nach der Auslastung der Maschinen.',
    },
    built: [
      {
        en: 'Provisioned a 2-node **Azure AKS** cluster (Azure CNI Overlay), VNet and container registry with Terraform. Deployed the API and kube-prometheus-stack with Helm, using pod anti-affinity, a PodDisruptionBudget and non-root, read-only API containers.',
        de: 'Einen **Azure-AKS**-Cluster mit 2 Nodes (Azure CNI Overlay), VNet und Container Registry mit Terraform bereitgestellt. API und kube-prometheus-stack mit Helm deployt, mit Pod-Anti-Affinity, PodDisruptionBudget und API-Containern ohne Root-Rechte und mit schreibgeschütztem Dateisystem.',
      },
      {
        en: 'Instrumented rate, error and duration metrics with a histogram bucket on the 300 ms SLO boundary. Multi-window burn-rate alerts (14.4× page, 6× ticket) for **99.5% availability** and **99% of requests under 300 ms**, routed to Slack via Alertmanager; 13 alert and 12 recording rules, unit-tested with promtool.',
        de: 'Metriken für Rate, Fehler und Dauer instrumentiert, mit einem Histogramm-Bucket genau an der 300-ms-SLO-Grenze. Multi-Window-Burn-Rate-Alarme (14,4× Page, 6× Ticket) für **99,5 % Verfügbarkeit** und **99 % der Anfragen unter 300 ms**, über Alertmanager an Slack; 13 Alarmregeln und 12 Recording Rules, mit promtool getestet.',
      },
      {
        en: 'Sustained 700 requests/s in k6 load tests on two 0.5-CPU pods. Scripted fault injection on AKS measured alert latency: API outage 93\u00a0s, database outage 82\u00a0s, 50% error rate 191\u00a0s.',
        de: 'In k6-Lasttests 700 Anfragen/s auf zwei Pods mit je 0,5 CPU gehalten. Skriptgesteuerte Fault Injection auf AKS maß die Zeit bis zum Alarm: API-Ausfall 93\u00a0s, Datenbankausfall 82\u00a0s, 50 % Fehlerrate 191\u00a0s.',
      },
    ],
    numbers: [
      {
        value: '700 req/s',
        label: { en: 'at 146 ms p99 latency', de: 'bei 146 ms p99-Latenz' },
      },
      {
        value: '93 s',
        label: { en: 'to detect an API outage', de: 'bis zur Erkennung eines API-Ausfalls' },
      },
      {
        value: '5 s',
        label: { en: 'recovery after killing both pods', de: 'Erholung nach Ausfall beider Pods' },
      },
    ],
    stack: [
      'Kubernetes (AKS)',
      'Terraform (azurerm)',
      'Helm',
      'Prometheus',
      'Grafana',
      'Alertmanager',
      'FastAPI',
      'PostgreSQL',
      'k6',
      'Docker',
      'Azure',
      'Bash',
    ],
    diagram: `Azure AKS · Terraform: VNet, 2-node cluster, registry

[ container registry ]
          │  image
          ▼
[ FastAPI · 2 pods ] ──▶ [ PostgreSQL ] ◀── [ postgres-exporter ]
   ▲      │                                         │
   │      └── /metrics ──┐     ┌──── /metrics ──────┘
[ k6 traffic ]           ▼     ▼
                     [ Prometheus ] ──▶ [ Grafana ]
                  SLIs · burn-rate rules
                            │
                            ▼
                    [ Alertmanager ] ──▶ Slack: PAGE / TICKET

Helm: app chart + kube-prometheus-stack`,
    screenshots: [
      {
        src: '/img/projects/k8s-grafana-aks-errors-and-latency.webp',
        width: 1200,
        height: 2124,
        alt: {
          en: 'Grafana dashboard during fault injection: the error ratio rises to 50%, later request latency jumps above the 300 ms line, and the alert timeline shows the matching alerts firing.',
          de: 'Grafana-Dashboard während der Fault Injection: Die Fehlerrate steigt auf 50 %, später springt die Latenz über die 300-ms-Linie, und die Alarm-Zeitleiste zeigt die passenden ausgelösten Alarme.',
        },
        caption: { en: 'Grafana: fault injection', de: 'Grafana: Fault Injection' },
      },
      {
        src: '/img/projects/k8s-grafana-aks-load-tests.webp',
        width: 1200,
        height: 2124,
        alt: {
          en: 'Grafana dashboard during the load tests: as the request rate climbs, API pod CPU reaches its 0.5 limit, throttling rises and latency goes above the 300 ms line.',
          de: 'Grafana-Dashboard während der Lasttests: Mit steigender Anfragerate erreicht die CPU der API-Pods ihr Limit von 0,5, die Drosselung nimmt zu und die Latenz übersteigt die 300-ms-Linie.',
        },
        caption: { en: 'Grafana: load tests', de: 'Grafana: Lasttests' },
      },
      {
        src: '/img/projects/k8s-slack-aks-page-and-resolved.webp',
        width: 1200,
        height: 773,
        alt: {
          en: 'Slack alerts channel: Alertmanager posts a PAGE for UrlshortHighErrorRate at 1:50 PM and a RESOLVED message at 1:56 PM, each with a runbook link.',
          de: 'Slack-Kanal für Alarme: Alertmanager sendet um 13:50 Uhr eine PAGE-Meldung für UrlshortHighErrorRate und um 13:56 Uhr eine RESOLVED-Meldung, jeweils mit Runbook-Link.',
        },
        caption: { en: 'Slack: page and resolved', de: 'Slack: Page und Resolved' },
      },
    ],
  },
  {
    slug: 'surgetix',
    dir: 'surgetix',
    code: 'PRJ-02',
    title: 'SurgeTix',
    subtitle: {
      en: 'Serverless Flash-Sale Ticketing on AWS',
      de: 'Serverloser Ticketverkauf für Flash-Sales auf AWS',
    },
    category: { en: 'Cloud DevOps', de: 'Cloud DevOps' },
    featured: false,
    repo: 'https://github.com/rohitreddy-github/surgetix-aws-serverless-ticket-booking',
    problem: {
      en: 'In a flash sale, thousands of people try to buy a few hundred tickets at once. The backend must never oversell, never keep money without issuing a ticket, and never leave tickets stuck on hold.',
      de: 'Bei einem Flash-Sale wollen Tausende gleichzeitig wenige Hundert Tickets kaufen. Das Backend darf nie zu viele Tickets verkaufen, nie Geld ohne Ticket einbehalten und nie Tickets dauerhaft blockieren.',
    },
    built: [
      {
        en: 'Queue-first booking flow: API Gateway and Lambda record the request, SQS absorbs the burst, and a **Step Functions saga** reserves, charges and confirms, with void, refund and release steps when something fails.',
        de: 'Buchungsablauf mit vorgeschalteter Warteschlange: API Gateway und Lambda erfassen die Anfrage, SQS fängt die Lastspitze ab, und eine **Step-Functions-Saga** reserviert, bucht ab und bestätigt – mit Storno, Erstattung und Freigabe im Fehlerfall.',
      },
      {
        en: '**DynamoDB transactions** with conditional writes prevent overselling, idempotency keys catch repeated requests, and a sweeper releases expired holds every 5 minutes. An automated checker verifies five invariants after each load test.',
        de: '**DynamoDB-Transaktionen** mit bedingten Schreibvorgängen verhindern Überverkauf, Idempotency Keys fangen wiederholte Anfragen ab, und ein Sweeper gibt abgelaufene Reservierungen alle 5 Minuten frei. Ein automatischer Prüfer kontrolliert nach jedem Lasttest fünf Invarianten.',
      },
      {
        en: 'Whole stack defined in AWS CDK and deployed by GitHub Actions through OIDC, with no stored AWS keys. Covered by 119 unit and 11 integration tests; payments are simulated.',
        de: 'Gesamter Stack in AWS CDK definiert und per GitHub Actions über OIDC deployt, ohne gespeicherte AWS-Schlüssel. Abgedeckt durch 119 Unit- und 11 Integrationstests; Zahlungen sind simuliert.',
      },
    ],
    numbers: [
      {
        value: '500 / 500',
        label: {
          en: 'tickets sold in 10,000 requests',
          de: 'Tickets verkauft bei 10.000 Anfragen',
        },
      },
      {
        value: '1,020',
        label: { en: 'duplicate requests, all caught', de: 'doppelte Anfragen, alle erkannt' },
      },
      {
        value: '112 ms',
        label: {
          en: 'p95 latency at 5 req/s, no 5xx',
          de: 'p95-Latenz bei 5 Anfragen/s, keine 5xx',
        },
      },
    ],
    stack: [
      'TypeScript',
      'AWS CDK',
      'Lambda',
      'API Gateway',
      'SQS',
      'Step Functions',
      'DynamoDB',
      'EventBridge',
      'Cognito',
      'k6',
      'GitHub Actions',
    ],
    diagram: `[ user / k6 ] ──▶ [ API Gateway + Cognito ]
                            │
                            ▼
                  [ submitBooking Lambda ]
                            │
                            ▼
                       [ SQS + DLQ ]
                            │  EventBridge Pipe
                            ▼
              [ Step Functions: booking saga ]
        reserve ──▶ pay ──▶ confirm   (or void · refund · release)
              │                          │
              ▼                          ▼
        [ DynamoDB ]               [ EventBridge ]
              ▲                     │          │
              │                     ▼          ▼
   [ hold sweeper · 5 min ]   [ S3 tickets ] [ SES e-mail ]

AWS CDK · GitHub Actions with OIDC`,
  },
  {
    slug: 'conote',
    dir: 'conote',
    code: 'PRJ-03',
    title: 'CoNote',
    subtitle: {
      en: 'Real-Time Collaborative Study Notes',
      de: 'Gemeinsame Lernnotizen in Echtzeit',
    },
    category: { en: 'Full-Stack', de: 'Full-Stack' },
    featured: false,
    repo: 'https://github.com/rohitreddy-github/CONOTE-Collaborative-Study-Notes',
    demo: 'https://conote-six.vercel.app',
    problem: {
      en: 'Study groups want to write on the same page at the same time, keep writing when the connection drops, and never lose a line.',
      de: 'Lerngruppen wollen gleichzeitig auf derselben Seite schreiben, auch bei Verbindungsabbruch weiterarbeiten und keine Zeile verlieren.',
    },
    built: [
      {
        en: 'Own WebSocket sync server on **Yjs CRDTs** with named live cursors. Offline edits are kept in IndexedDB and merge on reconnect without conflicts.',
        de: 'Eigener WebSocket-Sync-Server auf Basis von **Yjs-CRDTs** mit namentlich gekennzeichneten Live-Cursorn. Offline-Änderungen liegen in IndexedDB und werden beim Wiederverbinden konfliktfrei zusammengeführt.',
      },
      {
        en: 'Two server instances stay in sync through Redis pub/sub. Owner, editor and viewer roles are checked on **every incoming message**, and sockets open with single-use 30-second tickets.',
        de: 'Zwei Serverinstanzen bleiben über Redis Pub/Sub synchron. Die Rollen Owner, Editor und Viewer werden bei **jeder eingehenden Nachricht** geprüft, und Sockets öffnen sich mit einmalig gültigen 30-Sekunden-Tickets.',
      },
      {
        en: 'Load testing exposed one socket write per update per connection. Batching the fan-out cut p95 latency at 50 editors on one server from 7,659 ms to 78 ms. Also has version history, comments, flashcards and full-text search.',
        de: 'Lasttests deckten einen Socket-Schreibvorgang pro Update und Verbindung auf. Gebündelter Versand senkte die p95-Latenz bei 50 Bearbeitenden auf einem Server von 7.659 ms auf 78 ms. Dazu kommen Versionsverlauf, Kommentare, Karteikarten und Volltextsuche.',
      },
    ],
    numbers: [
      {
        value: '208 ms',
        label: {
          en: 'p95 edit latency, deployed, 20 editors',
          de: 'p95-Latenz im Live-Betrieb, 20 Bearbeitende',
        },
      },
      {
        value: '50',
        label: { en: 'editors on one page, load-tested', de: 'Bearbeitende pro Seite im Lasttest' },
      },
      {
        value: '78',
        label: { en: 'unit and integration tests', de: 'Unit- und Integrationstests' },
      },
    ],
    stack: [
      'TypeScript',
      'React 18',
      'Node.js',
      'Fastify',
      'WebSockets',
      'Yjs',
      'PostgreSQL',
      'Prisma',
      'Redis',
      'Tailwind',
      'Docker',
      'GitHub Actions',
    ],
    diagram: `[ React UI ] ◀──▶ [ Y.Doc ] ◀──▶ [ IndexedDB ]  (offline)
      │                │
      │ HTTPS /api     │ WebSocket /sync (single-use ticket)
      ▼                ▼
[ REST · Fastify ] [ sync server · y-protocols ]   × 2 instances
      │                │            │
      │                │            └──▶ [ Redis pub/sub ]
      ▼                ▼
[ PostgreSQL: accounts, pages, Yjs state ]

Vercel (web) · Render (server) · Supabase (PostgreSQL, files)`,
    screenshots: [
      {
        src: '/img/projects/conote-two-editors.webp',
        width: 1200,
        height: 844,
        alt: {
          en: 'A shared CoNote page on grid paper: a second editor’s named green cursor and text selection are visible while both people type.',
          de: 'Eine gemeinsame CoNote-Seite auf kariertem Papier: Der grüne, namentlich gekennzeichnete Cursor und die Textauswahl der zweiten Person sind sichtbar, während beide schreiben.',
        },
        caption: { en: 'Two people editing live', de: 'Zwei Personen schreiben live' },
      },
    ],
  },
  {
    slug: 'researchos',
    dir: 'researchos',
    code: 'PRJ-04',
    title: 'ResearchOS',
    subtitle: {
      en: 'Cited Answers from a Library of Research Papers',
      de: 'Belegte Antworten aus einer Bibliothek von Forschungsarbeiten',
    },
    category: { en: 'RAG', de: 'RAG' },
    featured: false,
    repo: 'https://github.com/rohitreddy-github/researchos',
    demo: 'https://researchos-phi.vercel.app',
    problem: {
      en: 'Answers about research papers are only useful if they can be checked. ResearchOS turns a pile of PDFs into a library you can search, question and compare, with every citation linked to its source passage.',
      de: 'Antworten zu Forschungsarbeiten sind nur nützlich, wenn man sie prüfen kann. ResearchOS macht aus einem Stapel PDFs eine Bibliothek zum Durchsuchen, Befragen und Vergleichen; jedes Zitat führt zur Quellpassage.',
    },
    built: [
      {
        en: '**Hybrid retrieval**: BGE embeddings in Qdrant plus PostgreSQL full-text search, then a cross-encoder re-ranks the best passages. The pipeline is written from scratch, without LangChain.',
        de: '**Hybrides Retrieval**: BGE-Embeddings in Qdrant plus PostgreSQL-Volltextsuche, danach ordnet ein Cross-Encoder die besten Passagen neu. Die Pipeline ist selbst geschrieben, ohne LangChain.',
      },
      {
        en: '**Citation checks**: citations that match no retrieved passage are removed, and answers without a source are marked as unverified. Works with Gemini, OpenAI, Claude or Ollama, or with no model at all.',
        de: '**Zitatprüfung**: Zitate ohne passende gefundene Passage werden entfernt, Antworten ohne Quelle als ungeprüft markiert. Funktioniert mit Gemini, OpenAI, Claude oder Ollama – oder ganz ohne Modell.',
      },
      {
        en: 'Celery workers read PDFs, draft literature reviews and look for research gaps. Side-by-side paper comparison, a knowledge graph, and Docker Compose with Prometheus and Grafana.',
        de: 'Celery-Worker lesen PDFs, entwerfen Literaturübersichten und suchen Forschungslücken. Dazu direkter Vergleich von Arbeiten, ein Wissensgraph und Docker Compose mit Prometheus und Grafana.',
      },
    ],
    numbers: [
      {
        value: '2–6',
        label: { en: 'papers compared side by side', de: 'Arbeiten im direkten Vergleich' },
      },
      {
        value: '≥ 85%',
        label: {
          en: 'backend test coverage, enforced in CI',
          de: 'Backend-Testabdeckung, in CI erzwungen',
        },
      },
      { value: '8', label: { en: 'papers in the live demo', de: 'Arbeiten in der Live-Demo' } },
    ],
    stack: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Qdrant',
      'Celery',
      'Redis',
      'MinIO',
      'Docker',
      'Prometheus',
      'Grafana',
    ],
    diagram: `[ browser ] ──▶ [ nginx ] ──┬──▶ [ React website ]
                            └──▶ [ FastAPI ]
                                      │
        ┌──────────────┬──────────────┼───────────────┐
        ▼              ▼              ▼               ▼
  [ PostgreSQL ]   [ Qdrant ]     [ MinIO ]    [ Redis + Celery ]
   words, notes     meaning         PDFs       read · review · gaps
        │              │
        └──────┬───────┘
               ▼
     [ cross-encoder re-rank ] ──▶ [ LLM ] ──▶ citation check ──▶ answer`,
    screenshots: [
      {
        src: '/img/projects/researchos-answer.webp',
        width: 1200,
        height: 750,
        alt: {
          en: 'ResearchOS assistant: an answer with numbered citations and the supporting passage from the paper.',
          de: 'ResearchOS-Assistent: eine Antwort mit nummerierten Zitaten und der belegenden Passage aus der Arbeit.',
        },
        caption: { en: 'Answer with its source', de: 'Antwort mit Quelle' },
      },
      {
        src: '/img/projects/researchos-comparison.webp',
        width: 1200,
        height: 750,
        alt: {
          en: 'ResearchOS comparison table of three papers side by side.',
          de: 'ResearchOS-Vergleichstabelle mit drei Arbeiten nebeneinander.',
        },
        caption: { en: 'Comparing three papers', de: 'Vergleich von drei Arbeiten' },
      },
      {
        src: '/img/projects/researchos-graph.webp',
        width: 1200,
        height: 750,
        alt: {
          en: 'ResearchOS knowledge graph connecting papers, topics, methods and people.',
          de: 'ResearchOS-Wissensgraph, der Arbeiten, Themen, Methoden und Personen verbindet.',
        },
        caption: { en: 'Knowledge graph', de: 'Wissensgraph' },
      },
    ],
  },
  {
    slug: 'estimate',
    dir: 'estimate',
    code: 'PRJ-05',
    title: 'EstiMate',
    subtitle: {
      en: 'Production MLOps for Automated Property Appraisal',
      de: 'Produktives MLOps für automatisierte Immobilienbewertung',
    },
    category: { en: 'MLOps', de: 'MLOps' },
    featured: false,
    repo: 'https://github.com/rohitreddy-github/EstiMate---Production-MLOps-for-Automated-Property-Appraisal',
    problem: {
      en: 'Fast, consistent residential price estimates (INR) with confidence intervals, from 12 property attributes.',
      de: 'Schnelle, konsistente Preisschätzungen für Wohnimmobilien (INR) mit Konfidenzintervallen – auf Basis von 12 Objektmerkmalen.',
    },
    built: [
      {
        en: 'Gradient-boosting regression pipeline with a 70/15/15 split and cross-validation. Reports MAE, RMSE and R², with a 90% confidence interval from residuals.',
        de: 'Gradient-Boosting-Regressionspipeline mit 70/15/15-Aufteilung und Kreuzvalidierung. Ausgabe von MAE, RMSE und R² sowie einem 90-%-Konfidenzintervall aus den Residuen.',
      },
      {
        en: 'MLOps layer: PSI + Kolmogorov–Smirnov drift detection, a prediction monitor (p50/p95/p99 latency), a retraining evaluator (triggers when R² < 0.55), and a feature registry.',
        de: 'MLOps-Schicht: Drifterkennung mit PSI und Kolmogorov-Smirnov-Test, Vorhersage-Monitoring (Latenz p50/p95/p99), ein Retraining-Evaluator (Auslösung bei R² < 0,55) und eine Feature Registry.',
      },
      {
        en: 'FastAPI service with `/predict`, `/health` and `/monitoring/*` endpoints. Docker Compose with resource limits and horizontal scaling (`--scale app=4`). Notes for a Kubernetes HPA.',
        de: 'FastAPI-Service mit den Endpunkten `/predict`, `/health` und `/monitoring/*`. Docker Compose mit Ressourcenlimits und horizontaler Skalierung (`--scale app=4`). Hinweise für einen Kubernetes-HPA.',
      },
    ],
    numbers: [
      { value: '12', label: { en: 'property attributes', de: 'Objektmerkmale' } },
      {
        value: '90%',
        label: { en: 'confidence interval from residuals', de: 'Konfidenzintervall aus Residuen' },
      },
      { value: 'R² < 0.55', label: { en: 'retraining trigger', de: 'Retraining-Auslöser' } },
    ],
    stack: ['Python', 'scikit-learn', 'FastAPI', 'Pydantic', 'Docker', 'vanilla JS UI'],
    diagram: `[ vanilla JS UI ] ──▶ [ FastAPI ]  /predict · /health · /monitoring/*
                           │
                           ▼
             [ 12 attributes · Pydantic ]
                           │
                           ▼
      [ gradient boosting · 70/15/15 · CV ] ──▶ price (INR) + 90% CI
                           │
          ┌────────────────┼──────────────────┐
          ▼                ▼                  ▼
  [ PSI + KS drift ] [ latency p50/95/99 ] [ retrain if R² < 0.55 ]
                           │
                   [ feature registry ]

   Docker Compose · resource limits · --scale app=4`,
  },
]);
