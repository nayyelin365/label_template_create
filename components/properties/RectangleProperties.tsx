'use client';

import { useCanvasStore } from '@/store/useCanvasStore';
import type { RectangleElement } from '@/types';

interface RectanglePropertiesProps {
    element: RectangleElement;
}

export default function RectangleProperties({ element }: RectanglePropertiesProps) {
    const updateElement = useCanvasStore((state) => state.updateElement);

    return (
        <div className="space-y-4">
            <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Rectangle Settings</h4>

            <div>
                <label className="label">Border Thickness (dots)</label>
                <input
                    type="number"
                    value={element.borderThickness}
                    onChange={(e) => updateElement(element.id, { borderThickness: parseInt(e.target.value) || 1 })}
                    className="input"
                    min="1"
                />
            </div>

            <div>
                <label className="label">Corner Radius (dots)</label>
                <input
                    type="number"
                    value={element.cornerRadius}
                    onChange={(e) => updateElement(element.id, { cornerRadius: parseInt(e.target.value) || 0 })}
                    className="input"
                    min="0"
                />
            </div>

            <div>
                <label className="flex items-center gap-2 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={element.filled}
                        onChange={(e) => updateElement(element.id, { filled: e.target.checked })}
                        className="w-4 h-4 rounded border-gray-300"
                    />
                    <span className="text-sm">Filled</span>
                </label>
            </div>
        </div>
    );
}
