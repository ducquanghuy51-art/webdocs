import type { JsApiItem } from '../types/atlas';

export interface ApiSearchMatch {
  label: string;
  value: string;
}

interface SearchField extends ApiSearchMatch {}
interface IndexedSearchField extends SearchField {
  normalized: string;
}

const searchFieldCache = new WeakMap<JsApiItem, IndexedSearchField[]>();

export function normalizeApiSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('vi')
    .replace(/đ/g, 'd')
    .replace(/[^\p{L}\p{N}_@./-]+/gu, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function getSearchFields(item: JsApiItem): IndexedSearchField[] {
  const cached = searchFieldCache.get(item);
  if (cached) return cached;

  const fields: SearchField[] = [
    { label: 'Tên API', value: item.name },
    { label: 'Mô tả', value: `${item.title} ${item.summary}` },
    { label: 'Chữ ký', value: item.syntax.signature },
  ];

  for (const parameter of item.syntax.parameters) {
    fields.push({
      label: `Tham số ${parameter.name}`,
      value: `${parameter.name} ${parameter.type} ${parameter.description}`,
    });
  }

  if (item.outputContract) {
    fields.push({
      label: 'Kiểu kết quả',
      value: `${item.outputContract.typeName} ${item.outputContract.kind}`,
    });
    fields.push({ label: 'Gợi ý tích hợp', value: item.outputContract.consumerHint });
    for (const field of item.outputContract.fields) {
      fields.push({ label: `Trường kết quả ${field.name}`, value: `${field.name} ${field.type}` });
    }
  }

  for (const dependency of item.relatedApis) {
    fields.push({ label: 'API liên quan', value: `${dependency.name} ${dependency.note}` });
  }

  if (item.semanticIdentity) {
    fields.push({
      label: 'Ngữ nghĩa API',
      value: `${item.semanticIdentity.packagePrefix} ${item.semanticIdentity.intent} ${item.semanticIdentity.targetObject}`,
    });
  }

  const indexedFields = fields.map((field) => ({
    ...field,
    normalized: normalizeApiSearchText(field.value),
  }));
  searchFieldCache.set(item, indexedFields);
  return indexedFields;
}

export function getApiSearchMatch(item: JsApiItem, normalizedQuery: string): ApiSearchMatch | null {
  const tokens = normalizeApiSearchText(normalizedQuery).split(' ').filter(Boolean);
  if (tokens.length === 0) return null;

  const fields = getSearchFields(item);
  const normalizedCorpus = fields.map((field) => field.normalized).join(' ');
  if (!tokens.every((token) => normalizedCorpus.includes(token))) return null;

  const matchingField = fields.find((field) => tokens.some((token) => field.normalized.includes(token)));
  return matchingField ? { label: matchingField.label, value: matchingField.value } : null;
}
