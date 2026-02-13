/**
 * ZPL Command Generator
 * Generates accurate ZPL commands from element data
 */

import type {
    LabelElement,
    TextElement,
    BarcodeElement,
    QRCodeElement,
    ImageElement,
    LineElement,
    RectangleElement,
    CanvasConfig,
    ZPLGeneratorOptions,
} from '@/types';

/**
 * Generate ZPL for Text Element
 */
export function generateTextZPL(element: TextElement, options?: ZPLGeneratorOptions): string {
    const lines: string[] = [];
    const comment = options?.includeComments ? ` ^FX Text: ${element.content}` : '';

    if (comment) lines.push(comment);

    // Field Origin - use exact user-specified position
    lines.push(`^FO${element.x},${element.y}`);

    // Font selection: ^A<font>,<orientation>,<height>,<width>
    const rotation = element.rotation === 0 ? 'N' : element.rotation === 90 ? 'R' : element.rotation === 180 ? 'I' : 'B';
    lines.push(`^A${element.fontType}${rotation},${element.fontSize},${element.fontSize}`);

    // Field Block for text alignment and multi-line support
    // Note: Field Block width needs to be adjusted for rotation
    if (element.useFieldBlock) {
        // For rotated text (90° or 270°), swap width and height for Field Block
        const fbWidth = (element.rotation === 90 || element.rotation === 270) ? element.height : element.width;
        // ^FB<width>,<maxLines>,<lineSpacing>,<justification>,<hangingIndent>
        lines.push(`^FB${fbWidth},${element.maxLines},${element.lineSpacing},${element.textAlign},0`);
    }

    // Reverse print
    if (element.reverseprint) {
        lines.push('^FR');
    }

    // Field Data
    lines.push(`^FD${element.content}^FS`);

    return lines.join('\n');
}

/**
 * Generate ZPL for Barcode Element
 */
export function generateBarcodeZPL(element: BarcodeElement, options?: ZPLGeneratorOptions): string {
    const lines: string[] = [];
    const comment = options?.includeComments ? ` ^FX Barcode: ${element.barcodeType}` : '';

    if (comment) lines.push(comment);

    // Module width
    lines.push(`^BY${element.moduleWidth},3,${element.barcodeHeight}`);

    // Field Origin
    lines.push(`^FO${element.x},${element.y}`);

    // Barcode type specific commands
    const rotation = element.rotation === 0 ? 'N' : element.rotation === 90 ? 'R' : element.rotation === 180 ? 'I' : 'B';
    const printText = element.showText ? 'Y' : 'N';
    const textAbove = element.textAbove ? 'Y' : 'N';

    switch (element.barcodeType) {
        case 'CODE128':
            lines.push(`^BC${rotation},${element.barcodeHeight},${printText},${textAbove},N,A`);
            break;
        case 'CODE39':
            lines.push(`^B3${rotation},N,${element.barcodeHeight},${printText},${textAbove}`);
            break;
        case 'EAN13':
            lines.push(`^BE${rotation},${element.barcodeHeight},${printText},${textAbove}`);
            break;
        case 'UPCA':
            lines.push(`^BU${rotation},${element.barcodeHeight},${printText},${textAbove},N`);
            break;
    }

    // Field Data
    lines.push(`^FD${element.data}^FS`);

    return lines.join('\n');
}

/**
 * Generate ZPL for QR Code Element
 */
export function generateQRCodeZPL(element: QRCodeElement, options?: ZPLGeneratorOptions): string {
    const lines: string[] = [];
    const comment = options?.includeComments ? ` ^FX QR Code` : '';

    if (comment) lines.push(comment);

    // Field Origin
    lines.push(`^FO${element.x},${element.y}`);

    // QR Code command: ^BQ<orientation>,<model>,<magnification>
    const rotation = element.rotation === 0 ? 'N' : element.rotation === 90 ? 'R' : element.rotation === 180 ? 'I' : 'B';
    lines.push(`^BQ${rotation},${element.model},${element.magnification}`);

    // Field Data with error correction
    lines.push(`^FD${element.errorCorrection}A,${element.data}^FS`);

    return lines.join('\n');
}

/**
 * Generate ZPL for Image Element
 * Converts image to ZPL ^GFA format
 */
