export type ApiScope = 'public' | 'internal';

export type OutputDataKind =
  | 'scene-ir'
  | 'table'
  | 'math-value'
  | 'entity'
  | 'metrics'
  | 'svg'
  | 'canvas'
  | 'theme'
  | 'error'
  | 'boolean'
  | 'json'
  | 'void';

export interface JsOutputField {
  name: string;
  type: string;
  optional?: boolean;
  description?: string;
}

export interface JsOutputContract {
  kind: OutputDataKind;
  typeName: string;
  fields: JsOutputField[];
  consumerHint: string;
  sampleJson?: string;
}

export type ExampleScenarioKind = 'compute' | 'visual' | 'table' | 'edge';

export interface JsExampleScenario {
  id: string;
  label: string;
  kind: ExampleScenarioKind;
  code: string;
  expectedOutput: string;
}

export type LibraryExampleCodeTab =
  | 'full'
  | 'with-lib'
  | 'without-lib'
  | 'render-browser';

export interface JsLibraryExampleSections {
  importsLib: string;
  computeWithLib: string;
  computeWithoutLib: string;
  renderBrowser: string;
  fullCode?: string;
}

export interface JsLibraryExample {
  id: string;
  title: string;
  summary: string;
  expectedOutput: string;
  tags?: string[];
  relatedApiIds?: string[];
  sections: JsLibraryExampleSections;
}

export interface JsCapabilityTopic {
  id: string;
  title: string;
  summary: string;
  apiIds: string[];
  outputs: ('number' | 'table' | 'svg' | 'scene-ir')[];
}

export interface JsLibraryCapabilities {
  supported: JsCapabilityTopic[];
  constraints: string[];
  gaps: string[];
  roadmap: string[];
}

export interface JsLibraryStats {
  computeCount: number;
  sceneBuilderCount: number;
  typeCount: number;
  internalCount: number;
  visualExampleCount: number;
  handwrittenMweCount: number;
  exampleCount?: number;
}

export interface ModuleDependency {
  name: string;
  purpose: string;
}

export interface ApiDependency {
  name: string;
  targetId?: string;
  note: string;
}

export interface ApiParameter {
  name: string;
  type: string;
  required: boolean;
  description: string;
}

export interface ApiSemanticIdentity {
  packagePrefix: string;
  intent: string;
  targetObject: string;
}

export interface JsApiItem {
  id: string;
  groupId: string;
  name: string;
  title: string;
  kind: 'function' | 'class' | 'const' | 'type' | 'driver';
  subpath: string;
  exportSubpaths?: string[];
  entryPointRole?: 'core' | 'helper';
  semanticIdentity?: ApiSemanticIdentity;
  summary: string;
  definition: string;
  modules: ModuleDependency[];
  relatedApis: ApiDependency[];
  syntax: {
    signature: string;
    parameters: ApiParameter[];
    returnType?: string;
  };
  outputContract?: JsOutputContract;
  exampleCode: string;
  exampleCaption?: string;
  scenarios?: JsExampleScenario[];
  outputCapabilities?: ('svg' | 'canvas' | 'table' | 'metrics' | 'scene-ir')[];
}

export interface JsGroup {
  id: string;
  name: string;
  description: string;
  items: JsApiItem[];
}

export interface JsMajorGroup {
  id: string;
  scope: ApiScope;
  pillarKind?: 'compute' | 'graphics' | 'sdk' | 'internal';
  name: string;
  description: string;
  groups: JsGroup[];
}

export interface JsLibrary {
  id: string;
  name: string;
  packageName: string;
  version: string;
  description: string;
  majorGroups: JsMajorGroup[];
  itemCount?: number;
  groupCount?: number;
  stats?: JsLibraryStats;
  capabilities?: JsLibraryCapabilities;
  examples?: JsLibraryExample[];
}
