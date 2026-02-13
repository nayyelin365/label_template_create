/**
 * Image to ZPL Converter
 * Converts images to monochrome bitmap and generates ZPL ^GFA commands
 */

/**
 * Convert image to monochrome bitmap
 */
export async function imageToMonochrome(
    imageData: string,
    threshold: number = 128
): Promise<ImageData> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';

        img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            if (!ctx) {
                reject(new Error('Failed to get canvas context'));
                return;
            }

            canvas.width = img.width;
            canvas.height = img.height;

            // Draw image
            ctx.drawImage(img, 0, 0);

            // Get image data
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;

            // Convert to monochrome
            for (let i = 0; i < data.length; i += 4) {
                // Calculate grayscale value
                const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];

                // Apply threshold
                const value = gray > threshold ? 255 : 0;

                data[i] = value;     // R
                data[i + 1] = value; // G
                data[i + 2] = value; // B
                // Alpha remains unchanged
            }

            resolve(imageData);
        };

        img.onerror = () => {
            reject(new Error('Failed to load image'));
        };

        img.src = imageData;
    });
}

/**
 * Convert ImageData to hex bitmap for ZPL
 */
export function imageToBitmap(imageData: ImageData): string {
    const { width, height, data } = imageData;
    const bytesPerRow = Math.ceil(width / 8);
    const bitmap: number[] = [];

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < bytesPerRow; x++) {
            let byte = 0;

            for (let bit = 0; bit < 8; bit++) {
                const pixelX = x * 8 + bit;
                if (pixelX < width) {
                    const pixelIndex = (y * width + pixelX) * 4;
                    // If pixel is black (0), set bit to 1
                    if (data[pixelIndex] === 0) {
                        byte |= (1 << (7 - bit));
                    }
                }
            }

            bitmap.push(byte);
        }
    }

    return bitmap.map(b => b.toString(16).padStart(2, '0').toUpperCase()).join('');
}

/**
 * Compress bitmap data using ZPL compression
 * Simple run-length encoding for repeated characters
 */
export function compressBitmap(hexData: string): string {
    let compressed = '';
    let i = 0;

    while (i < hexData.length) {
        const char = hexData[i];
        let count = 1;

        // Count consecutive identical characters
        while (i + count < hexData.length && hexData[i + count] === char && count < 400) {
            count++;
        }

        if (count > 3) {
            // Use compression for runs of 4 or more
            compressed += count.toString(36).toUpperCase() + char;
        } else {
            // No compression for short runs
            compressed += char.repeat(count);
        }

        i += count;
    }

    return compressed;
}

/**
 * Generate ZPL ^GFA command from image
 */
export async function generateGFACommand(
    imageData: string,
    graphicName: string,
    threshold: number = 128
): Promise<{ command: string; width: number; height: number }> {
    const monochromeData = await imageToMonochrome(imageData, threshold);
    const hexBitmap = imageToBitmap(monochromeData);
    const compressed = compressBitmap(hexBitmap);

    const width = monochromeData.width;
    const height = monochromeData.height;
    const bytesPerRow = Math.ceil(width / 8);
    const totalBytes = bytesPerRow * height;

    // Download graphic command
    // Format: ~DGname,totalBytes,bytesPerRow,data
    const command = `~DG${graphicName},${totalBytes},${bytesPerRow},${compressed}`;

    return { command, width, height };
}

/**
 * Load image file and convert to data URL
 */
export function loadImageFile(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (e) => {
            if (e.target?.result) {
                resolve(e.target.result as string);
            } else {
                reject(new Error('Failed to read file'));
            }
        };

        reader.onerror = () => {
            reject(new Error('Failed to read file'));
        };

        reader.readAsDataURL(file);
    });
}

/**
 * Resize image to fit within max dimensions while maintaining aspect ratio
 */
export async function resizeImage(
    imageData: string,
    maxWidth: number,
    maxHeight: number
): Promise<string> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';

        img.onload = () => {
            let width = img.width;
            let height = img.height;

            // Calculate scaling
            const widthRatio = maxWidth / width;
            const heightRatio = maxHeight / height;
            const ratio = Math.min(widthRatio, heightRatio, 1); // Don't upscale

            width = Math.round(width * ratio);
            height = Math.round(height * ratio);

            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            if (!ctx) {
                reject(new Error('Failed to get canvas context'));
                return;
            }

            canvas.width = width;
            canvas.height = height;

            ctx.drawImage(img, 0, 0, width, height);

            resolve(canvas.toDataURL());
        };

        img.onerror = () => {
            reject(new Error('Failed to load image'));
        };

        img.src = imageData;
    });
}
