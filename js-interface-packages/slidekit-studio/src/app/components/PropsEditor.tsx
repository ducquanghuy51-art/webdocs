import type { NotationItem } from '@webdocs/domain-visuals/contracts';
import { Plus, RotateCcw, Trash2 } from 'lucide-react';
import type {
  AgendaItem,
  AnalogyMappingItem,
  ChecklistItem,
  CodeWalkthroughStep,
  ComparisonRow,
  DerivationStep,
  ObjectiveItem,
  PillarItem,
  SlideRegistryEntry,
  TimelineMilestone,
  VisualAnnotation,
  WorkedExampleStep,
} from '../../lib';

export interface PropsEditorProps {
  entry: SlideRegistryEntry<any>;
  values: Record<string, any>;
  onChange: (nextValues: Record<string, any>) => void;
  onReset: () => void;
}

export function PropsEditor({ entry, values, onChange, onReset }: PropsEditorProps) {
  const updateField = (key: string, value: unknown) => {
    onChange({
      ...values,
      [key]: value,
    });
  };

  const objectives: ObjectiveItem[] = Array.isArray(values.objectives) ? values.objectives : [];
  const notations: NotationItem[] = Array.isArray(values.notations) ? values.notations : [];
  const comparisonRows: ComparisonRow[] = Array.isArray(values.rows) ? values.rows : [];
  const annotations: VisualAnnotation[] = Array.isArray(values.annotations)
    ? values.annotations
    : [];
  const derivationSteps: DerivationStep[] = Array.isArray(values.steps) ? values.steps : [];
  const codeSteps: CodeWalkthroughStep[] = Array.isArray(values.steps) ? values.steps : [];
  const workedSteps: WorkedExampleStep[] = Array.isArray(values.steps) ? values.steps : [];
  const pillars: PillarItem[] = Array.isArray(values.pillars) ? values.pillars : [];
  const milestones: TimelineMilestone[] = Array.isArray(values.milestones) ? values.milestones : [];
  const agendaItems: AgendaItem[] = Array.isArray(values.items) ? values.items : [];
  const analogyMappings: AnalogyMappingItem[] = Array.isArray(values.mappings)
    ? values.mappings
    : [];
  const checklistItems: ChecklistItem[] = Array.isArray(values.items) ? values.items : [];

  const maxObjectives = entry.style === 'obsidian-kinetic' ? 3 : 4;

  const updateArrayItem = <T,>(
    fieldKey: string,
    items: T[],
    index: number,
    patch: Partial<T>,
  ) => {
    updateField(
      fieldKey,
      items.map((item, idx) => (idx === index ? { ...item, ...patch } : item)),
    );
  };

  const removeArrayItem = <T,>(fieldKey: string, items: T[], index: number, minLength = 1) => {
    if (items.length <= minLength) return;
    updateField(
      fieldKey,
      items.filter((_, idx) => idx !== index),
    );
  };

  return (
    <aside
      aria-label="Props Inspector"
      className="w-full max-w-full min-w-0 overflow-x-hidden bg-white flex flex-col h-full"
    >
      {/* Inspector Header */}
      <div className="min-h-12 py-2 px-1 flex items-center justify-between gap-2 border-b border-zinc-200 shrink-0">
        <div className="min-w-0 flex-1">
          <h2 className="text-[13px] font-semibold text-zinc-900 truncate">Props Inspector</h2>
          <p className="text-[11px] text-zinc-500 font-mono truncate">{entry.componentName}</p>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11.5px] font-medium text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3 h-3" />
          Khôi phục
        </button>
      </div>

      {/* Form Fields */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden py-3 px-0.5 space-y-4 min-w-0">
        <div className="pb-4 border-b border-zinc-200 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-semibold text-zinc-500 uppercase tracking-[0.04em]">
              Theme chuẩn (4 Canonical)
            </span>
            <span className="font-mono text-[11px] text-zinc-400">
              {String(values.theme ?? (entry.style === 'obsidian-kinetic' ? 'modern' : entry.style === 'blueprint-studio' ? 'blueprint' : 'editorial'))}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {(['editorial', 'modern', 'blueprint', 'chalkboard'] as const).map((themeId) => {
              const current =
                values.theme ??
                (entry.style === 'obsidian-kinetic'
                  ? 'modern'
                  : entry.style === 'blueprint-studio'
                    ? 'blueprint'
                    : 'editorial');
              const active = current === themeId;
              return (
                <button
                  key={themeId}
                  type="button"
                  onClick={() => updateField('theme', themeId)}
                  className={`px-2 py-1.5 rounded-md border text-[11px] font-mono transition-colors ${
                    active
                      ? 'bg-zinc-900 text-white border-zinc-900'
                      : 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-zinc-400'
                  }`}
                >
                  {themeId}
                </button>
              );
            })}
          </div>
        </div>

        {entry.subjectPresets && entry.subjectPresets.length > 0 && (
          <div className="pb-4 border-b border-zinc-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11.5px] font-semibold text-zinc-500 uppercase tracking-[0.04em]">
                Preset theo Môn học
              </span>
              <span className="font-mono text-[11px] text-zinc-400">1-Click</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {entry.subjectPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() =>
                    onChange({
                      ...values,
                      ...structuredClone(preset.props),
                    })
                  }
                  className="px-2.5 py-2 rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 text-zinc-800 text-[11.5px] font-medium text-left transition-colors truncate"
                  title={preset.label}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {entry.propSchema.map((field) => {
          /* 1. Objectives list */
          if (field.type === 'objectives') {
            return (
              <div key={field.key} className="pt-2 border-t border-zinc-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12.5px] font-semibold text-zinc-900">{field.label}</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (objectives.length >= maxObjectives) return;
                      updateField('objectives', [
                        ...objectives,
                        {
                          id: `obj-${Date.now()}`,
                          title: `Mục tiêu trọng tâm 0${objectives.length + 1}`,
                          description: 'Mô tả ngắn gọn kết quả cần đạt sau phần nội dung này.',
                        },
                      ]);
                    }}
                    disabled={objectives.length >= maxObjectives}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-zinc-700 hover:text-zinc-950 disabled:opacity-40 px-2 py-1 rounded-md hover:bg-zinc-100 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Thêm ({objectives.length}/{maxObjectives})
                  </button>
                </div>

                <div className="space-y-3">
                  {objectives.map((item, idx) => (
                    <div
                      key={item.id || idx}
                      className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold text-zinc-500 tabular-nums">
                          Mục tiêu {String(idx + 1).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeArrayItem('objectives', objectives, idx)}
                          disabled={objectives.length <= 1}
                          aria-label={`Xóa mục tiêu ${idx + 1}`}
                          className="p-1 rounded text-zinc-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-30 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div>
                        <label htmlFor={`obj-title-${idx}`} className="sr-only">
                          Tiêu đề mục tiêu {idx + 1}
                        </label>
                        <input
                          id={`obj-title-${idx}`}
                          type="text"
                          value={item.title}
                          onChange={(e) =>
                            updateArrayItem('objectives', objectives, idx, {
                              title: e.target.value,
                            })
                          }
                          placeholder="Tiêu đề mục tiêu..."
                          className="w-full px-2.5 py-1.5 text-[12.5px] font-medium text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900 transition-colors"
                        />
                      </div>

                      <div>
                        <label htmlFor={`obj-desc-${idx}`} className="sr-only">
                          Mô tả mục tiêu {idx + 1}
                        </label>
                        <textarea
                          id={`obj-desc-${idx}`}
                          rows={2}
                          value={item.description}
                          onChange={(e) =>
                            updateArrayItem('objectives', objectives, idx, {
                              description: e.target.value,
                            })
                          }
                          placeholder="Mô tả ngắn..."
                          className="w-full px-2.5 py-1.5 text-[12px] text-zinc-700 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900 transition-colors resize-none leading-relaxed"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          /* 2. Math Notations list */
          if (field.type === 'notations') {
            return (
              <div key={field.key} className="pt-2 border-t border-zinc-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12.5px] font-semibold text-zinc-900">{field.label}</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (notations.length >= 4) return;
                      updateField('notations', [
                        ...notations,
                        {
                          symbolLatex: 'x_i',
                          meaning: 'Giải thích ý nghĩa tham số trong biểu thức.',
                        },
                      ]);
                    }}
                    disabled={notations.length >= 4}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-zinc-700 hover:text-zinc-950 disabled:opacity-40 px-2 py-1 rounded-md hover:bg-zinc-100 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Thêm ({notations.length}/4)
                  </button>
                </div>

                <div className="space-y-2.5">
                  {notations.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold text-zinc-500 tabular-nums">
                          Ký hiệu {String(idx + 1).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeArrayItem('notations', notations, idx)}
                          disabled={notations.length <= 1}
                          aria-label={`Xóa ký hiệu ${idx + 1}`}
                          className="p-1 rounded text-zinc-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-30 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div>
                        <label htmlFor={`not-sym-${idx}`} className="sr-only">
                          Ký hiệu LaTeX {idx + 1}
                        </label>
                        <input
                          id={`not-sym-${idx}`}
                          type="text"
                          value={item.symbolLatex}
                          onChange={(e) =>
                            updateArrayItem('notations', notations, idx, {
                              symbolLatex: e.target.value,
                            })
                          }
                          placeholder="LaTeX ký hiệu..."
                          className="w-full px-2.5 py-1.5 font-mono text-[12px] text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900 transition-colors"
                        />
                      </div>
                      <div>
                        <label htmlFor={`not-mean-${idx}`} className="sr-only">
                          Ý nghĩa ký hiệu {idx + 1}
                        </label>
                        <textarea
                          id={`not-mean-${idx}`}
                          rows={2}
                          value={item.meaning}
                          onChange={(e) =>
                            updateArrayItem('notations', notations, idx, {
                              meaning: e.target.value,
                            })
                          }
                          placeholder="Ý nghĩa..."
                          className="w-full px-2.5 py-1.5 text-[12px] text-zinc-700 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900 transition-colors resize-none leading-relaxed"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          /* 3. Comparison Rows list */
          if (field.type === 'comparison-rows') {
            return (
              <div key={field.key} className="pt-2 border-t border-zinc-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12.5px] font-semibold text-zinc-900">{field.label}</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (comparisonRows.length >= 4) return;
                      updateField('rows', [
                        ...comparisonRows,
                        {
                          id: `row-${Date.now()}`,
                          criterion: `Tiêu chí 0${comparisonRows.length + 1}`,
                          leftValue: 'Đặc tính phương án A',
                          rightValue: 'Đặc tính phương án B',
                        },
                      ]);
                    }}
                    disabled={comparisonRows.length >= 4}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-zinc-700 hover:text-zinc-950 disabled:opacity-40 px-2 py-1 rounded-md hover:bg-zinc-100 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Thêm ({comparisonRows.length}/4)
                  </button>
                </div>

                <div className="space-y-2.5">
                  {comparisonRows.map((row, idx) => (
                    <div
                      key={row.id || idx}
                      className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold text-zinc-500 tabular-nums">
                          Hàng {String(idx + 1).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeArrayItem('rows', comparisonRows, idx)}
                          disabled={comparisonRows.length <= 1}
                          aria-label={`Xóa hàng so sánh ${idx + 1}`}
                          className="p-1 rounded text-zinc-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-30 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div>
                        <label htmlFor={`cmp-crit-${idx}`} className="sr-only">
                          Tiêu chí {idx + 1}
                        </label>
                        <input
                          id={`cmp-crit-${idx}`}
                          type="text"
                          value={row.criterion}
                          onChange={(e) =>
                            updateArrayItem('rows', comparisonRows, idx, {
                              criterion: e.target.value,
                            })
                          }
                          placeholder="Tiêu chí..."
                          className="w-full px-2.5 py-1.5 text-[12.5px] font-medium text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label htmlFor={`cmp-left-${idx}`} className="sr-only">
                            Giá trị trái {idx + 1}
                          </label>
                          <textarea
                            id={`cmp-left-${idx}`}
                            rows={2}
                            value={row.leftValue}
                            onChange={(e) =>
                              updateArrayItem('rows', comparisonRows, idx, {
                                leftValue: e.target.value,
                              })
                            }
                            placeholder="Bên trái..."
                            className="w-full px-2 py-1.5 text-[11.5px] text-zinc-700 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900 resize-none"
                          />
                        </div>
                        <div>
                          <label htmlFor={`cmp-right-${idx}`} className="sr-only">
                            Giá trị phải {idx + 1}
                          </label>
                          <textarea
                            id={`cmp-right-${idx}`}
                            rows={2}
                            value={row.rightValue}
                            onChange={(e) =>
                              updateArrayItem('rows', comparisonRows, idx, {
                                rightValue: e.target.value,
                              })
                            }
                            placeholder="Bên phải..."
                            className="w-full px-2 py-1.5 text-[11.5px] text-zinc-700 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900 resize-none"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          /* 4. Visual Spotlight Annotations */
          if (field.type === 'annotations') {
            return (
              <div key={field.key} className="pt-2 border-t border-zinc-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12.5px] font-semibold text-zinc-900">{field.label}</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (annotations.length >= 4) return;
                      const nextNum = String(annotations.length + 1).padStart(2, '0');
                      updateField('annotations', [
                        ...annotations,
                        {
                          id: `ann-${Date.now()}`,
                          code: nextNum,
                          title: `Điểm chú giải ${nextNum}`,
                          detail: 'Giải thích trực quan ý nghĩa thành phần trong sơ đồ.',
                        },
                      ]);
                    }}
                    disabled={annotations.length >= 4}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-zinc-700 hover:text-zinc-950 disabled:opacity-40 px-2 py-1 rounded-md hover:bg-zinc-100 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Thêm ({annotations.length}/4)
                  </button>
                </div>

                <div className="space-y-2.5">
                  {annotations.map((ann, idx) => (
                    <div
                      key={ann.id || idx}
                      className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold text-zinc-500 tabular-nums">
                          Chú giải {ann.code || String(idx + 1).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeArrayItem('annotations', annotations, idx)}
                          disabled={annotations.length <= 1}
                          aria-label={`Xóa chú giải ${idx + 1}`}
                          className="p-1 rounded text-zinc-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-30 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        <div>
                          <label htmlFor={`ann-code-${idx}`} className="sr-only">
                            Mã chú giải {idx + 1}
                          </label>
                          <input
                            id={`ann-code-${idx}`}
                            type="text"
                            value={ann.code}
                            onChange={(e) =>
                              updateArrayItem('annotations', annotations, idx, {
                                code: e.target.value,
                              })
                            }
                            placeholder="01"
                            className="w-full px-2 py-1.5 font-mono text-[12px] text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                          />
                        </div>
                        <div className="col-span-3">
                          <label htmlFor={`ann-title-${idx}`} className="sr-only">
                            Tiêu đề chú giải {idx + 1}
                          </label>
                          <input
                            id={`ann-title-${idx}`}
                            type="text"
                            value={ann.title}
                            onChange={(e) =>
                              updateArrayItem('annotations', annotations, idx, {
                                title: e.target.value,
                              })
                            }
                            placeholder="Tiêu đề..."
                            className="w-full px-2.5 py-1.5 text-[12.5px] font-medium text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor={`ann-detail-${idx}`} className="sr-only">
                          Nội dung chú giải {idx + 1}
                        </label>
                        <textarea
                          id={`ann-detail-${idx}`}
                          rows={2}
                          value={ann.detail}
                          onChange={(e) =>
                            updateArrayItem('annotations', annotations, idx, {
                              detail: e.target.value,
                            })
                          }
                          placeholder="Giải thích chi tiết..."
                          className="w-full px-2.5 py-1.5 text-[12px] text-zinc-700 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900 resize-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          /* 5. Step Derivation Steps */
          if (field.type === 'derivation-steps') {
            return (
              <div key={field.key} className="pt-2 border-t border-zinc-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12.5px] font-semibold text-zinc-900">{field.label}</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (derivationSteps.length >= 4) return;
                      updateField('steps', [
                        ...derivationSteps,
                        {
                          id: `step-${Date.now()}`,
                          label: `Bước biến đổi 0${derivationSteps.length + 1}`,
                          formula: String.raw`f(x) = g(x) + c`,
                          note: 'Chú giải lý do hoặc định lý áp dụng tại bước này.',
                        },
                      ]);
                    }}
                    disabled={derivationSteps.length >= 4}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-zinc-700 hover:text-zinc-950 disabled:opacity-40 px-2 py-1 rounded-md hover:bg-zinc-100 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Thêm ({derivationSteps.length}/4)
                  </button>
                </div>

                {field.helperText && (
                  <p className="text-[11.5px] text-zinc-500 leading-snug">{field.helperText}</p>
                )}

                <div className="space-y-2.5">
                  {derivationSteps.map((step, idx) => (
                    <div
                      key={step.id || idx}
                      className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold text-zinc-500 tabular-nums">
                          Bước {String(idx + 1).padStart(2, '0')} (order={`{${idx + 1}}`})
                        </span>
                        <button
                          type="button"
                          onClick={() => removeArrayItem('steps', derivationSteps, idx)}
                          disabled={derivationSteps.length <= 1}
                          aria-label={`Xóa bước biến đổi ${idx + 1}`}
                          className="p-1 rounded text-zinc-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-30 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div>
                        <label htmlFor={`step-label-${idx}`} className="sr-only">
                          Tên bước {idx + 1}
                        </label>
                        <input
                          id={`step-label-${idx}`}
                          type="text"
                          value={step.label}
                          onChange={(e) =>
                            updateArrayItem('steps', derivationSteps, idx, {
                              label: e.target.value,
                            })
                          }
                          placeholder="Tên bước..."
                          className="w-full px-2.5 py-1.5 text-[12.5px] font-medium text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                        />
                      </div>
                      <div>
                        <label htmlFor={`step-formula-${idx}`} className="sr-only">
                          Công thức LaTeX bước {idx + 1}
                        </label>
                        <input
                          id={`step-formula-${idx}`}
                          type="text"
                          value={step.formula}
                          onChange={(e) =>
                            updateArrayItem('steps', derivationSteps, idx, {
                              formula: e.target.value,
                            })
                          }
                          placeholder="Công thức LaTeX..."
                          className="w-full px-2.5 py-1.5 font-mono text-[11.5px] text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                        />
                      </div>
                      <div>
                        <label htmlFor={`step-note-${idx}`} className="sr-only">
                          Chú giải bước {idx + 1}
                        </label>
                        <textarea
                          id={`step-note-${idx}`}
                          rows={2}
                          value={step.note}
                          onChange={(e) =>
                            updateArrayItem('steps', derivationSteps, idx, {
                              note: e.target.value,
                            })
                          }
                          placeholder="Giải thích..."
                          className="w-full px-2.5 py-1.5 text-[12px] text-zinc-700 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900 resize-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          /* 5b. Code Walkthrough Steps */
          if (field.type === 'code-steps') {
            return (
              <div key={field.key} className="pt-2 border-t border-zinc-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12.5px] font-semibold text-zinc-900">{field.label}</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (codeSteps.length >= 4) return;
                      updateField('steps', [
                        ...codeSteps,
                        {
                          id: `cstep-${Date.now()}`,
                          lines: '1-2',
                          title: `Khối lệnh 0${codeSteps.length + 1}`,
                          explanation: 'Giải thích vai trò khối lệnh và tính chất bất biến tại đây.',
                        },
                      ]);
                    }}
                    disabled={codeSteps.length >= 4}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-zinc-700 hover:text-zinc-950 disabled:opacity-40 px-2 py-1 rounded-md hover:bg-zinc-100 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Thêm ({codeSteps.length}/4)
                  </button>
                </div>

                {field.helperText && (
                  <p className="text-[11.5px] text-zinc-500 leading-snug">{field.helperText}</p>
                )}

                <div className="space-y-2.5">
                  {codeSteps.map((step, idx) => (
                    <div
                      key={step.id || idx}
                      className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold text-zinc-500 tabular-nums">
                          Bước {String(idx + 1).padStart(2, '0')} · Dòng {step.lines || '—'}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeArrayItem('steps', codeSteps, idx)}
                          disabled={codeSteps.length <= 1}
                          aria-label={`Xóa bước phân tích mã ${idx + 1}`}
                          className="p-1 rounded text-zinc-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-30 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label htmlFor={`cstep-lines-${idx}`} className="sr-only">
                            Dòng highlight bước {idx + 1}
                          </label>
                          <input
                            id={`cstep-lines-${idx}`}
                            type="text"
                            value={step.lines}
                            onChange={(e) =>
                              updateArrayItem('steps', codeSteps, idx, { lines: e.target.value })
                            }
                            placeholder="3-5"
                            className="w-full px-2 py-1.5 font-mono text-[12px] text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                          />
                        </div>
                        <div className="col-span-2">
                          <label htmlFor={`cstep-title-${idx}`} className="sr-only">
                            Tiêu đề bước mã {idx + 1}
                          </label>
                          <input
                            id={`cstep-title-${idx}`}
                            type="text"
                            value={step.title}
                            onChange={(e) =>
                              updateArrayItem('steps', codeSteps, idx, { title: e.target.value })
                            }
                            placeholder="Tiêu đề khối lệnh..."
                            className="w-full px-2.5 py-1.5 text-[12.5px] font-medium text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor={`cstep-exp-${idx}`} className="sr-only">
                          Giải thích bước mã {idx + 1}
                        </label>
                        <textarea
                          id={`cstep-exp-${idx}`}
                          rows={2}
                          value={step.explanation}
                          onChange={(e) =>
                            updateArrayItem('steps', codeSteps, idx, {
                              explanation: e.target.value,
                            })
                          }
                          placeholder="Giải thích logic..."
                          className="w-full px-2.5 py-1.5 text-[12px] text-zinc-700 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900 resize-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          /* 5c. Worked Example Steps */
          if (field.type === 'worked-steps') {
            return (
              <div key={field.key} className="pt-2 border-t border-zinc-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12.5px] font-semibold text-zinc-900">{field.label}</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (workedSteps.length >= 4) return;
                      updateField('steps', [
                        ...workedSteps,
                        {
                          id: `wstep-${Date.now()}`,
                          title: `Bước giải 0${workedSteps.length + 1}`,
                          expression: String.raw`x = \frac{-b}{2a}`,
                          explanation: 'Trình bày phép tính hoặc lập luận ngắn gọn.',
                        },
                      ]);
                    }}
                    disabled={workedSteps.length >= 4}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-zinc-700 hover:text-zinc-950 disabled:opacity-40 px-2 py-1 rounded-md hover:bg-zinc-100 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Thêm ({workedSteps.length}/4)
                  </button>
                </div>

                {field.helperText && (
                  <p className="text-[11.5px] text-zinc-500 leading-snug">{field.helperText}</p>
                )}

                <div className="space-y-2.5">
                  {workedSteps.map((step, idx) => (
                    <div
                      key={step.id || idx}
                      className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold text-zinc-500 tabular-nums">
                          Bước giải {String(idx + 1).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeArrayItem('steps', workedSteps, idx)}
                          disabled={workedSteps.length <= 1}
                          aria-label={`Xóa bước giải ${idx + 1}`}
                          className="p-1 rounded text-zinc-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-30 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <input
                        type="text"
                        aria-label={`Tiêu đề bước giải ${idx + 1}`}
                        value={step.title}
                        onChange={(e) =>
                          updateArrayItem('steps', workedSteps, idx, { title: e.target.value })
                        }
                        placeholder="Tên bước giải..."
                        className="w-full px-2.5 py-1.5 text-[12.5px] font-medium text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                      />
                      <input
                        type="text"
                        aria-label={`Biểu thức LaTeX bước giải ${idx + 1}`}
                        value={step.expression}
                        onChange={(e) =>
                          updateArrayItem('steps', workedSteps, idx, {
                            expression: e.target.value,
                          })
                        }
                        placeholder="Biểu thức LaTeX..."
                        className="w-full px-2.5 py-1.5 font-mono text-[11.5px] text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                      />
                      <textarea
                        rows={2}
                        aria-label={`Giải thích bước giải ${idx + 1}`}
                        value={step.explanation}
                        onChange={(e) =>
                          updateArrayItem('steps', workedSteps, idx, {
                            explanation: e.target.value,
                          })
                        }
                        placeholder="Giải thích..."
                        className="w-full px-2.5 py-1.5 text-[12px] text-zinc-700 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900 resize-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          /* 5d. Pillar Grid Items (3–4 columns) */
          if (field.type === 'pillars') {
            return (
              <div key={field.key} className="pt-2 border-t border-zinc-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12.5px] font-semibold text-zinc-900">{field.label}</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (pillars.length >= 4) return;
                      const nextIdx = String(pillars.length + 1).padStart(2, '0');
                      updateField('pillars', [
                        ...pillars,
                        {
                          id: `pil-${Date.now()}`,
                          index: nextIdx,
                          title: `Trụ cột ${nextIdx}`,
                          description: 'Mô tả tính chất trọng tâm của trụ cột hệ thống.',
                          metric: 'Tiêu chuẩn mới',
                        },
                      ]);
                    }}
                    disabled={pillars.length >= 4}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-zinc-700 hover:text-zinc-950 disabled:opacity-40 px-2 py-1 rounded-md hover:bg-zinc-100 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Thêm ({pillars.length}/4)
                  </button>
                </div>

                {field.helperText && (
                  <p className="text-[11.5px] text-zinc-500 leading-snug">{field.helperText}</p>
                )}

                <div className="space-y-2.5">
                  {pillars.map((pillar, idx) => (
                    <div
                      key={pillar.id || idx}
                      className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold text-zinc-500 tabular-nums">
                          Cột {pillar.index || String(idx + 1).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeArrayItem('pillars', pillars, idx, 3)}
                          disabled={pillars.length <= 3}
                          aria-label={`Xóa trụ cột ${idx + 1}`}
                          className="p-1 rounded text-zinc-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-30 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        <input
                          type="text"
                          aria-label={`Số hiệu trụ cột ${idx + 1}`}
                          value={pillar.index}
                          onChange={(e) =>
                            updateArrayItem('pillars', pillars, idx, { index: e.target.value })
                          }
                          placeholder="01"
                          className="px-2 py-1.5 font-mono text-[12px] text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                        />
                        <input
                          type="text"
                          aria-label={`Tiêu đề trụ cột ${idx + 1}`}
                          value={pillar.title}
                          onChange={(e) =>
                            updateArrayItem('pillars', pillars, idx, { title: e.target.value })
                          }
                          placeholder="Tên trụ cột..."
                          className="col-span-3 px-2.5 py-1.5 text-[12.5px] font-medium text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                        />
                      </div>
                      <textarea
                        rows={2}
                        aria-label={`Mô tả trụ cột ${idx + 1}`}
                        value={pillar.description}
                        onChange={(e) =>
                          updateArrayItem('pillars', pillars, idx, {
                            description: e.target.value,
                          })
                        }
                        placeholder="Mô tả..."
                        className="w-full px-2.5 py-1.5 text-[12px] text-zinc-700 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900 resize-none"
                      />
                      <input
                        type="text"
                        aria-label={`Chỉ số đáy trụ cột ${idx + 1}`}
                        value={pillar.metric}
                        onChange={(e) =>
                          updateArrayItem('pillars', pillars, idx, { metric: e.target.value })
                        }
                        placeholder="Chỉ số / từ khóa chốt..."
                        className="w-full px-2.5 py-1.5 font-mono text-[11.5px] text-zinc-800 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          /* 5e. Timeline Milestones (3–5 stops) */
          if (field.type === 'milestones') {
            return (
              <div key={field.key} className="pt-2 border-t border-zinc-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12.5px] font-semibold text-zinc-900">{field.label}</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (milestones.length >= 5) return;
                      updateField('milestones', [
                        ...milestones,
                        {
                          id: `ms-${Date.now()}`,
                          marker: `Mốc ${milestones.length + 1}`,
                          title: `Giai đoạn 0${milestones.length + 1}`,
                          summary: 'Tóm tắt bước ngoặt quan trọng tại cột mốc này.',
                        },
                      ]);
                    }}
                    disabled={milestones.length >= 5}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-zinc-700 hover:text-zinc-950 disabled:opacity-40 px-2 py-1 rounded-md hover:bg-zinc-100 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Thêm ({milestones.length}/5)
                  </button>
                </div>

                <div className="space-y-2.5">
                  {milestones.map((ms, idx) => (
                    <div
                      key={ms.id || idx}
                      className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold text-zinc-500 tabular-nums">
                          Mốc {String(idx + 1).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeArrayItem('milestones', milestones, idx, 3)}
                          disabled={milestones.length <= 3}
                          aria-label={`Xóa mốc thời gian ${idx + 1}`}
                          className="p-1 rounded text-zinc-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-30 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <input
                          type="text"
                          aria-label={`Nhãn mốc ${idx + 1}`}
                          value={ms.marker}
                          onChange={(e) =>
                            updateArrayItem('milestones', milestones, idx, {
                              marker: e.target.value,
                            })
                          }
                          placeholder="2024"
                          className="px-2 py-1.5 font-mono text-[12px] text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                        />
                        <input
                          type="text"
                          aria-label={`Tiêu đề mốc ${idx + 1}`}
                          value={ms.title}
                          onChange={(e) =>
                            updateArrayItem('milestones', milestones, idx, {
                              title: e.target.value,
                            })
                          }
                          placeholder="Tên mốc..."
                          className="col-span-2 px-2.5 py-1.5 text-[12.5px] font-medium text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                        />
                      </div>
                      <textarea
                        rows={2}
                        aria-label={`Mô tả mốc ${idx + 1}`}
                        value={ms.summary}
                        onChange={(e) =>
                          updateArrayItem('milestones', milestones, idx, {
                            summary: e.target.value,
                          })
                        }
                        placeholder="Mô tả..."
                        className="w-full px-2.5 py-1.5 text-[12px] text-zinc-700 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900 resize-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          /* 5f. Agenda Roadmap Items (3–5 stops) */
          if (field.type === 'agenda-items') {
            return (
              <div key={field.key} className="pt-2 border-t border-zinc-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12.5px] font-semibold text-zinc-900">{field.label}</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (agendaItems.length >= 5) return;
                      const nextIdx = String(agendaItems.length + 1).padStart(2, '0');
                      updateField('items', [
                        ...agendaItems,
                        {
                          id: `ag-${Date.now()}`,
                          index: nextIdx,
                          title: `Chặng nội dung ${nextIdx}`,
                          description: 'Tóm tắt trọng tâm và mục tiêu của phần này.',
                          duration: '15 phút',
                        },
                      ]);
                    }}
                    disabled={agendaItems.length >= 5}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-zinc-700 hover:text-zinc-950 disabled:opacity-40 px-2 py-1 rounded-md hover:bg-zinc-100 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Thêm ({agendaItems.length}/5)
                  </button>
                </div>

                <div className="space-y-2.5">
                  {agendaItems.map((ag, idx) => (
                    <div
                      key={ag.id || idx}
                      className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold text-zinc-500 tabular-nums">
                          Chặng {ag.index || String(idx + 1).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeArrayItem('items', agendaItems, idx, 2)}
                          disabled={agendaItems.length <= 2}
                          aria-label={`Xóa chặng ${idx + 1}`}
                          className="p-1 rounded text-zinc-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-30 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <input
                          type="text"
                          aria-label={`Tiêu đề chặng ${idx + 1}`}
                          value={ag.title}
                          onChange={(e) =>
                            updateArrayItem('items', agendaItems, idx, { title: e.target.value })
                          }
                          placeholder="Tiêu đề chặng..."
                          className="col-span-2 px-2.5 py-1.5 text-[12.5px] font-medium text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                        />
                        <input
                          type="text"
                          aria-label={`Thời lượng chặng ${idx + 1}`}
                          value={ag.duration}
                          onChange={(e) =>
                            updateArrayItem('items', agendaItems, idx, { duration: e.target.value })
                          }
                          placeholder="20 phút"
                          className="px-2 py-1.5 font-mono text-[11.5px] text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                        />
                      </div>
                      <textarea
                        rows={2}
                        aria-label={`Mô tả chặng ${idx + 1}`}
                        value={ag.description}
                        onChange={(e) =>
                          updateArrayItem('items', agendaItems, idx, {
                            description: e.target.value,
                          })
                        }
                        placeholder="Mô tả ngắn..."
                        className="w-full px-2.5 py-1.5 text-[12px] text-zinc-700 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900 resize-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          /* 5g. Intuition ↔ Formal Mappings */
          if (field.type === 'analogy-mappings') {
            return (
              <div key={field.key} className="pt-2 border-t border-zinc-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12.5px] font-semibold text-zinc-900">{field.label}</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (analogyMappings.length >= 3) return;
                      updateField('mappings', [
                        ...analogyMappings,
                        {
                          id: `map-${Date.now()}`,
                          intuition: 'Hình ảnh đời thường',
                          formal: 'Ký hiệu / cấu trúc toán học',
                        },
                      ]);
                    }}
                    disabled={analogyMappings.length >= 3}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-zinc-700 hover:text-zinc-950 disabled:opacity-40 px-2 py-1 rounded-md hover:bg-zinc-100 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Thêm ({analogyMappings.length}/3)
                  </button>
                </div>

                <div className="space-y-2.5">
                  {analogyMappings.map((mp, idx) => (
                    <div
                      key={mp.id || idx}
                      className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold text-zinc-500 tabular-nums">
                          Ánh xạ 0{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeArrayItem('mappings', analogyMappings, idx)}
                          disabled={analogyMappings.length <= 1}
                          aria-label={`Xóa ánh xạ ${idx + 1}`}
                          className="p-1 rounded text-zinc-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-30 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <input
                        type="text"
                        aria-label={`Trực giác ánh xạ ${idx + 1}`}
                        value={mp.intuition}
                        onChange={(e) =>
                          updateArrayItem('mappings', analogyMappings, idx, {
                            intuition: e.target.value,
                          })
                        }
                        placeholder="Trực giác..."
                        className="w-full px-2.5 py-1.5 text-[12px] text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                      />
                      <input
                        type="text"
                        aria-label={`Hình thức ánh xạ ${idx + 1}`}
                        value={mp.formal}
                        onChange={(e) =>
                          updateArrayItem('mappings', analogyMappings, idx, {
                            formal: e.target.value,
                          })
                        }
                        placeholder="Tương đương hình thức..."
                        className="w-full px-2.5 py-1.5 text-[12px] font-medium text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          /* 5h. Summary Checklist Items */
          if (field.type === 'checklist-items') {
            return (
              <div key={field.key} className="pt-2 border-t border-zinc-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12.5px] font-semibold text-zinc-900">{field.label}</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (checklistItems.length >= 4) return;
                      updateField('items', [
                        ...checklistItems,
                        {
                          id: `chk-${Date.now()}`,
                          title: `Điểm cốt lõi 0${checklistItems.length + 1}`,
                          detail: 'Ghi nhớ ngắn gọn cần mang theo sang buổi học kế tiếp.',
                        },
                      ]);
                    }}
                    disabled={checklistItems.length >= 4}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-zinc-700 hover:text-zinc-950 disabled:opacity-40 px-2 py-1 rounded-md hover:bg-zinc-100 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Thêm ({checklistItems.length}/4)
                  </button>
                </div>

                <div className="space-y-2.5">
                  {checklistItems.map((chk, idx) => (
                    <div
                      key={chk.id || idx}
                      className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold text-zinc-500 tabular-nums">
                          Mục 0{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeArrayItem('items', checklistItems, idx)}
                          disabled={checklistItems.length <= 1}
                          aria-label={`Xóa mục tổng kết ${idx + 1}`}
                          className="p-1 rounded text-zinc-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-30 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <input
                        type="text"
                        aria-label={`Tiêu đề mục tổng kết ${idx + 1}`}
                        value={chk.title}
                        onChange={(e) =>
                          updateArrayItem('items', checklistItems, idx, { title: e.target.value })
                        }
                        placeholder="Ý cốt lõi..."
                        className="w-full px-2.5 py-1.5 text-[12.5px] font-medium text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                      />
                      <textarea
                        rows={2}
                        aria-label={`Chi tiết mục tổng kết ${idx + 1}`}
                        value={chk.detail}
                        onChange={(e) =>
                          updateArrayItem('items', checklistItems, idx, { detail: e.target.value })
                        }
                        placeholder="Giải thích ngắn..."
                        className="w-full px-2.5 py-1.5 text-[12px] text-zinc-700 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900 resize-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          /* 6. Select dropdown */
          const inputId = `prop-input-${field.key}`;
          const stringVal = typeof values[field.key] === 'string' ? values[field.key] : '';

          if (field.type === 'select' && field.options) {
            return (
              <div key={field.key} className="space-y-1.5">
                <label htmlFor={inputId} className="block text-[12.5px] font-medium text-zinc-800">
                  {field.label}
                </label>
                <select
                  id={inputId}
                  value={stringVal}
                  onChange={(e) => updateField(field.key, e.target.value)}
                  className="w-full px-3 py-2 text-[13px] text-zinc-900 bg-zinc-50/70 border border-zinc-200 rounded-lg focus:bg-white focus:outline-none focus:border-zinc-900 transition-colors"
                >
                  {field.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {field.helperText && (
                  <p className="text-[11.5px] text-zinc-500 leading-snug">{field.helperText}</p>
                )}
              </div>
            );
          }

          /* 7. Standard Text / Textarea */
          return (
            <div key={field.key} className="space-y-1.5">
              <label htmlFor={inputId} className="block text-[12.5px] font-medium text-zinc-800">
                {field.label}
              </label>

              {field.type === 'textarea' || field.type === 'lines' ? (
                <textarea
                  id={inputId}
                  rows={field.key === 'code' ? 7 : field.key === 'title' ? 2 : 3}
                  value={field.type === 'lines' ? (values[field.key] ?? []).join('\n') : stringVal}
                  placeholder={field.placeholder}
                  onChange={(e) =>
                    updateField(
                      field.key,
                      field.type !== 'lines' ? e.target.value : e.target.value ? e.target.value.split('\n') : [],
                    )
                  }
                  className={`w-full px-3 py-2 text-zinc-900 bg-zinc-50/70 border border-zinc-200 rounded-lg focus:bg-white focus:outline-none focus:border-zinc-900 transition-colors resize-none leading-relaxed ${
                    field.key === 'code' ? 'font-mono text-[11.5px]' : 'text-[13px]'
                  }`}
                />
              ) : (
                <input
                  id={inputId}
                  type="text"
                  value={stringVal}
                  placeholder={field.placeholder}
                  onChange={(e) => updateField(field.key, e.target.value)}
                  className="w-full px-3 py-2 text-[13px] text-zinc-900 bg-zinc-50/70 border border-zinc-200 rounded-lg focus:bg-white focus:outline-none focus:border-zinc-900 transition-colors"
                />
              )}

              {field.helperText && (
                <p className="text-[11.5px] text-zinc-500 leading-snug">{field.helperText}</p>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
