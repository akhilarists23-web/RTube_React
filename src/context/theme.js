import { createContext, useContext } from "react";

// A "Context" is a value that any component can read WITHOUT passing props
// through every level. We use it for the theme because the Header, and any
// future component, may need to know if dark mode is on.
export const ThemeContext = createContext(null);

// Small custom hook so components can write: const { dark, toggleTheme } = useTheme();
export function useTheme() {
  return useContext(ThemeContext);
}
