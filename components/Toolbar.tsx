'use client';

import { useCanvasStore } from '@/store/useCanvasStore';
import type { TextElement, BarcodeElement, QRCodeElement, ImageElement, LineElement, RectangleElement } from '@/types';

export default function Toolbar() {
    const addElement = useCanvasStore((state) => state.addElement);
    const elements = useCanvasStore((state) => state.elements);

    const addTextElement = () => {
        const element: TextElement = {
            id: crypto.randomUUID(),
            type: 'text',
            x: 100,
            y: 100,
            width: 400,
            height: 60,
            rotation: 0,
            zIndex: elements.length,
            content: 'Sample Text',
            fontSize: 30,
            fontType: '0',
            bold: false,
            reverseprint: false,
            textAlign: 'L',
            useFieldBlock: true,
            maxLines: 3,
            lineSpacing: 0,
        };
        addElement(element);
    };

    const addBarcodeElement = () => {
        const element: BarcodeElement = {
            id: crypto.randomUUID(),
            type: 'barcode',
            x: 100,
            y: 200,
            width: 200,
            height: 100,
            rotation: 0,
            zIndex: elements.length,
            barcodeType: 'CODE128',
            data: '123456789',
            barcodeHeight: 100,
            moduleWidth: 2,
            showText: true,
            textAbove: false,
        };
        addElement(element);
    };

    const addQRCodeElement = () => {
        const element: QRCodeElement = {
            id: crypto.randomUUID(),
            type: 'qrcode',
            x: 100,
            y: 350,
            width: 150,
            height: 150,
            rotation: 0,
            zIndex: elements.length,
            data: 'https://example.com',
            model: 2,
            magnification: 5,
            errorCorrection: 'M',
        };
        addElement(element);
    };

    const addRectangleElement = () => {
        const element: RectangleElement = {
            id: crypto.randomUUID(),
            type: 'rectangle',
            x: 100,
            y: 550,
            width: 300,
            height: 150,
            rotation: 0,
            zIndex: elements.length,
            borderThickness: 3,
            filled: false,
            cornerRadius: 0,
        };
        addElement(element);
    };

    const addLineElement = () => {
        const element: LineElement = {
            id: crypto.randomUUID(),
            type: 'line',
            x: 100,
            y: 750,
            width: 300,
            height: 5,
            rotation: 0,
            zIndex: elements.length,
            thickness: 5,
            orientation: 'horizontal',
        };
        addElement(element);
    };

    return (
        <div className="w-20 bg-card border-r border-border flex flex-col items-center py-6 gap-4">
            {/* Text Tool */}
            <button
                onClick={addTextElement}
                className="w-14 h-14 rounded-lg bg-secondary hover:bg-accent smooth-transition flex items-center justify-center group relative"
                title="Add Text"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
                <span className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 smooth-transition whitespace-nowrap pointer-events-none">
                    Text
                </span>
            </button>

            {/* Barcode Tool */}
            <button
                onClick={addBarcodeElement}
                className="w-14 h-14 rounded-lg bg-secondary hover:bg-accent smooth-transition flex items-center justify-center group relative"
                title="Add Barcode"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h2v16H3V4zm4 0h1v16H7V4zm3 0h2v16h-2V4zm4 0h1v16h-1V4zm3 0h2v16h-2V4zm4 0h1v16h-1V4z" />
                </svg>
                <span className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 smooth-transition whitespace-nowrap pointer-events-none">
                    Barcode
                </span>
            </button>

            {/* QR Code Tool */}
            <button
                onClick={addQRCodeElement}
                className="w-14 h-14 rounded-lg bg-secondary hover:bg-accent smooth-transition flex items-center justify-center group relative"
                title="Add QR Code"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="3" y="3" width="7" height="7" strokeWidth={2} />
                    <rect x="14" y="3" width="7" height="7" strokeWidth={2} />
                    <rect x="3" y="14" width="7" height="7" strokeWidth={2} />
                    <rect x="14" y="14" width="7" height="7" strokeWidth={2} />
                </svg>
                <span className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 smooth-transition whitespace-nowrap pointer-events-none">
                    QR Code
                </span>
            </button>

            {/* Rectangle Tool */}
            <button
                onClick={addRectangleElement}
                className="w-14 h-14 rounded-lg bg-secondary hover:bg-accent smooth-transition flex items-center justify-center group relative"
                title="Add Rectangle"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="4" y="6" width="16" height="12" strokeWidth={2} />
                </svg>
                <span className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 smooth-transition whitespace-nowrap pointer-events-none">
                    Rectangle
                </span>
            </button>

            {/* Line Tool */}
            <button
                onClick={addLineElement}
                className="w-14 h-14 rounded-lg bg-secondary hover:bg-accent smooth-transition flex items-center justify-center group relative"
                title="Add Line"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 19l14-14" />
                </svg>
                <span className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 smooth-transition whitespace-nowrap pointer-events-none">
                    Line
                </span>
            </button>

            <div className="flex-1" />

            {/* Grid Toggle */}
            <button
                onClick={() => useCanvasStore.getState().toggleGrid()}
                className="w-14 h-14 rounded-lg bg-secondary hover:bg-accent smooth-transition flex items-center justify-center group relative"
                title="Toggle Grid"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v16h16V4H4zm0 4h16M4 12h16M4 16h16M8 4v16m4-16v16m4-16v16" />
                </svg>
                <span className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 smooth-transition whitespace-nowrap pointer-events-none">
                    Grid
                </span>
            </button>
        </div>
    );
}
