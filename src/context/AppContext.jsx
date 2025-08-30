// context/AppContext.jsx
import { createContext, useState } from "react";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const [navmap, setNavmap] = useState("");

  return (
    <AppContext.Provider value={{ navmap, setNavmap }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
