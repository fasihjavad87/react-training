import React, { useContext } from 'react';
import { sidebarContext } from './context/sidebarContext';

const Header = () => {
    const { sidebarOpen, setSidebarOpen } = useContext(sidebarContext);

    const handleToggleMenu = () => {
        setSidebarOpen(!sidebarOpen)
    }

    return (
        <header className={`bg-white border border-gray-300 fixed m-1.5 rounded-md top-0 left-0 h-app-header-h text-black transition-[right] transform z-[30] right-0  ${sidebarOpen ? 'md:right-[calc(var(--spacing-app-sidebar-w)+6px)]' : 'md:right-[calc(var(--spacing-app-sidebar-w-mobile)+6px)]'}   `}>
            <div className='w-full h-full flex items-center p-2 gap-2'>
                <button className='p-2 ml-3 rounded-md bg-blue-50 hover:bg-blue-100 text-custom-blue transition cursor-pointer' onClick={handleToggleMenu}>
                    <svg className="w-6 h-6 fill-transparent">
                        {/* {sidebarOpen ? (
                            <use xlinkHref="#icon-close-circle"></use>
                        ) : (
                            <use xlinkHref="#icon-dashboard"></use>
                        )} */}
                        <use xlinkHref="#icon-dashboard"></use>
                    </svg>
                </button>
                {/* <button className='p-1 ml-3 rounded-md bg-white text-custom-blue' onClick={handleToggleMenu}>
                    <svg className="w-6 h-6 fill-transparent">
                        <use xlinkHref="#icon-dashboard"></use>
                    </svg>
                </button> */}
                Header
                <button className='hidden' onClick={handleToggleMenu}>click me!</button>
            </div>
        </header>
    );
}

export default Header;
