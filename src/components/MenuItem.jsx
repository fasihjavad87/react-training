// components/MenuItem.jsx
import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

const MenuItem = ({
    id,              // شناسه یکتای منو (مثلاً "users", "settings")
    icon,
    label,
    href,
    sidebarOpen,
    classStyle,
}) => {

    return (
        <li >
            <NavLink title={label} to={href} className={`flex gap-1.5 items-center bg-blue-50 hover:bg-blue-100 text-custom-blue p-2 cursor-pointer select-none rounded-md transition ${sidebarOpen ? '' : 'justify-center'} ${classStyle}`}>
                <svg className="w-6 h-6 fill-transparent">
                    <use xlinkHref={icon}></use>
                </svg>
                <span className={`transition ${sidebarOpen ? '' : 'hidden'}`}>{label}</span>
            </NavLink>
            {/* <a title={label} href={href} className={`flex gap-1.5 items-center bg-blue-50 hover:bg-blue-100 text-custom-blue p-2 cursor-pointer select-none rounded-md transition ${sidebarOpen ? '' : 'justify-center'} ${classStyle}`}>
                <svg className="w-6 h-6 fill-transparent">
                    <use xlinkHref={icon}></use>
                </svg>
                <span className={`transition ${sidebarOpen ? '' : 'hidden'}`}>{label}</span>
            </a> */}
        </li>
    );
}

export default MenuItem;