export const contact = {
  phone: "+47 69 01 25 50",
  phoneHref: "tel:+4769012550",
  email: "post@elektrotjenesten.no",
  address: "Gramveien 31, 1832 Askim",
  mapHref: "https://maps.google.com/?q=Elektrotjenesten+Gramveien+31+1832+Askim",
  facebook: "https://www.facebook.com/elektrotjenesten",
};

/** Main menu — same options as elektrotjenesten.no.
 *  Only Næring and Referanser are built in this prototype; the rest are intentionally unlinked. */
export type NavItem = { label: string; href?: string; children?: NavItem[]; desc?: string };
export const nav: NavItem[] = [
  {
    label: "Tjenester",
    children: [
      { label: "Næring", href: "/naering", desc: "Totalteknisk entreprenør for næringsbygg, industri og offentlige anbud." },
      { label: "Privat", desc: "Service, smarthus, alarm og elbillader til din bolig." },
      { label: "Utleie av utstyr", desc: "Lifter, byggestrøm og anleggsbrakker til byggeplassen." },
    ],
  },
  { label: "Referanser", href: "/referanser" },
  { label: "Konsernet" },
  {
    label: "Om oss",
    children: [
      { label: "Om Elektrotjenesten AS", desc: "Menneskene, verdiene og historien bak oss." },
      { label: "Ledige stillinger", desc: "Serviceteknikere, anleggsledere, montører og prosjekteiere." },
    ],
  },
  { label: "Kontakt oss" },
];

export const services = [
  {
    id: "elektro",
    title: "Elektro",
    text: "Elkraft, fordelingstavler, belysning og elbil-ladeanlegg — for nybygg og rehabilitering.",
    tags: ["Elkraft", "Belysning", "Elbillading"],
  },
  {
    id: "tele",
    title: "Tele og data",
    text: "Datainstallasjon, spredenett og callinganlegg. Vi har EKOM-autorisasjon.",
    tags: ["EKOM", "Spredenett", "Calling"],
  },
  {
    id: "fiber",
    title: "Fiber",
    text: "Telekom- og fiberinstallasjoner for næringsbygg, boligprosjekter og serveranlegg.",
    tags: ["Fiber", "Telekom", "Serveranlegg"],
  },
  {
    id: "service",
    title: "Service",
    text: "Egen serviceavdeling for store og små oppdrag, med serviceavtaler og internkontroll.",
    tags: ["Serviceavtaler", "Internkontroll", "Termografering"],
  },
  {
    id: "automasjon",
    title: "Automasjon",
    text: "KNX, styringssystemer og samkjøring mot SD-anlegg, ventilasjon og VVS.",
    tags: ["KNX", "SD-anlegg", "Smarthus"],
  },
  {
    id: "brann",
    title: "Brann og sikkerhet",
    text: "Brannalarm, nødlys, innbrudd, adgangskontroll og ITV — sentralgodkjent.",
    tags: ["Brannalarm", "Nødlys", "Adgangskontroll"],
  },
];
