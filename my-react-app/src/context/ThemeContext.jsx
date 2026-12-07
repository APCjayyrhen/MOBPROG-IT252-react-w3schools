import React, { createContext, useReducer, useEffect } from 'react';

export const ThemeContext = createContext();

const getInitialTheme = () => {
  const saved = localStorage.getItem('apc-portfolio-theme');
  return saved ? JSON.parse(saved) : { darkMode: false };
};

const themeReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return { darkMode: !state.darkMode };
    default:
      return state;
  }
};

export const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(themeReducer, undefined, getInitialTheme);

  useEffect(() => {
    localStorage.setItem('apc-portfolio-theme', JSON.stringify(state));
  }, [state]);

  return (
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
};
