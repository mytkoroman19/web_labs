import { createContext, useContext, useState } from "react";
import initialClips from "../data/clips";

const ClipsContext = createContext(null);

export function ClipsProvider({ children }) {
  const [clips] = useState(initialClips);
  const [playlist, setPlaylist] = useState([]);

  const getClipById = (id) => clips.find((clip) => clip.id === Number(id));

  const isInPlaylist = (id) => playlist.includes(id);

  const togglePlaylist = (id) => {
    setPlaylist((current) =>
      current.includes(id) ? current.filter((clipId) => clipId !== id) : [...current, id]
    );
  };

  const value = { clips, getClipById, playlist, isInPlaylist, togglePlaylist };

  return <ClipsContext.Provider value={value}>{children}</ClipsContext.Provider>;
}

export function useClips() {
  return useContext(ClipsContext);
}
