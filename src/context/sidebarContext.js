import React, { createContext } from "react";

export const sidebarContext = createContext({
  sidebarOpen: false,
  setSidebarOpen: () => {},
});

// export const sidebarMiniContext = createContext({
//   sidebarMini: false,
//   setSidebarMini: () => {},
// });
