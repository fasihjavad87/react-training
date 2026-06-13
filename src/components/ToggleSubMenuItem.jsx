// components/ToggleSubMenuItem.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';

const ToggleSubMenuItem = ({
    id,              // شناسه زیرمنو (میتونه با parent یکی باشه یا جدا)
    icon,
    label,
    href = "#",
    isParentOpen,
    sidebarOpen,
    parentId,
    classStyle,
    colorActive,
}) => {
    return (
        // <li className={`flex gap-1.5 items-center text-${colorActive ? colorActive : 'custom-blue'} p-2 rounded-md transition border-[1.4px] border-${colorActive ? colorActive : 'custom-blue'}
        //     ${isParentOpen ? 'bg-blue-50 hover:bg-blue-100' : 'bg-blue-500/50'} ${sidebarOpen ? '' : 'justify-center'} ${classStyle}`}
        // >
        //     <a href={href} className='flex gap-1.5 items-center w-full' data-parent={parentId} data-id={id}>
        //         <svg className="w-6 h-6 fill-transparent">
        //             <use xlinkHref={icon}></use>
        //         </svg>
        //         <span className={`transition ${sidebarOpen ? '' : 'hidden'}`}>{label}</span>
        //     </a>
        // </li>
        <li>
            <NavLink title={label} to={href} className={`flex gap-1.5 items-center text-custom-blue p-2 rounded-md select-none transition
            bg-blue-50 hover:bg-blue-100 ${sidebarOpen ? '' : 'justify-center'} ${classStyle}`} data-parent={parentId} data-id={id}>
                <svg className="w-6 h-6 fill-transparent">
                    <use xlinkHref={icon}></use>
                </svg>
                <span className={`transition ${sidebarOpen ? '' : 'hidden'}`}>{label}</span>
            </NavLink>
            {/* <a title={label} href={href} className={`flex gap-1.5 items-center text-custom-blue p-2 rounded-md select-none transition
            bg-blue-50 hover:bg-blue-100 ${sidebarOpen ? '' : 'justify-center'} ${classStyle}`} data-parent={parentId} data-id={id}>
                <svg className="w-6 h-6 fill-transparent">
                    <use xlinkHref={icon}></use>
                </svg>
                <span className={`transition ${sidebarOpen ? '' : 'hidden'}`}>{label}</span>
            </a> */}
        </li>
        // <li>
        //     <a href={href} className={`flex gap-1.5 items-center text-${colorActive ? (colorActive + '-500') : 'custom-blue'} p-2 rounded-md transition
        //     bg-${colorActive ? (colorActive + '-50') : 'blue-50'} hover:bg-${colorActive ? colorActive : 'blue'}-100 ${sidebarOpen ? '' : 'justify-center'} ${classStyle}`} data-parent={parentId} data-id={id}>
        //         <svg className="w-6 h-6 fill-transparent">
        //             <use xlinkHref={icon}></use>
        //         </svg>
        //         <span className={`transition ${sidebarOpen ? '' : 'hidden'}`}>{label}</span>
        //     </a>
        // </li>
    );
};

export default ToggleSubMenuItem;