import { useEffect, useRef, useState } from "react";

type Language = "en" | "ms";
type Pair = { en: string; ms: string };
const word = (en: string, ms: string): Pair => ({ en, ms });
const copy = {
  work: word("Selected work", "Projek pilihan"),
  about: word("About me", "Tentang saya"),
  services: word("What I build", "Apa yang saya bina"),
  contact: word("Let’s talk", "Jom berbincang"),
  role: word("Website developer", "Pembangun website"),
  intro: word(
    "I build websites and systems for the people who use them.",
    "Saya bina website dan sistem untuk orang yang menggunakannya.",
  ),
  heroSmall: word(
    "From a first idea to a working system. Built with curiosity, shaped by real use.",
    "Daripada idea awal kepada sistem yang berfungsi. Dibina dengan rasa ingin tahu, diperhalusi melalui penggunaan sebenar.",
  ),
  current: word("Currently", "Sekarang"),
  viewWork: word("Explore my work", "Lihat hasil kerja"),
  profile: word("Meet the developer", "Kenali pembangunnya"),
  photo: word(
    "Temporary portrait · Kimi reference",
    "Gambar sementara · Rujukan Kimi",
  ),
  made: word("Built independently", "Dibina sendiri"),
  systems: word("Business systems", "Sistem perniagaan"),
  workTitle: word("REAL WORK.\nREAL PURPOSE.", "HASIL KERJA.\nTUJUAN SEBENAR."),
  workIntro: word(
    "Three systems built from the ground up during my internship at Nafza Bakti Enterprise. Each solves a different part of the company’s day-to-day work.",
    "Tiga sistem yang saya bina dari awal semasa intern di Nafza Bakti Enterprise. Setiap satu membantu urusan harian syarikat yang berbeza.",
  ),
  details: word("Project details", "Butiran projek"),
  visit: word("Visit website", "Buka website"),
  stack: word("Built with", "Dibina dengan"),
  ownership: word("Design & development", "Reka bentuk & pembangunan"),
  ownershipValue: word(
    "Entire system, independently",
    "Keseluruhan sistem, sendiri",
  ),
  aboutTitle: word(
    "ALWAYS CURIOUS.\nALWAYS BUILDING.",
    "SENTIASA BELAJAR.\nTERUS MEMBINA.",
  ),
  bio: word(
    "I’m Muhammad Syakir Bin Muhammad Ridzuan, a Diploma in Information Technology student at Politeknik Kuala Terengganu.",
    "Saya Muhammad Syakir Bin Muhammad Ridzuan, pelajar Diploma in Information Technology di Politeknik Kuala Terengganu.",
  ),
  bio2: word(
    "Right now, I’m an IT Intern at Nafza Bakti Enterprise. As the only person building systems here, I take a project from its first screen through to a working website.",
    "Sekarang saya IT Intern di Nafza Bakti Enterprise. Sebagai satu-satunya orang yang membina sistem di sini, saya uruskan projek daripada paparan pertama hingga menjadi website yang berfungsi.",
  ),
  bio3: word(
    "I like exploring how things work. Open-source projects, new tools and the developer community keep me learning, testing and adapting as technology changes.",
    "Saya suka meneroka cara sesuatu berfungsi. Projek open-source, tools baharu dan komuniti developer mendorong saya untuk terus belajar, mencuba dan menyesuaikan diri dengan perubahan teknologi.",
  ),
  education: word("Education", "Pendidikan"),
  toolkit: word("In my toolkit", "Tools yang saya gunakan"),
  serviceTitle: word("WHAT CAN\nWE BUILD?", "APA YANG BOLEH\nKITA BINA?"),
  serviceIntro: word(
    "A place for your business online, or a system that helps your team get things done.",
    "Ruang untuk bisnes anda di internet, atau sistem yang membantu pasukan anda menyiapkan kerja.",
  ),
  discuss: word("Discuss your project", "Bincang projek anda"),
  contactTitle: word("GOT SOMETHING\nIN MIND?", "ADA IDEA\nDALAM FIKIRAN?"),
  contactBody: word(
    "Tell me what you’re working on. Let’s figure out what we can build together.",
    "Ceritakan apa yang anda sedang usahakan. Jom fikirkan apa yang boleh kita bina bersama.",
  ),
  whatsapp: word("Talk on WhatsApp", "Bincang di WhatsApp"),
  back: word("Back to top", "Kembali ke atas"),
  preview: word("Entry-page preview", "Pratonton halaman masuk"),
  imageError: word(
    "Preview unavailable. You can still read the project details or visit its website.",
    "Pratonton tidak tersedia. Anda masih boleh baca butiran projek atau buka websitenya.",
  ),
  loading: word("Loading preview…", "Memuatkan pratonton…"),
};

