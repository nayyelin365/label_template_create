'use client';

import { useCanvasStore } from '@/store/useCanvasStore';
import type { LineElement } from '@/types';

interface LinePropertiesProps {
    element: LineElement;
}

export default function LineProperties({ element }: LinePropertiesProps) {
    const updateElement = useCanvasStore((state) => state.updateElement);

    return (
        <div className="space-y-4">
            <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Line Settings</h4>

            <div>
                <label className="label">Thickness (dots)</label>
                <input
                    type="number"
                    value={element.thickness}
                    onChange={(e) => updateElement(element.id, { thickness: parseInt(e.target.value) || 1 })}
                    className="input"
                    min="1"
                />
            </div>

            <div>
                <label className="label">Orientation</label>
                <select
                    value={element.orientation}
                    onChange={(e) => updateElement(element.id, { orientation: e.target.value as 'horizontal' | 'vertical' | 'diagonal' })}
                    className="input"
                >
                    <option value="horizontal">Horizontal</option>
                    <option value="vertical">Vertical</option>
                    <option value="diagonal">Diagonal</option>
                </select>
            </div>
        </div>
    );
}
