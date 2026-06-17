import React, { createContext, useContext, useState, useEffect } from "react";
import { getMyList, addToMyList, removeFromMyList } from "../api";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);  // logged-in profile
  const [myList, setMyList] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [notification, setNotification] = useState(null); // { msg, type }

  // Load my list when user changes
  useEffect(() => {
    if (currentUser) {
      getMyList(currentUser.id).then(setMyList).catch(console.error);
    } else {
      setMyList([]);
    }
  }, [currentUser]);

  // Show a toast notification
  const notify = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const toggleMyList = async (content) => {
    if (!currentUser) return;
    const inList = myList.some((m) => m.id === content.id);
    if (inList) {
      await removeFromMyList(currentUser.id, content.id);
      setMyList((prev) => prev.filter((m) => m.id !== content.id));
      notify(`Removed "${content.title}" from My List`, "info");
    } else {
      await addToMyList(currentUser.id, content.id);
      setMyList((prev) => [...prev, content]);
      notify(`Added "${content.title}" to My List`);
    }
  };

  const isInMyList = (id) => myList.some((m) => m.id === id);

  return (
    <AppContext.Provider
      value={{
        currentUser, setCurrentUser,
        myList, setMyList,
        searchQuery, setSearchQuery,
        notification,
        notify,
        toggleMyList,
        isInMyList,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
