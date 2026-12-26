/** Đoạn MDX cho người dùng sao chép. Đường nhập phải có trong `exports` của package.json. */
export const templateMdx = (name: string) =>
  `import { ${name} } from 'remotion-studio/video';\n\n<${name} />`;

export const exampleMdx = (name: string) =>
  `import { ${name} } from 'remotion-studio/examples';\n\n<${name} />`;
