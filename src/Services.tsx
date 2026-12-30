import { Fragment, useLayoutEffect, useMemo, useRef, useState } from "react";
import ServiceCompare from "./ServiceCompare";
import { ChecklistDemo, PartsList, PlanDemo, RepairDiff, StatusMark, StepperDemo } from "./ServiceDemos";
import TearTicket from "./TearTicket";
import ServiceContours from "./ServiceContours";
import RotatingText from "./RotatingText";
import "./services.css";

type ServiceId = "website" | "system" | "maintenance" | "repair" | "redesign";
type Text = { en: string; ms: string };

type Example = { name: string; url: string; image: string; alt: Text; work: Text };

const services: { id: ServiceId; verb: Text; title: Text; body: Text; action: Text; message: Text; example?: Example }[] = [
 {
  id: "website",
  verb: { en: "build it.", ms: "bina." },
  title: { en: "New website", ms: "Website baharu" },
  body: {
   en: "You have a business but no website yet. We settle what goes on it first, then I design and build it for phones and laptops.",
   ms: "Anda ada bisnes tetapi belum ada website. Kita tentukan isinya dahulu, kemudian saya reka dan bina untuk telefon dan laptop.",
  },
  action: { en: "Ask for a new website", ms: "Tanya tentang website baharu" },
  message: { en: "Hi Syakir, I would like to ask about a new website.", ms: "Hai Syakir, saya nak tanya tentang website baharu." },
 },
 {
  id: "system",
  verb: { en: "organise it.", ms: "susunkan." },
  title: { en: "Business system", ms: "Sistem bisnes" },
  body: {
   en: "For work that still lives in paper forms, spreadsheets and chat messages. I turn it into one system your team can follow from request to report.",
   ms: "Untuk kerja yang masih bergantung pada borang kertas, spreadsheet dan mesej. Saya jadikan ia satu sistem yang mudah diikuti, daripada permohonan hingga laporan.",
  },
  action: { en: "Ask about a system", ms: "Tanya tentang sistem" },
  message: { en: "Hi Syakir, I would like to ask about a system for my business.", ms: "Hai Syakir, saya nak tanya tentang sistem untuk bisnes saya." },
 },
 {
  id: "maintenance",
  verb: { en: "look after it.", ms: "jaga." },
  title: { en: "Website maintenance", ms: "Penyelenggaraan website" },
  body: {
   en: "Your site is already live and needs someone to look after it: content updates, small changes, and fixing what stops working.",
   ms: "Website anda sudah live dan perlukan seseorang untuk menjaganya: kemas kini kandungan, perubahan kecil dan membaiki bahagian yang rosak.",
  },
  action: { en: "Ask about it on WhatsApp", ms: "Tanya di WhatsApp" },
  message: { en: "Hi Syakir, I would like to ask about website maintenance.", ms: "Hai Syakir, saya nak tanya tentang penyelenggaraan website." },
  example: {
   name: "Media Slayer × EXMAG",
   url: "https://mediaslayer.netlify.app",
   image: "/images/mediaslayer-home.webp",
   alt: { en: "Home page of the Media Slayer × EXMAG campaign site", ms: "Laman utama website kempen Media Slayer × EXMAG" },
   work: {
    en: "A campaign site for a Universiti Sains Malaysia student team. I updated the wording, added their photos and videos, and helped put it live on Netlify.",
    ms: "Website kempen untuk pasukan pelajar Universiti Sains Malaysia. Saya kemas kini ayat, masukkan gambar dan video mereka, dan bantu terbitkannya di Netlify.",
   },
  },
 },
 {
  id: "repair",
  verb: { en: "fix it.", ms: "baiki." },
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
  verb: { en: "redesign it.", ms: "reka semula." },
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
 const [open, setOpen] = useState<ServiceId>("repair");
 const [progress, setProgress] = useState<Record<ServiceId, number>>({ website: 0, system: 25, maintenance: 0, repair: 0, redesign: 0 });
 const pressed = useRef<{ button: HTMLElement; top: number } | null>(null);
 // On phones the ticket above closes as this one opens; keep the pressed title where the finger left it.
 useLayoutEffect(() => {
  if (!pressed.current) return;
  const { button, top } = pressed.current;
  pressed.current = null;
  window.scrollBy({ top: button.getBoundingClientRect().top - top, behavior: "instant" });
 }, [open]);
 const t = (en: string, ms: string) => language === "en" ? en : ms;
 const verbs = useMemo(() => services.map(service => service.verb[language]), [language]);
 const status = (id: ServiceId) => {
  const value = id === "system" && open !== "system" && progress.system === 25 ? 0 : progress[id];
  const label = value >= 100 ? t("Done", "Siap") : value === 0 ? t("New", "Baru") : id === "repair" ? t("In repair", "Dalam baiki") : t("In progress", "Sedang dibuat");
  return <StatusMark value={value} label={label}/>;
 };
 const demo = (id: ServiceId) => {
  const props = { value: progress[id], onChange: (value: number) => setProgress(now => ({ ...now, [id]: value })), language };
  if (id === "website") return <PlanDemo {...props}/>;
  if (id === "system") return <StepperDemo {...props}/>;
  if (id === "maintenance") return <ChecklistDemo {...props}/>;
  return <ServiceCompare service={id} {...props}/>;
 };
 return <section className="services" id="services" aria-labelledby="services-heading">
  <ServiceContours/>
  <div className="services-inner">
   <header className="services-heading">
    <h2 id="services-heading"><span>{t("Need it built or fixed?", "Nak bina atau baiki?")}</span> <span>{t("I can", "Saya boleh")} <RotatingText key={language} words={verbs} current={services.findIndex(service => service.id === open)}/></span></h2>
    <p>{t("Every job gets a ticket. Pick one to see how I would work on it.", "Setiap kerja ada tiketnya. Pilih satu untuk lihat cara saya buat.")}</p>
   </header>
   {/* Each ticket follows its own title for reading order; on wide screens CSS moves the open one to the right. */}
   <div className="bench">{services.map((service, index) => {
    const active = service.id === open, job = `JOB-00${index + 1}`;
    return <Fragment key={service.id}>
     <h3 className={active ? "is-open" : undefined}><button type="button" id={`service-${service.id}`} aria-expanded={active} aria-disabled={active} aria-controls={`service-panel-${service.id}`} onClick={event => {
      if (active) return;
      pressed.current = { button: event.currentTarget, top: event.currentTarget.getBoundingClientRect().top };
      setOpen(service.id);
     }}><span className="job">{job}</span>{status(service.id)}<span className="job-title">{service.title[language]}</span></button></h3>
     <div className="ticket" id={`service-panel-${service.id}`} role="region" aria-labelledby={`service-${service.id}`} hidden={!active}>
      {active && <>
       <div className="ticket-body">
        <div className="ticket-demo">{demo(service.id)}</div>
        <div className="ticket-notes">
         <p className="ticket-name" aria-hidden="true">{service.title[language]}</p>
         <p>{service.body[language]}</p>
         {service.id === "website" && <PartsList done={Math.round(progress.website / 25)} items={[t("Menu", "Menu"), t("What you offer", "Apa yang anda tawarkan"), t("Your work", "Hasil kerja anda"), t("How to reach you", "Cara hubungi anda")]}/>}
         {service.id === "redesign" && <PartsList done={[25, 50, 75, 95].filter(at => progress.redesign >= at).length} items={[t("Wording", "Ayat"), t("Colours", "Warna"), t("Type and photos", "Tulisan dan gambar"), t("Layout", "Susun atur")]}/>}
         {service.id === "repair" && <RepairDiff value={progress.repair} language={language}/>}
         {service.id === "system" && <a href="#/projects">{t("See the systems I have built", "Lihat sistem yang saya bina")}</a>}
        </div>
        {service.example && <figure className="services-example">
         <img src={service.example.image} width="960" height="474" loading="lazy" alt={service.example.alt[language]}/>
         <figcaption>
          <strong>{service.example.name}</strong>
          <p>{service.example.work[language]}</p>
          <a href={service.example.url} target="_blank" rel="noreferrer">{t("Visit the site", "Lihat website")}</a>
         </figcaption>
        </figure>}
       </div>
       <TearTicket key={service.id} job={job} label={service.action[language]} language={language} href={`https://wa.me/60165057883?text=${encodeURIComponent(service.message[language])}`}/>
      </>}
     </div>
    </Fragment>;
   })}</div>
  </div>
 </section>;
}
