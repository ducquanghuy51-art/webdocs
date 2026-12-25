'use client';

import React from 'react';
import {
  EquationDerivation,
  type EquationDerivationProps,
} from './EquationDerivation';

export type SlideEquationDerivationProps = EquationDerivationProps;

/**
 * Canonical SlideKit wrapper for stepped algebraic derivations.
 */
export const SlideEquationDerivation: React.FC<SlideEquationDerivationProps> = (
  props,
) => <EquationDerivation {...props} />;
