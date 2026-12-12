import { z } from 'zod';
import { projectSchema } from './schema';

// §8: three projects (InsightBoard removed on request). Diagrams only show components named in the spec.
export const projects = z.array(projectSchema).parse([
  {
    slug: 'sentinel',
    dir: 'sentinel',
    code: 'PRJ-01',
    title: 'Sentinel',
    subtitle: {
      en: 'Production ML for Systematic Trading and Model Compliance',
      de: 'Produktives ML für systematischen Handel und Modell-Compliance',
    },
    featured: true,
    repo: 'https://github.com/rohitreddy-github/Sentinel-Production-ML-for-Systematic-Trading-Model-Compliance',
    problem: {
      en: 'Daily directional signals for a 7-ETF universe (QQQ, SPY, GLD, TLT, IWM, XLE, XLF), with explainability and governance fit for a regulated desk.',
      de: 'Tägliche Richtungssignale für ein Universum aus 7 ETFs (QQQ, SPY, GLD, TLT, IWM, XLE, XLF) – mit Erklärbarkeit und Governance, die den Anforderungen eines regulierten Handelstischs genügen.',
    },
    built: [
      {
        en: 'An end-to-end machine-learning system that predicts daily market direction for seven ETFs, trained with **5-fold walk-forward cross-validation** and per-fold scaling so no future data leaks into training.',
        de: 'Ein durchgängiges Machine-Learning-System, das die tägliche Marktrichtung von sieben ETFs vorhersagt – trainiert mit **5-facher Walk-Forward-Kreuzvalidierung** und Skalierung pro Fold, damit keine Zukunftsdaten ins Training gelangen.',
      },
      {
        en: 'SHAP explanation attached to every prediction, JSON-lines audit log, and a champion/challenger model registry.',
        de: 'SHAP-Erklärung zu jeder Vorhersage, Audit-Log im JSON-Lines-Format und eine Model Registry nach dem Champion/Challenger-Prinzip.',
      },
      {
        en: 'PSI drift detection, data-quality gates, and VaR/CVaR/drawdown risk metrics. FastAPI `/predict` with a <200 ms p99 target. Docker Compose services plus a 5-tab Streamlit monitoring dashboard.',
        de: 'PSI-Drifterkennung, Data-Quality-Gates sowie Risikokennzahlen (VaR, CVaR, Drawdown). FastAPI-Endpunkt `/predict` mit einem p99-Ziel unter 200 ms. Docker-Compose-Services und ein Streamlit-Monitoring-Dashboard mit 5 Tabs.',
      },
    ],
    numbers: [
      { value: '7', label: { en: 'ETFs in the universe', de: 'ETFs im Universum' } },
      { value: '<200 ms', label: { en: 'p99 latency target', de: 'p99-Latenzziel' } },
    ],
    stack: ['Python', 'XGBoost', 'SHAP', 'FastAPI', 'Streamlit', 'Docker', 'C++'],
    diagram: `[ 7 ETFs: QQQ SPY GLD TLT IWM XLE XLF ]
          │
          ▼
[ data-quality gates ] ──▶ [ features · per-fold scaling ]
                                     │
                                     ▼
              [ XGBoost · 5-fold walk-forward CV ]
                                     │
                                     ▼
          [ model registry: champion / challenger ]
                                     │
   client ──▶ [ FastAPI /predict ] ──┼──▶ prediction + SHAP
                                     ├──▶ JSON-lines audit log
                                     └──▶ PSI drift · VaR / CVaR / drawdown
                                                   │
                                                   ▼
                                  [ Streamlit dashboard · 5 tabs ]
   (all services: Docker Compose)`,
  },
  {
    slug: 'estimate',
    dir: 'estimate',
    code: 'PRJ-02',
    title: 'EstiMate',
    subtitle: {
      en: 'Production MLOps for Automated Property Appraisal',
      de: 'Produktives MLOps für automatisierte Immobilienbewertung',
    },
    featured: true,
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
  {
    slug: 'event-approval',
    dir: 'event-approval-system',
    code: 'PRJ-03',
    title: 'Enterprise Event Orchestration and Approval System',
    subtitle: { en: 'Team project', de: 'Teamprojekt' },
    featured: false,
    team: true,
    repo: 'https://github.com/akashakee/event-approval-system',
    repoLabel: { en: 'team repo ↗', de: 'Team-Repo ↗' },
    problem: {
      en: 'Student event proposals with budgets need a traceable faculty approval workflow.',
      de: 'Studentische Veranstaltungsanträge mit Budget brauchen einen nachvollziehbaren Genehmigungsprozess durch Lehrende.',
    },
    built: [
      {
        en: 'FastAPI + React 18 monorepo with JWT stateless auth and role-based access (Student / Faculty).',
        de: 'Monorepo mit FastAPI und React 18, zustandsloser JWT-Authentifizierung und rollenbasiertem Zugriff (Student / Lehrende).',
      },
      {
        en: 'PostgreSQL + SQLAlchemy + Alembic migrations, server-side budget calculations and a Tailwind UI.',
        de: 'PostgreSQL mit SQLAlchemy und Alembic-Migrationen, serverseitige Budgetberechnung und eine Tailwind-Oberfläche.',
      },
      {
        en: 'Docker + GitHub Actions CI with Pytest and security checks. Designed for 1,000+ concurrent users (a design target, not a measured load test).',
        de: 'Docker und GitHub-Actions-CI mit Pytest und Sicherheitsprüfungen. Ausgelegt für mehr als 1.000 gleichzeitige Nutzer (Designziel, kein gemessener Lasttest).',
      },
    ],
    numbers: [
      {
        value: '1,000+',
        label: { en: 'concurrent users (designed for)', de: 'gleichzeitige Nutzer (Designziel)' },
      },
      { value: '2', label: { en: 'roles: Student / Faculty', de: 'Rollen: Student / Lehrende' } },
    ],
    stack: [
      'FastAPI',
      'React 18',
      'PostgreSQL',
      'SQLAlchemy',
      'Alembic',
      'Docker',
      'GitHub Actions',
      'Tailwind',
    ],
    diagram: `[ React 18 + Tailwind ]
          │  JWT (stateless)
          ▼
[ FastAPI ] ── roles: Student / Faculty
          │  server-side budget calculation
          ▼
[ SQLAlchemy ] ──▶ [ PostgreSQL ]  (Alembic migrations)

CI: GitHub Actions ──▶ Pytest + security checks ──▶ Docker`,
  },
]);
