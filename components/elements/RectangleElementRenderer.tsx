'use client';

import type { RectangleElement } from '@/types';

interface RectangleElementRendererProps {
    element: RectangleElement;
    scale: number;
}

export default function RectangleElementRenderer({ element, scale }: RectangleElementRendererProps) {
    return (
        <div
            className="w-full h-full"
            style={{
                border: element.filled ? 'none' : `${element.borderThickness * scale}px solid black`,
                backgroundColor: element.filled ? 'black' : 'transparent',
                borderRadius: `${element.cornerRadius * scale}px`,
            }}
        />
    );
}
