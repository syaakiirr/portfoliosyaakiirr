import { useEffect, useRef, useState } from "react";
import HeroScene from "./HeroScene";
import Services from "./Services";
import ProjectFolders from "./ProjectFolders";
import MotionReel from "./MotionReel";
import WorkGallery from "./WorkGallery";
import MyProjects from "./MyProjects";
import AboutProfile from "./AboutProfile";
import GalleryPage from "./GalleryPage";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import usePageMotion from "./usePageMotion";
import useRouteTransition from "./useRouteTransition";
type Language = "en" | "ms";
const projects = [
 {name:"SociHR",url:"https://socihr.onrender.com",en:"Staff engagement dashboard",ms:"Dashboard engagement staff",stack:"React · ASP.NET · Supabase"},
 {name:"Traceoo",url:"https://traceoo.vercel.app",en:"Applications, analysis & follow-ups",ms:"Permohonan, analisis & susulan",stack:"Next.js · Supabase · Cloudinary · Gemini API"},
 {name:"FM Data",url:"https://mf-facilitybank.netlify.app",en:"Bank facilities & HOD review",ms:"Bank facility & semakan HOD",stack:"Vanilla JavaScript SPA · Supabase"},
 {name:"Hasanah Gold",url:"https://hasanahgold.onrender.com",en:"Gold store landing page & catalogue",ms:"Landing page & katalog kedai emas",stack:"React · TypeScript · Three.js · Blender"},
];
export default function App(){
 const [language,setLanguage]=useState<Language>(()=>{try{return localStorage.getItem("portfolio-language")==="ms"?"ms":"en";}catch{return "en";}});
 const [ready,setReady]=useState(false),[replay,setReplay]=useState(0),[reveal,setReveal]=useState(false),[workOpen,setWorkOpen]=useState(false);
 const dialogRef=useRef<HTMLDialogElement>(null);
 const t=(en:string,ms:string)=>language==="en"?en:ms;
 useEffect(()=>{document.documentElement.lang=language;document.title=`@syaakiirr | ${t("Website Developer","Pembangun Website")}`;try{localStorage.setItem("portfolio-language",language);}catch{}},[language]);
 useEffect(()=>{if(workOpen)dialogRef.current?.showModal();else dialogRef.current?.close();},[workOpen]);
 const {route,navigate:setRoute}=useRouteTransition();
 usePageMotion(route.startsWith("#/")?route:"home");
 useEffect(()=>{
  const previousRestoration=history.scrollRestoration;
  history.scrollRestoration="manual";
  let deliberateAnchor:string|null=null;
  const resetHome=()=>{history.replaceState(history.state,"",`${location.pathname}${location.search}`);setRoute("");window.scrollTo({top:0,behavior:"instant"});};
  if(!location.hash.startsWith("#/"))resetHome();
  const rememberClick=(event:MouseEvent)=>{
   if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return;
   const link=event.target instanceof Element?event.target.closest("a"):null;
   const href=link?.getAttribute("href");
   deliberateAnchor=href?.startsWith("#")&&href!==location.hash?href:null;
  };
  const navigate=()=>{
   const hash=location.hash;
   const intentional=deliberateAnchor===hash;
   deliberateAnchor=null;
   if(!hash.startsWith("#/")&&!intentional)resetHome();else setRoute(hash);
  };
  const restore=(event:PageTransitionEvent)=>{if(event.persisted&&!location.hash.startsWith("#/"))resetHome();};
  document.addEventListener("click",rememberClick,true);
  window.addEventListener("hashchange",navigate);
  window.addEventListener("pageshow",restore);
  return()=>{history.scrollRestoration=previousRestoration;document.removeEventListener("click",rememberClick,true);window.removeEventListener("hashchange",navigate);window.removeEventListener("pageshow",restore);};
 },[]);
 useEffect(()=>{if(!route.startsWith("#/")){const id=route.slice(1);const frame=requestAnimationFrame(()=>{if(id&&id!=="top")document.getElementById(id)?.scrollIntoView();else window.scrollTo({top:0,behavior:"instant"});});return()=>cancelAnimationFrame(frame);}},[route]);
 const restart=()=>{setReveal(false);setReplay(v=>v+1);};
 if(route==="#/gallery")return <GalleryPage language={language} onLanguage={setLanguage}/>;
 if(route==="#/projects"||route.startsWith("#/projects/"))return <><MyProjects language={language} onLanguage={setLanguage} selected={route.split("/")[2]||""}/><SiteFooter language={language}/></>;
 return <main id="top">
 <section className={`hero-stage ${ready?"is-ready":""}`} aria-label={t("Introduction","Pengenalan")}>
 <HeroScene replay={replay} reveal={reveal} language={language} onReady={()=>setReady(true)}/>
 <div className="scene-bottom-fade" aria-hidden="true"/>
 {!ready&&<div className="scene-loader" role="status"><span className="loader-mark">s.</span><span>{t("Loading portrait","Memuatkan potret")}</span></div>}
 <SiteNav language={language} onLanguage={setLanguage} current="home" className="masthead" onBrandClick={restart}/>
 <div className="hero-middle"><section className="identity" aria-label={t("About Syakir","Tentang Syakir")}><div className="name-block"><span className="developer-id">{t("WEBSITE DEVELOPER","PEMBANGUN WEBSITE")}</span><h1>@SYAAKIIRR</h1></div>
 <ul className="meta-rows"><li><MalaysiaFlag/><span>MALAYSIA</span></li><li><MetaIcon/><span>{t("ASSISTANT HR & FINANCE MANAGER","PENOLONG PENGURUS HR & KEWANGAN")}</span></li><li><MetaIcon building/><span>MUAZ MAJU SDN BHD</span></li></ul></section>
 <aside className="info-panels" aria-label={t("Developer overview","Ringkasan pembangun")}><div className="bracket-panel focus-panel"><span className="panel-eyebrow">{t("What I build","Apa yang saya bina")}</span><div className="focus-copy"><strong>{t("WEBSITES & SYSTEMS","WEBSITE & SISTEM")}</strong><span>REACT · TYPESCRIPT</span><span>{t("IDEA TO DEVELOPMENT","IDEA KE PEMBANGUNAN")}</span></div><svg className="computer-mark" viewBox="0 0 100 64" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true"><path d="M20 8h64v39H20zM10 55l10-8h64l8 8v3H10v-3ZM35 55h32M44 19l-8 8 8 8M61 19l8 8-8 8M55 17l-5 20"/><path d="M24 12h56v31H24z" opacity=".35"/></svg></div>
 <div className="bracket-panel stats-panel"><span className="panel-eyebrow">{t("The work so far","Hasil setakat ini")}</span><dl><div><dt>{t("Systems","Sistem")}</dt><dd>03</dd></div><div><dt>Dashboard</dt><dd>03</dd></div><div><dt>Developer</dt><dd>01</dd></div></dl></div></aside></div>
 <footer className="hero-actions"><button className="replay-action" onClick={restart}><svg viewBox="0 0 34 34" fill="none" aria-hidden="true"><circle cx="17" cy="17" r="15" stroke="currentColor"/><path d="m14 11 9 6-9 6V11Z" stroke="currentColor"/></svg><span><strong>{t("Replay reveal","Ulang reveal")}</strong><span>{t("MOVE CURSOR TO EXPLORE","GERAK CURSOR UNTUK CUBA")}</span></span></button>
 <div className="social-links"><button className="visor-toggle" aria-pressed={reveal} onClick={()=>setReveal(v=>!v)}>{t("Dev mode","Mod dev")}<span className="toggle-mark" aria-hidden="true">{reveal?"−":"+"}</span></button><a href="https://www.instagram.com/syaaakiirr/" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.tiktok.com/@syaakiirrr" target="_blank" rel="noreferrer">TikTok</a></div></footer>
 </section>
 <AboutProfile language={language}/>
 <Services language={language}/>
 <ProjectFolders language={language}/>
 <MotionReel language={language}/>
 <WorkGallery language={language}/>
 <SiteFooter language={language}/>
 <dialog ref={dialogRef} className="profile-dialog" aria-labelledby="dialog-title" onCancel={()=>setWorkOpen(false)} onClose={()=>setWorkOpen(false)} onClick={e=>{if(e.target===e.currentTarget)setWorkOpen(false);}}><div className="dialog-content"><button className="dialog-close" onClick={()=>setWorkOpen(false)} aria-label={t("Close dialog","Tutup dialog")}>×</button><span className="dialog-label">{t("BUILT INDEPENDENTLY","DIBINA SENDIRI")}</span><h2 id="dialog-title">{t("Selected work","Projek pilihan")}</h2><div className="project-links">{projects.map(p=><a key={p.name} href={p.url} target="_blank" rel="noreferrer"><strong>{p.name}</strong><span>{p[language]}</span><small>{p.stack}</small></a>)}</div></div></dialog>
 </main>;
}
function MalaysiaFlag(){const points=Array.from({length:28},(_,i)=>{const a=-Math.PI/2+i*Math.PI/14,r=i%2?1.2:2.6;return `${9.8+Math.cos(a)*r},${4.1+Math.sin(a)*r}`;}).join(" ");return <svg viewBox="0 0 28 14" className="malaysia-flag" aria-hidden="true"><path fill="#cc142b" d="M0 0h28v14H0z"/>{Array.from({length:7},(_,i)=><path key={i} fill="#fff" d={`M0 ${i*2+1}h28v1H0z`}/>)}<path fill="#082b75" d="M0 0h14v8H0z"/><circle cx="4.6" cy="4" r="2.8" fill="#ffd33d"/><circle cx="5.5" cy="3.5" r="2.35" fill="#082b75"/><polygon points={points} fill="#ffd33d"/></svg>}
function MetaIcon({building=false}:{building?:boolean}){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d={building?"M4 21V7h10v14M14 11h6v10M2 21h20M8 3h6v4M7 10h4M7 14h4M7 18h4M17 14h1M17 18h1":"m8 5-6 7 6 7M16 5l6 7-6 7M14 3l-4 18"}/></svg>}


