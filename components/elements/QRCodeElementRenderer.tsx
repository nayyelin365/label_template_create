'use client';

import { useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import type { QRCodeElement } from '@/types';

interface QRCodeElementRendererProps {
    element: QRCodeElement;
    scale: number;
}

export default function QRCodeElementRenderer({ element, scale }: QRCodeElementRendererProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (canvasRef.current) {
            const size = Math.min(element.width, element.height);
            QRCode.toCanvas(
                canvasRef.current,
                element.data,
                {
                    width: size * scale,
                    margin: 1,
                    errorCorrectionLevel: element.errorCorrection,
                },
                (error) => {
                    if (error) console.error('QR Code generation error:', error);
                }
            );
        }
    }, [element.data, element.errorCorrection, element.width, element.height, scale]);

    return (
        <div className="w-full h-full flex items-center justify-center bg-white border border-gray-400">
            <canvas ref={canvasRef} />
        </div>
    );
}
