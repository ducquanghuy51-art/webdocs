import {describe, expect, it} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import App from '../../src/App';

describe('Remotion Studio App (@webdocs/studio-shell integration)', () => {
  it('renders unified StudioShellLayout with 4 pillars and preserves FilterRibbon', () => {
    const html = renderToStaticMarkup(<App />);
    expect(html).toContain('data-studio-shell="remotion"');
    for (const label of ['Tổng quan', 'Ví dụ', 'Mẫu dựng sẵn', 'Hình chuyên ngành', 'Khối cơ bản', 'Bố cục', 'Tính toán', 'Phòng thử nghiệm', 'Chế độ phát triển']) {
      expect(html).toContain(label);
    }
    expect(html).toContain('Examples');
    expect(html).toContain('Templates');
    expect(html).not.toContain('Components (5 ngăn)');
    expect(html).toContain('Studio Lab');
    expect(html).toContain('data-studio-examples-gallery');
    expect(html).toContain('Remotion Studio');
  });
});
