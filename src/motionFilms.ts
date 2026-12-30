export type MotionFilm = {
  id: string;
  projectId?: string;
  project: string;
  src: string;
  poster: string;
  orientation: "landscape" | "portrait";
  seconds: number;
  duration: string;
  sound: boolean;
  title: { en: string; ms: string };
  note: { en: string; ms: string };
  credit?: { en: string; ms: string };
};

export const motionFilms: MotionFilm[] = [
  {
    id: "socihr",
    projectId: "socihr",
    project: "SociHR",
    src: "/videos/socihr.mp4",
    poster: "/videos/posters/socihr.jpg",
    orientation: "landscape",
    seconds: 16,
    duration: "0:16",
    sound: false,
    title: { en: "Every post. Every platform.", ms: "Setiap post. Setiap platform." },
    note: {
      en: "Staff posts from five companies drift across the screen, then settle into one engagement view.",
      ms: "Post staff daripada lima syarikat bergerak di skrin, kemudian berkumpul dalam satu paparan engagement.",
    },
  },
  {
    id: "hasanah-gold",
    projectId: "hasanah-gold",
    project: "Hasanah Gold",
    src: "/videos/hasanah-gold.mp4",
    poster: "/videos/posters/hasanah-gold.jpg",
    orientation: "landscape",
    seconds: 28,
    duration: "0:28",
    sound: true,
    title: { en: "Out of the screen.", ms: "Keluar dari skrin." },
    note: {
      en: "The store’s own 3D jewellery, up close. Then a ring is picked from the real catalogue, turned by hand and asked about on WhatsApp. Narrated in Malay.",
      ms: "Barang kemas 3D kedai ini, dari dekat. Kemudian sebentuk cincin dipilih daripada katalog sebenar, diputar dan ditanya di WhatsApp.",
    },
    credit: { en: "Voice and sound effects: elevenlabs.io", ms: "Suara dan kesan bunyi: elevenlabs.io" },
  },
  {
    id: "traceoo",
    projectId: "traceoo",
    project: "Traceoo",
    src: "/videos/traceoo.mp4",
    poster: "/videos/posters/traceoo.jpg",
    orientation: "portrait",
    seconds: 25,
    duration: "0:25",
    sound: true,
    title: { en: "Log the visit.", ms: "Rekod lawatan." },
    note: {
      en: "The register, the follow-up calendar and the Word or PDF export, cut as one sequence.",
      ms: "Daftar, kalendar susulan dan eksport Word atau PDF, dipotong sebagai satu urutan.",
    },
  },
  {
    id: "fm-data",
    projectId: "fm-data",
    project: "FM Data",
    src: "/videos/fm-data.mp4",
    poster: "/videos/posters/fm-data.jpg",
    orientation: "portrait",
    seconds: 23,
    duration: "0:23",
    sound: true,
    title: { en: "Financing, in one place.", ms: "Pembiayaan, dalam satu tempat." },
    note: {
      en: "Applications, banks, approvals and reports, shown as one flow instead of scattered files.",
      ms: "Permohonan, bank, kelulusan dan laporan, ditunjukkan sebagai satu aliran dan bukan fail bertaburan.",
    },
  },
];

// The portfolio's own film. It opens the "In motion" section and has no case study.
export const portfolioFilm: MotionFilm = {
  id: "portfolio",
  project: "@syaakiirr",
  src: "/videos/portfolio.mp4",
  poster: "/videos/posters/portfolio.jpg",
  orientation: "landscape",
  seconds: 41,
  duration: "0:41",
  sound: true,
  title: { en: "Hi, got a minute?", ms: "Hai, ada masa seminit?" },
  note: {
    en: "This portfolio as a small computer: the services, the projects and a chat to finish. The film itself is in English.",
    ms: "Portfolio ini sebagai sebuah komputer kecil: servis, projek dan chat di penghujung. Filem ini dalam Bahasa Inggeris.",
  },
  credit: { en: "Sound effects: elevenlabs.io", ms: "Kesan bunyi: elevenlabs.io" },
};

export const motionFilmFor = (projectId: string) => motionFilms.find(film => film.projectId === projectId);
