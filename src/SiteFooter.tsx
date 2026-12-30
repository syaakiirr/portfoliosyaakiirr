import "./site-footer.css";

export default function SiteFooter({language}:{language:"en"|"ms"}) {
 const t=(en:string,ms:string)=>language==="en"?en:ms;
 const toTop=()=>window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
 return <footer className="closing-note">
  <div className="closing-note-content">
   <div className="closing-note-identity">
    <a className="closing-note-profile" href="#top" aria-label={t("Syakir, home","Syakir, halaman utama")}><span className="closing-note-portrait"><img src="/images/syakir-clean-v2.webp" alt="" loading="lazy"/></span><span><strong>Muhammad Syakir</strong><small>{t("Website developer","Pembangun website")}</small></span></a>
    <p>{t("I build websites and systems that make everyday work easier.","Saya membina website dan sistem yang memudahkan kerja harian.")}</p>
   </div>
   <div className="closing-note-column"><h2>{t("Explore","Teroka")}</h2><nav aria-label={t("Footer navigation","Navigasi footer")}><a href="#top">{t("Home","Utama")}</a><a href="#about">{t("About me","Tentang saya")}</a><a href="#services">{t("Services","Servis")}</a><a href="#/projects">{t("My Projects","Projek Saya")}</a><a href="#/gallery">Gallery</a></nav></div>
   <div className="closing-note-column closing-note-contact"><h2>{t("Get in touch","Hubungi saya")}</h2><nav aria-label={t("Contact and social profiles","Hubungan dan profil sosial")}>
    <a href="https://wa.me/60165057883" target="_blank" rel="noreferrer" aria-label="WhatsApp" title="WhatsApp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.8A8.5 8.5 0 1 1 20.5 11.7Z"/><path d="m8.1 7.4 1.4 2.4-1 1.1a9 9 0 0 0 4.6 4.1l1-1.3 2.5 1.2c-.2 1.7-1.5 2.3-3 1.8-3.5-1.1-6.5-4.2-7-6.8-.2-1.2.3-2.2 1.5-2.5Z"/></svg></a>
    <a href="https://www.instagram.com/syaaakiirr/" target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg></a>
    <a href="https://www.tiktok.com/@syaakiirrr" target="_blank" rel="noreferrer" aria-label="TikTok" title="TikTok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3h3c.3 2.4 1.6 3.9 4 4.2v3a8 8 0 0 1-4-1.4V16a5.5 5.5 0 1 1-6.5-5.4v3.1a2.5 2.5 0 1 0 3.5 2.3V3Z"/></svg></a>
   </nav></div>
  </div>
  <div className="closing-note-base"><span>© {new Date().getFullYear()} Muhammad Syakir</span><span>{t("Website developer · Malaysia","Pembangun website · Malaysia")}</span><button type="button" onClick={toTop} aria-label={t("Back to top","Kembali ke atas")}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg></button></div>
 </footer>;
}


