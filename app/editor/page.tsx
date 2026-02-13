'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCanvasStore } from '@/store/useCanvasStore';
import Canvas from '@/components/Canvas';
import Toolbar from '@/components/Toolbar';
import PropertiesPanel from '@/components/PropertiesPanel';
import ExportPanel from '@/components/ExportPanel';

export default function EditorPage() {
    const router = useRouter();
    const canvasConfig = useCanvasStore((state) => state.canvasConfig);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        if (!canvasConfig) {
            router.push('/');
        }
    }, [canvasConfig, router]);

    if (!mounted || !canvasConfig) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-muted-foreground">Loading editor...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-screen flex flex-col bg-background">
            {/* Top Bar */}
            <ExportPanel />

            {/* Main Editor Area */}
            <div className="flex-1 flex overflow-hidden">
                {/* Left Toolbar */}
                <Toolbar />

                {/* Canvas Area */}
                <div className="flex-1 overflow-auto bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
                    <Canvas />
                </div>

                {/* Right Properties Panel */}
                <PropertiesPanel />
            </div>
        </div>
    );
}