export function generateImageZPL(element: ImageElement, options?: ZPLGeneratorOptions): string {
    const lines: string[] = [];
    const comment = options?.includeComments ? ` ^FX Image: ${element.graphicName}` : '';

    if (comment) lines.push(comment);

    // Note: The actual bitmap data should be pre-processed
    // This is a placeholder for the graphic field
    // In real implementation, imageData should be converted to hex bitmap

    // Download graphic (stored in printer memory)
    // Format: ~DG<name>,<total bytes>,<bytes per row>,<data>
    // This would be generated during image upload/processing

    // Field Origin
    lines.push(`^FO${element.x},${element.y}`);

    // Recall graphic
    lines.push(`^XG${element.graphicName},${element.rotation === 0 ? 1 : element.rotation === 90 ? 2 : element.rotation === 180 ? 3 : 4},1^FS`);

    return lines.join('\n');
}

/**
 * Generate ZPL for Line Element
 */
export function generateLineZPL(element: LineElement, options?: ZPLGeneratorOptions): string {
    const lines: string[] = [];
    const comment = options?.includeComments ? ` ^FX Line` : '';

    if (comment) lines.push(comment);

    // Field Origin
    lines.push(`^FO${element.x},${element.y}`);

    // Graphic Box: ^GB<width>,<height>,<thickness>,<color>,<rounding>
    if (element.orientation === 'horizontal') {
        lines.push(`^GB${element.width},${element.thickness},${element.thickness},B,0^FS`);
    } else if (element.orientation === 'vertical') {
        lines.push(`^GB${element.thickness},${element.height},${element.thickness},B,0^FS`);
    } else {
        // Diagonal - use graphic diagonal line
        lines.push(`^GD${element.width},${element.height},${element.thickness},B,R^FS`);
    }

    return lines.join('\n');
}

/**
 * Generate ZPL for Rectangle Element
 */
export function generateRectangleZPL(element: RectangleElement, options?: ZPLGeneratorOptions): string {
    const lines: string[] = [];
    const comment = options?.includeComments ? ` ^FX Rectangle` : '';

    if (comment) lines.push(comment);

    // Field Origin
    lines.push(`^FO${element.x},${element.y}`);

    // Graphic Box: ^GB<width>,<height>,<thickness>,<color>,<rounding>
    const color = element.filled ? 'B' : 'W';
    const thickness = element.filled ? element.height : element.borderThickness;
    lines.push(`^GB${element.width},${element.height},${thickness},${color},${element.cornerRadius}^FS`);

    return lines.join('\n');
}

/**
 * Generate ZPL for any element
 */
export function generateElementZPL(element: LabelElement, options?: ZPLGeneratorOptions): string {
    switch (element.type) {
        case 'text':
            return generateTextZPL(element, options);
        case 'barcode':
            return generateBarcodeZPL(element, options);
        case 'qrcode':
            return generateQRCodeZPL(element, options);
        case 'image':
            return generateImageZPL(element, options);
        case 'line':
            return generateLineZPL(element, options);
        case 'rectangle':
            return generateRectangleZPL(element, options);
        default:
            return '';
    }
}

/**
 * Generate complete ZPL document
 */
export function generateCompleteZPL(
    elements: LabelElement[],
    canvasConfig: CanvasConfig,
    options?: ZPLGeneratorOptions
): string {
    const lines: string[] = [];

    // Start of label format
    lines.push('^XA');

    // Print width
    lines.push(`^PW${canvasConfig.widthDots}`);

    // Label length
    lines.push(`^LL${canvasConfig.heightDots}`);

    if (options?.includeComments) {
        lines.push('');
        lines.push(`^FX Label Size: ${canvasConfig.width} ${canvasConfig.unit} x ${canvasConfig.height} ${canvasConfig.unit}`);
        lines.push(`^FX DPI: ${canvasConfig.dpi}`);
        lines.push(`^FX Canvas: ${canvasConfig.widthDots} x ${canvasConfig.heightDots} dots`);
        lines.push('');
    }

    // Sort elements by zIndex
    const sortedElements = [...elements].sort((a, b) => a.zIndex - b.zIndex);

    // Generate ZPL for each element
    sortedElements.forEach((element, index) => {
        if (options?.includeComments && index > 0) {
            lines.push('');
        }
        lines.push(generateElementZPL(element, options));
    });

    // End of label format
    lines.push('^XZ');

    return options?.formatOutput ? lines.join('\n') : lines.join('\n');
}

/**
 * Download ZPL as file
 */
export function downloadZPL(zpl: string, filename: string = 'label.zpl'): void {
    const blob = new Blob([zpl], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

/**
 * Copy ZPL to clipboard
 */
export async function copyZPLToClipboard(zpl: string): Promise<boolean> {
    try {
        await navigator.clipboard.writeText(zpl);
        return true;
    } catch (error) {
        console.error('Failed to copy ZPL to clipboard:', error);
        return false;
    }
}
