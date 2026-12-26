/** Mã nhúng của một khối: mỗi thuộc tính một dòng. Chuỗi cũng đặt trong ngoặc nhọn để giữ nguyên dấu nháy, `\\`. */
export function jsxSnippet(componentName: string, props: object): string {
  const attrs = Object.entries(props)
    .filter(([name, value]) => name !== 'children' && value !== undefined)
    .map(([name, value]) => `  ${name}={${JSON.stringify(value)}}`);
  const { children } = props as { readonly children?: unknown };
  return typeof children === 'string'
    ? `<${componentName}\n${attrs.join('\n')}\n>\n  {${JSON.stringify(children)}}\n</${componentName}>`
    : `<${componentName}\n${attrs.join('\n')}\n/>`;
}
