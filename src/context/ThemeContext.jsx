
export const themes = {
  midnight: {
    name: "Midnight",
    background: "#0D0B1A",
    surface: "#171329",
    primary: "#8B5CF6",
    accent: "#C084FC",
    secondary: "#22D3EE",
    text: "#F3F0FF",
    muted: "#A5A0BD",
    border: "rgba(192, 132, 252, 0.2)",
  },

  cyber: {
    name: "Cyber",
    background: "#101B2D",
    surface: "#172B45",
    primary: "#06B6D4",
    accent: "#22D3EE",
    secondary: "#3B82F6",
    text: "#ECFEFF",
    muted: "#A5B7CA",
    border: "rgba(34, 211, 238, 0.2)",
  },

  crimson: {
    name: "Crimson",
    background: "#21121D",
    surface: "#351827",
    primary: "#E11D48",
    accent: "#FB7185",
    secondary: "#F9A8D4",
    text: "#FFF1F2",
    muted: "#C5A5B1",
    border: "rgba(251, 113, 133, 0.2)",
  },

  golden: {
    name: "Golden",
    background: "#201B13",
    surface: "#392D1A",
    primary: "#D97706",
    accent: "#FBBF24",
    secondary: "#FDE68A",
    text: "#FFFBEB",
    muted: "#C8B99B",
    border: "rgba(251, 191, 36, 0.2)",
  },
};


import { createContext, useContext, useEffect, useState } from "react";

export const ThemeContext = createContext();

export const useTheme = () => {
  return useContext(ThemeContext);
};

export const ThemeProvider = ({ children }) => {
  const [themeName, setThemeName] = useState(() => {
    return localStorage.getItem("wordlyTheme") || "midnight";
  });

  const activeTheme = themes[themeName] || themes.midnight;

  useEffect(() => {
    localStorage.setItem("wordlyTheme", themeName);
  }, [themeName]);

  return (
    <ThemeContext.Provider
      value={{
        themeName,
        setThemeName,
        activeTheme,
        themes,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
