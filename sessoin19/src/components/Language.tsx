import React, { createContext, useContext, useMemo, useState } from "react";

type Lang = "vi" | "en";
type LangCtx = {
  language: Lang;
  setLanguage: (l: Lang) => void;
};
const LanguageContext = createContext<LangCtx | null>(null);

function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Lang>("en");
  const value = useMemo(() => ({ language, setLanguage }), [language]);
  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

const dict = {
  en: { currentLang: "Current language", welcome: "Welcome!" },
  vi: { currentLang: "Ngôn ngữ hiện tại", welcome: "Xin chào!" },
} as const;
function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  return (
    <div style={{ marginBottom: 16, color: "#ddd" }}>
      🌐 {dict[language].currentLang}:{" "}
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as Lang)}
        style={{ padding: "6px 10px", borderRadius: 8 }}
      >
        <option value="en">English</option>
        <option value="vi">Tiếng Việt</option>
      </select>
    </div>
  );
}

function Greeting() {
  const { language } = useLanguage();
  return (
    <h1 style={{ color: "white", fontSize: 40, marginTop: 12 }}>
      {dict[language].welcome}
    </h1>
  );
}


export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#1f1f1f",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div
        style={{
          padding: 24,
          borderRadius: 14,
          background: "#2b2b2b",
          minWidth: 360,
          textAlign: "center",
        }}
      >
        <LanguageProvider>
          <LanguageSwitcher />
          <Greeting />
        </LanguageProvider>
      </div>
    </div>
  );
}
