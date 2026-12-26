/** Đoạn MDX cho người dùng sao chép. Đường nhập phải có trong `exports` của package.json. */
export const templateMdx = (componentName: string, themeId: string) =>
  `import { ${componentName} } from 'slidekit-studio';\n\n<${componentName} theme="${themeId}" />`;
