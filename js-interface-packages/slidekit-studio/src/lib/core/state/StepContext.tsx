'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from 'react';
import { motion, useReducedMotion } from 'motion/react';

export interface DeckNavigationState {
  slideIndex: number;
  stepIndex: number;
  direction: 1 | -1;
}

/**
 * Pure navigation state machine for SlideDeck + Step fragments.
 * Advances fragments on the current slide before moving to the next slide.
 */
export function computeDeckNavigation(
  slideIndex: number,
  totalSlides: number,
  stepIndex: number,
  maxSteps: number,
  action: 'next' | 'prev' | 'first' | 'last',
): DeckNavigationState {
  const safeTotal = Math.max(1, totalSlides);
  const clampedSlide = Math.min(Math.max(0, slideIndex), safeTotal - 1);
  const safeMaxSteps = Math.max(0, maxSteps);
  const clampedStep = Math.min(Math.max(0, stepIndex), safeMaxSteps);

  if (action === 'first') {
    return { slideIndex: 0, stepIndex: 0, direction: -1 };
  }

  if (action === 'last') {
    return { slideIndex: safeTotal - 1, stepIndex: 0, direction: 1 };
  }

  if (action === 'next') {
    if (clampedStep < safeMaxSteps) {
      return { slideIndex: clampedSlide, stepIndex: clampedStep + 1, direction: 1 };
    }
    if (clampedSlide < safeTotal - 1) {
      return { slideIndex: clampedSlide + 1, stepIndex: 0, direction: 1 };
    }
    return { slideIndex: clampedSlide, stepIndex: clampedStep, direction: 1 };
  }

  // action === 'prev'
  if (clampedStep > 0) {
    return { slideIndex: clampedSlide, stepIndex: clampedStep - 1, direction: -1 };
  }
  if (clampedSlide > 0) {
    return { slideIndex: clampedSlide - 1, stepIndex: 0, direction: -1 };
  }
  return { slideIndex: clampedSlide, stepIndex: 0, direction: -1 };
}

/**
 * Parses 1-based `?s=N` query param into a clamped 0-based slide index.
 */
export function parseSlideParam(
  search: string,
  paramName: string,
  totalSlides: number,
  fallbackIndex = 0,
): number {
  const safeTotal = Math.max(1, totalSlides);
  const clampedFallback = Math.min(Math.max(0, fallbackIndex), safeTotal - 1);
  const params = new URLSearchParams(search);
  const raw = params.get(paramName);
  if (!raw) return clampedFallback;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed < 1) return clampedFallback;
  return Math.min(parsed - 1, safeTotal - 1);
}

/**
 * Builds an updated URL path + query string preserving unrelated parameters.
 */
export function buildSlideUrl(
  pathname: string,
  search: string,
  hash: string,
  paramName: string,
  slideIndex: number,
): string {
  const params = new URLSearchParams(search);
  params.set(paramName, String(Math.max(0, slideIndex) + 1));
  const query = params.toString();
  return `${pathname}${query ? `?${query}` : ''}${hash}`;
}

/**
 * Pure jump transition from Slide Overview grid to a specific 0-based slide index.
 */
export function computeOverviewJump(
  currentSlideIndex: number,
  targetSlideIndex: number,
  totalSlides: number,
): DeckNavigationState {
  const safeTotal = Math.max(1, totalSlides);
  const clampedTarget = Math.min(Math.max(0, targetSlideIndex), safeTotal - 1);
  return {
    slideIndex: clampedTarget,
    stepIndex: 0,
    direction: clampedTarget < currentSlideIndex ? -1 : 1,
  };
}

/**
 * Parses `?print=1` (or `?print=true`) query param for Print/PDF export mode.
 */
export function parsePrintParam(search: string, paramName = 'print'): boolean {
  const params = new URLSearchParams(search);
  const raw = params.get(paramName)?.trim().toLowerCase();
  return raw === '1' || raw === 'true';
}

/**
 * Builds an updated URL toggling `?print=1` while preserving unrelated query parameters.
 */
export function buildPrintUrl(
  pathname: string,
  search: string,
  hash: string,
  enabled: boolean,
  paramName = 'print',
): string {
  const params = new URLSearchParams(search);
  if (enabled) {
    params.set(paramName, '1');
  } else {
    params.delete(paramName);
  }
  const query = params.toString();
  return `${pathname}${query ? `?${query}` : ''}${hash}`;
}

export interface StepContextValue {
  currentStep: number;
  totalSteps: number;
  registerStep: (order: number) => () => void;
  isWithinDeck: boolean;
  printMode: boolean;
}

const StepContext = createContext<StepContextValue>({
  currentStep: Number.POSITIVE_INFINITY,
  totalSteps: 0,
  registerStep: () => () => undefined,
  isWithinDeck: false,
  printMode: false,
});

export interface StepProviderProps {
  currentStep: number;
  totalSteps: number;
  onTotalStepsChange: (total: number) => void;
  printMode?: boolean;
  children: ReactNode;
}

export function StepProvider({
  currentStep,
  totalSteps,
  onTotalStepsChange,
  printMode = false,
  children,
}: StepProviderProps) {
  const registeredOrdersRef = useRef<Map<symbol, number>>(new Map());

  const recalculate = useCallback(() => {
    let maxOrder = 0;
    for (const order of registeredOrdersRef.current.values()) {
      if (order > maxOrder) maxOrder = order;
    }
    onTotalStepsChange(maxOrder);
  }, [onTotalStepsChange]);

  const registerStep = useCallback(
    (order: number) => {
      const token = Symbol('step');
      registeredOrdersRef.current.set(token, Math.max(1, Math.floor(order)));
      recalculate();
      return () => {
        registeredOrdersRef.current.delete(token);
        recalculate();
      };
    },
    [recalculate],
  );

  const value = useMemo<StepContextValue>(
    () => ({
      currentStep: printMode ? Number.POSITIVE_INFINITY : currentStep,
      totalSteps,
      registerStep,
      isWithinDeck: true,
      printMode,
    }),
    [currentStep, totalSteps, registerStep, printMode],
  );

  return <StepContext.Provider value={value}>{children}</StepContext.Provider>;
}

export function useSlideStep(): StepContextValue {
  return useContext(StepContext);
}

export interface StepProps {
  /** 1-based reveal order before SlideDeck advances to the next slide. */
  order: number;
  children?: ReactNode;
  className?: string;
}

export function Step({ order, children, className }: StepProps) {
  const { currentStep, registerStep, isWithinDeck, printMode } = useSlideStep();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isWithinDeck) return;
    return registerStep(order);
  }, [isWithinDeck, order, registerStep]);

  const isVisible = printMode || !isWithinDeck || currentStep >= order;
  const disableMotion = Boolean(prefersReducedMotion || printMode);

  return (
    <motion.div
      initial={false}
      animate={
        isVisible
          ? { opacity: 1, y: 0, scale: 1 }
          : {
              opacity: 0.14,
              y: disableMotion ? 0 : 12,
              scale: disableMotion ? 1 : 0.985,
            }
      }
      transition={{
        duration: disableMotion ? 0 : 0.32,
        ease: [0.22, 1, 0.36, 1],
      }}
      data-step-order={order}
      data-step-visible={isVisible ? 'true' : 'false'}
      className={className}
    >
      {children}
    </motion.div>
  );
}
