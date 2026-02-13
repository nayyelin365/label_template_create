'use client';

import { useCanvasStore } from '@/store/useCanvasStore';
import TextProperties from './properties/TextProperties';
import BarcodeProperties from './properties/BarcodeProperties';
import QRCodeProperties from './properties/QRCodeProperties';
import RectangleProperties from './properties/RectangleProperties';
import LineProperties from './properties/LineProperties';

export default function PropertiesPanel() {
    const elements = useCanvasStore((state) => state.elements);
    const selectedElementIds = useCanvasStore((state) => state.selectedElementIds);
    const deleteElement = useCanvasStore((state) => state.deleteElement);
    const updateElement = useCanvasStore((state) => state.updateElement);

    const selectedElement = elements.find((el) => el.id === selectedElementIds[0]);

    if (!selectedElement) {
        return (
            <div className="w-80 bg-card border-l border-border p-6">
                <div className="text-center text-muted-foreground">
                    <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                    </svg>
                    <p className="text-sm">Select an element to edit its properties</p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-80 bg-card border-l border-border overflow-y-auto">
            <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold">Properties</h3>
                    <button
                        onClick={() => deleteElement(selectedElement.id)}
                        className="p-2 rounded hover:bg-destructive hover:text-destructive-foreground smooth-transition"
                        title="Delete Element"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>

                {/* Element Type Badge */}
                <div className="mb-6">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium capitalize">
                        {selectedElement.type}
                    </span>
                </div>

                {/* Common Properties */}
                <div className="space-y-4 mb-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="label">X Position (dots)</label>
                            <input
                                type="number"
                                value={selectedElement.x}
                                onChange={(e) => updateElement(selectedElement.id, { x: parseInt(e.target.value) || 0 })}
                                className="input"
                            />
                        </div>
                        <div>
                            <label className="label">Y Position (dots)</label>
                            <input
                                type="number"
                                value={selectedElement.y}
                                onChange={(e) => updateElement(selectedElement.id, { y: parseInt(e.target.value) || 0 })}
                                className="input"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="label">Width (dots)</label>
                            <input
                                type="number"
                                value={selectedElement.width}
                                onChange={(e) => updateElement(selectedElement.id, { width: parseInt(e.target.value) || 1 })}
                                className="input"
                            />
                        </div>
                        <div>
                            <label className="label">Height (dots)</label>
                            <input
                                type="number"
                                value={selectedElement.height}
                                onChange={(e) => updateElement(selectedElement.id, { height: parseInt(e.target.value) || 1 })}
                                className="input"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="label">Rotation</label>
                        <select
                            value={selectedElement.rotation}
                            onChange={(e) => updateElement(selectedElement.id, { rotation: parseInt(e.target.value) as 0 | 90 | 180 | 270 })}
                            className="input"
                        >
                            <option value="0">0°</option>
                            <option value="90">90°</option>
                            <option value="180">180°</option>
                            <option value="270">270°</option>
                        </select>
                    </div>
                </div>

                <div className="border-t border-border pt-6">
                    {/* Element-specific Properties */}
                    {selectedElement.type === 'text' && <TextProperties element={selectedElement} />}
                    {selectedElement.type === 'barcode' && <BarcodeProperties element={selectedElement} />}
                    {selectedElement.type === 'qrcode' && <QRCodeProperties element={selectedElement} />}
                    {selectedElement.type === 'rectangle' && <RectangleProperties element={selectedElement} />}
                    {selectedElement.type === 'line' && <LineProperties element={selectedElement} />}
                </div>
            </div>
        </div>
    );
}
