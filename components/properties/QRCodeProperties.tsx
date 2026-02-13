'use client';

import { useCanvasStore } from '@/store/useCanvasStore';
import type { QRCodeElement } from '@/types';

interface QRCodePropertiesProps {
    element: QRCodeElement;
}

export default function QRCodeProperties({ element }: QRCodePropertiesProps) {
    const updateElement = useCanvasStore((state) => state.updateElement);

    return (
        <div className="space-y-4">
            <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">QR Code Settings</h4>

            <div>
                <label className="label">Data</label>
                <textarea
                    value={element.data}
                    onChange={(e) => updateElement(element.id, { data: e.target.value })}
                    className="input min-h-[80px] resize-none"
                    rows={3}
                />
            </div>

            <div>
                <label className="label">Model</label>
                <select
                    value={element.model}
                    onChange={(e) => updateElement(element.id, { model: parseInt(e.target.value) as 1 | 2 })}
                    className="input"
                >
                    <option value="1">Model 1</option>
                    <option value="2">Model 2 (Recommended)</option>
                </select>
            </div>

            <div>
                <label className="label">Magnification (1-10)</label>
                <input
                    type="number"
                    value={element.magnification}
                    onChange={(e) => updateElement(element.id, { magnification: Math.max(1, Math.min(10, parseInt(e.target.value) || 5)) })}
                    className="input"
                    min="1"
                    max="10"
                />
            </div>

            <div>
                <label className="label">Error Correction</label>
                <select
                    value={element.errorCorrection}
                    onChange={(e) => updateElement(element.id, { errorCorrection: e.target.value as 'H' | 'Q' | 'M' | 'L' })}
                    className="input"
                >
                    <option value="L">Low (7%)</option>
                    <option value="M">Medium (15%)</option>
                    <option value="Q">Quartile (25%)</option>
                    <option value="H">High (30%)</option>
                </select>
            </div>
        </div>
    );
}
