'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCanvasStore } from '@/store/useCanvasStore';
import { generateCompleteZPL, downloadZPL, copyZPLToClipboard } from '@/utils/zpl-generator';

export default function ExportPanel() {
    const router = useRouter();
    const canvasConfig = useCanvasStore((state) => state.canvasConfig);
    const elements = useCanvasStore((state) => state.elements);
    const undo = useCanvasStore((state) => state.undo);
    const redo = useCanvasStore((state) => state.redo);
    const historyIndex = useCanvasStore((state) => state.historyIndex);
    const history = useCanvasStore((state) => state.history);
    const clearElements = useCanvasStore((state) => state.clearElements);

    const [showZPL, setShowZPL] = useState(false);
    const [zplCode, setZplCode] = useState('');
    const [copied, setCopied] = useState(false);

    const canUndo = historyIndex > 0;
    const canRedo = historyIndex < history.length - 1;

    const handleGenerateZPL = () => {
        if (!canvasConfig) return;

        const zpl = generateCompleteZPL(elements, canvasConfig, {
            includeComments: true,
            formatOutput: true,
        });

        setZplCode(zpl);
        setShowZPL(true);
    };

    const handleDownloadZPL = () => {
        if (!canvasConfig) return;

        const zpl = generateCompleteZPL(elements, canvasConfig, {
            includeComments: true,
            formatOutput: true,
        });

        downloadZPL(zpl, 'label.zpl');
    };

    const handleCopyZPL = async () => {
        const success = await copyZPLToClipboard(zplCode);
        if (success) {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const handleSaveProject = () => {
        const projectName = prompt('Enter project name:');
        if (projectName) {
            useCanvasStore.getState().saveProject(projectName);
            alert('Project saved successfully!');
        }
    };

    const handleNewLabel = () => {
        if (confirm('Start a new label? This will clear the current canvas.')) {
            clearElements();
            router.push('/');
        }
    };

    return (
        <>
            <div className="h-16 bg-card border-b border-border flex items-center justify-between px-6">
                {/* Left Side - Logo & Actions */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={handleNewLabel}
                        className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent hover:opacity-80 smooth-transition"
                    >
                        ZPL Designer
                    </button>

                    <div className="flex items-center gap-2 ml-4">
                        <button
                            onClick={undo}
                            disabled={!canUndo}
                            className="p-2 rounded hover:bg-accent disabled:opacity-30 disabled:cursor-not-allowed smooth-transition"
                            title="Undo"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                            </svg>
                        </button>

                        <button
                            onClick={redo}
                            disabled={!canRedo}
                            className="p-2 rounded hover:bg-accent disabled:opacity-30 disabled:cursor-not-allowed smooth-transition"
                            title="Redo"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 10h-10a8 8 0 00-8 8v2m18-10l-6 6m6-6l-6-6" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Right Side - Export Actions */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={handleSaveProject}
                        className="btn btn-ghost"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                        </svg>
                        Save Project
                    </button>

                    <button
                        onClick={handleGenerateZPL}
                        className="btn btn-secondary"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                        </svg>
                        View ZPL
                    </button>

                    <button
                        onClick={handleDownloadZPL}
                        className="btn btn-primary"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        Download ZPL
                    </button>
                </div>
            </div>

            {/* ZPL Preview Modal */}
            {showZPL && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
                    <div className="bg-card rounded-2xl shadow-2xl max-w-4xl w-full max-h-[80vh] flex flex-col">
                        {/* Modal Header */}
                        <div className="flex items-center justify-between p-6 border-b border-border">
                            <h2 className="text-2xl font-semibold">Generated ZPL Code</h2>
                            <button
                                onClick={() => setShowZPL(false)}
                                className="p-2 rounded-lg hover:bg-accent smooth-transition"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="flex-1 overflow-auto p-6">
                            <pre className="bg-secondary rounded-lg p-4 text-sm font-mono overflow-x-auto">
                                {zplCode}
                            </pre>
                        </div>

                        {/* Modal Footer */}
                        <div className="flex items-center justify-end gap-3 p-6 border-t border-border">
                            <button
                                onClick={handleCopyZPL}
                                className="btn btn-secondary"
                            >
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                                {copied ? 'Copied!' : 'Copy to Clipboard'}
                            </button>

                            <button
                                onClick={handleDownloadZPL}
                                className="btn btn-primary"
                            >
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                </svg>
                                Download File
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
