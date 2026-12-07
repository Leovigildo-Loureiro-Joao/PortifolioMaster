import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useLanguage } from "../../i18n/LanguageContext";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { language, toggleLanguage } = useLanguage();
  const en = language === "en";
  const links = [
    { id: "home", label: en ? "Home" : "Início" },
    { id: "servicos", label: en ? "Services" : "Serviços" },
    { id: "projecto", label: en ? "Case studies" : "Projectos" },
    { id: "quemSou", label: en ? "About" : "Sobre mim" },
    { id: "contacto", label: en ? "Contact" : "Contacto" },
  ];
  const handleNavClick = (id: string) => {
    setIsMenuOpen(false);
    if (location.pathname !== "/") { navigate("/", { state: { scrollTo: id } }); return; }
    window.history.replaceState(null, "", `/#${id}`);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  return <header className="fixed top-0 z-50 w-full border-b border-slate-800/80 bg-[#050914]/90 px-5 backdrop-blur-xl sm:px-8 md:px-12">
    <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between">
      <button onClick={() => handleNavClick("home")} className="font-mono text-sm font-bold tracking-tight text-slate-100">L<span className="text-primary">.</span>JOAO<span className="ml-2 text-xs font-normal text-slate-500">/ SOFTWARE</span></button>
      <button className="rounded border border-slate-700 px-2.5 py-1 font-mono text-xs text-slate-300 md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label={en ? "Toggle menu" : "Abrir menu"}>{isMenuOpen ? "CLOSE" : "MENU"}</button>
      <div className={`${isMenuOpen ? "flex" : "hidden"} absolute left-0 top-[72px] w-full flex-col gap-1 border-b border-slate-800 bg-[#050914] p-5 md:static md:flex md:w-auto md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0`}>
        {links.map(({ id, label }) => <button key={id} onClick={() => handleNavClick(id)} className="rounded px-2 py-2 text-left text-sm text-slate-400 transition hover:text-primary md:py-1">{label}</button>)}
        <button onClick={toggleLanguage} className="mt-2 w-fit rounded-md border border-slate-700 px-3 py-1.5 font-mono text-xs text-primary transition hover:border-primary md:mt-0" aria-label={en ? "Switch to Portuguese" : "Mudar para inglês"}>{en ? "EN · PT" : "PT · EN"}</button>
      </div>
    </nav>
  </header>;
};

