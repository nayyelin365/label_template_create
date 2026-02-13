'use client';

import { useCanvasStore } from '@/store/useCanvasStore';
import type { BarcodeElement, BarcodeType } from '@/types';

interface BarcodePropertiesProps {
    element: BarcodeElement;
}

export default function BarcodeProperties({ element }: BarcodePropertiesProps) {
    const updateElement = useCanvasStore((state) => state.updateElement);

    return (
        <div className="space-y-4">
            <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Barcode Settings</h4>

            <div>
                <label className="label">Barcode Type</label>
                <select
                    value={element.barcodeType}
                    onChange={(e) => updateElement(element.id, { barcodeType: e.target.value as BarcodeType })}
                    className="input"
                >
                    <option value="CODE128">Code 128</option>
                    <option value="CODE39">Code 39</option>
                    <option value="EAN13">EAN-13</option>
                    <option value="UPCA">UPC-A</option>
                </select>
            </div>

            <div>
                <label className="label">Data</label>
                <input
                    type="text"
                    value={element.data}
                    onChange={(e) => updateElement(element.id, { data: e.target.value })}
                    className="input"
                />
            </div>

            <div>
                <label className="label">Barcode Height (dots)</label>
                <input
                    type="number"
                    value={element.barcodeHeight}
                    onChange={(e) => updateElement(element.id, { barcodeHeight: parseInt(e.target.value) || 50 })}
                    className="input"
                    min="20"
                />
            </div>

            <div>
                <label className="label">Module Width (1-10)</label>
                <input
                    type="number"
                    value={element.moduleWidth}
                    onChange={(e) => updateElement(element.id, { moduleWidth: Math.max(1, Math.min(10, parseInt(e.target.value) || 2)) })}
                    className="input"
                    min="1"
                    max="10"
                />
            </div>

            <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={element.showText}
                        onChange={(e) => updateElement(element.id, { showText: e.target.checked })}
                        className="w-4 h-4 rounded border-gray-300"
                    />
                    <span className="text-sm">Show Text</span>
                </label>

                {element.showText && (
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={element.textAbove}
                            onChange={(e) => updateElement(element.id, { textAbove: e.target.checked })}
                            className="w-4 h-4 rounded border-gray-300"
                        />
                        <span className="text-sm">Text Above</span>
                    </label>
                )}
            </div>
        </div>
    );
}
