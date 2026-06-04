// Gallery data. Replace the placeholder images in /public/assets/images/
// with real photos (keep the same paths, or update them here).

export const islands = [
  { src: "/assets/images/islands/santiago.png", title: "Santiago", text: "Capital island — home to Praia" },
  { src: "/assets/images/islands/fogo.png", title: "Fogo", text: "A climb up a living volcano" },
  { src: "/assets/images/islands/santo-antao.png", title: "Santo Antão", text: "Dramatic green hiking valleys" },
  { src: "/assets/images/islands/sal.png", title: "Sal", text: "Endless white-sand beaches" },
  { src: "/assets/images/islands/boa-vista.png", title: "Boa Vista", text: "Dunes and turquoise sea" },
  { src: "/assets/images/islands/sao-vicente.png", title: "São Vicente", text: "Mindelo, the cultural capital" },
];

export const culture = [
  { src: "/assets/images/culture/morna.png", title: "Morna", text: "The music of saudade — Cesária Évora's gift to the world" },
  { src: "/assets/images/culture/dance.png", title: "Funaná", text: "Accordion-driven dance-floor energy" },
  { src: "/assets/images/culture/cachupa.png", title: "Cachupa", text: "The slow-cooked national dish" },
  { src: "/assets/images/culture/grogue.png", title: "Grogue", text: "Sugarcane spirit, the islands' toast" },
  { src: "/assets/images/culture/carnival.png", title: "Carnival", text: "Mindelo bursts into colour" },
  { src: "/assets/images/culture/beach.png", title: "Atlantic life", text: "Islands shaped by the sea" },
];

export const toMosaic = (arr) => arr.map((x) => ({ src: x.src, caption: x.title }));
