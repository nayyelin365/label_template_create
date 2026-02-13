'use client';

import type { LineElement } from '@/types';

interface LineElementRendererProps {
    element: LineElement;
    scale: number;
}

export default function LineElementRenderer({ element, scale }: LineElementRendererProps) {
    if (element.orientation === 'horizontal') {
        return (
            <div
                className="w-full bg-black"
                style={{
                    height: `${element.thickness * scale}px`,
                }}
            />
        );
    }

    if (element.orientation === 'vertical') {
        return (
            <div
                className="h-full bg-black"
                style={{
                    width: `${element.thickness * scale}px`,
                }}
            />
        );
    }

    // Diagonal line
    return (
        <svg className="w-full h-full">
            <line
                x1="0"
                y1="0"
                x2={element.width * scale}
                y2={element.height * scale}
                stroke="black"
                strokeWidth={element.thickness * scale}
            />
        </svg>
    );
}
