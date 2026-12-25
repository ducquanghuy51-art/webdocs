/**
 * Compose full executable example code from its modular sections.
 * If sections.fullCode is explicitly provided, it is returned trimmed.
 */
export function composeFullExampleCode(sections) {
  if (typeof sections.fullCode === 'string' && sections.fullCode.trim().length > 0) {
    return sections.fullCode.trim();
  }

  return [sections.importsLib, sections.computeWithLib, sections.renderBrowser]
    .map((part) => (typeof part === 'string' ? part.trim() : ''))
    .filter(Boolean)
    .join('\n\n');
}

/**
 * Normalize an array of library example definitions, auto-filling sections.fullCode
 * when omitted so JSAtlas UI and verify-examples share a single source of truth.
 */
export function defineLibraryExamples(examples) {
  return examples.map((example) => {
    const sections = {
      importsLib: example.sections.importsLib.trim(),
      computeWithLib: example.sections.computeWithLib.trim(),
      computeWithoutLib: example.sections.computeWithoutLib.trim(),
      renderBrowser: example.sections.renderBrowser.trim(),
      fullCode: composeFullExampleCode(example.sections),
    };

    return {
      ...example,
      sections,
    };
  });
}
