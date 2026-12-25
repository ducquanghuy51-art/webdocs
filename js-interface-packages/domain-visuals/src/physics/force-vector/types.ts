import type { Tone } from '@webdocs/scene-renderer/theme';
import type { DomainVisualBaseProps } from '../../theme.js';

export interface ForceVectorItem {
  /** Tên lực, ví dụ "Phản lực"; hoặc chính ký hiệu, ví dụ "F₁". */
  readonly label: string;
  /** Ký hiệu in cạnh mũi tên, ví dụ `F_{\text{ms}}`. Bỏ trống thì in `label`. */
  readonly symbolLatex?: string;
  /** Hướng của vectơ, tính từ chiều dương trục ngang, ngược chiều kim đồng hồ. */
  readonly angleDeg: number;
  /** Độ lớn; độ dài mũi tên tỉ lệ với số này. */
  readonly magnitude: number;
  /** Chữ số in cạnh ký hiệu, ví dụ "42,4". Bỏ trống mà có `unit` thì in `magnitude`. */
  readonly valueLabel?: string;
  /** `N` cho lực; `m/s²` hoặc `m/s` cho gia tốc, vận tốc (vẽ tách khỏi vật, không cộng vào hợp lực). */
  readonly unit?: string;
  readonly tone?: Tone;
}

export interface ForceVectorData {
  readonly bodyLabel?: string;
  /** Góc mặt phẳng nghiêng (độ); bỏ trống thì vẽ vật tự do. */
  readonly inclineAngleDeg?: number;
  /** Bỏ trống thì dựng bộ lực của vật nằm yên trên mặt nghiêng: trọng lực, phản lực, ma sát. */
  readonly vectors?: readonly ForceVectorItem[];
  /** Vẽ hợp lực. Mặc định có với vật tự do, không với mặt nghiêng. */
  readonly showResultant?: boolean;
}

export interface ForceVectorViewProps extends DomainVisualBaseProps, ForceVectorData {}
