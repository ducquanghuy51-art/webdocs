import type { NotationItem } from '@webdocs/domain-visuals/contracts';
import { Plus, RotateCcw, Trash2 } from 'lucide-react';
import type {
  AgendaItem,
  AnalogyMappingItem,
  ComparisonRow,
  ObjectiveItem,
  PillarItem,
  SlideRegistryEntry,
  TimelineMilestone,
  VisualAnnotation,
} from '../../lib';

const INPUT = 'w-full px-2.5 py-1.5 text-[12.5px] text-zinc-900 bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900';

/** Bỏ khóa rỗng để giá trị đúng hợp đồng template. */
const compact = (value: Record<string, unknown>) => Object.fromEntries(Object.entries(value).filter(([, item]) => item !== '' && item !== undefined));

/** Danh sách bản ghi: mỗi mục một nhóm ô chữ theo `fields`; mục viết gọn bằng chuỗi vào ô đầu. */
function RecordListField({
  label,
  items,
  fields,
  onChange,
}: {
  readonly label: string;
  readonly items: readonly any[];
  readonly fields: readonly (readonly [string, string])[];
  readonly onChange: (next: any[] | undefined) => void;
}) {
  const rows = items.map((item) => (typeof item === 'string' ? { [fields[0][0]]: item } : item));
  const update = (index: number, key: string, value: string) => {
    /* `layer` và `step` là số trong hợp đồng. */
    const next = (key === 'layer' || key === 'step') && value !== '' ? Number(value) : value;
    onChange(rows.map((row, i) => (i === index ? compact({ ...row, [key]: next }) : row)));
  };
  return (
    <fieldset className="pt-2 border-t border-zinc-200 space-y-2.5">
      <legend className="text-[12.5px] font-semibold text-zinc-900">{label}</legend>
      <button
        type="button"
        onClick={() => onChange([...rows, Object.fromEntries([[fields[0][0], `Mục ${rows.length + 1}`]])])}
        className="inline-flex items-center gap-1 text-[12px] font-medium text-zinc-700 px-2 py-1 rounded-md hover:bg-zinc-100"
      >
        <Plus className="w-3.5 h-3.5" />
        Thêm
      </button>
      {rows.map((row, index) => (
        <div key={index} className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 space-y-2">
          {fields.map(([key, name]) => (
            <input
              key={key}
              aria-label={`${name}, ${label} ${index + 1}`}
              placeholder={name}
              value={row[key] ?? ''}
              onChange={(e) => update(index, key, e.target.value)}
              className={INPUT}
            />
          ))}
          <button
            type="button"
            onClick={() => onChange(rows.length > 1 ? rows.filter((_, i) => i !== index) : undefined)}
            aria-label={`Xóa ${label} ${index + 1}`}
            className="p-1 rounded text-zinc-400 hover:text-red-600"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </fieldset>
  );
}

/** Danh sách mục tiêu hoặc chặng: mỗi mục là một chuỗi hoặc `{ title, detail, durationLabel }`. */
function ContentListField({
  label,
  items,
  withDuration,
  onChange,
}: {
  readonly label: string;
  readonly items: readonly any[];
  readonly withDuration: boolean;
  readonly onChange: (next: any[]) => void;
}) {
  const rows = items.map((item) => (typeof item === 'string' ? { title: item } : item));
  const update = (index: number, key: string, value: string) =>
    onChange(rows.map((row, i) => (i === index ? compact({ ...row, [key]: value }) : row)));
  return (
    <div className="pt-2 border-t border-zinc-200 space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[12.5px] font-semibold text-zinc-900">{label}</span>
        <button
          type="button"
          onClick={() => onChange([...rows, { title: `Mục ${rows.length + 1}` }])}
          className="inline-flex items-center gap-1 text-[12px] font-medium text-zinc-700 px-2 py-1 rounded-md hover:bg-zinc-100"
        >
          <Plus className="w-3.5 h-3.5" />
          Thêm
        </button>
      </div>
      {rows.map((row, index) => (
        <div key={index} className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 space-y-2">
          <div className="flex items-center gap-2">
            <input aria-label={`Tiêu đề mục ${index + 1}`} value={row.title ?? ''} onChange={(e) => update(index, 'title', e.target.value)} className={INPUT} />
            <button
              type="button"
              onClick={() => onChange(rows.filter((_, i) => i !== index))}
              disabled={rows.length <= 1}
              aria-label={`Xóa mục ${index + 1}`}
              className="p-1 rounded text-zinc-400 hover:text-red-600 disabled:opacity-30"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <input aria-label={`Mô tả mục ${index + 1}`} placeholder="Mô tả ngắn" value={row.detail ?? ''} onChange={(e) => update(index, 'detail', e.target.value)} className={INPUT} />
          {withDuration ? (
            <input aria-label={`Thời lượng mục ${index + 1}`} placeholder="Thời lượng" value={row.durationLabel ?? ''} onChange={(e) => update(index, 'durationLabel', e.target.value)} className={INPUT} />
          ) : null}
        </div>
      ))}
    </div>
  );
}

const STATISTIC_FIELDS = [
  ['value', 'Giá trị'],
  ['unit', 'Đơn vị'],
  ['label', 'Tên con số'],
  ['detail', 'Điều kiện hoặc nguồn'],
] as const;
const ITEM_FIELDS = [
  ['title', 'Tiêu đề'],
  ['detail', 'Nội dung'],
] as const;

/** Một đối tượng vài trường chữ. Xóa trường bắt buộc là bỏ cả đối tượng. */
function ObjectField({
  label,
  value,
  onChange,
  fields,
  requiredKey,
}: {
  readonly fields: readonly (readonly [string, string])[];
  readonly requiredKey: string;
  readonly label: string;
  readonly value: Record<string, string> | undefined;
  readonly onChange: (next: Record<string, unknown> | undefined) => void;
}) {
  return (
    <fieldset className="pt-2 border-t border-zinc-200 space-y-2">
      <legend className="text-[12.5px] font-semibold text-zinc-900">{label}</legend>
      {fields.map(([key, name]) => (
        <input
          key={key}
          aria-label={name}
          placeholder={name}
          value={value?.[key] ?? ''}
          onChange={(e) => {
            const next = compact({ ...value, [key]: e.target.value });
            onChange(next[requiredKey] ? next : undefined);
          }}
          className={INPUT}
        />
      ))}
    </fieldset>
  );
}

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

  const notations: NotationItem[] = Array.isArray(values.notations) ? values.notations : [];
  const comparisonRows: ComparisonRow[] = Array.isArray(values.rows) ? values.rows : [];
  const annotations: VisualAnnotation[] = Array.isArray(values.annotations)
    ? values.annotations
    : [];
  const pillars: PillarItem[] = Array.isArray(values.pillars) ? values.pillars : [];
  const milestones: TimelineMilestone[] = Array.isArray(values.milestones) ? values.milestones : [];
  const analogyMappings: AnalogyMappingItem[] = Array.isArray(values.mappings)
    ? values.mappings
    : [];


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
          if (field.type === 'objectives' || field.type === 'agenda-items') {
            return (
              <ContentListField
                key={field.key}
                label={field.label}
                items={values[field.key] ?? []}
                withDuration={field.type === 'agenda-items'}
                onChange={(next) => updateField(field.key, next)}
              />
            );
          }

          if (field.type === 'statistic') {
            return <ObjectField key={field.key} fields={STATISTIC_FIELDS} requiredKey="value" label={field.label} value={values[field.key]} onChange={(next) => updateField(field.key, next)} />;
          }

          if (field.type === 'content-item') {
            const item = typeof values[field.key] === 'string' ? { detail: values[field.key] } : values[field.key];
            return <ObjectField key={field.key} fields={ITEM_FIELDS} requiredKey="detail" label={field.label} value={item} onChange={(next) => updateField(field.key, next)} />;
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

          if (field.type === 'records' && field.itemFields) {
            return <RecordListField key={field.key} label={field.label} items={values[field.key] ?? []} fields={field.itemFields} onChange={(next) => updateField(field.key, next)} />;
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
                          concept: 'Ký hiệu / cấu trúc toán học',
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
                        value={mp.concept}
                        onChange={(e) =>
                          updateArrayItem('mappings', analogyMappings, idx, {
                            concept: e.target.value,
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
