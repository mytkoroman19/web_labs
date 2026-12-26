import { createContext, useContext, useState } from "react";

const ClipsContext = createContext(null);

export function ClipsProvider({ children }) {
  const [playlist, setPlaylist] = useState([]);

  const isInPlaylist = (id) => playlist.includes(id);

  const togglePlaylist = (id) => {
    setPlaylist((current) =>
      current.includes(id) ? current.filter((clipId) => clipId !== id) : [...current, id]
    );
  };

  const value = { playlist, isInPlaylist, togglePlaylist };

  return <ClipsContext.Provider value={value}>{children}</ClipsContext.Provider>;
}

export function useClips() {
  return useContext(ClipsContext);
}
