import { analyzeEmWave, createEmWave } from 'fastelectromagnetics';
import { buildEmWaveScene } from 'fastelectromagnetics/ir';
import { renderSvg } from 'fastelectromagnetics/svg';

export const EM_FREQUENCY_HZ = 1e8;
export const EM_ELECTRIC_AMPLITUDE = 50;

export function computeSongDienTuDeckData() {
  const wave = createEmWave('em_deck', {
    frequency: EM_FREQUENCY_HZ,
    electricAmplitude: EM_ELECTRIC_AMPLITUDE,
  });
  const analyzed = analyzeEmWave(wave);

  const scene = buildEmWaveScene(analyzed, {
    width: 520,
    height: 300,
    theme: 'sgk-vietnam',
  });
  const svg = renderSvg(scene, { includeBackground: false });

  return {
    wavelengthM: Number(analyzed.wavelength.toFixed(3)),
    magneticAmplitudeT: analyzed.magneticAmplitude,
    scene,
    svg,
  };
}
