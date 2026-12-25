/** Dựng thật các thẻ của studio-shell rồi đọc kết quả, không dò chữ trong mã. */
export const shell = {
  id: 'shell',
  title: 'Khung studio-shell: ba phần xem và ba thẻ thông tin (guide-008, mục 3.2)',
  run({ contracts, report }) {
    const { TemplateWorkbench, InspectorDrawer, createElement, renderToStaticMarkup } = contracts;
    const noop = () => {};
    const tabs = (element) => [...renderToStaticMarkup(element).matchAll(/<button[^>]*role="tab"[^>]*>([\s\S]*?)<\/button>/g)].map((match) => match[1].replace(/<[^>]+>/g, '').replaceAll('&amp;', '&').trim());
    const expect = (where, found, wanted) => {
      report.measure('thẻ dựng được', found.length);
      if (found.length !== wanted.length || !wanted.every((label, index) => found[index]?.startsWith(label))) report.fail(where, `phải có ${wanted.length} thẻ theo thứ tự ${wanted.join(' · ')}, đang hiện ${found.join(' · ') || 'không thẻ nào'}`);
    };
    expect('studio-shell/src/components/StudioTemplateWorkbench.tsx', tabs(createElement(TemplateWorkbench, { purpose: 'lesson-intro', title: 'Mẫu', themeId: 'editorial', mdxSnippet: '# Bài', jsxSnippet: '<Bai />', children: null })), ['Preview', 'MDX', 'JSX']);
    expect('studio-shell/src/components/StudioInspectorDrawer.tsx', tabs(createElement(InspectorDrawer, { open: true, activeTab: 'props', onTabChange: noop })), ['Props', 'Cú pháp', 'Schema']);
  },
};
