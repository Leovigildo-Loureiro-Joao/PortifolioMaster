import { createContext, useContext, useState } from "react";

type Language = "pt" | "en";
const LanguageContext = createContext<{ language: Language; toggleLanguage: () => void }>({
  language: "pt",
  toggleLanguage: () => undefined,
});

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() =>
    localStorage.getItem("portfolio-language") === "en" ? "en" : "pt",
  );
  const toggleLanguage = () => setLanguage((current) => {
    const next = current === "pt" ? "en" : "pt";
    localStorage.setItem("portfolio-language", next);
    document.documentElement.lang = next;
    return next;
  });
  return <LanguageContext.Provider value={{ language, toggleLanguage }}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);
