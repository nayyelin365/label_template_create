'use client';

import React, { useState, useRef, useEffect } from 'react';
import Draggable, { DraggableData, DraggableEvent } from 'react-draggable';
import { useCanvasStore } from '@/store/useCanvasStore';
import type { LabelElement } from '@/types';
import TextElementRenderer from '../elements/TextElementRenderer';
import BarcodeElementRenderer from '../elements/BarcodeElementRenderer';
import QRCodeElementRenderer from '../elements/QRCodeElementRenderer';
import RectangleElementRenderer from '../elements/RectangleElementRenderer';
import LineElementRenderer from '../elements/LineElementRenderer';

interface DraggableElementProps {
    element: LabelElement;
    scale: number;
}

type ResizeHandle = 'nw' | 'ne' | 'sw' | 'se' | 'n' | 's' | 'e' | 'w';

export default function DraggableElement({ element, scale }: DraggableElementProps) {
    const { updateElement, selectElement, selectedElementIds } = useCanvasStore();
    const [isResizing, setIsResizing] = useState(false);
    const [resizeHandle, setResizeHandle] = useState<ResizeHandle | null>(null);
    const elementRef = useRef<HTMLDivElement>(null);
    const nodeRef = useRef<HTMLDivElement>(null); // Add nodeRef for react-draggable

    const isSelected = selectedElementIds.includes(element.id);

    const handleDrag = (_e: DraggableEvent, data: DraggableData) => {
        const newX = Math.round(data.x / scale);
        const newY = Math.round(data.y / scale);
        updateElement(element.id, { x: newX, y: newY });
    };

    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        selectElement(element.id, e.shiftKey);
    };

    // Resize handlers
    const handleResizeStart = (e: React.MouseEvent, handle: ResizeHandle) => {
        e.stopPropagation();
        setIsResizing(true);
        setResizeHandle(handle);
    };

    useEffect(() => {
        if (!isResizing || !resizeHandle) return;

        const handleMouseMove = (e: MouseEvent) => {
            if (!elementRef.current) return;

            const rect = elementRef.current.getBoundingClientRect();
            const startX = element.x * scale;
            const startY = element.y * scale;
            const startWidth = element.width * scale;
            const startHeight = element.height * scale;

            let newX = element.x;
            let newY = element.y;
            let newWidth = element.width;
            let newHeight = element.height;

            const deltaX = e.clientX - rect.left;
            const deltaY = e.clientY - rect.top;

            // Calculate new dimensions based on handle
            if (resizeHandle.includes('e')) {
                newWidth = Math.max(20, Math.round(deltaX / scale));
            }
            if (resizeHandle.includes('w')) {
                const diff = Math.round((rect.left - e.clientX) / scale);
                newWidth = Math.max(20, element.width + diff);
                newX = element.x - diff;
            }
            if (resizeHandle.includes('s')) {
                newHeight = Math.max(20, Math.round(deltaY / scale));
            }
            if (resizeHandle.includes('n')) {
                const diff = Math.round((rect.top - e.clientY) / scale);
                newHeight = Math.max(20, element.height + diff);
                newY = element.y - diff;
            }

            updateElement(element.id, {
                x: newX,
                y: newY,
                width: newWidth,
                height: newHeight,
            });
        };

        const handleMouseUp = () => {
            setIsResizing(false);
            setResizeHandle(null);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isResizing, resizeHandle, element, scale, updateElement]);

    const getCursor = (handle: ResizeHandle): string => {
        const cursors: Record<ResizeHandle, string> = {
            nw: 'nwse-resize',
            ne: 'nesw-resize',
            sw: 'nesw-resize',
            se: 'nwse-resize',
            n: 'ns-resize',
            s: 'ns-resize',
            e: 'ew-resize',
            w: 'ew-resize',
        };
        return cursors[handle];
    };

    const renderElement = () => {
        switch (element.type) {
            case 'text':
                return <TextElementRenderer element={element} scale={scale} />;
            case 'barcode':
                return <BarcodeElementRenderer element={element} scale={scale} />;
            case 'qrcode':
                return <QRCodeElementRenderer element={element} scale={scale} />;
            case 'rectangle':
                return <RectangleElementRenderer element={element} scale={scale} />;
            case 'line':
                return <LineElementRenderer element={element} scale={scale} />;
            default:
                return null;
        }
    };

    const resizeHandles: ResizeHandle[] = ['nw', 'ne', 'sw', 'se', 'n', 's', 'e', 'w'];

    return (
        <Draggable
            nodeRef={nodeRef}
            position={{ x: element.x * scale, y: element.y * scale }}
            onDrag={handleDrag}
            disabled={isResizing}
            scale={1}
        >
            <div
                ref={nodeRef}
                onClick={handleClick}
                className={`absolute cursor-move ${isSelected ? 'element-selected' : ''}`}
                style={{
                    width: `${element.width * scale}px`,
                    height: `${element.height * scale}px`,
                    zIndex: element.zIndex,
                    transform: `rotate(${element.rotation}deg)`,
                    transformOrigin: 'center center',
                }}
            >
                <div
                    ref={elementRef}
                    className="w-full h-full"
                >
                    {renderElement()}
                </div>

                {/* Position indicator */}
                <div className="absolute -top-6 left-0 text-xs bg-black/70 text-white px-2 py-0.5 rounded pointer-events-none">
                    X: {element.x}, Y: {element.y}
                </div>

                {/* Resize handles - only show when selected */}
                {isSelected && (
                    <>
                        {resizeHandles.map((handle) => {
                            const isCorner = handle.length === 2;
                            const positionStyles: Record<ResizeHandle, React.CSSProperties> = {
                                nw: { top: -4, left: -4 },
                                ne: { top: -4, right: -4 },
                                sw: { bottom: -4, left: -4 },
                                se: { bottom: -4, right: -4 },
                                n: { top: -4, left: '50%', transform: 'translateX(-50%)' },
                                s: { bottom: -4, left: '50%', transform: 'translateX(-50%)' },
                                e: { right: -4, top: '50%', transform: 'translateY(-50%)' },
                                w: { left: -4, top: '50%', transform: 'translateY(-50%)' },
                            };

                            return (
                                <div
                                    key={handle}
                                    onMouseDown={(e) => handleResizeStart(e, handle)}
                                    className={`absolute bg-white border-2 border-primary hover:bg-primary hover:scale-125 smooth-transition ${isCorner ? 'w-3 h-3 rounded-full' : 'w-2 h-2 rounded-sm'
                                        }`}
                                    style={{
                                        ...positionStyles[handle],
                                        cursor: getCursor(handle),
                                        zIndex: 1000,
                                    }}
                                />
                            );
                        })}
                    </>
                )}
            </div>
        </Draggable>
    );
}
