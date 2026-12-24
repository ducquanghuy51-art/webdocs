import { ArrowRight, ArrowUpRight, Check, Copy, Layers, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { JsApiItem, JsGroup, JsLibrary, JsMajorGroup, OutputDataKind } from '../../types/atlas';
import { JsCodeBlock } from '../ui/JsCodeBlock';
import { JsLiveRunner } from '../ui/JsLiveRunner';

interface ApiDetailProps {
  library: JsLibrary;
  majorGroup: JsMajorGroup | undefined;
  group: JsGroup | undefined;
  item: JsApiItem;
  onSelectItem: (itemId: string) => void;
}

const OUTPUT_KIND_LABELS: Record<OutputDataKind, string> = {
  'scene-ir': 'SceneIR (Đồ họa trung gian)',
  table: 'Bảng dữ liệu (DataTable)',
  'math-value': 'Giá trị giải tích / số học',
  entity: 'Thực thể hình học / vật lý / hóa học',
  metrics: 'Chỉ số & kết quả tính toán',
  svg: 'Chuỗi SVG',
  canvas: 'Canvas Driver / Renderer',
  theme: 'ThemeSpec / Bảng màu',
  error: 'Mã lỗi / Error',
  boolean: 'Boolean (Kiểm định)',
  json: 'JSON / Object',
  void: 'Void (Thiết lập)',
  string: 'Chuỗi',
  number: 'Số',
  function: 'Hàm',
  'type-only': 'Chỉ kiểu',
};

const SCENARIO_KIND_BADGE: Record<string, string> = {
  compute: 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300',
  visual: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
  table: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
  edge: 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300',
};

export function ApiDetail({
  library,
  majorGroup,
  item,
  onSelectItem,
}: ApiDetailProps) {
  const scenarios = item.scenarios ?? [];
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(
    scenarios[0]?.id ?? null
  );
  const [isEditingExample, setIsEditingExample] = useState(false);
  const [liveCode, setLiveCode] = useState(scenarios[0]?.code ?? item.exampleCode);
  const [runTrigger, setRunTrigger] = useState(0);
  const [copiedContract, setCopiedContract] = useState<'json' | 'ts' | null>(null);

  useEffect(() => {
    const firstScenario = item.scenarios?.[0];
    setActiveScenarioId(firstScenario?.id ?? null);
    setIsEditingExample(false);
    setLiveCode(firstScenario?.code ?? item.exampleCode);
  }, [item.id, item.exampleCode, item.scenarios]);

  const activeScenario = scenarios.find((s) => s.id === activeScenarioId);
  const baseCode = activeScenario?.code ?? item.exampleCode;
  const expectedOutputText = activeScenario?.expectedOutput ?? item.exampleCaption;
  const isModified = liveCode !== baseCode;
  const isInternal = majorGroup?.scope === 'internal';
  const contract = item.outputContract;

  const handleSelectScenario = (scenarioId: string) => {
    const found = scenarios.find((s) => s.id === scenarioId);
    if (!found) return;
    setActiveScenarioId(found.id);
    setIsEditingExample(false);
    setLiveCode(found.code);
  };

  const handleCopyContract = async (mode: 'json' | 'ts') => {
    if (!contract) return;
    const text =
      mode === 'json'
        ? contract.sampleJson ??
          JSON.stringify(
            Object.fromEntries(contract.fields.map((f) => [f.name, `<${f.type}>`])),
            null,
            2
          )
        : `interface ${contract.typeName.replace(/[^A-Za-z0-9_]/g, '') || 'OutputShape'} {\n${contract.fields
            .map((f) => `  ${f.name}${f.optional ? '?' : ''}: ${f.type};`)
            .join('\n')}\n}`;
    await navigator.clipboard.writeText(text);
    setCopiedContract(mode);
    window.setTimeout(() => setCopiedContract(null), 1600);
  };

  return (
    <article
      className="atlas-api-detail mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-8 xl:px-10"
      onKeyDown={(e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          setRunTrigger((n) => n + 1);
        }
      }}
    >
      <header className="pb-6 border-b border-neutral-200 dark:border-neutral-800 space-y-3">
        <div className="flex min-w-0 flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
          <span className="font-mono text-blue-600 dark:text-blue-400">
            {item.exportSubpaths && item.exportSubpaths.length > 1
              ? item.exportSubpaths.join(' · ')
              : item.subpath}
          </span>
        </div>

        <div className="flex flex-wrap items-baseline gap-2.5">
          <h1 className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-neutral-900 dark:text-white">
            {item.name}
          </h1>
          <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
            {item.kind}
          </span>
          {item.importSource && (
            <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800/70">
              import {item.importSource === 'package' ? library.packageName : `${library.packageName}${item.importSource}`}
            </span>
          )}
        </div>

        <p className="text-base text-neutral-700 dark:text-neutral-200 font-medium">
          {item.title}
        </p>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
          {item.summary}
        </p>
      </header>

      <div className="atlas-api-detail-layout grid min-w-0 grid-cols-1 items-start gap-8">
        <div className="min-w-0 space-y-6">
          <section aria-labelledby="api-signature-heading" className="space-y-3">
            <h2 id="api-signature-heading" className="text-base font-semibold text-neutral-900 dark:text-white">Chữ ký</h2>
            <pre className="whitespace-pre-wrap break-words rounded-lg bg-neutral-50 px-4 py-3 font-mono text-xs leading-relaxed text-neutral-900 dark:bg-neutral-900/60 dark:text-neutral-100 sm:text-sm"><code>{item.syntax.signature}</code></pre>
            {item.syntax.parameters.length === 0 && /\([^)]*\)/.test(item.syntax.signature) && (
              <p className="text-xs text-neutral-500 dark:text-neutral-400">Chưa có mô tả tham số có cấu trúc trong catalog.</p>
            )}
          </section>

          {item.syntax.parameters.length > 0 && <section aria-labelledby="api-parameters-heading" className="space-y-3">
            <h2 id="api-parameters-heading" className="text-base font-semibold text-neutral-900 dark:text-white">Tham số</h2>
              <div className="rounded-lg border border-neutral-200 dark:border-neutral-800">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-neutral-200 bg-neutral-50 text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-300">
                    <tr>
                      <th className="break-words px-2 py-2 font-medium sm:px-3 sm:py-2.5">Tham số</th>
                      <th className="break-words px-2 py-2 font-medium sm:px-3 sm:py-2.5">Kiểu</th>
                      <th className="break-words px-2 py-2 font-medium sm:px-3 sm:py-2.5">Bắt buộc</th>
                      {item.syntax.parameters.some((p) => p.description) && <th className="break-words px-2 py-2 font-medium sm:px-3 sm:py-2.5">Mô tả</th>}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 bg-white dark:divide-neutral-800 dark:bg-[#111827]">
                    {item.syntax.parameters.map((param) => (
                      <tr key={param.name}>
                        <td className="break-words px-2 py-2 font-mono font-semibold text-neutral-900 dark:text-white sm:px-3 sm:py-2.5">{param.name}</td>
                        <td className="break-words px-2 py-2 font-mono text-blue-700 dark:text-blue-300 sm:px-3 sm:py-2.5">{param.type}</td>
                        <td className="break-words px-2 py-2 text-neutral-600 dark:text-neutral-300 sm:px-3 sm:py-2.5">{param.required ? 'Có' : 'Tùy chọn'}</td>
                        {item.syntax.parameters.some((p) => p.description) && <td className="break-words px-2 py-2 text-neutral-700 dark:text-neutral-300 sm:px-3 sm:py-2.5">{param.description}</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
          </section>}
        </div>

        <div className="min-w-0 space-y-6">
          <section aria-labelledby="api-output-heading" className="space-y-3">
            <h2 id="api-output-heading" className="text-base font-semibold text-neutral-900 dark:text-white">Kiểu trả về &amp; dữ liệu đầu ra</h2>
            {contract ? (
              <div className="space-y-3 rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-[#111827]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />{OUTPUT_KIND_LABELS[contract.kind] ?? contract.kind}
                  </span>
                  <code className="break-all font-mono text-sm font-semibold text-neutral-900 dark:text-neutral-100">{contract.typeName}</code>
                </div>
                {contract.fields.length > 0 && (
                  <div className="rounded border border-neutral-200 dark:border-neutral-800">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="border-b border-neutral-200 bg-neutral-50 text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-300">
                        <tr>
                          <th className="px-3 py-2 font-medium">Trường</th>
                          <th className="px-3 py-2 font-medium">Kiểu</th>
                          <th className="px-3 py-2 font-medium">Tính chất</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                        {contract.fields.map((field) => (
                          <tr key={field.name}>
                          <td className="break-words px-2 py-2 font-mono font-semibold text-neutral-900 dark:text-white sm:px-3">{field.name}</td>
                          <td className="break-words px-2 py-2 font-mono text-blue-700 dark:text-blue-300 sm:px-3">{field.type}</td>
                          <td className="break-words px-2 py-2 text-neutral-600 dark:text-neutral-300 sm:px-3">{field.optional ? 'Tùy chọn' : 'Bắt buộc'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                <div className="flex flex-wrap gap-2 border-t border-neutral-200 pt-3 dark:border-neutral-800">
                  <button type="button" onClick={() => handleCopyContract('json')} className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-neutral-300 px-2.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800">
                    {copiedContract === 'json' ? <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                    {copiedContract === 'json' ? 'Đã copy JSON' : 'Copy JSON'}
                  </button>
                  {contract.fields.length > 0 && (
                    <button type="button" onClick={() => handleCopyContract('ts')} className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-neutral-300 px-2.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800">
                      {copiedContract === 'ts' ? <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                      {copiedContract === 'ts' ? 'Đã copy TypeScript' : 'Copy TypeScript'}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="rounded-lg bg-neutral-50 px-4 py-3 dark:bg-neutral-900/60">
                <code className="break-words font-mono text-sm text-neutral-900 dark:text-neutral-100">
                  {item.syntax.returnType || 'Chưa có metadata kiểu trả về'}
                </code>
                <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400">{item.syntax.returnType ? 'Kiểu trả về theo chữ ký API.' : 'API chưa khai báo hợp đồng đầu ra chi tiết.'}</p>
              </div>
            )}
          </section>
        </div>

      </div>

      <div className="mt-8 min-w-0 space-y-6">
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-neutral-900 dark:text-white">
                Ví dụ &amp; kịch bản
              </h2>
              <div className="flex items-center gap-2">
                {!isInternal && item.kind !== 'type' && (
                  <span className="text-[11px] font-mono text-neutral-600 dark:text-neutral-400">
                    Ctrl+Enter để chạy
                  </span>
                )}
                {isModified && (
                  <button
                    type="button"
                    onClick={() => setLiveCode(baseCode)}
                    className="inline-flex items-center gap-1 text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Khôi phục mặc định</span>
                  </button>
                )}
              </div>
            </div>

            {scenarios.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {scenarios.map((sc) => {
                  const active = sc.id === activeScenarioId;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => handleSelectScenario(sc.id)}
                      aria-pressed={active}
                      className={`inline-flex min-h-9 items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                        active
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111827] text-neutral-700 dark:text-neutral-300 hover:border-blue-400'
                      }`}
                    >
                      <span>{sc.label}</span>
                      <span
                        className={`px-1.5 py-0.2 rounded text-[10px] font-mono uppercase ${
                          active
                            ? 'bg-white/20 text-white'
                            : SCENARIO_KIND_BADGE[sc.kind] ?? 'bg-neutral-100 text-neutral-600'
                        }`}
                      >
                        {sc.kind}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {expectedOutputText && (
              <div className="rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 px-3.5 py-2.5 text-xs text-emerald-900 dark:text-emerald-200 flex items-start gap-2">
                <ArrowRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <span className="font-semibold">Đầu ra mong đợi: </span>
                  <span>{expectedOutputText}</span>
                </div>
              </div>
            )}

            <JsCodeBlock
              code={liveCode}
              editable={!isInternal}
              isEditing={isEditingExample}
              onToggleEdit={() => setIsEditingExample((prev) => !prev)}
              onChangeCode={setLiveCode}
            />
          </section>

          <section aria-labelledby="api-runner-heading" className="space-y-3">
            <h2 id="api-runner-heading" className="text-base font-semibold text-neutral-900 dark:text-white">Kết quả thực thi</h2>
            <JsLiveRunner
              packageId={library.id}
              code={liveCode}
              isInternal={isInternal}
              isType={item.kind === 'type'}
              externalRunTrigger={runTrigger}
            />
          </section>
      </div>

      {contract?.consumerHint && (
        <details className="mt-6 rounded-lg border border-neutral-200 dark:border-neutral-800">
          <summary className="cursor-pointer px-4 py-3 text-sm font-medium text-neutral-700 marker:text-neutral-400 dark:text-neutral-300">Gợi ý tích hợp</summary>
          <p className="px-4 pb-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{contract.consumerHint}</p>
        </details>
      )}

      {(item.definition || item.modules.length > 0 || item.relatedApis.length > 0 || item.semanticIdentity) && (
        <section aria-labelledby="api-context-heading" className="border-t border-neutral-200 pt-6 dark:border-neutral-800">
          <h2 id="api-context-heading" className="text-base font-semibold text-neutral-900 dark:text-white">Ngữ cảnh API</h2>
          <div className="mt-3 max-w-4xl space-y-4">
            {item.definition && <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">{item.definition}</p>}
            {item.semanticIdentity && (
              <p className="text-xs text-neutral-600 dark:text-neutral-400">
                <span className="font-semibold">Vai trò:</span> <code className="font-mono">{item.semanticIdentity.packagePrefix}</code> · {item.semanticIdentity.intent} · {item.semanticIdentity.targetObject}
              </p>
            )}
            {item.modules.length > 0 && (
              <div>
                <h3 className="mb-2 text-sm font-medium text-neutral-800 dark:text-neutral-200">Module liên quan</h3>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {item.modules.map((module) => <li key={module.name} className="rounded-md bg-neutral-50 px-3 py-2 text-sm dark:bg-neutral-900/60"><code className="font-mono text-xs font-semibold">{module.name}</code><span className="ml-2 text-neutral-600 dark:text-neutral-400">{module.purpose}</span></li>)}
                </ul>
              </div>
            )}
            {item.relatedApis.length > 0 && (
              <div>
                <h3 className="mb-2 text-sm font-medium text-neutral-800 dark:text-neutral-200">API liên quan</h3>
                <div className="flex flex-wrap gap-2">
                  {item.relatedApis.map((dependency) => dependency.targetId ? (
                    <button key={dependency.name} type="button" onClick={() => onSelectItem(dependency.targetId!)} title={dependency.note} className="inline-flex min-h-9 items-center gap-1 rounded-md border border-neutral-300 px-2.5 font-mono text-xs text-blue-800 transition-colors hover:border-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-neutral-700 dark:text-blue-300">
                      {dependency.name}<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : <span key={dependency.name} title={dependency.note} className="inline-flex min-h-9 items-center rounded-md border border-neutral-300 px-2.5 font-mono text-xs text-neutral-600 dark:border-neutral-700 dark:text-neutral-300">{dependency.name}</span>)}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </article>
  );
}
