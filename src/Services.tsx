import { useState } from "react";
import ServiceCompare, { type ServiceId } from "./ServiceCompare";
import "./services.css";

type Text = { en: string; ms: string };

const services: { id: ServiceId; title: Text; body: Text; action: Text; message: Text }[] = [
 {
  id: "maintenance",
  title: { en: "Website maintenance", ms: "Penyelenggaraan website" },
  body: {
   en: "Your site is already live and needs someone to look after it: content updates, small changes, and fixing what stops working.",
   ms: "Website anda sudah live dan perlukan seseorang untuk menjaganya: kemas kini kandungan, perubahan kecil dan membaiki bahagian yang rosak.",
  },
  action: { en: "Ask about it on WhatsApp", ms: "Tanya di WhatsApp" },
  message: { en: "Hi Syakir, I would like to ask about website maintenance.", ms: "Hai Syakir, saya nak tanya tentang penyelenggaraan website." },
 },
 {
  id: "repair",
  title: { en: "Repairs for AI-built websites", ms: "Baiki website yang dibina dengan AI" },
  body: {
   en: "You built it with an AI tool and got stuck. I find the cause and fix it, whether it is a button that does nothing, a broken phone layout or an error you can’t trace.",
   ms: "Anda bina dengan AI, kemudian tersekat. Saya cari puncanya dan baiki, sama ada butang yang tidak berfungsi, paparan telefon yang rosak atau ralat yang sukar dikesan.",
  },
  action: { en: "Send the problem on WhatsApp", ms: "Hantar masalah di WhatsApp" },
  message: { en: "Hi Syakir, I have a website built with AI that needs fixing.", ms: "Hai Syakir, saya ada website yang dibina dengan AI dan perlu dibaiki." },
 },
 {
  id: "redesign",
  title: { en: "Redesigns for sites that look AI-generated", ms: "Reka semula website yang nampak terlalu AI" },
  body: {
   en: "The site works, but it looks like every other AI template. I redo the layout, type, colours and wording so it looks like your business.",
   ms: "Website berfungsi, tetapi rupanya sama seperti template AI yang lain. Saya susun semula layout, tulisan, warna dan ayat supaya ia nampak seperti bisnes anda.",
  },
  action: { en: "Send your site on WhatsApp", ms: "Hantar website di WhatsApp" },
  message: { en: "Hi Syakir, my website looks too AI-generated and I would like a redesign.", ms: "Hai Syakir, website saya nampak terlalu AI dan saya nak reka semula." },
 },
];

export default function Services({ language }: { language: "en" | "ms" }) {
 const [open, setOpen] = useState<ServiceId>("maintenance");
 const t = (en: string, ms: string) => language === "en" ? en : ms;
 return <section className="services" id="services" aria-labelledby="services-heading">
  <div className="services-inner">
   <header className="services-heading">
    <h2 id="services-heading"><span>{t("Already have a website?", "Dah ada website?")}</span> <span>{t("I can help.", "Saya boleh bantu.")}</span></h2>
    <p>{t("Besides building new websites and systems, I also take on ones that already exist.", "Selain membina website dan sistem baharu, saya juga terima kerja untuk website yang sedia ada.")}</p>
   </header>
   {/* Each comparison lives in its own panel for reading order; on wide screens CSS lifts it into the left column. */}
   <div className="services-work"><ul className="services-list">{services.map(service => {
    const active = service.id === open;
    return <li key={service.id} className={active ? "is-open" : undefined}>
     <h3><button type="button" id={`service-${service.id}`} aria-expanded={active} aria-disabled={active} aria-controls={`service-panel-${service.id}`} onClick={() => setOpen(service.id)}>{service.title[language]}</button></h3>
     <div className="services-panel" id={`service-panel-${service.id}`} role="region" aria-labelledby={`service-${service.id}`} hidden={!active}>
      <ServiceCompare service={service.id} language={language}/>
      <p>{service.body[language]}</p>
      <a href={`https://wa.me/60165057883?text=${encodeURIComponent(service.message[language])}`} target="_blank" rel="noreferrer">{service.action[language]}</a>
     </div>
    </li>;
   })}</ul></div>
  </div>
 </section>;
}
