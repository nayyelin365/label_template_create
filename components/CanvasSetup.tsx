'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCanvasStore } from '@/store/useCanvasStore';
import { unitToDots } from '@/utils/coordinate-converter';
import type { CanvasConfig } from '@/types';

export default function CanvasSetup() {
    const router = useRouter();
    const setCanvasConfig = useCanvasStore((state) => state.setCanvasConfig);

    const [width, setWidth] = useState<number>(4);
    const [height, setHeight] = useState<number>(6);
    const [dpi, setDpi] = useState<203 | 300 | 600>(300);
    const [unit, setUnit] = useState<'inch' | 'mm'>('inch');

    // Calculate dots
    const widthDots = unitToDots(width, unit, dpi);
    const heightDots = unitToDots(height, unit, dpi);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const config: CanvasConfig = {
            width,
            height,
            dpi,
            unit,
            widthDots,
            heightDots,
        };

        setCanvasConfig(config);
        router.push('/editor');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-6">
            <div className="w-full max-w-2xl">
                {/* Header */}
                <div className="text-center mb-8 animate-fade-in">
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-3">
                        ZPL Label Designer
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        Create professional labels with visual design tools
                    </p>
                </div>

                {/* Setup Card */}
                <div className="glass rounded-2xl shadow-2xl p-8 border border-border animate-fade-in">
                    <h2 className="text-2xl font-semibold mb-6">Canvas Setup</h2>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Unit Toggle */}
                        <div>
                            <label className="label">Unit</label>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => setUnit('inch')}
                                    className={`flex-1 py-3 rounded-lg font-medium smooth-transition ${unit === 'inch'
                                            ? 'bg-primary text-primary-foreground'
                                            : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                                        }`}
                                >
                                    Inches
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setUnit('mm')}
                                    className={`flex-1 py-3 rounded-lg font-medium smooth-transition ${unit === 'mm'
                                            ? 'bg-primary text-primary-foreground'
                                            : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                                        }`}
                                >
                                    Millimeters
                                </button>
                            </div>
                        </div>

                        {/* Dimensions */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="label">Width ({unit})</label>
                                <input
                                    type="number"
                                    value={width}
                                    onChange={(e) => setWidth(parseFloat(e.target.value) || 0)}
                                    step="0.1"
                                    min="0.1"
                                    className="input"
                                    required
                                />
                            </div>
                            <div>
                                <label className="label">Height ({unit})</label>
                                <input
                                    type="number"
                                    value={height}
                                    onChange={(e) => setHeight(parseFloat(e.target.value) || 0)}
                                    step="0.1"
                                    min="0.1"
                                    className="input"
                                    required
                                />
                            </div>
                        </div>

                        {/* DPI Selection */}
                        <div>
                            <label className="label">DPI (Dots Per Inch)</label>
                            <div className="grid grid-cols-3 gap-2">
                                {[203, 300, 600].map((dpiValue) => (
                                    <button
                                        key={dpiValue}
                                        type="button"
                                        onClick={() => setDpi(dpiValue as 203 | 300 | 600)}
                                        className={`py-3 rounded-lg font-medium smooth-transition ${dpi === dpiValue
                                                ? 'bg-primary text-primary-foreground'
                                                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                                            }`}
                                    >
                                        {dpiValue} DPI
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Calculated Dimensions */}
                        <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg p-6 border border-purple-200 dark:border-purple-800">
                            <h3 className="font-semibold mb-3 text-lg">Calculated Canvas Size</h3>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-muted-foreground mb-1">Width</p>
                                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                                        {widthDots} <span className="text-sm font-normal">dots</span>
                                    </p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground mb-1">Height</p>
                                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                        {heightDots} <span className="text-sm font-normal">dots</span>
                                    </p>
                                </div>
                            </div>
                            <div className="mt-4 pt-4 border-t border-purple-200 dark:border-purple-800">
                                <p className="text-sm text-muted-foreground">
                                    <span className="font-medium">Formula:</span> {width} {unit} × {dpi} DPI = {widthDots} dots
                                </p>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full btn btn-primary py-4 text-lg font-semibold shadow-lg hover:shadow-xl"
                        >
                            Start Designing →
                        </button>
                    </form>
                </div>

                {/* Info Footer */}
                <div className="mt-6 text-center text-sm text-muted-foreground">
                    <p>Design labels visually and generate accurate ZPL commands</p>
                </div>
            </div>
        </div>
    );
}
