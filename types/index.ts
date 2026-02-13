// Canvas Configuration Types
export interface CanvasConfig {
  width: number; // in selected unit
  height: number; // in selected unit
  dpi: 203 | 300 | 600;
  unit: 'inch' | 'mm';
  widthDots: number; // calculated
  heightDots: number; // calculated
}

// Element Types
export type ElementType = 'text' | 'barcode' | 'qrcode' | 'image' | 'line' | 'rectangle';

export interface ElementBase {
  id: string;
  type: ElementType;
  x: number; // in dots
  y: number; // in dots
  width: number; // in dots
  height: number; // in dots
  rotation: 0 | 90 | 180 | 270;
  zIndex: number;
}

// Text Element
export interface TextElement extends ElementBase {
  type: 'text';
  content: string;
  fontSize: number;
  fontType: 'A' | 'B' | 'D' | 'E' | 'F' | 'G' | 'H' | '0';
  bold: boolean;
  reverseprint: boolean;
  textAlign: 'L' | 'C' | 'R' | 'J'; // Left, Center, Right, Justify
  useFieldBlock: boolean; // Enable Field Block for multi-line text
  maxLines: number; // Maximum number of lines for Field Block
  lineSpacing: number; // Line spacing in dots
}

// Barcode Element
export type BarcodeType = 'CODE128' | 'CODE39' | 'EAN13' | 'UPCA' | 'QR';

export interface BarcodeElement extends ElementBase {
  type: 'barcode';
  barcodeType: BarcodeType;
  data: string;
  barcodeHeight: number; // in dots
  moduleWidth: number; // 1-10
  showText: boolean;
  textAbove: boolean;
}

// QR Code Element
export interface QRCodeElement extends ElementBase {
  type: 'qrcode';
  data: string;
  model: 1 | 2;
  magnification: number; // 1-10
  errorCorrection: 'H' | 'Q' | 'M' | 'L';
}

// Image Element
export interface ImageElement extends ElementBase {
  type: 'image';
  imageData: string; // base64 or data URL
  graphicName: string; // for ZPL ~DG command
  threshold: number; // 0-255 for monochrome conversion
}

// Shape Elements
export interface LineElement extends ElementBase {
  type: 'line';
  thickness: number;
  orientation: 'horizontal' | 'vertical' | 'diagonal';
}

export interface RectangleElement extends ElementBase {
  type: 'rectangle';
  borderThickness: number;
  filled: boolean;
  cornerRadius: number;
}

// Union type for all elements
export type LabelElement =
  | TextElement
  | BarcodeElement
  | QRCodeElement
  | ImageElement
  | LineElement
  | RectangleElement;

// Project Structure
export interface Project {
  id: string;
  name: string;
  canvasConfig: CanvasConfig;
  elements: LabelElement[];
  createdAt: string;
  updatedAt: string;
}

// ZPL Generation Options
export interface ZPLGeneratorOptions {
  includeComments?: boolean;
  formatOutput?: boolean;
}

// Store State
export interface CanvasStore {
  // Canvas config
  canvasConfig: CanvasConfig | null;
  setCanvasConfig: (config: CanvasConfig) => void;

  // Elements
  elements: LabelElement[];
  addElement: (element: LabelElement) => void;
  updateElement: (id: string, updates: Partial<LabelElement>) => void;
  deleteElement: (id: string) => void;
  clearElements: () => void;

  // Selection
  selectedElementIds: string[];
  selectElement: (id: string, multiSelect?: boolean) => void;
  deselectAll: () => void;

  // History (for undo/redo)
  history: LabelElement[][];
  historyIndex: number;
  undo: () => void;
  redo: () => void;

  // UI State
  showGrid: boolean;
  toggleGrid: () => void;
  zoom: number;
  setZoom: (zoom: number) => void;

  // Project
  currentProject: Project | null;
  saveProject: (name: string) => void;
  loadProject: (project: Project) => void;
}
