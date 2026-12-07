import React from 'react';
export type SpectrumMode = 'ir' | 'ms' | 'atomic-line';
export interface SpectralPeak {
    /** Wavenumber (cm^-1) for IR, m/z for MS, or wavelength (nm) for atomic-line */
    position: number;
    /** Intensity 0..100 (%) */
    intensity: number;
    /** Peak width (cm^-1 in IR, nm in atomic-line) */
    width?: number;
    /** Optional LaTeX annotation (e.g. "\\text{O-H}\\,(3300)", "M^+ = 60", "H_\\alpha") */
    labelLatex?: string;
    highlight?: boolean;
    color?: string;
}
export interface SpectralRegionBand {
    from: number;
    to: number;
    labelLatex: string;
    color?: string;
}
export interface SpectrumAnalyzerProps {
    mode: SpectrumMode;
    peaks: SpectralPeak[];
    titleLatex?: string;
    xDomain?: [number, number];
    highlightBands?: SpectralRegionBand[];
    lineKind?: 'emission' | 'absorption';
    molecularIonMz?: number;
    showGrid?: boolean;
    showPeakLabels?: boolean;
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const SpectrumAnalyzer: React.FC<SpectrumAnalyzerProps>;
