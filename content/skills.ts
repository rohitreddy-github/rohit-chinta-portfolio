import { z } from 'zod';
import { inventoryGroupSchema } from './schema';

// §9.2: levels only where the CV states one (Advanced = 4, Intermediate = 3, Basic = 2).
export const inventory = z.array(inventoryGroupSchema).parse([
  {
    slot: 'WEAPON',
    label: { en: 'Languages', de: 'Sprachen' },
    items: [
      { name: 'Python', level: 4 },
      { name: 'JavaScript', level: 4, aliases: ['vanilla JS UI', 'React 18'] },
      { name: 'SQL', level: 4, aliases: ['PostgreSQL'] },
      { name: 'Java', level: 3 },
      { name: 'C++', level: 3 },
      { name: 'C', level: 2 },
    ],
  },
  {
    slot: 'TOOL',
    label: { en: 'Development', de: 'Entwicklung' },
    items: [
      { name: 'React', aliases: ['React 18'] },
      { name: 'Node.js' },
      { name: 'FastAPI' },
      { name: 'Flask' },
      { name: 'REST APIs' },
      { name: 'HTML/CSS' },
      { name: 'Tailwind' },
    ],
  },
  {
    slot: 'ARMOR',
    label: { en: 'Infra / DevOps', de: 'Infrastruktur / DevOps' },
    items: [
      { name: 'Docker', level: 3 },
      { name: 'Kubernetes', level: 3, aliases: ['Kubernetes (AKS)'] },
      { name: 'Helm' },
      { name: 'Terraform', aliases: ['Terraform (azurerm)'] },
      { name: 'Prometheus' },
      { name: 'Grafana' },
      { name: 'Microsoft Azure', aliases: ['Azure'] },
      { name: 'AWS', level: 2, aliases: ['AWS CDK'] },
      { name: 'GitHub Actions' },
      { name: 'Git' },
      { name: 'Salesforce (Apex, LWC)' },
    ],
  },
  {
    slot: 'POTION',
    label: { en: 'Data / ML', de: 'Daten / ML' },
    items: [
      { name: 'Pandas' },
      { name: 'scikit-learn' },
      { name: 'TensorFlow / TFLite Micro', aliases: ['TFLite Micro'] },
      { name: 'XGBoost' },
      { name: 'SHAP' },
      { name: 'PostgreSQL' },
      { name: 'MongoDB' },
      { name: 'Streamlit' },
    ],
  },
  {
    slot: 'RUNE',
    label: { en: 'Research', de: 'Forschung' },
    items: [
      { name: 'Multi-armed bandits' },
      { name: 'CVaR / risk-aware learning', aliases: ['CVaR'] },
      { name: 'Edge AI / TinyML', aliases: ['TFLite Micro', 'INT8'] },
      { name: 'Sensor fusion' },
      { name: 'Embedded (ESP32 / XIAO)', aliases: ['XIAO ESP32-C3', 'XIAO-class MCU'] },
    ],
  },
]);
