import "./services.css";

const services = [
 {
  id: "maintenance",
  title: { en: "Website maintenance", ms: "Penyelenggaraan website" },
  body: {
   en: "Your site is already live and needs someone to look after it: content updates, small changes, and fixing what stops working.",
   ms: "Website anda sudah live dan perlukan seseorang untuk menjaganya: kemas kini kandungan, perubahan kecil dan membaiki bahagian yang rosak.",
  },
  action: { en: "Ask about maintenance", ms: "Tanya tentang penyelenggaraan" },
  message: { en: "Hi Syakir, I would like to ask about website maintenance.", ms: "Hai Syakir, saya nak tanya tentang penyelenggaraan website." },
 },
 {
  id: "repair",
  title: { en: "Repairs for AI-built websites", ms: "Baiki website yang dibina dengan AI" },
  body: {
   en: "You built it with an AI tool and got stuck. I find the cause and fix it, whether it is a button that does nothing, a broken phone layout or an error you can’t trace.",
   ms: "Anda bina dengan AI, kemudian tersekat. Saya cari puncanya dan baiki, sama ada butang yang tidak berfungsi, paparan telefon yang rosak atau ralat yang sukar dikesan.",
  },
  action: { en: "Send me the problem", ms: "Hantar masalah website anda" },
  message: { en: "Hi Syakir, I have a website built with AI that needs fixing.", ms: "Hai Syakir, saya ada website yang dibina dengan AI dan perlu dibaiki." },
 },
 {
  id: "redesign",
  title: { en: "Redesigns for sites that look AI-generated", ms: "Reka semula website yang nampak terlalu AI" },
  body: {
   en: "The site works, but it looks like every other AI template. I redo the layout, type, colours and wording so it looks like your business.",
   ms: "Website berfungsi, tetapi rupanya sama seperti template AI yang lain. Saya susun semula layout, tulisan, warna dan ayat supaya ia nampak seperti bisnes anda.",
  },
  action: { en: "Ask for a redesign", ms: "Tanya tentang reka semula" },
  message: { en: "Hi Syakir, my website looks too AI-generated and I would like a redesign.", ms: "Hai Syakir, website saya nampak terlalu AI dan saya nak reka semula." },
 },
];

export default function Services({ language }: { language: "en" | "ms" }) {
 const t = (en: string, ms: string) => language === "en" ? en : ms;
 return <section className="services" id="services" aria-labelledby="services-heading">
  <div className="services-inner">
   <header className="services-heading">
    <span>{t("Services", "Servis")}</span>
    <h2 id="services-heading">{t("Already have a website? I can help.", "Dah ada website? Saya boleh bantu.")}</h2>
    <p>{t("Besides building new websites and systems, I also take on ones that already exist.", "Selain membina website dan sistem baharu, saya juga terima kerja untuk website yang sedia ada.")}</p>
   </header>
   <ul className="services-list">{services.map(service => <li key={service.id}>
    <h3>{service.title[language]}</h3>
    <p>{service.body[language]}</p>
    <a href={`https://wa.me/60165057883?text=${encodeURIComponent(service.message[language])}`} target="_blank" rel="noreferrer">{service.action[language]} (WhatsApp)</a>
   </li>)}</ul>
  </div>
 </section>;
}
