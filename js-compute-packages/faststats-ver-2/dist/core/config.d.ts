import type { ContextSettings, GlobalSetupOptions } from '../types/index.js';
export declare const VERSION = "2.0.0";
export declare const VERSION_DATE = "2026-12-05";
/** Verify that current package version satisfies minimum required semver. */
export declare function requireVersion(minVersion: string): void;
/** Update global default setup options. */
export declare function configureGlobal(options: GlobalSetupOptions): ContextSettings;
/** Read the current global setup configuration. */
export declare function getGlobalSetup(): ContextSettings;
