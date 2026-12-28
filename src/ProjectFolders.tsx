import { useEffect, useRef, useState } from "react";
import "./folder-motion.css";
const work = [
 {name:"SociHR",url:"https://socihr.onrender.com",stack:"React · ASP.NET · Supabase",en:"Staff engagement, in one place.",ms:"Engagement staff, dalam satu tempat.",description:"A dashboard for HR to record social media engagement across five companies, review staff performance and generate reports.",bm:"Dashboard untuk HR merekod engagement media sosial bagi lima syarikat, menyemak prestasi staff dan menjana laporan.",images:["socihr-landing","socihr-dashboard-demo","socihr-report-demo"],labels:["Landing page","Dashboard","Reports"]},
 {name:"Traceoo",url:"https://traceoo.vercel.app",stack:"Next.js · Supabase · Cloudinary · Gemini API",en:"Applications, with a clearer picture.",ms:"Permohonan dengan gambaran lebih jelas.",description:"A system for facilities, personal loans and Land MD, with AI-assisted analysis, follow-up chronology, assigned officers and Word/PDF exports.",bm:"Sistem facilities, personal loan dan Land MD dengan analisis berbantukan AI, kronologi susulan, pegawai terlibat serta eksport Word/PDF.",images:["traceoo-00-landing-1","traceoo-01-dashboard-1","traceoo-06-ai-assistant-1"],labels:["Landing page","Dashboard","AI assistant"]},
 {name:"FM Data",url:"https://mf-facilitybank.netlify.app",stack:"Vanilla JavaScript SPA · Supabase",en:"Bank facilities, organised.",ms:"Bank facility, lebih tersusun.",description:"A dashboard for company bank-facility applications, with HOD review and assigned officers.",bm:"Dashboard permohonan bank facility syarikat, dengan semakan HOD dan pegawai terlibat.",images:["fmdata-00-landing-1","fmdata-01-dashboard-1","fmdata-06-hod-review-1"],labels:["Landing page","Dashboard","HOD review"]},
 {name:"Hasanah Gold",url:"https://hasanahgold.onrender.com",stack:"React · TypeScript · Three.js · Blender",en:"A gold store, open for browsing.",ms:"Kedai emas, boleh dilihat dari rumah.",description:"A landing page and catalogue for a gold jewellery store, with 3D product views and WhatsApp enquiries.",bm:"Landing page dan katalog untuk kedai barang kemas emas, dengan paparan produk 3D dan pertanyaan melalui WhatsApp.",images:["hasanah-00-home-1","hasanah-02-catalogue-1","hasanah-02-product-1"],labels:["Landing page","Catalogue","3D view"]},
];
const projectIds = ["socihr", "traceoo", "fm-data", "hasanah-gold"];
export default function ProjectFolders({language}:{language:"en"|"ms"}){
 const [expanded,setExpanded]=useState<number|null>(null),[selected]=useState(0),[slide,setSlide]=useState(1);
 const dialog=useRef<HTMLDialogElement>(null);
 const section=useRef<HTMLElement>(null);
 useEffect(()=>{
   const observer=new IntersectionObserver(entries=>{
     entries.forEach(entry=>entry.target.classList.toggle("is-in-view",entry.isIntersecting));
   },{threshold:.2});
   section.current?.querySelectorAll(".folder-scene").forEach(scene=>observer.observe(scene));
   return ()=>observer.disconnect();
 },[]);
 const t=(en:string,ms:string)=>language==="en"?en:ms;
 const project=work[selected];

 return <section ref={section} className="project-archive" id="projects" aria-labelledby="projects-heading">
 <header className="archive-heading"><span className="section-kicker">03 / {t("SELECTED WORK","PROJEK PILIHAN")}</span><h2 id="projects-heading">{t("The things I build.","Hasil yang saya bina.")}</h2><p>{t("Four projects. Built independently, from idea to working product.","Empat projek. Dibina sendiri, daripada idea hingga siap berfungsi.")}</p></header>
 <div className="folder-grid">{work.map((item,index)=><article className={`folder-project ${expanded===index?"is-expanded":""}`} key={item.name}>
 <button className="folder-trigger" aria-expanded={expanded===index} aria-controls={`folder-details-${index}`} aria-label={t(`Open ${item.name} folder`,`Buka folder ${item.name}`)} onClick={()=>setExpanded(expanded===index?null:index)}>
 <span className="folder-scene" aria-hidden="true"><span className="folder-back"/>
 {item.images.map((src,i)=><span className={`folder-sheet sheet-${i}`} key={src}><img src={`/images/projects/${src}.png`} alt="" loading="lazy"/><span>{item.labels[i]}</span></span>)}
 <span className="folder-front"><span className="folder-stamp">SY / 0{index+1}</span><span className="folder-name">{item.name}</span><span className="folder-count">{String(item.images.length).padStart(2,"0")} FILES</span></span></span>
 <span className="folder-caption"><strong>{item.name}</strong><span>{item[language]}</span></span>
 </button>
 <div className="folder-details" id={`folder-details-${index}`}><span>{item.stack}</span><a href={`#/projects/${projectIds[index]}`}>{t("See folder","Lihat folder")}</a></div>
 </article>)}</div>
 <p className="archive-hint">{t("Hover to peek. Tap a folder to keep it open.","Hover untuk intai. Tap folder untuk kekalkan ia terbuka.")}</p>
 <dialog className="project-gallery" ref={dialog} aria-labelledby="gallery-heading" onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close();}}>
 <button className="dialog-close" aria-label={t("Close project","Tutup projek")} onClick={()=>dialog.current?.close()}>×</button>
 <div className="gallery-heading"><span className="section-kicker">{t("DESIGNED & BUILT BY ME","DIREKA & DIBINA SENDIRI")}</span><h2 id="gallery-heading">{project.name}</h2><p>{language==="en"?project.description:project.bm}</p><small>{project.stack}</small></div>
 <figure className="gallery-image"><img src={`/images/projects/${project.images[slide]}.png`} alt={`${project.name}: ${project.labels[slide]}`}/><figcaption>{project.labels[slide]}</figcaption></figure>
 <div className="gallery-controls"><div className="gallery-tabs" role="group" aria-label={t("Project screenshots","Screenshot projek")}>{project.labels.map((label,i)=><button key={label} aria-pressed={slide===i} onClick={()=>setSlide(i)}>{label}</button>)}</div><a href={project.url} target="_blank" rel="noreferrer">{t("Visit website","Buka website")}</a></div>
 </dialog></section>;
}

