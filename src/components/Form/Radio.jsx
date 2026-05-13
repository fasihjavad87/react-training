import React, { useEffect, useState } from 'react';

const Radio = ({ name, label, options, className, colorlableitem, colorradioitem, colorradioitemicon, onChange, value = '' }) => {
    // value یک مقدار string یا number است (نه آرایه)
    const [selectedValue, setSelectedValue] = useState(String(value));

    useEffect(() => {
        setSelectedValue(String(value));
    }, [value]);

    const handleChange = (optionId) => {
        const newValue = String(optionId);
        setSelectedValue(newValue);
        if (onChange) {
            onChange({ target: { name, value: newValue } });
        }
    };

    return (
        <div className={`mb-2 ${className}`}>
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    {label}
                </label>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {options.map(option => {
                    const isChecked = selectedValue === String(option.id);
                    return (
                        <label
                            key={option.id}
                            className="flex items-center cursor-pointer relative gap-1.5 group select-none"
                        >
                            <div className="relative flex items-center cursor-pointer">
                                <input
                                    type="radio"
                                    name={name}
                                    onChange={() => handleChange(option.id)}
                                    checked={isChecked}
                                    className={`peer h-5 w-5 cursor-pointer transition-all appearance-none rounded-full border border-slate-300 checked:bg-custom-blue checked:border-custom-blue ${colorradioitem}`}
                                />
                                <span className={`absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none ${colorradioitemicon}`}>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-3 w-3"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <circle cx="10" cy="10" r="5" fill="currentColor" />
                                    </svg>
                                </span>
                            </div>
                            <span className={`text-sm text-gray-700 cursor-pointer ${colorlableitem}`}>
                                {option.title}
                            </span>
                        </label>
                    );
                })}
            </div>
        </div>
    );
};

export default Radio;