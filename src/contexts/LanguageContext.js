"use client";

import { createContext, useContext, useState, useEffect } from "react";

// Create the context
const LanguageContext = createContext();

// Create a provider component
export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("En");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") || "En";
    setLanguage(savedLanguage);
  }, []);

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    localStorage.setItem("language", newLanguage);
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Create a custom hook to access the LanguageContext
export const useLanguage = () => {
  return useContext(LanguageContext);
};
