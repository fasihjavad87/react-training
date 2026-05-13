// components/Toast/ToastContainer.jsx
import { useState, useEffect, useCallback, useRef } from 'react';
import ToastItem from './ToastItem';

let toastId = 0;
let listeners = [];

// تابع برای صدا زدن از هر جای برنامه
export const showToast = (options) => {
    const id = ++toastId;
    const toast = {
        id,
        title: options.title || '',
        message: options.message || '',
        type: options.type || 'info',
        duration: options.duration || 3000,
        show: true,
        createdAt: Date.now(), // برای کلید یکتا
    };

    listeners.forEach(listener => listener(toast));
    return id;
};

// میانبرهای راحت‌تر
export const toast = {
    success: (message, title = 'موفقیت', options = {}) =>
        showToast({ title, message, type: 'success', ...options }),
    error: (message, title = 'خطا', options = {}) =>
        showToast({ title, message, type: 'error', ...options }),
    warning: (message, title = 'هشدار', options = {}) =>
        showToast({ title, message, type: 'warning', ...options }),
    info: (message, title = 'اطلاعیه', options = {}) =>
        showToast({ title, message, type: 'info', ...options }),
};

const ToastContainer = () => {
    const [toasts, setToasts] = useState([]);
    const timeoutsRef = useRef({});

    const closeToast = useCallback((id) => {
        setToasts(prev =>
            prev.map(toast =>
                toast.id === id ? { ...toast, show: false } : toast
            )
        );

        // clear timeout if exists
        if (timeoutsRef.current[id]) {
            clearTimeout(timeoutsRef.current[id]);
            delete timeoutsRef.current[id];
        }
    }, []);

    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(toast => toast.id !== id));
    }, []);

    useEffect(() => {
        const listener = (toast) => {
            // اضافه کردن toast جدید بدون ایجاد لرزش
            setToasts(prev => {
                // بررسی نکنه قبلاً وجود داره
                if (prev.some(t => t.id === toast.id)) return prev;
                return [toast, ...prev];
            });

            // ست کردن تایم‌اوت برای بسته شدن خودکار
            const timeoutId = setTimeout(() => {
                closeToast(toast.id);
                // حذف کامل بعد از انیمیشن
                setTimeout(() => {
                    removeToast(toast.id);
                }, 300);
            }, toast.duration);

            timeoutsRef.current[toast.id] = timeoutId;
        };

        listeners.push(listener);

        return () => {
            const index = listeners.indexOf(listener);
            if (index > -1) {
                listeners.splice(index, 1);
            }
            // پاک کردن تمام تایم‌اوت‌ها
            Object.values(timeoutsRef.current).forEach(clearTimeout);
        };
    }, [closeToast, removeToast]);

    return (
        <div
            className="fixed top-5 right-5 z-[100]"
            style={{
                display: 'flex',
                flexDirection:'column',
                // gridTemplateColumns: 'repeat(1, 1fr)',
                gap: '12px',
                direction: 'rtl'
            }}
        >
            {toasts.map(toast => (
                <div
                    key={toast.id}
                    style={{
                        transition: 'all 0.3s ease-in-out',
                        gridRow: '1',
                        opacity: toast.show ? 1 : 0,
                        transform: toast.show ? 'translateX(0) scale(1)' : 'translateX(100%) scale(0.9)',
                        pointerEvents: toast.show ? 'auto' : 'none',
                    }}
                >
                    <ToastItem
                        toast={toast}
                        onClose={() => closeToast(toast.id)}
                        onRemove={() => removeToast(toast.id)}
                    />
                </div>
            ))}
        </div>
    );
};

export default ToastContainer;