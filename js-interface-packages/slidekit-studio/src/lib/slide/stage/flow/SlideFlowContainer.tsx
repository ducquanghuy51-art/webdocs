'use client';

import type { ReactNode } from 'react';

export interface SlideFlowContainerProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export function SlideFlowContainer({ children, className = '' }: SlideFlowContainerProps) {
  return (
    <div data-part="slide-flow-container" className={`w-full h-full flex flex-col ${className}`.trim()}>
      {children}
    </div>
  );
}
