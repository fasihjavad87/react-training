import React, { useState, useEffect, useRef } from 'react';

const SearchableSelect = ({
    name,
    model = [],
    value = null,
    onChange,
    onBlur, // اضافه شد
    searchable = true,
    searchFields = ['title', 'e_name'],
    displayField = 'title',
    displayValue = null,
    valueField = 'id',
    subField = null,
    subToField = false,
    placeholder = 'انتخاب کنید',
    searchPlaceholder = 'جستجو...',
    clearText = null,
    noResultsText = 'موردی یافت نشد',
    noItemsText = 'هیچ آیتمی موجود نیست',
    icon = null,
    iconHeader = false,
    iconToField = false,
    iconItems = false,
    required = false,
    label = null,
    isEnum = false,
    autoFocusSearch = true,
    clearSearchOnClose = true,
    error = null,
    touched = false,
    className = ''
}) => {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [selectedItem, setSelectedItem] = useState(value);
    const [isTouched, setIsTouched] = useState(false); // اضافه شد برای track کردن touched
    const searchInputRef = useRef(null);
    const wrapperRef = useRef(null);
    const buttonRef = useRef(null); // اضافه شد برای رفرنس دکمه

    // همگام‌سازی با مقدار خارجی
    useEffect(() => {
        setSelectedItem(value);
    }, [value]);

    // فوکوس روی جستجو هنگام باز شدن
    useEffect(() => {
        if (open && searchable && autoFocusSearch) {
            setTimeout(() => {
                if (searchInputRef.current) {
                    searchInputRef.current.focus();
                    const length = searchInputRef.current.value.length;
                    searchInputRef.current.setSelectionRange(length, length);
                }
            }, 100);
        }

        if (!open && clearSearchOnClose) {
            setSearch('');
        }
    }, [open, searchable, autoFocusSearch, clearSearchOnClose]);

    // بستن هنگام کلیک خارج
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setOpen(false);
                // وقتی dropdown بسته شد و مقدار تغییر کرده بود، onBlur رو صدا بزن
                if (isTouched && onBlur) {
                    onBlur(name);
                }
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isTouched, onBlur, name]);

    // فیلتر کردن آیتم‌ها
    const filteredItems = () => {
        if (!searchable || !search) return model;

        return model.filter(item => {
            return searchFields.some(field => {
                if (item[field]) {
                    return item[field].toString().toLowerCase().includes(search.toLowerCase());
                }
                return false;
            });
        });
    };

    // پیدا کردن آیتم انتخاب شده
    const getSelectedItem = () => {
        if (!selectedItem) return null;

        if (isEnum) {
            return model.find(item => item[valueField] == selectedItem) || null;
        }
        return model.find(item => item.id == selectedItem) || null;
    };

    // دریافت متن نمایشی
    const getDisplayText = (item) => {
        if (!item) return '';

        if (displayValue && item[displayValue]) {
            return item[displayValue];
        }

        if (isEnum && item.label) {
            return item.label;
        }

        if (isEnum && item[displayField]) {
            return item[displayField];
        }

        return item[displayField] || 'بدون عنوان';
    };

    // دریافت متن دوم
    const getSubText = (item) => {
        if (!item || !subField || !item[subField]) return '';
        return item[subField];
    };

    // دریافت حرف اول
    const getInitial = (item) => {
        if (!item) return '';
        const text = getDisplayText(item);
        return text.charAt(0).toUpperCase();
    };

    // انتخاب آیتم
    const selectItem = (itemId) => {
        const oldValue = selectedItem;
        setSelectedItem(itemId);
        setOpen(false);

        // اگر مقدار تغییر کرده بود، touched رو true کن
        if (oldValue !== itemId) {
            setIsTouched(true);
        }

        if (clearSearchOnClose) {
            setSearch('');
        }
        if (onChange) {
            onChange(itemId, name);
        }

        // بعد از انتخاب، onBlur رو صدا بزن برای اعتبارسنجی
        if (onBlur) {
            onBlur(name);
        }
    };

    // پاک کردن انتخاب
    const clearSelection = () => {
        const oldValue = selectedItem;
        setSelectedItem('');
        setOpen(false);

        // اگر مقدار تغییر کرده بود، touched رو true کن
        if (oldValue !== '') {
            setIsTouched(true);
        }

        if (clearSearchOnClose) {
            setSearch('');
        }
        if (onChange) {
            onChange('', name);
        }

        // بعد از پاک کردن، onBlur رو صدا بزن برای اعتبارسنجی
        if (onBlur) {
            onBlur(name);
        }
    };

    // هندل کردن فوکوس روی دکمه
    const handleButtonFocus = () => {
        // وقتی دکمه فوکوس شد، می‌تونیم touched رو true کنیم
        // اما بهتره که در onBlur انجام بشه
    };

    // هندل کردن blur دکمه
    const handleButtonBlur = () => {
        // فقط وقتی dropdown باز نیست، onBlur رو صدا بزن
        if (!open && !isTouched && selectedItem === undefined) {
            setIsTouched(true);
            if (onBlur) {
                onBlur(name);
            }
        } else if (!open && onBlur) {
            // اگر dropdown بسته شده و قبلاً touched نبوده
            if (!isTouched) {
                setIsTouched(true);
            }
            if (onBlur) {
                onBlur(name);
            }
        }
    };

    // محاسبه اینکه آیا error نمایش داده بشه
    const showError = error && (touched || isTouched);
    // برای required بودن و خالی بودن مقدار
    const isValid = required ? (selectedItem && selectedItem !== '') : true;

    const selectedItemData = getSelectedItem();
    const items = filteredItems();

    return (
        <div className={`md:col-span-3 ${className}`} ref={wrapperRef}>
            {label && (
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 select-none">
                    <div className="flex items-center gap-1">
                        {icon && iconHeader && (
                            <svg className="w-18px h-18px fill-transparent">
                                <use xlinkHref={`#${icon}`}></use>
                            </svg>
                        )}
                        <span>{label}</span>
                        {required && <span className="text-red-500">*</span>}
                    </div>
                </label>
            )}

            <div className="relative">
                <button
                    ref={buttonRef}
                    onClick={() => setOpen(!open)}
                    onFocus={handleButtonFocus}
                    onBlur={handleButtonBlur}
                    type="button"
                    className={`w-full pr-3 pl-1.5 py-2.5 text-right border rounded-lg bg-white dark:bg-gray-700 text-gray-700 dark:text-white flex items-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-600 transition-all group ${open
                            ? 'border-blue-500 ring-1 ring-blue-500'
                            : showError && !isValid
                                ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200 dark:focus:ring-red-800'
                                : 'border-gray-300 dark:border-gray-600'
                        }`}
                    title={selectedItemData ? getDisplayText(selectedItemData) : ''}
                >
                    <div className="flex-1 min-w-0">
                        {selectedItemData ? (
                            <div className="flex items-center gap-2">
                                {iconToField && (
                                    <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-300 text-xs font-bold flex-shrink-0">
                                        {getInitial(selectedItemData)}
                                    </div>
                                )}
                                <div className="truncate text-sm">
                                    <div className="font-medium truncate">{getDisplayText(selectedItemData)}</div>
                                    {subToField && getSubText(selectedItemData) && (
                                        <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                            {getSubText(selectedItemData)}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="text-gray-500 dark:text-gray-400 text-sm flex items-center gap-2">
                                {iconToField && (
                                    <div className="w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                                        {icon ? (
                                            <svg className="w-4 h-4 fill-transparent">
                                                <use xlinkHref={`#${icon}`}></use>
                                            </svg>
                                        ) : (
                                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                            </svg>
                                        )}
                                    </div>
                                )}
                                <span>{placeholder}</span>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-1 flex-shrink-0">
                        <svg
                            className={`w-4 h-4 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`}
                            fill="none" stroke="currentColor" viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                    </div>
                </button>

                {/* پنل جستجو - همینطور باقی می‌مونه */}
                {open && (
                    <div className="absolute z-50 mt-1 w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-xl max-h-[250px] overflow-auto">
                        {searchable && (
                            <div className="sticky select-none z-10 top-0 bg-white dark:bg-gray-800 p-2 border-b border-gray-200 dark:border-gray-700">
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        ref={searchInputRef}
                                        placeholder={searchPlaceholder}
                                        className="w-full pl-9 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-white focus:border-blue-500 text-sm"
                                        autoComplete="off"
                                        onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
                                    />
                                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                                        <svg className="w-18px h-18px fill-transparent">
                                            <use xlinkHref="#icon-search"></use>
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="p-1 flex flex-col gap-1">
                            {/* گزینه پاک کردن */}
                            {model.length > 0 && !(search && items.length === 0) && (
                                <div
                                    onClick={clearSelection}
                                    className={`pl-3 pr-1.5 py-2 relative hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer flex items-center justify-between transition-colors rounded-md ${!selectedItem ? 'bg-gray-100 dark:bg-gray-700' : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                                        }`}
                                >
                                    <div className="flex items-center gap-2 select-none">
                                        {iconItems && (
                                            <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-200 dark:bg-gray-600">
                                                {icon ? (
                                                    <svg className="w-18px h-18px text-gray-600 dark:text-gray-300 fill-transparent">
                                                        <use xlinkHref={`#${icon}`}></use>
                                                    </svg>
                                                ) : (
                                                    <svg className="w-18px h-18px text-gray-600 dark:text-gray-300 fill-transparent">
                                                        <use xlinkHref="#icon-x-circle"></use>
                                                    </svg>
                                                )}
                                            </div>
                                        )}
                                        <div>
                                            <div className="font-semibold text-sm text-gray-800 dark:text-gray-200">
                                                {clearText || placeholder}
                                            </div>
                                        </div>
                                    </div>
                                    {!selectedItem && (
                                        <span className="absolute top-1 left-1 bg-indigo-300 text-indigo-600 p-0.5 rounded-sm">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                                            </svg>
                                        </span>
                                    )}
                                </div>
                            )}

                            {/* لیست آیتم‌ها */}
                            {items.length > 0 ? (
                                items.map((item, index) => (
                                    <div
                                        key={item.id || item.value || index}
                                        onClick={() => selectItem(isEnum ? item[valueField] : item.id)}
                                        className={`relative pl-3 pr-1.5 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer flex items-center justify-between rounded-md transition-colors select-none ${selectedItem == (isEnum ? item[valueField] : item.id)
                                            ? 'bg-blue-50 dark:bg-blue-900/20'
                                            : ''
                                            }`}
                                    >
                                        <div className="grid grid-cols-[auto,1fr] gap-2 items-center grid-flow-col">
                                            {iconItems && (
                                                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-300 text-sm font-bold">
                                                    {getInitial(item)}
                                                </div>
                                            )}
                                            <div className="min-w-0">
                                                <div className="font-semibold text-sm text-gray-800 dark:text-gray-200 truncate">
                                                    {getDisplayText(item)}
                                                </div>
                                                {getSubText(item) && (
                                                    <div className="text-xs text-gray-600 dark:text-gray-400 truncate">
                                                        {getSubText(item)}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        {selectedItem == (isEnum ? item[valueField] : item.id) && (
                                            <span className="absolute top-1 left-1 bg-indigo-300 text-indigo-600 p-0.5 rounded-sm">
                                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                                                </svg>
                                            </span>
                                        )}
                                    </div>
                                ))
                            ) : model.length === 0 ? (
                                <div className="px-3 py-4 text-center text-gray-500 dark:text-gray-400">
                                    <svg className="w-8 h-8 mx-auto mb-2 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                    <div className="text-sm">{noItemsText}</div>
                                </div>
                            ) : (
                                <div className="px-3 py-4 text-center text-gray-500 dark:text-gray-400">
                                    <svg className="w-8 h-8 mx-auto mb-2 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                    <div className="text-sm">{noResultsText}</div>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* نمایش خطا - مشابه کامپوننت Input */}
            {showError && !isValid && (
                <div className="mt-1.5 flex items-center gap-1.5 text-red-500 animate-shake">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-xs md:text-sm">{error || `لطفاً ${label || 'این فیلد'} را انتخاب کنید`}</span>
                </div>
            )}

            {/* اگر خطای custom از بیرون اومده باشه */}
            {error && !required && showError && (
                <span className="text-red-500 text-sm mt-1 block">{error}</span>
            )}
        </div>
    );
};

export default SearchableSelect;