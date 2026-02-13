'use client';

import type { BarcodeElement } from '@/types';

interface BarcodeElementRendererProps {
    element: BarcodeElement;
    scale: number;
}

export default function BarcodeElementRenderer({ element, scale }: BarcodeElementRendererProps) {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center bg-white border border-gray-400">
            {/* Barcode representation (simplified) */}
            <div className="flex items-end justify-center gap-px flex-1 px-2">
                {Array.from({ length: 12 }).map((_, i) => (
                    <div
                        key={i}
                        className="bg-black"
                        style={{
                            width: `${element.moduleWidth * scale}px`,
                            height: `${(element.barcodeHeight * 0.6 + Math.random() * element.barcodeHeight * 0.4) * scale}px`,
                        }}
                    />
                ))}
            </div>
            {/* Barcode text */}
            {element.showText && (
                <div className="text-xs mt-1" style={{ fontSize: `${10 * scale}px` }}>
                    {element.data}
                </div>
            )}
            <div className="absolute top-1 left-1 text-xs text-gray-500 bg-white/80 px-1">
                {element.barcodeType}
            </div>
        </div>
    );
}
