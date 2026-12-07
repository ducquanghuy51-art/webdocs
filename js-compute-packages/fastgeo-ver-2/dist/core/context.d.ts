import type { BaseEntity, CircleEntity, ContextOptions, ContextSettings, ContextStore, CoreEntityKind, Identifier, PointEntity, RandomPointsSpec, RealizeCircleSpec, RealizePointSpec, RealizeRegularPolygonSpec, RealizeSpec, RealizeSphereSpec, RealizeTriangleSpec, ScopeOptions, SphereEntity, TriangleEntity } from '../types/index.js';
/**
 * Standard Thin Context Store + Workspace Scope/Setup/PRNG/Realization manager for fastgeo.
 */
export declare class FastGeoContext<T extends BaseEntity<CoreEntityKind> = BaseEntity<CoreEntityKind>> implements ContextStore<T> {
    #private;
    constructor(options?: ContextOptions);
    register(entity: T): T;
    set(id: Identifier, entity: T): T;
    get(id: Identifier): T | undefined;
    has(id: Identifier): boolean;
    delete(id: Identifier): boolean;
    list(): readonly Identifier[];
    clear(): void;
    clone(): FastGeoContext<T>;
    configure(options: ContextOptions): ContextSettings;
    getSettings(): ContextSettings;
    /** Push current settings onto setup stack and optionally apply temporary overrides (\GeoSetupPush). */
    pushSetup(options?: ContextOptions): ContextSettings;
    /** Restore settings popped from top of setup stack (\GeoSetupPop). */
    popSetup(): ContextSettings;
    /** Execute callback inside a temporary pushSetup/popSetup frame. */
    withSetup<R>(options: ContextOptions, fn: (settings: ContextSettings, ctx: this) => R): R;
    getSetupDepth(): number;
    /** Begin an isolated workspace scope (\GeoScopeBegin). */
    beginScope(options?: ScopeOptions): number;
    /** End active workspace scope and restore outer entities/settings (\GeoScopeEnd). */
    endScope(): number;
    /** Execute callback inside an isolated beginScope/endScope frame. */
    withScope<R>(fn: (ctx: this) => R, options?: ScopeOptions): R;
    getScopeDepth(): number;
    /** Set or clear deterministic Mulberry32 PRNG seed on this workspace (\GeoSetSeed). */
    setSeed(seed: number | null): number | undefined;
    /** Draw next uniform number in [0, 1) from context PRNG (or global PRNG / Math.random if unseeded). */
    nextRandom(): number;
    /** Generate a random point using the workspace PRNG stream (and register unless register: false). */
    randomPoint(id: Identifier, spec: RandomPointsSpec, options?: {
        readonly register?: boolean | undefined;
        readonly meta?: Readonly<Record<string, unknown>> | undefined;
    }): PointEntity;
    /** Realize symbolic/metric geometric entities and register them into the workspace (\GeoRealize). */
    realize(spec: RealizeTriangleSpec): TriangleEntity;
    realize(spec: RealizeCircleSpec): CircleEntity;
    realize(spec: RealizeSphereSpec): SphereEntity;
    realize(spec: RealizePointSpec): PointEntity;
    realize(spec: RealizeRegularPolygonSpec): readonly PointEntity[];
    realize(spec: readonly RealizeSpec[]): readonly (BaseEntity<CoreEntityKind> | readonly PointEntity[])[];
}
/** Create an isolated FastGeoContext store instance. */
export declare function createContext<T extends BaseEntity<CoreEntityKind> = BaseEntity<CoreEntityKind>>(options?: ContextOptions): FastGeoContext<T>;
/** Shared default context instance. */
export declare const defaultContext: FastGeoContext;
