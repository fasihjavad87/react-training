// components/ToggleMenuItem.jsx
import React, { useState, useEffect } from 'react';

const ToggleMenuItem = ({
    id,              // شناسه یکتای منو (مثلاً "users", "settings")
    icon,
    label,
    children,
    sidebarOpen,
    openMenus,       // از parent میاد
    onToggle         // از parent میاد
}) => {
    const isOpen = openMenus?.[id] || false;

    return (
        <div className={`flex flex-col ${isOpen ? 'gap-1.5' : 'gap-0'} `}>
            {/* پدر منو */}
            <div
                title={label}
                onClick={() => onToggle(id)}
                className={`flex gap-1.5 items-center text-custom-blue border-[1.4px] border-custom-blue p-2 rounded-md cursor-pointer select-none 
                    ${isOpen ? 'bg-blue-100 hover:bg-blue-200' : 'bg-blue-50 hover:bg-blue-100'} 
                    transition ${sidebarOpen ? 'justify-between' : 'justify-center'}`}
            >
                <div className='flex gap-1.5 items-center'>
                    <svg className="w-6 h-6 fill-transparent">
                        <use xlinkHref={icon}></use>
                    </svg>
                    <span className={`transition ${sidebarOpen ? '' : 'hidden'}`}>{label}</span>
                </div>
                {sidebarOpen && (
                    <svg className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                        fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                )}
            </div>

            {/* زیرمنوها */}
            <div
                className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
            >
                <div className="overflow-hidden">
                    <div className={`flex flex-col gap-1.5 ${sidebarOpen ? 'mr-4' : ''}`}>
                        {React.Children.map(children, child => {
                            return React.cloneElement(child, {
                                isParentOpen: isOpen,
                                sidebarOpen: sidebarOpen,
                                parentId: id
                            });
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ToggleMenuItem;