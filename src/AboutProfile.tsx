import "./about-profile.css";

export default function AboutProfile({language}:{language:"en"|"ms"}){
 const t=(en:string,ms:string)=>language==="en"?en:ms;
 return <section className="profile-note" id="about" aria-labelledby="about-heading">
  <div className="profile-note-layout">
   <header className="profile-note-identity">
    <h2 id="about-heading">{t("Hi, I’m","Hai, saya")}<br/><span>Syakir.</span></h2>
    <div className="profile-note-signature"><img src="/images/syakir-clean-v2.png" alt={t("Muhammad Syakir","Muhammad Syakir")} loading="lazy"/><div><strong>@syaakiirr</strong><span>{t("Website developer · Malaysia","Pembangun website · Malaysia")}</span></div></div>
   </header>
   <div className="profile-note-story">
    <p className="profile-note-intro">{t("I build websites and systems that help people get their work done.","Saya bina website dan sistem yang membantu orang menyelesaikan kerja mereka.")}</p>
    <p className="profile-note-description">{t("I like figuring things out: a new tool, a better interface, or a simpler way to handle a daily task. That curiosity is what keeps me building and learning.","Saya suka memahami perkara baharu: tools, antara muka yang lebih baik, atau cara lebih mudah untuk urus kerja harian. Minat itu yang membuat saya terus membina dan belajar.")}</p>
    <p className="profile-note-description">{t("During my internship at Nafza Bakti Enterprise, I’m the only IT person. I’ve independently built three business systems, from the interface to the working application.","Sepanjang latihan industri di Nafza Bakti Enterprise, saya satu-satunya staff IT. Saya telah membina tiga sistem perniagaan sendiri, daripada antara muka hingga aplikasi yang berfungsi.")}</p>
    <dl className="profile-note-details">
     <div><dt>{t("Currently","Sekarang")}</dt><dd>IT Intern<span>Nafza Bakti Enterprise</span></dd></div>
     <div><dt>{t("Education","Pendidikan")}</dt><dd>Diploma in Information Technology<span>Politeknik Kuala Terengganu</span></dd></div>
    </dl>
    <div className="profile-note-tools"><span>{t("What I work with","Tools yang saya gunakan")}</span><p>React <i>/</i> TypeScript <i>/</i> Next.js <i>/</i> ASP.NET <i>/</i> Supabase</p></div>
   </div>
  </div>
  <footer className="profile-note-contact" id="contact"><p>{t("Have an idea? Let’s talk.","Ada idea? Jom berbincang.")}</p><nav aria-label={t("Contact Syakir","Hubungi Syakir")}><a className="profile-note-primary" href="https://wa.me/60165057883" target="_blank" rel="noreferrer">WhatsApp</a><a href="https://www.instagram.com/syaaakiirr/" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.tiktok.com/@syaakiirrr" target="_blank" rel="noreferrer">TikTok</a></nav></footer>
 </section>;
}

