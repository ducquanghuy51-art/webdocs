import type { BaseEntity, ContextOptions, ContextSettings, ContextStore, CoreEntityKind, Identifier } from '../types/index.js';
/**
 * Standard 10-method Thin Context Store for fastgraph.
 */
export declare class FastGraphContext<T extends BaseEntity<CoreEntityKind> = BaseEntity<CoreEntityKind>> implements ContextStore<T> {
    #private;
    constructor(options?: ContextOptions);
    register(entity: T): T;
    set(id: Identifier, entity: T): T;
    get(id: Identifier): T | undefined;
    has(id: Identifier): boolean;
    delete(id: Identifier): boolean;
    list(): readonly Identifier[];
    clear(): void;
    clone(): FastGraphContext<T>;
    configure(options: ContextOptions): ContextSettings;
    getSettings(): ContextSettings;
}
/** Create an isolated FastGraphContext store instance. */
export declare function createContext<T extends BaseEntity<CoreEntityKind> = BaseEntity<CoreEntityKind>>(options?: ContextOptions): FastGraphContext<T>;
/** Shared default context instance. */
export declare const defaultContext: FastGraphContext;
