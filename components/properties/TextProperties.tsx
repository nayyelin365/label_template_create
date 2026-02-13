'use client';

import { useCanvasStore } from '@/store/useCanvasStore';
import type { TextElement } from '@/types';

interface TextPropertiesProps {
    element: TextElement;
}

export default function TextProperties({ element }: TextPropertiesProps) {
    const updateElement = useCanvasStore((state) => state.updateElement);

    return (
        <div className="space-y-4">
            <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Text Settings</h4>

            <div>
                <label className="label">Content</label>
                <textarea
                    value={element.content}
                    onChange={(e) => updateElement(element.id, { content: e.target.value })}
                    className="input min-h-[80px] resize-none"
                    rows={3}
                />
            </div>

            <div>
                <label className="label">Font Size (dots)</label>
                <input
                    type="number"
                    value={element.fontSize}
                    onChange={(e) => updateElement(element.id, { fontSize: parseInt(e.target.value) || 10 })}
                    className="input"
                    min="10"
                />
            </div>

            <div>
                <label className="label">Font Type</label>
                <select
                    value={element.fontType}
                    onChange={(e) => updateElement(element.id, { fontType: e.target.value as TextElement['fontType'] })}
                    className="input"
                >
                    <option value="0">Font 0 (Default)</option>
                    <option value="A">Font A</option>
                    <option value="B">Font B</option>
                    <option value="D">Font D</option>
                    <option value="E">Font E</option>
                    <option value="F">Font F</option>
                    <option value="G">Font G</option>
                    <option value="H">Font H</option>
                </select>
            </div>

            <div>
                <label className="label">Text Alignment</label>
                <div className="grid grid-cols-4 gap-2">
                    {[
                        { value: 'L', label: 'Left', icon: '⬅️' },
                        { value: 'C', label: 'Center', icon: '↔️' },
                        { value: 'R', label: 'Right', icon: '➡️' },
                        { value: 'J', label: 'Justify', icon: '⬌' },
                    ].map((align) => (
                        <button
                            key={align.value}
                            onClick={() => updateElement(element.id, { textAlign: align.value as 'L' | 'C' | 'R' | 'J' })}
                            className={`py-2 px-1 rounded text-xs smooth-transition ${element.textAlign === align.value
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-secondary hover:bg-accent'
                                }`}
                            title={align.label}
                        >
                            {align.icon}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={element.bold}
                        onChange={(e) => updateElement(element.id, { bold: e.target.checked })}
                        className="w-4 h-4 rounded border-gray-300"
                    />
                    <span className="text-sm">Bold</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={element.reverseprint}
                        onChange={(e) => updateElement(element.id, { reverseprint: e.target.checked })}
                        className="w-4 h-4 rounded border-gray-300"
                    />
                    <span className="text-sm">Reverse Print</span>
                </label>
            </div>

            <div className="border-t border-border pt-4">
                <label className="flex items-center gap-2 cursor-pointer mb-3">
                    <input
                        type="checkbox"
                        checked={element.useFieldBlock}
                        onChange={(e) => updateElement(element.id, { useFieldBlock: e.target.checked })}
                        className="w-4 h-4 rounded border-gray-300"
                    />
                    <span className="text-sm font-medium">Use Field Block (Multi-line)</span>
                </label>

                {element.useFieldBlock && (
                    <div className="space-y-3 pl-6">
                        <div>
                            <label className="label text-xs">Max Lines</label>
                            <input
                                type="number"
                                value={element.maxLines}
                                onChange={(e) => updateElement(element.id, { maxLines: parseInt(e.target.value) || 1 })}
                                className="input"
                                min="1"
                            />
                        </div>
                        <div>
                            <label className="label text-xs">Line Spacing (dots)</label>
                            <input
                                type="number"
                                value={element.lineSpacing}
                                onChange={(e) => updateElement(element.id, { lineSpacing: parseInt(e.target.value) || 0 })}
                                className="input"
                                min="0"
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