const projects = [
  {
    id: "socihr",
    name: "SociHR",
    category: word("Staff engagement system", "Sistem engagement staff"),
    url: "https://socihr.onrender.com",
    stack: ["React", "ASP.NET", "Supabase"],
    description: word(
      "A clearer view of staff participation across five companies.",
      "Gambaran penyertaan staff yang lebih jelas merentas lima syarikat.",
    ),
    body: word(
      "HR records staff likes, comments and shares on Facebook, Instagram and TikTok. SociHR brings those records into a dashboard to review participation across companies and departments.",
      "HR merekod like, komen dan perkongsian staff di Facebook, Instagram dan TikTok. SociHR mengumpulkan rekod ini dalam dashboard untuk menyemak penyertaan mengikut syarikat dan jabatan.",
    ),
    features: [
      word("Engagement dashboard", "Dashboard engagement"),
      word("Company & department records", "Rekod syarikat & jabatan"),
      word("Staff participation reports", "Laporan penyertaan staff"),
    ],
  },
  {
    id: "traceoo",
    name: "Traceoo",
    category: word(
      "Application & follow-up system",
      "Sistem permohonan & susulan",
    ),
    url: "https://traceoo.vercel.app",
    stack: ["Next.js", "Cloudinary", "Gemini API"],
    description: word(
      "Keep every application and its next step in view.",
      "Pantau setiap permohonan dan tindakan seterusnya.",
    ),
    body: word(
      "A dashboard for facilities, personal loans and Land MD records. Follow-up chronology keeps each case’s history together, with assigned officers and an AI assistant for analysis.",
      "Dashboard untuk rekod facilities, personal loan dan Land MD. Kronologi susulan menyimpan sejarah setiap kes, bersama pegawai yang terlibat dan AI assistant untuk analisis.",
    ),
    features: [
      word(
        "Dashboard & AI-assisted analysis",
        "Dashboard & analisis berbantukan AI",
      ),
      word("Follow-up chronology & officers", "Kronologi susulan & pegawai"),
      word("Word & PDF exports", "Eksport Word & PDF"),
    ],
  },
  {
    id: "facility",
    name: "Facility Database",
    category: word("Bank facility management", "Pengurusan bank facility"),
    url: "https://facilitydatabase.netlify.app",
    stack: ["Vanilla JavaScript", "SPA"],
    description: word(
      "Company bank applications, organised in one system.",
      "Permohonan bank syarikat, tersusun dalam satu sistem.",
    ),
    body: word(
      "A dedicated system for recording company applications involving banks. The dashboard supports application tracking, HOD review and the officers responsible for each application.",
      "Sistem khusus untuk merekod permohonan syarikat yang melibatkan bank. Dashboard menyokong pemantauan permohonan, semakan HOD dan pegawai yang bertanggungjawab bagi setiap permohonan.",
    ),
    features: [
      word("Bank facility dashboard", "Dashboard bank facility"),
      word("HOD review", "Semakan HOD"),
      word("Application & officer records", "Rekod permohonan & pegawai"),
    ],
  },
];
const services = [
  {
    title: word("Websites", "Website"),
    text: word(
      "A home for your business, your work and your story.",
      "Tempat untuk memperkenalkan bisnes, hasil kerja dan cerita anda.",
    ),
  },
  {
    title: word("Landing pages", "Landing page"),
    text: word(
      "A focused page to introduce your offer and help people take the next step.",
      "Halaman khusus untuk memperkenalkan tawaran anda dan membantu pelawat mengambil langkah seterusnya.",
    ),
  },
  {
    title: word("Content management", "Pengurusan kandungan"),
    text: word(
      "A CMS for keeping your website’s content organised and up to date.",
      "CMS untuk memastikan kandungan website anda tersusun dan dikemas kini.",
    ),
  },
  {
    title: word("Custom systems", "Sistem khas"),
    text: word(
      "Staff engagement, attendance, stock records and the workflows your team needs.",
      "Engagement staff, kehadiran, rekod stok dan aliran kerja yang diperlukan pasukan anda.",
    ),
  },
];
const whatsapp = "https://wa.me/60165057883";

