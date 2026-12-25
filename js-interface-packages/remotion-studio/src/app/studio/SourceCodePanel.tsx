import {useEffect, useState} from 'react';
import {SourceCodeDialog} from '../showcase/components/SourceCodeDialog';
import type {ShowcaseItem} from '../showcase/registry';
import {analyzeComponentUsage} from '../showcase/sourceAnalysis';

const SOURCE_MODULES = import.meta.glob<string>(
  ['../../../examples/**/*.{ts,tsx}', '../../lib/**/*.{ts,tsx}'],
  {query: '?raw', import: 'default'},
);

export interface SourceCodePanelProps {
  item: ShowcaseItem;
  onClose: () => void;
}

export default function SourceCodePanel({item, onClose}: SourceCodePanelProps) {
  const [sourceCode, setSourceCode] = useState<string | null>(null);
  const [sourceError, setSourceError] = useState<string | null>(null);
  const [sourceCopied, setSourceCopied] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    setSourceCode(null);
    setSourceError(null);
    const sourceKey = item.filePath.startsWith('src/')
      ? `../../${item.filePath.replace(/^src\//, '')}`
      : `../../../${item.filePath}`;
    const loadSource = SOURCE_MODULES[sourceKey];
    if (!loadSource) {
      setSourceError(`Không tìm thấy mã nguồn: ${item.filePath}`);
      return () => {
        cancelled = true;
      };
    }
    void loadSource()
      .then((code) => {
        if (!cancelled) setSourceCode(code);
      })
      .catch(() => {
        if (!cancelled) {
          setSourceError(`Không tải được mã nguồn: ${item.filePath}`);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [item.filePath]);

  const handleCopySource = async () => {
    if (!sourceCode) return;
    try {
      await navigator.clipboard.writeText(sourceCode);
      setSourceCopied(true);
      window.setTimeout(() => setSourceCopied(false), 1800);
    } catch {
      setSourceCopied(false);
    }
  };

  const componentUsages = sourceCode
    ? item.libraryId === 'examples'
      ? analyzeComponentUsage(sourceCode)
      : [
          {
            name: item.name,
            props: item.props.map((prop) => prop.name),
          },
        ]
    : [];

  return (
    <SourceCodeDialog
      item={item}
      sourceCode={sourceCode}
      sourceError={sourceError}
      sourceCopied={sourceCopied}
      componentUsages={componentUsages}
      onCopySource={handleCopySource}
      onClose={onClose}
    />
  );
}
