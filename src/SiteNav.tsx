type Language = "en" | "ms";
const links: { href: string; en: string; ms: string; className?: string }[] = [
  { href: "#top", en: "Home", ms: "Utama" },
  { href: "#about", en: "Profile", ms: "Profil" },
  { href: "#services", en: "Services", ms: "Servis", className: "nav-services" },
  { href: "#/gallery", en: "Gallery", ms: "Gallery" },
  { href: "#/projects", en: "My Projects", ms: "Projek Saya" },
  { href: "#contact", en: "Contact", ms: "Hubungi" },
];
export default function SiteNav({ language, onLanguage, current, className = "", onBrandClick }: { language: Language; onLanguage: (value: Language) => void; current: "home" | "gallery" | "projects"; className?: string; onBrandClick?: () => void }) {
  const t = (en: string, ms: string) => language === "en" ? en : ms;
  return <header className={`site-nav ${className}`.trim()}>
    <a href="#top" className="site-brand" aria-label={t("Syakir, home", "Syakir, halaman utama")} onClick={()=>{onBrandClick?.();if(current==="home")window.scrollTo({top:0,behavior:"instant"});}}>syakir<span>.</span></a>
    <nav aria-label={t("Main navigation", "Navigasi utama")}>{links.map(link => <a key={link.href} className={link.className} href={link.href} onClick={()=>{if(link.href==="#top"&&current==="home")window.scrollTo({top:0,behavior:"instant"});}} aria-current={(current === "home" && link.href === "#top") || (current !== "home" && link.href === `#/${current}`) ? "page" : undefined}>{link[language]}</a>)}</nav>
    <div className="site-language" role="group" aria-label="Language / Bahasa"><button aria-pressed={language === "en"} onClick={() => onLanguage("en")} lang="en">EN</button><button aria-pressed={language === "ms"} onClick={() => onLanguage("ms")} lang="ms">BM</button></div>
  </header>;
}