function Contours({ dark = false }: { dark?: boolean }) {
  return (
    <svg
      className={`contours ${dark ? "contours-dark" : ""}`}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {Array.from({ length: 23 }, (_, i) => (
        <path
          key={i}
          d={`M ${-300 + i * 26} -100 C ${850 - i * 22} ${60 + i * 6}, ${-150 + i * 27} ${300 + i * 6}, ${720 + i * 16} ${390 + i * 17} S ${1400 + i * 18} ${700 + i * 13}, ${1100 + i * 28} 1100`}
        />
      ))}
    </svg>
  );
}

function ImagePreview({
  id,
  name,
  lang,
}: {
  id: string;
  name: string;
  lang: Language;
}) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading",
  );
  return (
    <div className="preview-image">
      {status !== "loaded" && (
        <div className="image-status" role="status">
          <span>{name}</span>
          <p>{copy[status === "error" ? "imageError" : "loading"][lang]}</p>
        </div>
      )}
      <img
        src={`/images/${id}.png`}
        alt={`${name} · ${copy.preview[lang]}`}
        loading="lazy"
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        style={{ opacity: status === "loaded" ? 1 : 0 }}
      />
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      return localStorage.getItem("portfolio-language") === "ms" ? "ms" : "en";
    } catch {
      return "en";
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const [portraitError, setPortraitError] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const t = (value: Pair) => value[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === "en"
        ? "@syaakiirr | Website Developer"
        : "@syaakiirr | Pembangun Website";
    try {
      localStorage.setItem("portfolio-language", lang);
    } catch {
      /* Storage is optional in private browsing. */
    }
  }, [lang]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let pointerX = 0,
      pointerY = 0,
      currentX = 0,
      currentY = 0;
    const hero = heroRef.current;
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointerX = (event.clientX / innerWidth - 0.5) * 18;
      pointerY = (event.clientY / innerHeight - 0.5) * 9;
      schedule();
    };
    const reset = () => {
      pointerX = pointerY = 0;
      schedule();
    };
    const render = () => {
      frame = 0;
      const reduced = media.matches;
      currentX += (pointerX - currentX) * 0.08;
      currentY += (pointerY - currentY) * 0.08;
      if (portraitRef.current)
        portraitRef.current.style.transform = reduced
          ? ""
          : `translate3d(${currentX}px, ${currentY}px, 0)`;
      if (hero) {
        const progress = Math.min(
          1,
          Math.max(0, window.scrollY / hero.offsetHeight),
        );
        hero.style.setProperty(
          "--recede",
          reduced ? "1" : String(1 - progress * 0.07),
        );
        hero.style.setProperty(
          "--shade",
          reduced ? "0" : String(progress * 0.38),
        );
      }
      document.documentElement.style.setProperty(
        "--scroll-progress",
        String(
          scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight),
        ),
      );
      if (
        !reduced &&
        (Math.abs(pointerX - currentX) > 0.02 ||
          Math.abs(pointerY - currentY) > 0.02)
      )
        frame = requestAnimationFrame(render);
    };
    function schedule() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    hero?.addEventListener("pointermove", move);
    hero?.addEventListener("pointerleave", reset);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    media.addEventListener("change", schedule);
    schedule();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach((el) => observer.observe(el));
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      hero?.removeEventListener("pointermove", move);
      hero?.removeEventListener("pointerleave", reset);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#work">
        {lang === "en" ? "Skip to selected work" : "Terus ke projek pilihan"}
      </a>
      <div className="reading-progress" aria-hidden="true" />
      <main>
        <section
          id="top"
          className="hero"
          ref={heroRef}
          aria-label={t(copy.role)}
        >
          <div className="hero-sheet">
            <Contours />
            <header className="header">
              <a href="#top" className="wordmark" aria-label="@syaakiirr home">
                syaakiirr<span className="wordmark-dot">.</span>
              </a>
              <nav
                className={`navigation ${menuOpen ? "is-open" : ""}`}
                aria-label={
                  lang === "en" ? "Main navigation" : "Navigasi utama"
                }
                id="main-navigation"
              >
                <a href="#work" onClick={() => setMenuOpen(false)}>
                  {t(copy.work)}
                  <span>01</span>
                </a>
                <a href="#about" onClick={() => setMenuOpen(false)}>
                  {t(copy.about)}
                  <span>02</span>
                </a>
                <a href="#contact" onClick={() => setMenuOpen(false)}>
                  {t(copy.contact)}
                  <span>03</span>
                </a>
              </nav>
              <div className="header-actions">
                <div
                  className="language-switch"
                  role="group"
                  aria-label="Language / Bahasa"
                >
                  <button
                    onClick={() => setLang("en")}
                    aria-pressed={lang === "en"}
                    lang="en"
                  >
                    EN
                  </button>
                  <span>/</span>
                  <button
                    onClick={() => setLang("ms")}
                    aria-pressed={lang === "ms"}
                    lang="ms"
                  >
                    BM
                  </button>
                </div>
                <button
                  className="menu-toggle"
                  ref={menuToggleRef}
                  aria-label={
                    lang === "en"
                      ? "Toggle navigation"
                      : "Buka atau tutup navigasi"
                  }
                  aria-expanded={menuOpen}
                  aria-controls="main-navigation"
                  onClick={() => setMenuOpen(!menuOpen)}
                >
                  {menuOpen ? "−" : "+"}
                </button>
              </div>
            </header>

            <div className="hero-heading">
              <div className="eyebrow">
                <span className="cross">+</span> {t(copy.role)}{" "}
                <span className="edition">PORTFOLIO / 01</span>
              </div>
              <h1>
                <span>@</span>SYAAKIIRR
              </h1>
            </div>

            <div className="hero-left">
              <div className="identity-line">
                <span className="mini-symbol" aria-hidden="true">
                  [ S ]
                </span>
                <p>
                  MUHAMMAD SYAKIR
                  <br />
                  BIN MUHAMMAD RIDZUAN
                </p>
              </div>
              <p className="hero-intro">{t(copy.intro)}</p>
              <a className="text-link" href="#work">
                {t(copy.viewWork)} <span aria-hidden="true">↓</span>
              </a>
            </div>

            <div className="hero-portrait" ref={portraitRef}>
              {!portraitError ? (
                <img
                  src="/images/portrait-reference.webp"
                  alt={
                    lang === "en"
                      ? "Temporary reference portrait of Kimi Antonelli. To be replaced with Syakir’s photo."
                      : "Potret rujukan sementara Kimi Antonelli. Akan diganti dengan gambar Syakir."
                  }
                  fetchPriority="high"
                  onError={() => setPortraitError(true)}
                />
              ) : (
                <div className="portrait-fallback">
                  [ S ]
                  <small>
                    {lang === "en"
                      ? "Portrait unavailable"
                      : "Potret tidak tersedia"}
                  </small>
                </div>
              )}
            </div>
            <div className="hero-right">
              <a className="profile-panel bracket" href="#about">
                <span className="eyebrow">{t(copy.current)}</span>
                <span className="profile-title">IT INTERN</span>
                <span className="company">
                  NAFZA BAKTI
                  <br />
                  ENTERPRISE
                </span>
                <span className="panel-link">
                  {t(copy.profile)} <span aria-hidden="true">↘</span>
                </span>
              </a>
              <div className="hero-stat bracket">
                <strong>03</strong>
                <span>
                  {t(copy.systems)}
                  <br />
                  {t(copy.made)}
                </span>
              </div>
            </div>
            <div className="portrait-caption">{t(copy.photo)}</div>
            <div className="hero-bottom">
              <span>
                REACT / TYPESCRIPT /{" "}
                {lang === "en" ? "WEB SYSTEMS" : "SISTEM WEB"}
              </span>
              <a href="#work">
                {lang === "en" ? "SCROLL TO EXPLORE" : "SKROL UNTUK LIHAT"}{" "}
                <span aria-hidden="true">↓</span>
              </a>
              <span className="hero-bottom-end">
                {lang === "en"
                  ? "DESIGNED TO KEEP MOVING."
                  : "DIBINA UNTUK TERUS MAJU."}
              </span>
            </div>
          </div>
        </section>

        <section
          className="work section-dark"
          id="work"
          aria-labelledby="work-heading"
        >
          <div className="chequer-seam" aria-hidden="true" />
          <div className="section-kicker">
            <span>01 / {t(copy.work)}</span>
            <span>
              {lang === "en"
                ? "INDEPENDENT DEVELOPMENT"
                : "PEMBANGUNAN SENDIRI"}
            </span>
          </div>
          <div className="work-heading" data-reveal>
            <h2 id="work-heading">{t(copy.workTitle)}</h2>
            <div>
              <p>{t(copy.workIntro)}</p>
              <div className="work-counter">
                <span>03</span>
                <span>
                  {t(copy.systems)}
                  <br />
                  {lang === "en"
                    ? "All with dashboards"
                    : "Semua dengan dashboard"}
                </span>
              </div>
            </div>
          </div>
          <div className="project-list">
            {projects.map((project, i) => (
              <article
                className="project"
                key={project.id}
                id={`project-${project.id}`}
                data-reveal
              >
                <div className="project-rail">
                  <span className="rail-square" />
                  <span>0{i + 1}</span>
                </div>
                <div className="project-visual">
                  <div className="project-visual-top">
                    <span>{project.name}</span>
                    <span>{t(copy.preview)}</span>
                  </div>
                  <ImagePreview
                    id={project.id}
                    name={project.name}
                    lang={lang}
                  />
                  <div className="project-visual-bottom">
                    <span>{new URL(project.url).hostname}</span>
                    <span aria-hidden="true">↗</span>
                  </div>
                </div>
                <div className="project-copy">
                  <div className="eyebrow">{t(project.category)}</div>
                  <h3>{project.name}</h3>
                  <p className="project-lead">{t(project.description)}</p>
                  <p className="project-body">{t(project.body)}</p>
                  <ul className="project-features">
                    {project.features.map((feature, index) => (
                      <li key={index}>
                        <span aria-hidden="true">+</span>
                        {t(feature)}
                      </li>
                    ))}
                  </ul>
                  <div className="stack-tags" aria-label={t(copy.stack)}>
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <div className="project-actions">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      {t(copy.visit)} <span aria-hidden="true">↗</span>
                      <span className="sr-only">
                        {" "}
                        ({lang === "en" ? "opens in a new tab" : "tab baharu"})
                      </span>
                    </a>
                    <span>{t(copy.made)}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about" id="about" aria-labelledby="about-heading">
          <Contours />
          <div className="section-kicker">
            <span>02 / {t(copy.about)}</span>
            <span>
              {lang === "en"
                ? "THE PERSON BEHIND THE WORK"
                : "KENALI SAYA DI SEBALIK PROJEK"}
            </span>
          </div>
          <div className="about-content">
            <div className="about-heading" data-reveal>
              <h2 id="about-heading">{t(copy.aboutTitle)}</h2>
              <div className="signature">
                @syaakiirr<span>+</span>
              </div>
            </div>
            <div className="about-copy" data-reveal>
              <p className="about-lead">{t(copy.bio)}</p>
              <p>{t(copy.bio2)}</p>
              <p>{t(copy.bio3)}</p>
              <div className="education">
                <span className="eyebrow">{t(copy.education)}</span>
                <strong>Diploma in Information Technology</strong>
                <span>Politeknik Kuala Terengganu</span>
              </div>
            </div>
          </div>
          <div className="toolkit">
            <span className="eyebrow">{t(copy.toolkit)}</span>
            <div>
              {[
                "React",
                "TypeScript",
                "Playwright",
                "Context7",
                "CodeGraph",
                "GitHub",
                "Vercel",
                "Render",
              ].map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </div>
        </section>

        <section
          className="services"
          id="services"
          aria-labelledby="services-heading"
        >
          <div className="services-heading" data-reveal>
            <span className="eyebrow">{t(copy.services)}</span>
            <h2 id="services-heading">{t(copy.serviceTitle)}</h2>
            <p>{t(copy.serviceIntro)}</p>
            <a className="text-link" href="#contact">
              {t(copy.discuss)} <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="service-list">
            {services.map((service, i) => (
              <details
                key={i}
                className="service-item"
                open={i === 0 ? true : undefined}
              >
                <summary>
                  <span className="service-number">0{i + 1}</span>
                  <h3>{t(service.title)}</h3>
                  <span className="service-plus" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p>{t(service.text)}</p>
              </details>
            ))}
          </div>
        </section>

        <footer className="contact" id="contact">
          <div className="contact-inner section-dark">
            <Contours dark />
            <div className="section-kicker">
              <span>03 / {t(copy.contact)}</span>
              <a href="#top">{t(copy.back)} ↑</a>
            </div>
            <div className="contact-main">
              <div data-reveal>
                <h2>{t(copy.contactTitle)}</h2>
                <p>{t(copy.contactBody)}</p>
                <a
                  className="button-cyan"
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t(copy.whatsapp)} <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="contact-socials">
                <span className="eyebrow">
                  {lang === "en" ? "Find me elsewhere" : "Cari saya di sini"}
                </span>
                <a
                  href="https://www.instagram.com/syaaakiirr/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram<span>↗</span>
                </a>
                <a
                  href="https://www.tiktok.com/@syaakiirr"
                  target="_blank"
                  rel="noreferrer"
                >
                  TikTok<span>↗</span>
                </a>
                <span className="phone">+60 16-505 7883</span>
              </div>
            </div>
            <div className="footer-wordmark" aria-hidden="true">
              SYAAKIIRR<span>.</span>
            </div>
            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} @syaakiirr</span>
              <span>{t(copy.role)}</span>
              <a href="#work">{t(copy.work)} ↑</a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

