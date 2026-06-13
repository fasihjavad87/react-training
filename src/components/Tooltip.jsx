// Tooltip.jsx - نسخه improved با ReactDOM.createPortal
import React, { useState, useRef, useEffect } from 'react';
import ReactDOM from 'react-dom';

const Tooltip = ({ children, content, position = 'top' }) => {
    const [show, setShow] = useState(false);
    const [coords, setCoords] = useState({ top: 0, left: 0 });
    const childRef = useRef(null);
    const tooltipRef = useRef(null);

    const positionClasses = {
        top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
        bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
        left: 'right-full top-1/2 -translate-y-1/2 mr-2',
        right: 'left-full top-1/2 -translate-y-1/2 ml-2',
    };

    const arrowClasses = {
        top: 'left-1/2 -translate-x-1/2 top-full border-t-gray-900 border-l-transparent border-r-transparent border-b-transparent',
        bottom: 'left-1/2 -translate-x-1/2 bottom-full border-b-gray-900 border-l-transparent border-r-transparent border-t-transparent',
        left: 'top-1/2 -translate-y-1/2 left-full border-l-gray-900 border-t-transparent border-b-transparent border-r-transparent',
        right: 'top-1/2 -translate-y-1/2 right-full border-r-gray-900 border-t-transparent border-b-transparent border-l-transparent',
    };

    const updatePosition = () => {
        if (childRef.current && show) {
            const rect = childRef.current.getBoundingClientRect();
            let top = 0, left = 0;
            
            switch(position) {
                case 'top':
                    top = rect.top - 10;
                    left = rect.left + rect.width / 2;
                    break;
                case 'bottom':
                    top = rect.bottom + 10;
                    left = rect.left + rect.width / 2;
                    break;
                case 'left':
                    top = rect.top + rect.height / 2;
                    left = rect.left - 10;
                    break;
                case 'right':
                    top = rect.top + rect.height / 2;
                    left = rect.right + 10;
                    break;
            }
            
            setCoords({ top, left });
        }
    };

    useEffect(() => {
        if (show) {
            updatePosition();
            window.addEventListener('scroll', updatePosition);
            window.addEventListener('resize', updatePosition);
            return () => {
                window.removeEventListener('scroll', updatePosition);
                window.removeEventListener('resize', updatePosition);
            };
        }
    }, [show, position]);

    const handleMouseEnter = () => {
        setShow(true);
    };

    const handleMouseLeave = () => {
        setShow(false);
    };

    return (
        <>
            <div
                ref={childRef}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="inline-block"
            >
                {children}
            </div>
            {show && ReactDOM.createPortal(
                <div
                    ref={tooltipRef}
                    style={{
                        position: 'fixed',
                        top: coords.top,
                        left: coords.left,
                        // transform: position === 'top' || position === 'bottom' ? 'translateX(-50%)' : 'translateY(-50%)',
                        zIndex: 9999,
                    }}
                    className="bg-gray-900 text-white text-xs rounded py-1.5 px-3 whitespace-nowrap !-translate-y-full !-translate-x-1/2"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    {content}
                    <div className={`absolute w-0 h-0 border-4 ${arrowClasses[position]}`}></div>
                </div>,
                document.body
            )}
        </>
    );
};

export default Tooltip;