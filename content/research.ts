import { z } from 'zod';
import { researchSchema } from './schema';

// §7: three research entries. Numbers come from the paper/manuscript values listed in the spec only.
export const research = z.array(researchSchema).parse([
  {
    slug: 'ma-cvar-ts-uav',
    code: 'RES-01',
    shortTitle: 'MA-CVaR-TS',
    title: {
      en: 'Movement-Aware CVaR Thompson Sampling for Risk-Aware UAV Hover-Position Selection',
      de: 'Movement-Aware CVaR Thompson Sampling zur risikobewussten Auswahl von UAV-Schwebepositionen',
    },
    status: 'submitted',
    statusLabel: { en: 'Submitted · ICMOCE 2027', de: 'Eingereicht · ICMOCE 2027' },
    role: { en: 'First author', de: 'Erstautor' },
    people:
      'Chinta Rohit Nagendra Reddy (first author), Settipalli Rakesh, Bikki Akash · SRM University-AP',
    mentor: 'Mr. Naresh Babu Kakarla',
    summary: {
      en: 'A UAV acting as an aerial base station must choose where to hover before it knows how surrounding buildings will affect its link. We formulate hover-position selection as a **risk-sensitive multi-armed bandit**, optimising the Conditional Value-at-Risk (CVaR) of the rate, with movement energy as a second cost. **MA-CVaR-TS** extends CVaR Thompson Sampling with a sample-count stay rule and an amortised movement-energy penalty.',
      de: 'Ein UAV, das als fliegende Basisstation dient, muss seine Schwebeposition wählen, bevor bekannt ist, wie umliegende Gebäude die Funkverbindung beeinflussen. Wir formulieren die Positionswahl als **risikosensitives Multi-Armed-Bandit-Problem**, das den Conditional Value-at-Risk (CVaR) der Datenrate optimiert und die Bewegungsenergie als zweite Kostengröße berücksichtigt. **MA-CVaR-TS** erweitert CVaR Thompson Sampling um eine Verweilregel auf Basis der Stichprobenanzahl und einen amortisierten Strafterm für Bewegungsenergie.',
    },
    bullets: [
      {
        en: 'Movement energy cut by 96% versus CVaR-TS (81 kJ vs ~2,012 kJ per run) with 32× fewer moves (71 moves), while regret stays on par with CVaR-TS.',
        de: 'Bewegungsenergie um 96 % gegenüber CVaR-TS gesenkt (81 kJ statt ca. 2.012 kJ pro Lauf), mit 32× weniger Positionswechseln (71), bei vergleichbarem Regret wie CVaR-TS.',
      },
      {
        en: 'Compared with a fixed-dwell variant at similar energy, which has more than 2× the regret.',
        de: 'Verglichen mit einer Variante mit fester Verweildauer und ähnlichem Energieverbrauch, die mehr als den doppelten Regret aufweist.',
      },
      {
        en: 'Evaluated over 18 candidate positions with 50 paired runs per configuration against 6 baselines; robust across risk levels α = 0.05, 0.1 and 0.2.',
        de: 'Evaluiert über 18 Kandidatenpositionen mit 50 gepaarten Läufen pro Konfiguration gegen 6 Baselines; robust über die Risikoniveaus α = 0,05, 0,1 und 0,2.',
      },
    ],
    numbers: [
      {
        value: '96%',
        label: {
          en: 'less movement energy than CVaR-TS',
          de: 'weniger Bewegungsenergie als CVaR-TS',
        },
      },
      {
        value: '32×',
        label: { en: 'fewer moves (71 moves)', de: 'weniger Positionswechsel (71)' },
      },
      { value: '18', label: { en: 'candidate positions', de: 'Kandidatenpositionen' } },
      {
        value: '50',
        label: {
          en: 'paired runs per config · 6 baselines',
          de: 'gepaarte Läufe pro Konfiguration · 6 Baselines',
        },
      },
    ],
    tags: [
      'Multi-armed bandits',
      'CVaR',
      'Thompson Sampling',
      'UAV communications',
      'Energy efficiency',
    ],
    links: [],
    preprintOnRequest: true,
  },
  {
    slug: 'sailmcalm',
    code: 'RES-02',
    shortTitle: 'SailmCalm',
    title: {
      en: 'SailmCalm: An Edge-AI Wearable Prototype for Tremor-Related Classification and Multisensor Physiological Monitoring',
      de: 'SailmCalm: Ein Edge-AI-Wearable-Prototyp zur Klassifikation tremorbezogener Bewegungen und zum multisensorischen physiologischen Monitoring',
    },
    status: 'manuscript',
    statusLabel: { en: 'Manuscript', de: 'Manuskript' },
    role: { en: 'Co-author', de: 'Mitautor' },
    people:
      'Raushan Kumar Singh, Yashwanth Seeram, Rohit Reddy Chinta, K. Vinay Reddy, Y. Nikhil · SRM University-AP',
    summary: {
      en: 'A glove-based prototype that runs a compact 1D-CNN with full-integer quantisation on a Seeed XIAO ESP32-C3 using TensorFlow Lite for Microcontrollers. It classifies tremor-related motion from 2.56 s accelerometer windows, and streams GSR, pulse and skin-temperature telemetry over Wi-Fi (HTTP/JSON) to a Flutter Android app.',
      de: 'Ein handschuhbasierter Prototyp, der ein kompaktes 1D-CNN mit vollständiger Integer-Quantisierung auf einem Seeed XIAO ESP32-C3 mit TensorFlow Lite for Microcontrollers ausführt. Er klassifiziert tremorbezogene Bewegungen aus 2,56-s-Fenstern von Beschleunigungsdaten und überträgt GSR-, Puls- und Hauttemperaturdaten per WLAN (HTTP/JSON) an eine Flutter-App für Android.',
    },
    bullets: [
      {
        en: 'A 9,088-parameter 1D-CNN quantised to a 33.6 KB INT8 model, running on-device in ~73 ms per inference.',
        de: 'Ein 1D-CNN mit 9.088 Parametern, quantisiert zu einem 33,6 KB großen INT8-Modell, mit ca. 73 ms Inferenzzeit direkt auf dem Gerät.',
      },
      {
        en: '83.3% accuracy and 65.9% macro-F1 on held-out data, from a dataset of 24,060 windows.',
        de: '83,3 % Accuracy und 65,9 % Macro-F1 auf zurückgehaltenen Daten, bei einem Datensatz von 24.060 Fenstern.',
      },
      {
        en: 'Multisensor telemetry (GSR, pulse, skin temperature) streamed over Wi-Fi to a Flutter Android app.',
        de: 'Multisensorische Telemetrie (GSR, Puls, Hauttemperatur) wird per WLAN an eine Flutter-App für Android übertragen.',
      },
    ],
    numbers: [
      {
        value: '33.6 KB',
        label: { en: 'INT8 model · 9,088 parameters', de: 'INT8-Modell · 9.088 Parameter' },
      },
      {
        value: '83.3%',
        label: {
          en: 'accuracy · 65.9% macro-F1 (held-out)',
          de: 'Accuracy · 65,9 % Macro-F1 (Testdaten)',
        },
      },
      { value: '24,060', label: { en: 'windows in the dataset', de: 'Fenster im Datensatz' } },
      { value: '~73 ms', label: { en: 'on-device inference', de: 'Inferenz auf dem Gerät' } },
    ],
    tags: [
      'XIAO ESP32-C3',
      'MPU6050',
      'GSR',
      'HRM2511E',
      'DS18B20',
      'OLED',
      'TFLite Micro',
      'INT8',
      '1D-CNN',
      'Flutter',
    ],
    tagGroups: [
      {
        label: { en: 'Hardware', de: 'Hardware' },
        tags: ['XIAO ESP32-C3', 'MPU6050', 'GSR', 'HRM2511E', 'DS18B20', 'OLED'],
      },
      { label: { en: 'ML', de: 'ML' }, tags: ['TFLite Micro', 'INT8', '1D-CNN', 'Flutter'] },
    ],
    links: [],
    disclaimer: {
      en: 'Engineering research prototype — not a diagnostic device.',
      de: 'Technischer Forschungsprototyp – kein Diagnosegerät.',
    },
    todos: [
      'TODO(ROHIT): confirm status/venue (under review? where?)',
      'TODO(ROHIT): DOI/link once published',
    ],
  },
  {
    slug: 'vcci',
    code: 'RES-03',
    shortTitle: 'VCCI',
    title: {
      en: 'Context-Aware Multimodal Edge-AI Framework for Real-Time Vehicle Cabin Comfort Assessment (VCCI)',
      de: 'Kontextbewusstes multimodales Edge-AI-Framework zur Echtzeitbewertung des Fahrzeuginnenraum-Komforts (VCCI)',
    },
    status: 'ongoing',
    statusLabel: {
      en: 'Ongoing · University seed grant',
      de: 'Laufend · Universitärer Seed Grant',
    },
    subLabel: {
      en: 'Prototype built · Paper in preparation',
      de: 'Prototyp gebaut · Paper in Vorbereitung',
    },
    role: {
      en: 'Building the system (seed-grant project)',
      de: 'Entwicklung des Systems (Seed-Grant-Projekt)',
    },
    people: 'SRM University-AP',
    mentor: 'Dr. Raushan Kumar Singh',
    summary: {
      en: 'A low-cost system that estimates a **Vehicle Cabin Comfort Index (0–100)** by fusing thermal, acoustic, vibration, illumination and window-state signals. A context-aware acoustic module separates speech and music from vehicle, road and wind noise, so conversation isn’t scored as discomfort. The system also ranks the dominant discomfort factor.',
      de: 'Ein kostengünstiges System, das einen **Vehicle Cabin Comfort Index (0–100)** schätzt, indem es thermische, akustische, Vibrations-, Licht- und Fensterzustandssignale fusioniert. Ein kontextbewusstes Akustikmodul trennt Sprache und Musik von Fahrzeug-, Fahrbahn- und Windgeräuschen, damit Gespräche nicht als Diskomfort gewertet werden. Zusätzlich ermittelt das System den dominanten Diskomfortfaktor.',
    },
    bullets: [
      {
        en: 'Fuses five signal types (thermal, acoustic, vibration, illumination, window state) into one 0–100 comfort index.',
        de: 'Fusioniert fünf Signalarten (Temperatur, Akustik, Vibration, Beleuchtung, Fensterzustand) zu einem Komfortindex von 0–100.',
      },
      {
        en: 'Context check separates speech and music from vehicle, road and wind noise, then ranks the top discomfort factor.',
        de: 'Eine Kontextprüfung trennt Sprache und Musik von Fahrzeug-, Fahrbahn- und Windgeräuschen und ermittelt anschließend den wichtigsten Diskomfortfaktor.',
      },
      {
        en: 'Lightweight models designed for real-time on-device inference.',
        de: 'Leichtgewichtige Modelle, ausgelegt für Echtzeit-Inferenz direkt auf dem Gerät.',
      },
    ],
    numbers: [
      {
        value: '0–100',
        label: { en: 'Vehicle Cabin Comfort Index', de: 'Vehicle Cabin Comfort Index' },
      },
      { value: '5', label: { en: 'fused signal types', de: 'fusionierte Signalarten' } },
    ],
    tags: ['BME680', 'INMP441', 'MPU6050', 'BH1750', 'Reed/Hall window sensor', 'XIAO-class MCU'],
    tagGroups: [
      {
        label: { en: 'Sensors', de: 'Sensorik' },
        tags: [
          'BME680',
          'INMP441',
          'MPU6050',
          'BH1750',
          'Reed/Hall window sensor',
          'XIAO-class MCU',
        ],
      },
    ],
    links: [],
    plannedOutputs: [
      { label: { en: 'Prototype', de: 'Prototyp' }, done: true },
      { label: { en: 'Research dataset', de: 'Forschungsdatensatz' }, done: false },
      { label: { en: 'Publication', de: 'Publikation' }, done: false },
    ],
    todos: [
      'TODO(ROHIT): confirm final MCU. The proposal says XIAO ESP32-C3, the CV says XIAO nRF52840 Sense.',
    ],
  },
]);

/** §7 R3 pipeline graphic (terminal commands stay English in both locales). */
export const vcciPipeline = [
  'sense',
  'preprocess',
  'features',
  'context check',
  'fuse',
  'VCCI + top factor',
];
