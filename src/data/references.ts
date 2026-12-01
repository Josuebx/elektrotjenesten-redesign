export type Category = "Offentlig" | "Næringsbygg" | "Bolig" | "Energi" | "Industri og infrastruktur";

export type Reference = {
  slug: string;
  title: string;
  place: string;
  category: Category;
  image: string;
  gallery?: string[];
  alt: string;
  intro: string;
  delivered: string[];
  credit?: string;
  ratio?: "wide" | "tall" | "std";
};

export const references: Reference[] = [
  {
    slug: "kalbakken",
    title: "Kalbakken servicebygg",
    place: "Oslo",
    category: "Offentlig",
    image: "/images/kalbakken.webp",
    gallery: ["/images/kalbakken-inngang.webp", "/images/kalbakken-kjokken.webp", "/images/kalbakken-kunstverk.webp", "/images/kalbakken-garderobe.webp"],
    alt: "Nytt servicebygg i tre på Kalbakken i Oslo",
    intro: "Nytt servicebygg for idretten på Kalbakken. Her har vi levert komplett elektroleveranse til bygget.",
    delivered: ["Belysningsanlegg ute og inne", "Nød- og ledesystem", "Brannalarmanlegg", "Adgangskontroll og låssystem", "Datainstallasjon (EKOM)", "Fordelingstavler og komplett kraftinstallasjon"],
    credit: "Foto: Oslo kommune / Bymiljøetaten",
  },
  {
    slug: "lovenskiold",
    title: "Løvenskiolds gate 12",
    place: "Frogner, Oslo",
    category: "Bolig",
    image: "/images/lovenskiold.webp",
    alt: "Bygård i Løvenskiolds gate 12 på Frogner",
    intro: "Totalrehabilitering av bygård med 61 leiligheter på Frogner, med komplett elektroleveranse.",
    delivered: ["Brannvarslingsanlegg", "Nødlysanlegg", "EOS-system", "Callinganlegg", "Designbelysning", "Datainstallasjon (EKOM)", "Fordelingstavler og komplett kraftinstallasjon"],
    ratio: "wide",
  },
  {
    slug: "ski-stasjon",
    title: "Ski jernbanestasjon",
    place: "Ski",
    category: "Industri og infrastruktur",
    image: "/images/ski-stasjon.webp",
    alt: "Ski jernbanestasjon sett fra luften",
    intro: "Automatikkløsning for styring av energiventiler og snøsmelteanlegg på ca. 19 000 kvm.",
    delivered: ["Automatisering av energiventiler", "Snøsmelteanlegg", "Samkjøring av tekniske løsninger opp mot SD-anlegg", "Integrasjon mot flere kontrollstasjoner"],
    credit: "Foto: Bane NOR / Geir Roer",
  },
  {
    slug: "nesbru",
    title: "Nesbru videregående skole",
    place: "Asker",
    category: "Offentlig",
    image: "/images/nesbru.webp",
    alt: "Nesbru videregående skole i Asker",
    intro: "Totalrenovering av driftsbygning med komplett elektroleveranse.",
    delivered: ["Brannvarslingsanlegg med toppsystem", "KNX-styring", "Belysning", "Elkraft", "Teleinstallasjoner"],
    ratio: "wide",
  },
  {
    slug: "holtskogen",
    title: "Holtskogen serveranlegg",
    place: "To serveranlegg",
    category: "Industri og infrastruktur",
    image: "/images/holtskogen.webp",
    alt: "Serveranlegg i Holtskogen sett fra luften",
    intro: "Elektroleveranser til to serveranlegg i Holtskogen.",
    delivered: ["Jordingssystemer", "Lynvernsanlegg", "Brannalarmanlegg", "Telekom-, data- og fiberinstallasjoner"],
  },
  {
    slug: "glynitveien",
    title: "Glynitveien 33",
    place: "Ski",
    category: "Næringsbygg",
    image: "/images/glynitveien.webp",
    alt: "Illustrasjon av næringsbygget i Glynitveien 33",
    intro: "Totalrehabilitering av næringsbygg på ca. 3 500 kvm, med komplett elektroleveranse.",
    delivered: ["Brannvarslingsanlegg", "Nødlysanlegg", "Belysning", "Datainstallasjon (spredenett/EKOM)", "Adgangskontroll", "Callinganlegg", "Fordelingstavler og komplett kraftinstallasjon"],
  },
  {
    slug: "smartlager",
    title: "Smart Lager AS",
    place: "Ihlen næringsfelt, Askim",
    category: "Næringsbygg",
    image: "/images/smartlager.webp",
    alt: "Illustrasjon av lagerbygget til Smart Lager i Askim",
    intro: "Komplett elektroinstallasjon for nytt lagerbygg på over 5 000 m² på Ihlen næringsfelt.",
    delivered: ["RIE-tjenester", "Komplett elkraftinstallasjon", "Tele- og datainstallasjon", "Brannvarslingsanlegg", "Nødlysanlegg"],
  },
  {
    slug: "askim-frukt",
    title: "Askim Frukt- og Bærpresseri",
    place: "Askim",
    category: "Energi",
    image: "/images/askim-frukt.webp",
    alt: "Solcellepaneler montert på taket til Askim Frukt- og Bærpresseri",
    intro: "Montering av solcelleanlegg på taket — 716 paneler med en effekt på 397 kWp.",
    delivered: ["Solcelleanlegg med effekt på 397 kWp", "Estimert årlig produksjon ca. 301 000 kWh", "Totalt 716 solcellepaneler"],
  },
  {
    slug: "sagveien",
    title: "Sagveien 7",
    place: "Askim",
    category: "Energi",
    image: "/images/sagveien.webp",
    alt: "Parkeringsplass med elbiler ved Sagveien 7 i Askim",
    intro: "Komplett elbil-ladeanlegg levert av Elektrotjenesten som totalentreprenør.",
    delivered: ["11 stk. 22 kW ladere", "1 stk. 50 kW hurtiglader"],
  },
  {
    slug: "tannklinikker",
    title: "Tune, Skjeberg og Sarpsborg tannklinikk",
    place: "Østfold",
    category: "Offentlig",
    image: "/images/tannklinikk-sarpsborg.webp",
    gallery: ["/images/tannklinikk-skjeberg.webp", "/images/tannklinikk-tune.webp"],
    alt: "Sarpsborg tannklinikk",
    intro: "Rehabilitering av tre klinikker i samarbeid med JI Bygg AS for Viken Eiendom.",
    delivered: ["Komplett utskifting av belysning (Fagerhult AS)", "Oppgradering og tilpasning av elkraft"],
  },
  {
    slug: "containeranlegg",
    title: "Containeranlegg",
    place: "Tunnel- og gruvedrift",
    category: "Industri og infrastruktur",
    image: "/images/containeranlegg.webp",
    alt: "Tavleskap inne i et containeranlegg",
    intro: "Flere anlegg innen tunnel- og gruvedrift, levert som underentreprenør.",
    delivered: ["Frekvensstyring av motorer", "PLS-installasjoner", "Aggregatinstallasjoner", "Brannalarmanlegg", "EX-installasjoner", "Leveranser med spenninger fra 230 V og opp til 22 kV"],
    ratio: "tall",
  },
  {
    slug: "lahaugmoveien",
    title: "Lahaugmoveien 54",
    place: "Solcelleanlegg på fasade",
    category: "Energi",
    image: "/images/lahaugmoveien.webp",
    alt: "Illustrasjon av næringsbygg i Lahaugmoveien 54",
    intro: "Montering av solcelleanlegg på sørsiden av fasaden.",
    delivered: ["Solcelleanlegg på ca. 50 kWp", "Estimert årlig produksjon ca. 40 000 kWh"],
  },
  {
    slug: "hvamsvingen",
    title: "Hvamsvingen 4",
    place: "Klimastyring i næringsbygg",
    category: "Næringsbygg",
    image: "/images/hvamsvingen.webp",
    alt: "Næringsbygg i Hvamsvingen 4",
    intro: "Anlegg med 50 takvifter med regulering fra Frico, som presser ned varmen som stiger opp under taket og gir bedre temperaturstyring.",
    delivered: ["50 stk. takvifter med regulering (Frico)", "Bedre temperaturstyring i bygget"],
  },
];

export const categories: Category[] = ["Offentlig", "Næringsbygg", "Bolig", "Energi", "Industri og infrastruktur"];
