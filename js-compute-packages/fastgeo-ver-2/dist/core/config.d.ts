import type { ConfigureGlobalFn, ContextSettings } from '../types/index.js';
export declare const VERSION = "2.0.0";
export declare const VERSION_DATE = "2026-12-05";
/** Advance one Mulberry32 deterministic PRNG step. */
export declare function nextMulberry32(state: number): readonly [number, number];
export declare function hasGlobalSeed(): boolean;
export declare function nextGlobalRandom(): number;
/** Verify that current package version satisfies minimum required semver. */
export declare function requireVersion(minVersion: string): void;
/**
 * Update global default setup options, or manage global setup stack & seeded PRNG
 * via `.push()`, `.pop()`, `.withSetup()`, `.setSeed()`, `.nextRandom()`, `.getDepth()`, `.reset()`.
 */
export declare const configureGlobal: ConfigureGlobalFn;
/** Read the current global setup configuration. */
export declare function getGlobalSetup(): ContextSettings;
