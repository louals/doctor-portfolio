import { createContext, useContext, useState } from "react";

// Language Context
const LanguageContext = createContext();

// Provider to wrap the whole app
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("fr"); // default French
  const toggleLang = () => setLang(lang === "fr" ? "ar" : "fr");

  return (
    <LanguageContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Hook to access language easily
export const useLanguage = () => useContext(LanguageContext);
