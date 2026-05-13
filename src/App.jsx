import React, { useState } from 'react';
import Header from './header';
import Sidebar from './sidebar';
import Content from './content';
import Icon from './components/IconSprite';
import { sidebarContext } from './context/sidebarContext';
import ToastContainer from './components/Toast/ToastContainer';
import ConfirmModal from './components/ConfirmModal';
import { ModalProvider } from './components/ModalSystem';
import ModalContainerConfirm from './components/Modal/ModalContainerConfirm';


const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // const [sidebarMini, setSidebarMini] = useState(false);


  return (
    // <ModalProvider>
      <div>
        <Icon />
        <sidebarContext.Provider value={{
          sidebarOpen,
          setSidebarOpen,
          // sidebarMini,
          // setSidebarMini
        }}>
          <Header />
          <Content />
          <Sidebar />
          {sidebarOpen && (
            <div
              className="fixed inset-0 z-40  bg-black/40 md:hidden"
              onClick={() => setSidebarOpen(false)}
            ></div>
          )}
        </sidebarContext.Provider>
        <ToastContainer />
        {/* <ConfirmModal /> */}
          <ModalContainerConfirm/>
          {/* </ModalProvider> */}
      </div>
  );
}

export default App;

