import React from 'react';
import {describe, expect, it} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {CANONICAL_THEME_IDS} from '@webdocs/scene-renderer/theme';
import {VideoThemeProvider} from '@lib/core';
import {useResolvedVideoDomainContext} from '../../../src/lib/domains/shared/theme';
import {buildVariationModel, createFunction} from 'fastcalc';
import {createBivariate, createRaw} from 'faststats';
import {
  VideoVariationTable,
  VideoSignTable,
  VideoNumberLine,
  VideoForceVector,
  VideoElectricCircuit,
  VideoEnergyLevel,
  VideoBohrAtom,
  VideoOrbitalBox,
  VideoEnergyProfile,
  VideoBoxPlot,
  VideoHistogram,
  VideoScatterRegression,
  VideoCodeWindow,
  VideoCodeDiff,
  VideoTraceTable,
  VideoCoordinatePlane,
  VideoGeometryCanvas,
  VideoGraphCanvas,
  VideoRayOpticsBench,
  VideoThermoCycleDiagram,
  VideoPeriodicTableHighlight,
  VideoMoleculeDiagram,
  VideoTitrationBench,
  VideoElectrochemicalCell,
  VideoBarChart,
  VideoLineChart,
} from '../../../src/lib/domains';
import {
  fromFastGeneralBohrConfig,
  fromFastNuclearBohrLevels,
  fromFastCalcVariationToDomain,
  fromFastStatsBoxToDomain,
  fromFastStatsRegressionToDomain,
} from '../../../src/lib/compute';

