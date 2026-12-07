import { FiCode, FiDatabase, FiTool } from "react-icons/fi";
import { useLanguage } from "../i18n/LanguageContext";

export const Services = () => {
  const { language } = useLanguage();
  const en = language === "en";
  const services = en ? [
    { icon: FiCode, title: "Web applications", description: "Responsive platforms and dashboards designed around your team's workflow." },
    { icon: FiDatabase, title: "APIs & business systems", description: "Secure backends, integrations and management systems built to grow with your business." },
    { icon: FiTool, title: "Technical consulting", description: "Architecture reviews, planning and practical guidance to move an existing product forward." },
  ] : [
    { icon: FiCode, title: "Aplicações web", description: "Plataformas e painéis responsivos, pensados para a realidade da tua equipa." },
    { icon: FiDatabase, title: "APIs e sistemas de gestão", description: "Backends seguros, integrações e sistemas preparados para acompanhar o negócio." },
    { icon: FiTool, title: "Consultoria técnica", description: "Análise de arquitectura, planeamento e orientação prática para evoluir um produto." },
  ];
  return <section id="servicos" className="border-y border-slate-800 bg-[#09111f] px-5 py-20 sm:px-8 md:px-12">
    <div className="mx-auto max-w-7xl"><p className="font-mono text-xs uppercase tracking-[.2em] text-primary">{en ? "How I can help" : "Como posso ajudar"}</p><h2 className="mt-3 text-3xl font-bold text-slate-100 sm:text-4xl">{en ? "Services built around your goals" : "Serviços alinhados aos teus objectivos"}</h2><p className="mt-4 max-w-2xl leading-7 text-slate-400">{en ? "From a focused feature to a complete product, we define scope and next steps together." : "De uma funcionalidade específica a um produto completo, definimos o âmbito e os próximos passos em conjunto."}</p>
      <div className="mt-10 grid gap-4 md:grid-cols-3">{services.map(({ icon: Icon, title, description }, i) => <article key={title} className="rounded-xl border border-slate-800 bg-slate-950/60 p-6 transition hover:-translate-y-1 hover:border-primary/50"><div className="mb-6 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon size={21}/></div><span className="font-mono text-xs text-slate-600">0{i+1}</span><h3 className="mt-2 text-lg font-semibold text-slate-100">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{description}</p></article>)}</div>
    </div>
  </section>;
};

