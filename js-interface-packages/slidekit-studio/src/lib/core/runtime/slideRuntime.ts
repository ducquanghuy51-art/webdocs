'use client';

import { createContext, createElement, useContext, type ReactNode } from 'react';

export interface SlideViewportMetrics {
  readonly width: number;
  readonly height: number;
  readonly aspectRatio: number;
}

export const SLIDE_CANONICAL_VIEWPORT: SlideViewportMetrics = {
  width: 1920,
  height: 1080,
  aspectRatio: 16 / 9,
};

export function computeSlideScale(containerWidth: number, containerHeight: number): number {
  if (!Number.isFinite(containerWidth) || !Number.isFinite(containerHeight) || containerWidth <= 0 || containerHeight <= 0) {
    return 1;
  }
  return Math.min(containerWidth / SLIDE_CANONICAL_VIEWPORT.width, containerHeight / SLIDE_CANONICAL_VIEWPORT.height);
}

export interface SlideRuntimeValue {
  readonly printMode: boolean;
  readonly reducedMotion: boolean;
  readonly scale: number;
  readonly aspectRatio: number;
}

const DEFAULT_RUNTIME: SlideRuntimeValue = {
  printMode: false,
  reducedMotion: false,
  scale: 1,
  aspectRatio: SLIDE_CANONICAL_VIEWPORT.aspectRatio,
};

export const SlideRuntimeContext = createContext<SlideRuntimeValue>(DEFAULT_RUNTIME);

export interface SlideRuntimeProviderProps {
  readonly value?: Partial<SlideRuntimeValue>;
  readonly children: ReactNode;
}

export function SlideRuntimeProvider({ value, children }: SlideRuntimeProviderProps) {
  const merged: SlideRuntimeValue = {
    printMode: value?.printMode ?? DEFAULT_RUNTIME.printMode,
    reducedMotion: value?.reducedMotion ?? DEFAULT_RUNTIME.reducedMotion,
    scale: value?.scale ?? DEFAULT_RUNTIME.scale,
    aspectRatio: value?.aspectRatio ?? DEFAULT_RUNTIME.aspectRatio,
  };
  return createElement(SlideRuntimeContext.Provider, { value: merged }, children);
}

export function useSlideRuntime(): SlideRuntimeValue {
  return useContext(SlideRuntimeContext);
}
