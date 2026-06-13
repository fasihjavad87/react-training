import React, { useEffect, useState, useRef } from 'react';

const GlobalTooltip = () => {
    const [tooltip, setTooltip] = useState({
        visible: false,
        content: '',
        x: 0,
        y: 0,
        position: 'top'
    });
    const timeoutRef = useRef();

    useEffect(() => {
        const handleMouseEnter = (event) => {
            let target = event.target;

            // check if target or parent has data-tooltip-content
            while (target && !target.getAttribute?.('data-tooltip-content')) {
                target = target.parentElement;
                if (!target || target === document.body) return;
            }

            const tooltipContent = target.getAttribute('data-tooltip-content');
            if (!tooltipContent) return;

            if (timeoutRef.current) clearTimeout(timeoutRef.current);

            const rect = target.getBoundingClientRect();
            const position = target.getAttribute('data-tooltip-position') || 'top';

            let x = rect.left + rect.width / 2;
            let y;

            switch (position) {
                case 'top':
                    y = rect.top - 8;
                    break;
                case 'bottom':
                    y = rect.bottom + 8;
                    break;
                case 'left':
                    x = rect.left - 8;
                    y = rect.top + rect.height / 2;
                    break;
                case 'right':
                    x = rect.right + 8;
                    y = rect.top + rect.height / 2;
                    break;
                default:
                    y = rect.top - 8;
            }

            setTooltip({
                visible: true,
                content: tooltipContent,
                x: x,
                y: y,
                position: position
            });
        };

        const handleMouseLeave = (event) => {
            let target = event.target;
            while (target && !target.getAttribute?.('data-tooltip-content')) {
                target = target.parentElement;
                if (!target || target === document.body) return;
            }

            if (target) {
                timeoutRef.current = setTimeout(() => {
                    setTooltip(prev => ({ ...prev, visible: true }));
                }, 50);
            }
        };

        document.addEventListener('mouseenter', handleMouseEnter, true);
        document.addEventListener('mouseleave', handleMouseLeave, true);

        return () => {
            document.removeEventListener('mouseenter', handleMouseEnter, true);
            document.removeEventListener('mouseleave', handleMouseLeave, true);
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);

    if (!tooltip.visible) return null;

    const positionStyles = {
        top: { transform: 'translateX(-50%)', marginBottom: '8px' },
        bottom: { transform: 'translateX(-50%)', marginTop: '8px' },
        left: { transform: 'translateY(-50%)', marginRight: '8px' },
        right: { transform: 'translateY(-50%)', marginLeft: '8px' }
    };

    const arrowStyles = {
        top: {
            bottom: '-4px',
            left: '50%',
            transform: 'translateX(-50%)',
            borderLeft: '4px solid transparent',
            borderRight: '4px solid transparent',
            borderTop: '4px solid #111827'
        },
        bottom: {
            top: '-4px',
            left: '50%',
            transform: 'translateX(-50%)',
            borderLeft: '4px solid transparent',
            borderRight: '4px solid transparent',
            borderBottom: '4px solid #111827'
        },
        left: {
            right: '-4px',
            top: '50%',
            transform: 'translateY(-50%)',
            borderTop: '4px solid transparent',
            borderBottom: '4px solid transparent',
            borderLeft: '4px solid #111827'
        },
        right: {
            left: '-4px',
            top: '50%',
            transform: 'translateY(-50%)',
            borderTop: '4px solid transparent',
            borderBottom: '4px solid transparent',
            borderRight: '4px solid #111827'
        }
    };

    return (
        <div
            className="fixed z-[9999] pointer-events-none tooltip-id"
            style={{
                left: tooltip.x,
                top: tooltip.y,
                ...positionStyles[tooltip.position]
            }}
        >
            <div className="relative">
                <div className="bg-gray-900 text-white text-xs rounded py-1.5 px-3 whitespace-nowrap shadow-lg font-medium">
                    {tooltip.content}
                </div>
                <div className="absolute w-0 h-0" style={arrowStyles[tooltip.position]} />
            </div>
        </div>
    );
};

export default GlobalTooltip;