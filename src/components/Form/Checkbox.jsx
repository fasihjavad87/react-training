import React, { useEffect, useState } from 'react';

const Checkbox = ({ name, label, options, className, colorlableitem, colorcheckitem, colorcheckitemicon, onChange, value = [] }) => {
    // value آرایه‌ای از idهایی است که باید چک شوند
    const [selectedValues, setSelectedValues] = useState(value);

     useEffect(() => {
        setSelectedValues(value.map(v => String(v)));
    }, [value]);

    const handleChange = (e, optionId) => {
        let newSelectedValues;
        if (e.target.checked) {
            newSelectedValues = [...selectedValues, String(optionId)];
        } else {
            newSelectedValues = selectedValues.filter(v => v !== String(optionId));
        }
        setSelectedValues(newSelectedValues);
        if (onChange) {
            onChange({ target: { name, value: newSelectedValues } });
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
                    const isChecked = selectedValues.includes(String(option.id));
                    return (
                        <label
                            key={option.id}
                            className="flex items-center cursor-pointer relative gap-1.5 group select-none"
                        >
                            <div className="relative flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    name={name}
                                    onChange={(e) => handleChange(e, option.id)}
                                    checked={isChecked}
                                    className={`peer h-5 w-5 cursor-pointer transition-all appearance-none rounded border border-slate-300 checked:bg-custom-blue checked:border-custom-blue ${colorcheckitem}`}
                                />
                                <span className={`absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none ${colorcheckitemicon}`}>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-3.5 w-3.5"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                        stroke="currentColor"
                                        strokeWidth="1"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                            clipRule="evenodd"
                                        />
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

export default Checkbox;