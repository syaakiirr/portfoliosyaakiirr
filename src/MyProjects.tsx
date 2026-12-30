import { useEffect, useRef, useState } from "react";
import { projectLibrary } from "./projectLibrary";
import { projectStories } from "./projectStories";
import { motionFilmFor } from "./motionFilms";
import MotionPlayer from "./MotionPlayer";
import SiteNav from "./SiteNav";
import useCaseMotion from "./useCaseMotion";
import "./project-case.css";

type Language = "en" | "ms";
type Screen = (typeof projectLibrary)[number]["screens"][number];
const imagePath=(screen:Screen)=>`/images/projects/${screen.file}.png`;
export default function MyProjects({language,selected,onLanguage}:{language:Language;selected:string;onLanguage:(language:Language)=>void}){
 const t=(en:string,ms:string)=>language==="en"?en:ms;
 const project=projectLibrary.find(item=>item.id===selected);
 const story=project?projectStories[project.id]:undefined;
 // Hasanah Gold is a client website; the other projects are internal record systems.
 const isSite=project?.id==="hasanah-gold";
 const [filter,setFilter]=useState("all");
 const [active,setActive]=useState("overview");
 const [progress,setProgress]=useState(0);
 const [opened,setOpened]=useState<Screen|null>(null);
 const heading=useRef<HTMLHeadingElement>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 const pageRoot=useRef<HTMLElement>(null);
 useCaseMotion(pageRoot,selected);
 const sections=[{id:"overview",label:t("Overview","Ringkasan")},{id:"workflow",label:t("The workflow","Aliran kerja")},{id:"build",label:t("The build","Pembangunan")},{id:"screens",label:isSite?t("Inside the website","Dalam website"):t("Inside the system","Dalam sistem")},{id:"reflection",label:t("Reflection","Refleksi")},{id:"more",label:t("More work","Karya lain")}];
 useEffect(()=>{window.scrollTo({top:0,behavior:"instant"});heading.current?.focus({preventScroll:true});setActive("overview");setOpened(null);},[selected]);
 useEffect(()=>{
  if(!project)return;
  let frame=0;
  const update=()=>{
   frame=0;
   const items=Array.from(pageRoot.current?.querySelectorAll<HTMLElement>(".case-section")||[]);
   const passed=items.filter(item=>item.getBoundingClientRect().top<=window.innerHeight*.3);
   const current=passed[passed.length-1]||items[0];
   if(current)setActive(current.id.replace("case-",""));
   const prose=pageRoot.current?.querySelector(".case-prose")?.getBoundingClientRect();
   if(prose)setProgress(Math.max(0,Math.min(1,(window.innerHeight*.3-prose.top)/Math.max(1,prose.height-window.innerHeight*.5))));
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
  update();
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",schedule);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);};
 },[selected,project]);
 useEffect(()=>{if(opened)dialog.current?.showModal();else dialog.current?.close();},[opened]);
 const lightboxOpen=opened!==null;
 useEffect(()=>{if(!lightboxOpen)return;const previous=document.body.style.overflow;document.body.style.overflow="hidden";return()=>{document.body.style.overflow=previous;};},[lightboxOpen]);
 const jump=(id:string)=>{document.getElementById(`case-${id}`)?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"start"});setActive(id);};
 const cover=project?.screens[0];
 const film=project?motionFilmFor(project.id):undefined;
 const workflowTitles=isSite?[t("Browse the designs","Lihat rekaan"),t("Check size and price","Semak saiz dan harga"),t("Ask on WhatsApp","Tanya di WhatsApp")]:project?.id==="socihr"?[t("Share the posts","Kongsi post"),t("Record participation","Rekod penyertaan"),t("Review engagement","Semak engagement")]:[t("Record the application","Rekod permohonan"),project?.id==="traceoo"?t("Assign and follow up","Tetapkan pegawai dan susulan"):t("Assign the officers","Tetapkan pegawai"),t("Review the records","Semak rekod")];
 const moveImage=(direction:number)=>{if(!project||!opened)return;const index=project.screens.findIndex(screen=>screen.file===opened.file);setOpened(project.screens[(index+direction+project.screens.length)%project.screens.length]);};
 const visible=projectLibrary.filter(item=>filter==="all"||(filter==="hr"?item.id==="socihr":filter==="websites"?item.id==="hasanah-gold":["traceoo","fm-data"].includes(item.id)));
 const others=project?projectLibrary.filter(item=>item.id!==project.id):[];
 return <main ref={pageRoot} className={`project-atlas ${project?"has-case":""}`}><SiteNav language={language} onLanguage={onLanguage} current="projects"/>
 {!project||!story?<div className="atlas-directory">
  <header className="atlas-heading"><span>{t("SELECTED WORK / 04 PROJECTS","HASIL KERJA / 04 PROJEK")}</span><h1 ref={heading} tabIndex={-1}>{t("My Projects","Projek Saya")}<i>.</i></h1><p>{t("Built independently. Open a folder to see the project, how it works and how I built it.","Dibina sendiri. Buka folder untuk melihat projek, cara ia berfungsi dan cara saya membinanya.")}</p></header>
  {selected&&<p className="atlas-not-found">{t("That project could not be found. Choose a folder below.","Projek itu tidak ditemui. Pilih folder di bawah.")}</p>}
  <div className="atlas-filters" role="group" aria-label={t("Filter projects","Tapis projek")}>{[{id:"all",label:t("All","Semua"),count:projectLibrary.length},{id:"hr",label:t("Staff engagement","Engagement staff"),count:1},{id:"records",label:t("Application systems","Sistem permohonan"),count:2},{id:"websites",label:t("Business websites","Website bisnes"),count:1}].map(item=><button key={item.id} aria-pressed={filter===item.id} onClick={()=>setFilter(item.id)}>{item.label}<span>{item.count}</span></button>)}</div>
  <div className="atlas-folder-grid" key={filter}>{visible.map(item=><a className={`atlas-folder atlas-folder-${item.id}`} href={`#/projects/${item.id}`} key={item.id}>
   <div className="atlas-folder-art" aria-hidden="true"><span className="atlas-folder-tab">{String(projectLibrary.indexOf(item)+1).padStart(2,"0")} / {item.name}</span><div className="atlas-folder-sheet">{item.screens[0]?<img src={imagePath(item.screens[0])} alt=""/>:<div className="atlas-folder-placeholder"><span>FD</span><small>{t("Project notes","Nota projek")}</small></div>}</div><div className="atlas-folder-front"><span>{item.name}</span><span className="atlas-folder-open">↗</span></div></div>
   <div className="atlas-folder-caption"><h2>{item.name}</h2><p>{item[language]}</p><span>{t("Open project folder","Buka folder projek")} <span aria-hidden="true">→</span></span></div>
  </a>)}</div>
 </div>:<article className="case-study" key={project.id}>
  <nav className="case-breadcrumb" aria-label={t("Breadcrumb","Jejak halaman")}><a href="#/projects">{t("My Projects","Projek Saya")}</a><span aria-hidden="true">/</span><span aria-current="page">{project.name}</span></nav>
  <header className="case-hero"><div><span className="case-project-name">{project.name}</span><h1 ref={heading} tabIndex={-1}>{story.title[language]}</h1><p>{story.purpose[language]}</p><dl className="case-facts"><div><dt>{t("My role","Peranan saya")}</dt><dd>{t("Design & development","Reka bentuk & pembangunan")}<small>{t("Built independently","Dibina sendiri")}</small></dd></div><div><dt>{t("Company","Syarikat")}</dt><dd>{isSite?<>Hasanah Gold<small>Kuala Terengganu</small></>:"Nafza Bakti Enterprise"}</dd></div><div><dt>{t("Platform","Platform")}</dt><dd>{isSite?t("Landing page & catalogue","Landing page & katalog"):t("Web application","Aplikasi web")}</dd></div><div><dt>{t("Website","Website")}</dt><dd><a href={project.url} target="_blank" rel="noreferrer">{t("Visit live website","Buka website")} ↗</a></dd></div></dl></div><div className="case-cover">{cover?<>{project.framed?null:<div className="case-browser-bar"><span aria-hidden="true">● ● ●</span><span>{new URL(project.url).hostname}</span></div>}<img src={imagePath(cover)} alt={`${project.name} — ${cover[language]}`}/></>:<div className="case-cover-notes"><span>FM Data</span><strong>{t("Application records.\nOfficer assignment.\nHOD review.","Rekod permohonan.\nPegawai terlibat.\nSemakan HOD.")}</strong><small>{t("Screenshots will be added soon.","Screenshot akan ditambah nanti.")}</small></div>}</div></header>

  {cover&&<figure className="case-wide-preview"><button type="button" onClick={()=>setOpened(cover)} aria-label={t("Enlarge project preview","Besarkan preview projek")}><img src={imagePath(cover)} alt={`${project.name} — ${cover[language]}`}/></button><figcaption><span>{t("Click to enlarge","Klik untuk besarkan")}</span></figcaption></figure>}
  <div className="case-reading-layout"><aside className="case-contents"><span>{t("ON THIS PAGE","DALAM HALAMAN INI")}</span><div className="case-reading-progress" aria-hidden="true"><i style={{transform:`scaleX(${progress})`}}/></div><nav aria-label={t("Project contents","Kandungan projek")}>{sections.map(section=><button key={section.id} type="button" aria-current={active===section.id?"location":undefined} onClick={()=>jump(section.id)}>{section.label}</button>)}</nav></aside>
   <div className="case-prose">
    <section id="case-overview" className="case-section"><span className="case-index">01 · {t("OVERVIEW","RINGKASAN")}</span><h2>{isSite?t("What the website is for.","Tujuan website ini."):t("What the system is for.","Tujuan sistem ini.")}</h2><p>{story.audience[language]}</p><div className="case-purpose"><span>{t("THE PURPOSE","TUJUANNYA")}</span><p>{project[language]}</p></div></section>
    <section id="case-workflow" className="case-section"><span className="case-index">02 · {t("THE WORKFLOW","ALIRAN KERJA")}</span><h2>{isSite?t("From browsing to asking.","Daripada melihat ke bertanya."):t("From record to review.","Daripada rekod ke semakan.")}</h2><ol className="case-workflow">{story.workflow.map((step,index)=><li key={index}><span>{String(index+1).padStart(2,"0")}</span><details className="case-step-detail" open={index===0}><summary>{workflowTitles[index]}<span aria-hidden="true">+</span></summary><div><p>{step[language]}</p></div></details></li>)}</ol></section>
    <section id="case-build" className="case-section"><span className="case-index">03 · {t("THE BUILD","PEMBANGUNAN")}</span><h2>{t("Designed and developed by me.","Direka dan dibangunkan sendiri.")}</h2><p>{isSite?t("I built this website independently, from the layout and 3D models to the working catalogue.","Saya membina website ini sendiri, daripada susun atur dan model 3D hingga katalog yang berfungsi."):t("As the only IT person during my internship, I built this system independently, from its interface to the working application.","Sebagai satu-satunya staff IT semasa latihan industri, saya membina sistem ini sendiri, daripada antara muka hingga aplikasi yang berfungsi.")}</p><h3>{t("Technology","Teknologi")}</h3><p className="case-stack">{project.stack}</p><h3>{isSite?t("What’s inside","Fungsi website"):t("What’s inside","Fungsi sistem")}</h3><ul className="case-features">{story.features.map((feature,index)=><li key={index}>{feature[language]}</li>)}</ul></section>
    <section id="case-screens" className="case-section"><span className="case-index">04 · {isSite?t("INSIDE THE WEBSITE","DALAM WEBSITE"):t("INSIDE THE SYSTEM","DALAM SISTEM")}</span><h2>{t("A closer look.","Lihat dengan lebih dekat.")}</h2><p>{isSite?t("The main pages, then the tools that help someone choose a piece.","Halaman utama, kemudian fungsi yang membantu orang memilih barang."):t("Explore the interface and key features of the system.","Lihat antara muka dan fungsi utama sistem.")}</p>{film&&<figure className="case-motion"><div className="case-motion-head"><span className="case-index">{t("IN MOTION","DALAM GERAKAN")}</span><h3>{t("See it move.","Lihat dalam gerakan.")}</h3><p>{isSite?t("A short film made with the website’s own 3D models and pages.","Filem pendek yang menggunakan model 3D dan halaman website ini sendiri."):t("A short film cut from the working system.","Filem pendek daripada sistem yang berfungsi.")}</p></div><MotionPlayer film={film} language={language}/><figcaption><span>{film.title[language]}{film.credit&&<small className="motion-credit">{film.credit[language]}</small>}</span><span>{film.duration}</span></figcaption></figure>}<div className="case-screen-groups">{project.screens.length?[
 {id:"landing",title:isSite?t("The store’s pages","Halaman kedai"):t("The public-facing website","Website untuk pelawat"),description:isSite?t("Home, the collections, hantaran sets and the store itself.","Laman utama, koleksi, set hantaran dan kedai itu sendiri."):t("The landing page introduces the product and the technology behind it.","Landing page memperkenalkan produk dan teknologi yang digunakan."),screens:project.screens.filter(screen=>screen.category==="landing")},
 {id:"dashboards",title:t("The dashboard","Dashboard"),description:t("An overview of the records in the system.","Gambaran keseluruhan rekod dalam sistem."),screens:project.screens.filter(screen=>screen.category==="dashboards")},
 {id:"tools",title:isSite?t("Choosing a piece","Memilih barang"):t("Working with the records","Mengurus rekod"),description:isSite?t("The catalogue, 3D view, price calculator and size finder.","Katalog, paparan 3D, kalkulator harga dan pencari saiz."):t("Supporting views for the system’s day-to-day workflow.","Paparan sokongan untuk aliran kerja harian sistem."),screens:project.screens.filter(screen=>!["landing","dashboards"].includes(screen.category))}
].filter(group=>group.screens.length).map(group=><div className="case-screen-group" key={group.id}><header><h3>{group.title}</h3><p>{group.description}</p></header><div className="case-screen-list">{group.screens.map((screen,index)=><figure className={index===0?"case-shot-featured":""} key={screen.file}><button type="button" onClick={()=>setOpened(screen)} aria-label={`${t("Enlarge","Besarkan")} ${screen[language]}`}><img src={imagePath(screen)} alt={`${project.name} — ${screen[language]}`} loading="lazy"/><span className="case-shot-zoom" aria-hidden="true">↗</span></button><figcaption><strong>{screen[language]}</strong></figcaption></figure>)}</div></div>):<p className="case-empty">{t("Screenshots will be added here. You can visit the website using the link above.","Screenshot akan ditambah di sini. Anda boleh membuka website melalui pautan di atas.")}</p>}</div></section>
     <section id="case-reflection" className="case-section case-reflection"><span className="case-index">05 · {t("REFLECTION","REFLEKSI")}</span><h2>{t("What I took away.","Apa yang saya bawa pulang.")}</h2><p className="case-reflection-intro">{story.reflection.intro[language]}</p><div className="reflection-grid">
      {[{label:t("What worked","Apa yang berkesan"),body:story.reflection.worked},{label:t("What I learned","Apa yang saya pelajari"),body:story.reflection.learned},{label:t("What I’d do next","Apa yang saya ubah"),body:story.reflection.next}].map((note,index)=><article className="reflection-card" key={note.label}><span>{String(index+1).padStart(2,"0")}</span><h3>{note.label}</h3><p>{note.body[language]}</p></article>)}
     </div></section>
   </div>
  </div>
   <section id="case-more" className="case-section case-more"><header className="case-more-head"><span className="case-index">06 · {t("MORE WORK","KARYA LAIN")}</span><h2>{t("More things I’ve made.","Karya lain yang saya bina.")}</h2><p>{isSite?t("Three business systems from my internship.","Tiga sistem perniagaan daripada latihan industri saya."):t("Two other systems from the same internship, and a website for a gold store.","Dua sistem lain daripada latihan industri yang sama, dan satu website untuk kedai emas.")}</p></header><div className="case-more-grid">
    {others.map((item,index)=><a className="case-more-card" href={`#/projects/${item.id}`} key={item.id}><div className="case-more-art">{item.screens[0]?<img src={imagePath(item.screens[0])} alt={`${item.name} — ${item.screens[0][language]}`} loading="lazy"/>:<span className="case-more-placeholder">FD</span>}<span className="case-more-number">{String(index+1).padStart(2,"0")}</span></div><div className="case-more-copy"><h3>{item.name}</h3><p>{item[language]}</p><span>{t("Open project","Buka projek")}</span></div></a>)}
   </div><div className="case-more-actions"><p>{t("Three systems and one storefront.","Tiga sistem dan satu website kedai.")}</p><a className="all-work" href="#/projects">{t("All Work","Semua Karya")}<span>{String(projectLibrary.length).padStart(2,"0")} {t("projects","projek")}</span></a></div></section>
  </article>}
 <dialog className="case-lightbox" ref={dialog} onKeyDown={event=>{if(event.key==="ArrowRight"){event.preventDefault();moveImage(1);}if(event.key==="ArrowLeft"){event.preventDefault();moveImage(-1);}}} onCancel={()=>setOpened(null)} onClose={()=>setOpened(null)} onClick={event=>{if(event.target===event.currentTarget)setOpened(null);}} aria-label={t("Full-size screenshot","Screenshot saiz penuh")}>{opened&&<div><button className="case-lightbox-close" type="button" onClick={()=>setOpened(null)}>{t("Close","Tutup")} ×</button><img src={imagePath(opened)} alt={opened[language]}/><div className="case-lightbox-controls"><button type="button" onClick={()=>moveImage(-1)} aria-label={t("Previous image","Gambar sebelum")}>←</button><p aria-live="polite">{opened[language]} <span>{(project?.screens.findIndex(screen=>screen.file===opened.file)??0)+1} / {project?.screens.length}</span></p><button type="button" onClick={()=>moveImage(1)} aria-label={t("Next image","Gambar selepas")}>→</button></div></div>}</dialog>
 </main>;
}



