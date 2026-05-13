import React, { useState, useEffect } from 'react';

const Switch = ({
    name,
    label = null,
    value = false,
    onChange,
    onBlur,
    required = false,
    disabled = false,
    size = 'md', // sm, md, lg
    color = 'indigo',
    error = null,
    touched = false,
    className = '',
    colorToggle = 'bg-white',
    colorWrapper = 'bg-indigo-600 dark:bg-indigo-500',
}) => {
    const [checked, setChecked] = useState(value);

    // سایزهای مختلف
    const sizes = {
        sm: { wrapper: 'w-8 h-4', toggle: 'w-3 h-3', translate: 'translate-x-4' },
        md: { wrapper: 'w-12 h-6', toggle: 'w-5 h-5', translate: 'translate-x-6' },
        lg: { wrapper: 'w-16 h-8', toggle: 'w-7 h-7', translate: 'translate-x-8' }
    };

    // const colors = {
    //     indigo: 'bg-indigo-600 dark:bg-indigo-500',
    //     blue: 'bg-blue-600 dark:bg-blue-500',
    //     green: 'bg-green-600 dark:bg-green-500',
    //     red: 'bg-red-600 dark:bg-red-500',
    //     yellow: 'bg-yellow-500 dark:bg-yellow-400'
    // };

    useEffect(() => {
        setChecked(value);
    }, [value]);

    const handleToggle = () => {
        if (disabled) return;
        
        const newValue = !checked;
        setChecked(newValue);
        
        // در React همیشه بلافاصله onChange رو صدا می‌زنیم
        if (onChange) {
            onChange(newValue, name);
        }
    };

    const handleBlur = () => {
        if (onBlur) {
            onBlur(name);
        }
    };

    const showError = error && touched;
    const currentSize = sizes[size] || sizes.md;
    // const currentColor = colors[color] || colors.indigo;
    const currentColor = colorWrapper;

    return (
        <div className={`flex flex-col gap-y-3 ${className}`}>
            {label && (
                <div className="flex items-center justify-between">
                    <label htmlFor={name} className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {label}
                        {required && <span className="text-red-500 mr-1">*</span>}
                    </label>
                    {showError && (
                        <span className="text-red-500 text-xs">{error}</span>
                    )}
                </div>
            )}

            <label className={`relative inline-flex ${currentSize.wrapper} cursor-pointer ${disabled ? 'cursor-not-allowed' : ''}`}>
                <input
                    type="checkbox"
                    id={name}
                    name={name}
                    checked={checked}
                    onChange={handleToggle}
                    onBlur={handleBlur}
                    required={required}
                    disabled={disabled}
                    className="peer sr-only"
                />
                
                <span
                    className={`absolute inset-0 rounded-full transition-colors duration-200 ease-in-out ${
                        checked ? currentColor : 'bg-gray-300 dark:bg-gray-600'
                    } ${disabled ? 'opacity-50' : ''}`}
                />
                
                <span
                    className={`absolute left-0.5 top-0.5 ${currentSize.toggle}  rounded-full shadow-md transition-transform duration-200 ease-in-out ${colorToggle} ${
                        checked ? currentSize.translate : 'translate-x-0'
                    } ${disabled ? 'opacity-50' : ''}`}
                />
            </label>

            {!label && showError && (
                <span className="text-red-500 text-xs ml-2">{error}</span>
            )}
        </div>
    );
};

export default Switch;