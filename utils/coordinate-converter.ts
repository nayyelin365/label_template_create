/**
 * Coordinate Conversion Utilities
 * Converts between inches, millimeters, and dots based on DPI
 */

export const INCHES_PER_MM = 0.0393701;
export const MM_PER_INCH = 25.4;

/**
 * Convert inches to dots based on DPI
 */
export function inchToDots(inches: number, dpi: number): number {
    return Math.round(inches * dpi);
}

/**
 * Convert millimeters to dots based on DPI
 */
export function mmToDots(mm: number, dpi: number): number {
    const inches = mm * INCHES_PER_MM;
    return Math.round(inches * dpi);
}

/**
 * Convert dots to inches based on DPI
 */
export function dotsToInch(dots: number, dpi: number): number {
    return dots / dpi;
}

/**
 * Convert dots to millimeters based on DPI
 */
export function dotsToMm(dots: number, dpi: number): number {
    const inches = dots / dpi;
    return inches * MM_PER_INCH;
}

/**
 * Convert inches to millimeters
 */
export function inchToMm(inches: number): number {
    return inches * MM_PER_INCH;
}

/**
 * Convert millimeters to inches
 */
export function mmToInch(mm: number): number {
    return mm * INCHES_PER_MM;
}

/**
 * Convert any unit to dots
 */
export function unitToDots(value: number, unit: 'inch' | 'mm', dpi: number): number {
    return unit === 'inch' ? inchToDots(value, dpi) : mmToDots(value, dpi);
}

/**
 * Convert dots to any unit
 */
export function dotsToUnit(dots: number, unit: 'inch' | 'mm', dpi: number): number {
    return unit === 'inch' ? dotsToInch(dots, dpi) : dotsToMm(dots, dpi);
}

/**
 * Format dots value for display with unit
 */
export function formatDots(dots: number, unit: 'inch' | 'mm', dpi: number): string {
    const value = dotsToUnit(dots, unit, dpi);
    return `${value.toFixed(2)} ${unit} (${dots} dots)`;
}
