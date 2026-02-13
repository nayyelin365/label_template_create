'use client';

import { create } from 'zustand';
import type { CanvasStore, CanvasConfig, LabelElement, Project } from '@/types';

export const useCanvasStore = create<CanvasStore>((set, get) => ({
    // Canvas config
    canvasConfig: null,
    setCanvasConfig: (config: CanvasConfig) => set({ canvasConfig: config }),

    // Elements
    elements: [],
    addElement: (element: LabelElement) => {
        set((state) => {
            const newElements = [...state.elements, element];
            return {
                elements: newElements,
                history: [...state.history.slice(0, state.historyIndex + 1), newElements],
                historyIndex: state.historyIndex + 1,
            };
        });
    },

    updateElement: (id: string, updates: Partial<LabelElement>) => {
        set((state) => {
            const newElements = state.elements.map((el) =>
                el.id === id ? { ...el, ...updates } : el
            );
            return {
                elements: newElements,
                history: [...state.history.slice(0, state.historyIndex + 1), newElements],
                historyIndex: state.historyIndex + 1,
            };
        });
    },

    deleteElement: (id: string) => {
        set((state) => {
            const newElements = state.elements.filter((el) => el.id !== id);
            return {
                elements: newElements,
                selectedElementIds: state.selectedElementIds.filter((selectedId) => selectedId !== id),
                history: [...state.history.slice(0, state.historyIndex + 1), newElements],
                historyIndex: state.historyIndex + 1,
            };
        });
    },

    clearElements: () => {
        set({
            elements: [],
            selectedElementIds: [],
            history: [[]],
            historyIndex: 0,
        });
    },

    // Selection
    selectedElementIds: [],
    selectElement: (id: string, multiSelect = false) => {
        set((state) => {
            if (multiSelect) {
                const isSelected = state.selectedElementIds.includes(id);
                return {
                    selectedElementIds: isSelected
                        ? state.selectedElementIds.filter((selectedId) => selectedId !== id)
                        : [...state.selectedElementIds, id],
                };
            }
            return { selectedElementIds: [id] };
        });
    },

    deselectAll: () => set({ selectedElementIds: [] }),

    // History
    history: [[]],
    historyIndex: 0,

    undo: () => {
        set((state) => {
            if (state.historyIndex > 0) {
                const newIndex = state.historyIndex - 1;
                return {
                    elements: state.history[newIndex],
                    historyIndex: newIndex,
                };
            }
            return state;
        });
    },

    redo: () => {
        set((state) => {
            if (state.historyIndex < state.history.length - 1) {
                const newIndex = state.historyIndex + 1;
                return {
                    elements: state.history[newIndex],
                    historyIndex: newIndex,
                };
            }
            return state;
        });
    },

    // UI State
    showGrid: true,
    toggleGrid: () => set((state) => ({ showGrid: !state.showGrid })),

    zoom: 1,
    setZoom: (zoom: number) => set({ zoom: Math.max(0.1, Math.min(5, zoom)) }),

    // Project
    currentProject: null,

    saveProject: (name: string) => {
        const state = get();
        if (!state.canvasConfig) return;

        const project: Project = {
            id: crypto.randomUUID(),
            name,
            canvasConfig: state.canvasConfig,
            elements: state.elements,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        set({ currentProject: project });

        // Save to localStorage
        const savedProjects = JSON.parse(localStorage.getItem('zpl-projects') || '[]');
        savedProjects.push(project);
        localStorage.setItem('zpl-projects', JSON.stringify(savedProjects));
    },

    loadProject: (project: Project) => {
        set({
            currentProject: project,
            canvasConfig: project.canvasConfig,
            elements: project.elements,
            selectedElementIds: [],
            history: [project.elements],
            historyIndex: 0,
        });
    },
}));
