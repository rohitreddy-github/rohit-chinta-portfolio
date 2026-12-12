import { aboutSchema } from './schema';

// §6. Inline **bold** and *italic* are rendered by <RichText>.
export const about = aboutSchema.parse({
  heroSub: {
    en: 'I build systems that make decisions under uncertainty — on tiny edge devices, in drone networks, and in production ML pipelines.',
    de: 'Ich entwickle Systeme, die unter Unsicherheit Entscheidungen treffen – auf winzigen Edge-Geräten, in Drohnennetzen und in produktiven ML-Pipelines.',
  },
  about: [
    {
      en: 'I have been curious about what computers can actually *do* for as long as I can remember — not the screen, but the machinery underneath that lets a few kilobytes of code steer a drone or read a tremor from a wrist. That curiosity is why I chose Computer Science, and why most of my time at SRM University-AP has gone into research rather than only coursework.',
      de: 'Solange ich denken kann, wollte ich wissen, was Computer eigentlich *können* – nicht der Bildschirm, sondern die Technik darunter, mit der ein paar Kilobyte Code eine Drohne steuern oder ein Zittern am Handgelenk erkennen. Diese Neugier ist der Grund, warum ich Informatik gewählt habe – und warum ich an der SRM University-AP den Großteil meiner Zeit in Forschung investiert habe, nicht nur in Lehrveranstaltungen.',
    },
    {
      en: 'Today I work on two questions: how to make learning systems **risk-aware** instead of average-case, and how to make them small enough to run **on the device** instead of the cloud. I have co-authored work on a 33 KB on-device tremor classifier, led a risk-aware UAV positioning study, and I’m building a multimodal edge-AI system for vehicle cabin comfort under a university seed grant.',
      de: 'Heute beschäftigen mich zwei Fragen: Wie lassen sich lernende Systeme **risikobewusst** statt auf den Durchschnittsfall auslegen – und wie werden sie klein genug, um **direkt auf dem Gerät** statt in der Cloud zu laufen? Ich bin Mitautor einer Arbeit über einen 33 KB großen On-Device-Klassifikator für Tremor, habe eine Studie zur risikobewussten Positionierung von UAVs geleitet und entwickle im Rahmen einer universitären Anschubfinanzierung (Seed Grant) ein multimodales Edge-AI-System zur Bewertung des Komforts im Fahrzeuginnenraum.',
    },
  ],
  whyGermany: {
    en: 'Germany’s universities combine rigorous theory with research that ends up in real hardware — exactly the bridge my work sits on. I want a master’s where distributed systems, edge AI and machine learning are taught by people who publish in them, and where I can join a research group early. I’m preparing seriously: IELTS 7.5, dMAT 281/400, and German at A2 because I intend to live there, not just study there.',
    de: 'Deutsche Universitäten verbinden strenge Theorie mit Forschung, die am Ende in echter Hardware landet – genau die Brücke, auf der meine Arbeit steht. Ich suche ein Masterstudium, in dem verteilte Systeme, Edge AI und Machine Learning von Menschen gelehrt werden, die selbst darin publizieren, und in dem ich früh einer Forschungsgruppe beitreten kann. Ich bereite mich ernsthaft vor: IELTS 7.5, dMAT 281/400 und Deutsch auf A2-Niveau – weil ich dort leben möchte, nicht nur studieren.',
  },
  photoCaption: {
    en: 'Fig. 01 — R. N. R. Chinta · B.Tech CSE, SRM University-AP',
    de: 'Abb. 01 — R. N. R. Chinta · B.Tech Informatik, SRM University-AP',
  },
  photoAlt: {
    en: 'Portrait photo of Rohit Nagendra Reddy Chinta',
    de: 'Porträtfoto von Rohit Nagendra Reddy Chinta',
  },
  hobbies: {
    en: 'Sports, reading, listening to music and travelling.',
    de: 'Sport, Lesen, Musik hören und Reisen.',
  },
});
