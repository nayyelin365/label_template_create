'use client';

import { useRef } from 'react';
import { useCanvasStore } from '@/store/useCanvasStore';
import DraggableElement from '@/components/elements/DraggableElement';

export default function Canvas() {
    const canvasConfig = useCanvasStore((state) => state.canvasConfig);
    const elements = useCanvasStore((state) => state.elements);
    const showGrid = useCanvasStore((state) => state.showGrid);
    const zoom = useCanvasStore((state) => state.zoom);
    const deselectAll = useCanvasStore((state) => state.deselectAll);
    const canvasRef = useRef<HTMLDivElement>(null);

    if (!canvasConfig) return null;

    const canvasWidth = canvasConfig.widthDots;
    const canvasHeight = canvasConfig.heightDots;

    // Scale canvas to fit viewport while maintaining aspect ratio
    const maxWidth = 800;
    const maxHeight = 1000;
    const scale = Math.min(maxWidth / canvasWidth, maxHeight / canvasHeight, 1);

    const displayWidth = canvasWidth * scale;
    const displayHeight = canvasHeight * scale;

    const handleCanvasClick = (e: React.MouseEvent) => {
        if (e.target === canvasRef.current) {
            deselectAll();
        }
    };

    return (
        <div className="flex items-center justify-center p-8 min-h-full">
            <div className="relative">
                {/* Canvas Info */}
                <div className="absolute -top-12 left-0 right-0 flex justify-between items-center text-sm text-muted-foreground">
                    <div>
                        <span className="font-medium">{canvasConfig.width} {canvasConfig.unit}</span> ×
                        <span className="font-medium"> {canvasConfig.height} {canvasConfig.unit}</span>
                        <span className="ml-2">({canvasWidth} × {canvasHeight} dots)</span>
                    </div>
                    <div>
                        <span className="font-medium">{canvasConfig.dpi} DPI</span>
                    </div>
                </div>

                {/* Canvas Container */}
                <div
                    ref={canvasRef}
                    onClick={handleCanvasClick}
                    className={`relative bg-white shadow-2xl border-2 border-gray-300 ${showGrid ? 'canvas-grid' : ''
                        }`}
                    style={{
                        width: `${displayWidth}px`,
                        height: `${displayHeight}px`,
                        transform: `scale(${zoom})`,
                        transformOrigin: 'top left',
                    }}
                >
                    {/* Render Elements */}
                    {elements.map((element) => (
                        <DraggableElement
                            key={element.id}
                            element={element}
                            scale={scale}
                        />
                    ))}

                    {/* Corner Markers */}
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary"></div>
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary"></div>
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary"></div>
                </div>

                {/* Zoom Controls */}
                <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 flex items-center gap-2 bg-card rounded-lg shadow-lg px-4 py-2 border border-border">
                    <button
                        onClick={() => useCanvasStore.getState().setZoom(zoom - 0.1)}
                        className="w-8 h-8 rounded hover:bg-accent flex items-center justify-center"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                        </svg>
                    </button>
                    <span className="text-sm font-medium min-w-[60px] text-center">
                        {Math.round(zoom * 100)}%
                    </span>
                    <button
                        onClick={() => useCanvasStore.getState().setZoom(zoom + 0.1)}
                        className="w-8 h-8 rounded hover:bg-accent flex items-center justify-center"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                    </button>
                    <button
                        onClick={() => useCanvasStore.getState().setZoom(1)}
                        className="ml-2 px-3 py-1 text-xs rounded bg-secondary hover:bg-accent"
                    >
                        Reset
                    </button>
                </div>
            </div>
        </div>
    );
}
