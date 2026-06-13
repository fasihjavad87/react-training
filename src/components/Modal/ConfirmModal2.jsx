import { useEffect, useRef, useState } from 'react';

const variantStyles = {
    warning: {
        iconBg: 'bg-yellow-100',
        iconColor: 'text-yellow-600',
        button: 'bg-yellow-500 hover:bg-yellow-600',
    },

    danger: {
        iconBg: 'bg-red-100',
        iconColor: 'text-red-600',
        button: 'bg-red-500 hover:bg-red-600',
    },

    success: {
        iconBg: 'bg-green-100',
        iconColor: 'text-green-600',
        button: 'bg-green-500 hover:bg-green-600',
    },

    info: {
        iconBg: 'bg-blue-100',
        iconColor: 'text-blue-600',
        button: 'bg-blue-500 hover:bg-blue-600',
    },
};

const ConfirmModal2 = ({ modal, onClose }) => {

    const [mounted, setMounted] = useState(false);
    const [leaving, setLeaving] = useState(false);

    const modalRef = useRef(null);

    // const currentVariant = variantStyles[modal.variant];
    const currentVariant = {
        ...variantStyles[modal.variant],
        ...modal.styles,
    };

    // mount animation
    useEffect(() => {

        setMounted(true);
        // console.log(modal);

        document.body.classList.add('overflow-hidden');

        return () => {
            document.body.classList.remove('overflow-hidden');
        };

    }, []);

    // animations styles
    // useEffect(() => {

    //     const style = document.createElement('style');

    //     style.textContent = `
    //         @keyframes slideInFromMiddle {
    //             0% {
    //                 transform: translateY(30px) scale(0.96);
    //                 opacity: 0;
    //             }

    //             100% {
    //                 transform: translateY(0) scale(1);
    //                 opacity: 1;
    //             }
    //         }

    //         @keyframes slideOutToMiddle {
    //             0% {
    //                 transform: translateY(0) scale(1);
    //                 opacity: 1;
    //             }

    //             100% {
    //                 transform: translateY(30px) scale(0.96);
    //                 opacity: 0;
    //             }
    //         }

    //         @keyframes fadeBackdropIn {
    //             from {
    //                 opacity: 0;
    //             }

    //             to {
    //                 opacity: 1;
    //             }
    //         }

    //         @keyframes fadeBackdropOut {
    //             from {
    //                 opacity: 1;
    //             }

    //             to {
    //                 opacity: 0;
    //             }
    //         }

    //         .modal-slide-in {
    //             animation:
    //                 slideInFromMiddle 0.3s cubic-bezier(0.34, 1.2, 0.64, 1)
    //                 forwards;
    //         }

    //         .modal-slide-out {
    //             animation:
    //                 slideOutToMiddle 0.25s cubic-bezier(0.4, 0, 0.2, 1)
    //                 forwards;
    //         }

    //         .backdrop-in {
    //             animation: fadeBackdropIn 0.2s ease forwards;
    //         }

    //         .backdrop-out {
    //             animation: fadeBackdropOut 0.2s ease forwards;
    //         }
    //     `;

    //     document.head.appendChild(style);

    //     return () => {
    //         document.head.removeChild(style);
    //     };

    // }, []);

    const handleClose = (result) => {

        if (leaving) return;

        setLeaving(true);

        setTimeout(() => {
            onClose(result);
        }, 250);
    };

    if (!mounted) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">

            {/* backdrop */}
            <div
                onClick={() => handleClose(false)}
                className={`
                    absolute inset-0 bg-black/30 backdrop-blur-[2px]
                    ${leaving ? 'backdrop-out' : 'backdrop-in'}
                `}
            />

            {/* modal */}
            <div
                ref={modalRef}
                className={`
                    relative w-full max-w-md rounded-2xl
                    bg-white shadow-2xl overflow-hidden
                    will-change-transform
                    ${leaving ? 'slide-out' : 'slide-in'}
                `}
            >

                {/* header */}
                <div className="flex items-center gap-3 p-5 border-b border-gray-100">

                    <div className={`
                        w-12 h-12 rounded-xl flex items-center justify-center
                        ${currentVariant.iconBg}
                    `}>
                        {/* <svg
                            className={`w-6 h-6 ${currentVariant.iconColor}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M12 8v4m0 4h.01M12 3C7.03 3 3 7.03 3 12s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9z"
                            />
                        </svg> */}
                        <svg className={`w-[22px] h-[22px] ${currentVariant.iconColor}  fill-transparent`}>
                            <use xlinkHref={`#icon-${modal.icon}`}></use>
                        </svg>
                        {/* {
                            modal.icon ? (
                                <svg className={`w-[22px] h-[22px] ${currentVariant.iconColor}  fill-transparent`}>
                                    <use xlinkHref={`#icon-${modal.icon}`}></use>
                                </svg>
                            ) : (
                                <svg className={`w-[22px] h-[22px] ${currentVariant.iconColor}  fill-transparent`}>
                                    <use xlinkHref={`#icon-danger-circle`}></use>
                                </svg>
                            )
                        } */}

                    </div>

                    <div className="flex-1">
                        <h2 className="text-lg font-bold text-gray-800">
                            {modal.title}
                        </h2>
                    </div>

                    <button
                        onClick={() => handleClose(false)}
                        className="
                            w-9 h-9 flex items-center justify-center
                            rounded-lg bg-gray-100 hover:bg-gray-200
                            transition cursor-pointer
                        "
                    >
                        {/* ✕ */}
                        <i className="fa-regular fa-xmark"></i>
                    </button>

                </div>

                {/* body */}
                <div className="p-5">

                    <p className="text-sm leading-7 text-gray-600">
                        {modal.message}
                    </p>

                </div>

                {/* footer */}
                <div className="flex gap-3 p-5 pt-0">

                    {
                        modal.type === 'confirm' && (
                            <button
                                onClick={() => handleClose(false)}
                                className="
                                    flex-1 py-3 rounded-xl border
                                    border-gray-200 hover:bg-gray-100
                                    transition cursor-pointer
                                "
                            >
                                {modal.cancelText}
                            </button>
                        )
                    }

                    <button
                        onClick={() => handleClose(true)}
                        className={`
                            flex-1 py-3 rounded-xl text-white
                            transition cursor-pointer
                            ${currentVariant.button}
                        `}
                    >
                        {modal.confirmText}
                    </button>

                </div>

            </div>
        </div>
    );
};

export default ConfirmModal2;