'use client';

import type { TextElement } from '@/types';

interface TextElementRendererProps {
    element: TextElement;
    scale: number;
}

export default function TextElementRenderer({ element, scale }: TextElementRendererProps) {
    const alignmentMap = {
        L: 'left',
        C: 'center',
        R: 'right',
        J: 'justify',
    };

    return (
        <div
            className="w-full h-full flex items-center bg-white border border-gray-400 px-2 overflow-hidden"
            style={{
                fontSize: `${element.fontSize * scale * 0.8}px`,
                fontWeight: element.bold ? 'bold' : 'normal',
                backgroundColor: element.reverseprint ? '#000' : '#fff',
                color: element.reverseprint ? '#fff' : '#000',
                textAlign: alignmentMap[element.textAlign] as any,
                wordWrap: 'break-word',
                whiteSpace: element.useFieldBlock ? 'pre-wrap' : 'nowrap',
            }}
        >
            {element.content}
        </div>
    );
}