describe('@webdocs/domain-visuals integration in remotion-studio', () => {
  it.each(CANONICAL_THEME_IDS)('hình chuyên ngành nhận đúng theme %s của video', (id) => {
    let received = '';
    const Probe: React.FC = () => {
      received = useResolvedVideoDomainContext({}).theme;
      return null;
    };
    renderToStaticMarkup(
      <VideoThemeProvider theme={id}>
        <Probe />
      </VideoThemeProvider>
    );
    expect(received).toBe(id);
  });

  it('renders all 26 Video* Remotion wrappers safely via SSR renderToStaticMarkup', () => {
    const renders: readonly [string, React.ReactElement][] = [
      [
        'VideoVariationTable',
        <VideoVariationTable
          xValues={['-∞', '0', '+∞']}
          derivativeSigns={['-', '+']}
          yValues={['+∞', '0', '+∞']}
        />,
      ],
      [
        'VideoSignTable',
        <VideoSignTable
          xValues={['-∞', '1', '+∞']}
          rows={[{label: 'x-1', signs: ['-', '+'], boundaries: ['0']}]}
          progress={0.5}
        />,
      ],
      [
        'VideoNumberLine',
        <VideoNumberLine min={-4} max={4} intervals={[{start: -1, end: 2}]} />,
      ],
      [
        'VideoForceVector',
        <VideoForceVector vectors={[{label: 'F', angleDeg: 30, magnitude: 10}]} />,
      ],
      [
        'VideoElectricCircuit',
        <VideoElectricCircuit
          elements={[
            {id: 'v', kind: 'source', label: 'E', value: '12V'},
            {id: 'r', kind: 'resistor', label: 'R', value: '6Ω'},
          ]}
          progress={0.5}
        />,
      ],
      [
        'VideoEnergyLevel',
        <VideoEnergyLevel levels={[{label: 'n=1', energyEv: -13.6}]} />,
      ],
      [
        'VideoBohrAtom',
        <VideoBohrAtom symbol="Mg" atomicNumber={12} shells={[2, 8, 2]} />,
      ],
      [
        'VideoOrbitalBox',
        <VideoOrbitalBox orbitals={[{subshell: '1s', boxes: ['both']}]} />,
      ],
      [
        'VideoEnergyProfile',
        <VideoEnergyProfile
          reactantsEnergy={40}
          activationEnergy={55}
          productsEnergy={15}
        />,
      ],
      [
        'VideoBoxPlot',
        <VideoBoxPlot
          groups={[{label: 'A', min: 1, q1: 2, median: 3, q3: 4, max: 5}]}
        />,
      ],
      [
        'VideoHistogram',
        <VideoHistogram bins={[{from: 0, to: 5, count: 4}]} progress={0.5} />,
      ],
      [
        'VideoScatterRegression',
        <VideoScatterRegression points={[{x: 1, y: 2}]} />,
      ],
      [
        'VideoCodeWindow',
        <VideoCodeWindow code="const x = 1;" progress={0.5} />,
      ],
      [
        'VideoCodeDiff',
        <VideoCodeDiff lines={[{type: 'add', text: 'const y = 2;'}]} />,
      ],
      [
        'VideoTraceTable',
        <VideoTraceTable columns={['i']} steps={[{step: 1, values: {i: 0}}]} />,
      ],
      [
        'VideoCoordinatePlane',
        <VideoCoordinatePlane
          xMin={-2}
          xMax={2}
          yMin={-1}
          yMax={4}
          curves={[{kind: 'data', points: [{x: -1, y: 1}, {x: 1, y: 1}]}]}
        />,
      ],
      [
        'VideoGeometryCanvas',
        <VideoGeometryCanvas points={[{id: 'A', x: 50, y: 50}]} />,
      ],
      [
        'VideoGraphCanvas',
        <VideoGraphCanvas nodes={[{id: 'A', x: 50, y: 50}]} edges={[]} />,
      ],
      [
        'VideoRayOpticsBench',
        <VideoRayOpticsBench focalLength={30} objectDistance={60} objectHeight={20} />,
      ],
      [
        'VideoThermoCycleDiagram',
        <VideoThermoCycleDiagram
          states={[
            {label: '1', volume: 2, pressure: 4},
            {label: '2', volume: 6, pressure: 4},
            {label: '3', volume: 6, pressure: 1},
          ]}
        />,
      ],
      [
        'VideoPeriodicTableHighlight',
        <VideoPeriodicTableHighlight
          highlighted={[{symbol: 'Mg', atomicNumber: 12, group: 2, period: 3}]}
        />,
      ],
      [
        'VideoMoleculeDiagram',
        <VideoMoleculeDiagram atoms={[{id: 'c', element: 'C', x: 100, y: 100}]} bonds={[]} />,
      ],
      [
        'VideoTitrationBench',
        <VideoTitrationBench points={[{volumeMl: 0, ph: 1}, {volumeMl: 25, ph: 7}]} />,
      ],
      [
        'VideoElectrochemicalCell',
        <VideoElectrochemicalCell anodeLabel="Zn" cathodeLabel="Cu" />,
      ],
      [
        'VideoBarChart',
        <VideoBarChart bars={[{label: 'A', value: 10}]} />,
      ],
      [
        'VideoLineChart',
        <VideoLineChart series={[{label: 'S1', points: [{x: 0, y: 1}]}]} />,
      ],
    ];

    for (const [name, el] of renders) {
      const html = renderToStaticMarkup(el);
      expect(html.length, `${name} should render non-empty markup`).toBeGreaterThan(40);
    }
  });

  it('connects fastgeneralchemistry, fastnuclearquantum, fastcalc, and faststats to Video* components', () => {
    const bohrProps = fromFastGeneralBohrConfig(12);
    expect(bohrProps.symbol).toBe('Mg');
    expect(renderToStaticMarkup(<VideoBohrAtom {...bohrProps} />)).toContain('Mg');

    const levelProps = fromFastNuclearBohrLevels(1, 4);
    expect(levelProps.levels.length).toBe(4);
    expect(renderToStaticMarkup(<VideoEnergyLevel {...levelProps} />)).toContain('−13,6');

    const model = buildVariationModel(createFunction('x^2 - 4', {id: 'q'}), [-3, 3]);
    const varProps = fromFastCalcVariationToDomain(model);
    expect(renderToStaticMarkup(<VideoVariationTable {...varProps} />)).toContain('<svg');

    const boxGroup = fromFastStatsBoxToDomain('S1', createRaw([10, 12, 14, 15, 16, 18], {id: 's1'}));
    expect(boxGroup.median).toBe(14.5);

    const regProps = fromFastStatsRegressionToDomain(
      createBivariate('L', [
        {x: 1, y: 3},
        {x: 2, y: 5},
      ]),
    );
    expect(regProps.slope).toBeCloseTo(2, 6);
  });
});
