import { FiArrowUpRight, FiCode, FiDatabase, FiLayers } from "react-icons/fi";
import { useLanguage } from "../../i18n/LanguageContext";

export const Home = () => {
  const { language } = useLanguage();
  const en = language === "en";
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(en ? "Hi Leovigildo, I would like to discuss a project." : "Olá Leovigildo, gostaria de falar sobre um projecto.")}`;
  const focus = ["React · TypeScript", "Java · Spring Boot", "PostgreSQL · APIs"];

  return <section id="home" className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-8 md:min-h-[88vh] md:px-12 md:pt-40">
    <div className="pointer-events-none absolute -right-24 top-28 h-80 w-80 rounded-full bg-primary/10 blur-[100px]" />
    <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[1.15fr_.85fr]">
      <div>
        <p className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[.2em] text-primary"><span className="h-2 w-2 rounded-full bg-emerald-400" />{en ? "Independent software developer · Luanda, Angola" : "Programador independente · Luanda, Angola"}</p>
        <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-slate-100 sm:text-6xl lg:text-7xl">{en ? <>I build software<br/>that <span className="text-primary">solves real problems.</span></> : <>Desenvolvo software<br/>que <span className="text-primary">resolve problemas reais.</span></>}</h1>
        <p className="mt-7 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">{en ? "I design and build web applications, APIs and business systems — from the first idea to a reliable product." : "Desenho e desenvolvo aplicações web, APIs e sistemas de gestão — da primeira ideia a um produto fiável."}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">{en ? "Discuss a project" : "Falar sobre um projecto"}<FiArrowUpRight /></a>
          <a href="#projecto" className="rounded-lg border border-slate-700 px-6 py-3 text-center font-medium text-slate-200 transition hover:border-primary hover:text-primary">{en ? "Explore case studies" : "Explorar projectos"}</a>
        </div>
        <div className="mt-9 flex flex-wrap gap-2">{focus.map((tech) => <span key={tech} className="rounded-md border border-slate-800 bg-slate-900/70 px-3 py-1.5 font-mono text-xs text-slate-400">{tech}</span>)}</div>
      </div>
      <div className="relative hidden md:block">
        <div className="rounded-2xl border border-slate-800 bg-[#0b1220] p-6 shadow-2xl shadow-black/40">
          <div className="mb-8 flex items-center gap-2 border-b border-slate-800 pb-4"><span className="h-2.5 w-2.5 rounded-full bg-rose-400"/><span className="h-2.5 w-2.5 rounded-full bg-amber-300"/><span className="h-2.5 w-2.5 rounded-full bg-emerald-400"/><span className="ml-auto font-mono text-xs text-slate-600">solution.ts</span></div>
          <div className="space-y-5 font-mono text-sm"><p className="text-slate-500">// {en ? "Turning a business need into software" : "A transformar uma necessidade em software"}</p><p><span className="text-violet-400">const</span> <span className="text-cyan-300">solution</span> = {'{'}</p><div className="space-y-4 pl-5"><p><span className="text-slate-400">frontend:</span> <span className="text-emerald-300">"React + TypeScript"</span>,</p><p><span className="text-slate-400">backend:</span> <span className="text-emerald-300">"Java + Spring Boot"</span>,</p><p><span className="text-slate-400">database:</span> <span className="text-emerald-300">"PostgreSQL"</span>,</p><p><span className="text-slate-400">focus:</span> <span className="text-amber-200">"reliable, maintainable"</span></p></div><p>{'}'}</p></div>
          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-slate-800 pt-5 text-center"><div><FiCode className="mx-auto mb-2 text-primary"/><span className="text-[10px] text-slate-500">{en ? "WEB APPS" : "APPS WEB"}</span></div><div><FiDatabase className="mx-auto mb-2 text-primary"/><span className="text-[10px] text-slate-500">APIs & DATA</span></div><div><FiLayers className="mx-auto mb-2 text-primary"/><span className="text-[10px] text-slate-500">{en ? "SYSTEMS" : "SISTEMAS"}</span></div></div>
        </div>
      </div>
    </div>
    <div className="relative mx-auto mt-16 grid max-w-7xl grid-cols-2 gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:grid-cols-4"><span>Full-stack development</span><span>Business systems</span><span>Offline-first apps</span><span>Technical consulting</span></div>
  </section>;
};
