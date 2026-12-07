import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_META, EPSILON, FASTSTATS_ERROR_CODES, FastStatsError, buildScene, chartLayer, convolveRV, createBivariate, createCategorical, createContingency, createDataset, createDistribution, createEmptyDataset, createFreq, createGrouped, createMultiSeries, createRV, createRaw, createSeries, evalMathExpr, expandToRaw, exportForPlotEngine, extractSlice, filterDataset, fitViewport, formatNumber, formatSymbolicSteps, getMeta, isCompatible, isDatasetType, isValidDataset, mergeDatasets, rebinDataset, setMeta, sliceDataset, sortDataset, statBinAt, statCV, statChiSquare, statClassicalProb, statCombinatorics, statConditionalProb, statContinuousDist, statCorrelation, statCovariance, statEmpiricalProb, statExpected, statGrowth, statHypothesisTest, statInference, statJointRV, statMarkovChain, statMonteCarlo, statProbBound, statProbabilityTree, statStochastic, statIQR, statKurtosis, statMAD, statMean, statMode, statN, statOutliers, statProb, statQuantile, statRange, statRegression, statSEM, statSkewness, statStdDev, statSummary, statVariance, transformDataset, trimDataset, } from '../src/index.js';
import { renderSvg } from '../src/drivers/svg/index.js';
test('Wave 3: all 9 dataset kinds, guards, meta & deepFreeze', () => {
    const raw = createRaw('raw1', [1, 2, 3, 4, 5], { meta: { title: 'Sample' } });
    const freq = createFreq('freq1', [{ value: 1, freq: 2 }, { value: 2, freq: 3 }]);
    const grouped = createGrouped('grp1', [
        { min: 0, max: 10, freq: 4 },
        { min: 10, max: 20, freq: 6 },
    ]);
    const cat = createCategorical('cat1', [
        { label: 'A', count: 5 },
        { label: 'B', count: 10 },
    ]);
    const biv = createBivariate('biv1', [
        { x: 1, y: 2 },
        { x: 2, y: 4 },
        { x: 3, y: 6 },
    ]);
    const cont = createContingency('cont1', ['R1', 'R2'], ['C1', 'C2'], [
        [10, 20],
        [30, 40],
    ]);
    const ser = createSeries('ser1', [
        { t: 0, y: 100 },
        { t: 1, y: 110 },
        { t: 2, y: 121 },
    ]);
    const mser = createMultiSeries('mser1', [
        { name: 's1', points: [{ t: 0, y: 1 }, { t: 1, y: 2 }] },
        { name: 's2', points: [{ t: 0, y: 3 }, { t: 1, y: 4 }] },
    ]);
    const rv = createRV('rv1', [
        { x: 0, p: 0.25 },
        { x: 1, p: 0.75 },
    ]);
    const all = [raw, freq, grouped, cat, biv, cont, ser, mser, rv];
    for (const ds of all) {
        assert.equal(isValidDataset(ds), true);
        assert.equal(isDatasetType(ds, ds.kind), true);
        assert.equal(Object.isFrozen(ds), true);
    }
    assert.equal(Object.isFrozen(raw.values), true);
    assert.equal(Object.isFrozen(cont.matrix), true);
    assert.equal(Object.isFrozen(cont.matrix[0]), true);
    assert.equal(isCompatible(raw, createRaw('raw2', [6, 7])), true);
    assert.equal(isCompatible(raw, freq), false);
    const empty = createEmptyDataset('empty1', 'grouped');
    assert.equal(empty.kind, 'grouped');
    assert.equal(isValidDataset(empty), true);
    const viaFactory = createDataset('raw', 'raw_f', [10, 20]);
    assert.equal(viaFactory.kind, 'raw');
    const updated = setMeta(raw, { unit: 'kg' });
    assert.equal(getMeta(updated, 'unit'), 'kg');
    assert.equal(getMeta(updated, 'title'), 'Sample');
    assert.equal(DEFAULT_META.locale, 'vi');
    assert.ok(EPSILON > 0 && EPSILON < 1e-10);
    assert.equal(formatNumber(3.14159, { precision: 2 }), '3.14');
});
test('Wave 3: createDistribution (all 6) sums to 1 & convolveRV', () => {
    const dists = [
        createDistribution('d1', 'bernoulli', { p: 0.3 }),
        createDistribution('d2', 'binomial', { n: 5, p: 0.4 }),
        createDistribution('d3', 'discrete-uniform', { min: 1, max: 6 }),
        createDistribution('d4', 'geometric', { p: 0.5 }),
        createDistribution('d5', 'hypergeometric', { N: 20, K: 7, n: 5 }),
        createDistribution('d6', 'poisson', { lambda: 3.5 }),
    ];
    for (const d of dists) {
        assert.equal(d.kind, 'rv');
        const sumP = d.outcomes.reduce((acc, o) => acc + o.p, 0);
        assert.ok(Math.abs(sumP - 1) < 1e-9, `Expected sumP=1 for ${d.distribution}, got ${sumP}`);
        assert.equal(Object.isFrozen(d.outcomes), true);
    }
    const die1 = createDistribution('die1', 'discrete-uniform', { min: 1, max: 6 });
    const die2 = createDistribution('die2', 'discrete-uniform', { min: 1, max: 6 });
    const twoDice = convolveRV('two_dice', die1, die2);
    assert.equal(twoDice.outcomes.length, 11);
    assert.ok(Math.abs(statExpected(twoDice) - 7) < 1e-9);
    assert.ok(Math.abs(statProb(twoDice, { eq: 7 }) - 6 / 36) < 1e-9);
    assert.ok(Math.abs(statProb(twoDice, { between: [2, 12] }) - 1) < 1e-9);
});
test('Wave 3: dataset transformations', () => {
    const raw = createRaw('r1', [10, 2, 8, 4, 6, 100]);
    const sorted = sortDataset(raw, 'asc');
    assert.deepEqual(sorted.values, [2, 4, 6, 8, 10, 100]);
    const filtered = filterDataset(sorted, (v) => v < 50);
    assert.deepEqual(filtered.values, [2, 4, 6, 8, 10]);
    const sliced = sliceDataset(filtered, 1, 4);
    assert.deepEqual(sliced.values, [4, 6, 8]);
    const transformed = transformDataset(sliced, (v) => v * 2);
    assert.deepEqual(transformed.values, [8, 12, 16]);
    const merged = mergeDatasets('m1', sliced, transformed);
    assert.deepEqual(merged.values, [4, 6, 8, 8, 12, 16]);
    const trimmed = trimDataset(sorted, 0.2);
    assert.deepEqual(trimmed.values, [4, 6, 8, 10]);
    const rebinned = rebinDataset(filtered, 2);
    assert.equal(rebinned.kind, 'grouped');
    assert.equal(rebinned.bins.length, 2);
    const expanded = expandToRaw(createFreq('f1', [{ value: 5, freq: 3 }]));
    assert.deepEqual(expanded.values, [5, 5, 5]);
    const biv = createBivariate('b1', [{ x: 1, y: 2 }, { x: 3, y: 4 }]);
    assert.deepEqual(extractSlice(biv, 'x').values, [1, 3]);
});
test('Wave 3: Welford stability & univariate statistics + evalMathExpr', () => {
    const shifted = createRaw('welford', [1e9 + 1, 1e9 + 2, 1e9 + 3]);
    assert.ok(Math.abs(statMean(shifted) - (1e9 + 2)) < 1e-6);
    assert.ok(Math.abs(statVariance(shifted) - 1) < 1e-9);
    assert.ok(Math.abs(statStdDev(shifted) - 1) < 1e-9);
    const ds = createRaw('u1', [2, 4, 4, 4, 5, 5, 7, 9]);
    const summary = statSummary(ds);
    assert.equal(Object.isFrozen(summary), true);
    assert.equal(summary.n, 8);
    assert.equal(summary.mean, 5);
    assert.equal(summary.median, 4.5);
    assert.deepEqual(statMode(ds), [4]);
    assert.equal(statRange(ds), 7);
    assert.equal(statN(ds), 8);
    assert.ok(statSEM(ds) > 0);
    assert.ok(statCV(ds) > 0);
    assert.ok(statMAD(ds) >= 0);
    assert.ok(statIQR(ds) > 0);
    assert.ok(Number.isFinite(statSkewness(ds)));
    assert.ok(Number.isFinite(statKurtosis(ds)));
    assert.equal(statQuantile(ds, 0.5), 4.5);
    const grp = createGrouped('g1', [
        { min: 0, max: 10, freq: 3 },
        { min: 10, max: 20, freq: 7 },
    ]);
    const binMatch = statBinAt(grp, 15);
    assert.ok(binMatch !== null);
    assert.equal(binMatch.index, 1);
    assert.ok(Math.abs(binMatch.relativeFreq - 0.7) < 1e-9);
    assert.equal(evalMathExpr('2 + 3 * 4^2 - sqrt(16)'), 46);
    assert.ok(Math.abs(evalMathExpr('sin(pi / 2) + x', { x: 1 }) - 2) < 1e-12);
    const steps = formatSymbolicSteps('mean', { n: 3, sum: 6 }, 2);
    assert.equal(Object.isFrozen(steps), true);
    assert.equal(steps.result, 2);
});
test('Wave 3: OLS regression, Chi-Square + Cramer V, IQR outliers & growth', () => {
    const biv = createBivariate('reg1', [
        { x: 1, y: 3 },
        { x: 2, y: 5 },
        { x: 3, y: 7 },
        { x: 4, y: 9 },
    ]);
    const reg = statRegression(biv);
    assert.equal(Object.isFrozen(reg), true);
    assert.ok(Math.abs(reg.slope - 2) < 1e-9);
    assert.ok(Math.abs(reg.intercept - 1) < 1e-9);
    assert.ok(Math.abs(reg.rSquared - 1) < 1e-9);
    assert.ok(Math.abs(reg.predict(5) - 11) < 1e-9);
    assert.ok(statCovariance(biv) > 0);
    assert.ok(Math.abs(statCorrelation(biv) - 1) < 1e-9);
    assert.ok(Math.abs(statCorrelation(biv, { method: 'spearman' }) - 1) < 1e-9);
    const cont = createContingency('chi1', ['M', 'F'], ['Yes', 'No'], [
        [30, 10],
        [10, 30],
    ]);
    const chi = statChiSquare(cont);
    assert.equal(Object.isFrozen(chi), true);
    assert.equal(chi.df, 1);
    assert.ok(Math.abs(chi.chiSquare - 20) < 1e-9);
    assert.ok(Math.abs(chi.cramersV - 0.5) < 1e-9);
    assert.ok(chi.pValue < 0.001);
    const outDs = createRaw('out1', [10, 11, 12, 13, 14, 15, 100]);
    const out = statOutliers(outDs, { method: 'iqr' });
    assert.equal(Object.isFrozen(out), true);
    assert.deepEqual(out.outliers, [100]);
    assert.deepEqual(out.indices, [6]);
    const ser = createSeries('g1', [
        { t: 0, y: 100 },
        { t: 1, y: 120 },
        { t: 2, y: 144 },
    ]);
    const growth = statGrowth(ser);
    assert.equal(Object.isFrozen(growth), true);
    assert.deepEqual(growth.absoluteChanges, [20, 24]);
    assert.ok(Math.abs((growth.cagr ?? 0) - 0.2) < 1e-9);
});
test('Wave 3: chartLayer + renderSvg & exportForPlotEngine', () => {
    const vp = fitViewport({ x: [0, 20], y: [0, 20] });
    const raw = createRaw('h1', [1, 2, 3, 4, 5, 6, 7, 8]);
    const cat = createCategorical('c1', [{ label: 'A', count: 4 }, { label: 'B', count: 6 }]);
    const biv = createBivariate('s1', [{ x: 2, y: 4 }, { x: 6, y: 12 }]);
    const ser = createSeries('l1', [{ t: 1, y: 2 }, { t: 5, y: 10 }]);
    const rv = createDistribution('p1', 'binomial', { n: 4, p: 0.5 });
    const layers = [
        chartLayer(raw, 'histogram', vp, 'sgk-vietnam'),
        chartLayer(raw, 'boxplot', vp, 'sgk-vietnam'),
        chartLayer(biv, 'scatter', vp, 'sgk-vietnam'),
        chartLayer(cat, 'bar', vp, 'sgk-vietnam'),
        chartLayer(cat, 'pie', vp, 'sgk-vietnam'),
        chartLayer(ser, 'line', vp, 'sgk-vietnam'),
        chartLayer(raw, 'ogive', vp, 'sgk-vietnam'),
        chartLayer(rv, 'pmf', vp, 'sgk-vietnam'),
    ];
    for (const layer of layers) {
        assert.equal(layer.kind, 'layer');
        assert.equal(Object.isFrozen(layer), true);
        assert.ok(layer.primitives.length > 0);
        const scene = buildScene(layer, { bounds: vp.bounds });
        const svg = renderSvg(scene);
        assert.ok(svg.startsWith('<svg'));
        assert.ok(svg.includes(layer.id));
    }
    const exported = exportForPlotEngine(biv, 'scatter', { theme: 'nordic-textbook' });
    assert.equal(exported.kind, 'plot-engine-export');
    assert.equal(exported.chartKind, 'scatter');
    assert.equal(exported.scene.theme, 'nordic-textbook');
    assert.equal(Object.isFrozen(exported), true);
});
test('Wave 3: fail-fast error codes (INVALID_ID, INVALID_OPTION, WRONG_KIND, PARSE_ERROR, ABORTED)', () => {
    assert.throws(() => createRaw('123invalid', [1, 2]), (err) => err instanceof FastStatsError && err.code === FASTSTATS_ERROR_CODES.INVALID_ID);
    assert.throws(() => createRaw('ok1', [1, 2], { unknown: 1 }), (err) => err instanceof FastStatsError && err.code === FASTSTATS_ERROR_CODES.INVALID_OPTION);
    assert.throws(() => createRV('bad_rv', [{ x: 0, p: 0.3 }, { x: 1, p: 0.3 }]), (err) => err instanceof FastStatsError && err.code === FASTSTATS_ERROR_CODES.INVALID_INPUT);
    assert.throws(() => evalMathExpr('2 + * 3'), (err) => err instanceof FastStatsError && err.code === FASTSTATS_ERROR_CODES.PARSE_ERROR);
    assert.throws(() => statMean(createRaw('empty_r', [])), (err) => err instanceof FastStatsError && err.code === FASTSTATS_ERROR_CODES.COMPUTATION_FAILED);
    assert.throws(() => statMean(createRaw('aborted_r', [1, 2, 3]), { signal: { aborted: true } }), (err) => err instanceof FastStatsError && err.code === FASTSTATS_ERROR_CODES.ABORTED);
    assert.throws(() => statChiSquare(createRaw('wrong_r', [1, 2, 3])), (err) => err instanceof FastStatsError && err.code === FASTSTATS_ERROR_CODES.WRONG_KIND);
});
test('Wave 3 THCS: grouped/double bar chart, classical sample space/events & empirical probability', () => {
    // 1. Double / grouped bar chart on ContingencyDataset & MultiSeriesDataset
    const vp = fitViewport({ x: [0, 5], y: [0, 20] });
    const cont = createContingency('double_bar', {
        rowLabels: ['6A', '6B'],
        colLabels: ['Nam', 'Nữ'],
        matrix: [
            [15, 18],
            [14, 16],
        ],
    });
    const barCont = chartLayer(cont, 'bar', vp, 'sgk-vietnam');
    assert.equal(barCont.primitives.filter((p) => p.kind === 'polyline').length, 4);
    const ms = createMultiSeries('double_ms', [
        { name: '2024', points: [{ t: 1, y: 10 }, { t: 2, y: 12 }] },
        { name: '2025', points: [{ t: 1, y: 14 }, { t: 2, y: 16 }] },
    ]);
    const barMs = chartLayer(ms, 'bar', vp, 'sgk-vietnam');
    assert.equal(barMs.primitives.filter((p) => p.kind === 'polyline').length, 4);
    // 2. Classical Probability: sample space + event + set ops
    const die = [1, 2, 3, 4, 5, 6];
    const even = statClassicalProb(die, (x) => Number(x) % 2 === 0);
    assert.equal(even.omegaSize, 6);
    assert.equal(even.eventSize, 3);
    assert.equal(even.exact, '1/2');
    assert.deepEqual(even.outcomes, [2, 4, 6]);
    const unionEv = statClassicalProb(die, {
        union: [[1, 2], (x) => Number(x) >= 5],
    });
    assert.equal(unionEv.eventSize, 4);
    assert.equal(unionEv.exact, '2/3');
    const compEv = statClassicalProb(6, { complement: [1, 6] });
    assert.equal(compEv.eventSize, 4);
    assert.equal(compEv.exact, '2/3');
    // 3. Empirical Probability: observed array, CategoricalDataset & PRNG simulation
    const empArr = statEmpiricalProb(['S', 'N', 'S', 'S', 'N'], 'S');
    assert.equal(empArr.trials, 5);
    assert.equal(empArr.successes, 3);
    assert.equal(empArr.probability, 0.6);
    const catTrials = createCategorical('coin_cat', [
        { label: 'S', count: 48 },
        { label: 'N', count: 52 },
    ]);
    const empCat = statEmpiricalProb(catTrials, 'S');
    assert.equal(empCat.trials, 100);
    assert.equal(empCat.probability, 0.48);
    const sim = statEmpiricalProb({ simulate: { outcomes: ['S', 'N'], weights: [1, 1], trials: 1000, seed: 7 } }, 'S');
    assert.equal(sim.trials, 1000);
    assert.ok(sim.probability > 0.4 && sim.probability < 0.6);
});
test('Wave 3 THPT: combinatorics, event algebra, conditional/Bayes & probability tree', () => {
    // 1. Combinatorics: P_5 = 120, A_5^2 = 20, C_10^3 = 120, sum & product rules
    assert.equal(statCombinatorics('factorial', 5).value, 120);
    assert.equal(statCombinatorics('perm', 5, 2).value, 20);
    assert.equal(statCombinatorics('comb', 10, 3).value, 120);
    assert.equal(statCombinatorics('rule-sum', [3, 4, 5]).value, 12);
    assert.equal(statCombinatorics('rule-product', [3, 4, 5]).value, 60);
    // 2. Event algebra & conditional probability P(A|B)
    const ev = statConditionalProb({ pA: 0.5, pB: 0.4, pAAndB: 0.2 });
    assert.ok(Math.abs((ev.pAUnionB ?? 0) - 0.7) < 1e-9);
    assert.ok(Math.abs((ev.pAGivenB ?? 0) - 0.5) < 1e-9);
    assert.equal(ev.isIndependent, true);
    assert.equal(ev.isMutuallyExclusive, false);
    // 3. Contingency conditional probability
    const cont = createContingency('cond_cont', {
        rowLabels: ['Pass', 'Fail'],
        colLabels: ['Study', 'NoStudy'],
        matrix: [
            [40, 10],
            [10, 40],
        ],
    });
    const cProb = statConditionalProb({ contingency: cont, row: 'Pass', col: 'Study' });
    assert.ok(Math.abs((cProb.pAGivenB ?? 0) - 0.8) < 1e-9);
    assert.equal(cProb.isIndependent, false);
    // 4. Total Probability & Bayes' Theorem
    const bayes = statConditionalProb({
        priors: [0.3, 0.7],
        likelihoods: [0.8, 0.1],
        labels: ['Máy 1', 'Máy 2'],
    });
    // P(B) = 0.3*0.8 + 0.7*0.1 = 0.31; P(H1|B) = 0.24 / 0.31
    assert.ok(Math.abs((bayes.totalProbability ?? 0) - 0.31) < 1e-9);
    assert.ok(Math.abs((bayes.posteriors[0]?.posterior ?? 0) - 0.24 / 0.31) < 1e-9);
    // 5. Probability Tree Diagram
    const tree = statProbabilityTree([
        {
            label: 'H1',
            p: 0.3,
            children: [
                { label: 'B', p: 0.8 },
                { label: 'notB', p: 0.2 },
            ],
        },
        {
            label: 'H2',
            p: 0.7,
            children: [
                { label: 'B', p: 0.1 },
                { label: 'notB', p: 0.9 },
            ],
        },
    ]);
    assert.equal(tree.leaves.length, 4);
    assert.ok(Math.abs(tree.totalProbability - 1) < 1e-9);
    assert.ok(Math.abs((tree.marginalProbabilities['B'] ?? 0) - 0.31) < 1e-9);
});
test('Wave 3 HSG: continuous distributions, Markov chain, Monte Carlo & Markov/Chebyshev bounds', () => {
    // 1. Normal N(0, 1): 68-95-99.7 rule & quantile(0.975) ~ 1.96
    const norm = statContinuousDist('normal', { mu: 0, sigma: 1 }, {
        pdf: 0,
        cdf: 1.96,
        quantile: 0.975,
        between: [-1, 1],
    });
    assert.ok(Math.abs((norm.pdf ?? 0) - 1 / Math.sqrt(2 * Math.PI)) < 1e-7);
    assert.ok(Math.abs((norm.cdf ?? 0) - 0.9750021) < 1e-5);
    assert.ok(Math.abs((norm.quantile ?? 0) - 1.95996398) < 1e-6);
    assert.ok(Math.abs((norm.betweenProb ?? 0) - 0.682689) < 1e-5);
    // Uniform U(2, 6) & Exponential Exp(0.5)
    const unif = statContinuousDist('uniform', { a: 2, b: 6 }, { cdf: 3, quantile: 0.75 });
    assert.equal(unif.mean, 4);
    assert.equal(unif.cdf, 0.25);
    assert.equal(unif.quantile, 5);
    const exp = statContinuousDist('exponential', { lambda: 0.5 }, { cdf: 2, quantile: 0.5 });
    assert.equal(exp.mean, 2);
    assert.ok(Math.abs((exp.cdf ?? 0) - (1 - Math.exp(-1))) < 1e-9);
    assert.ok(Math.abs((exp.quantile ?? 0) - 2 * Math.log(2)) < 1e-9);
    // 2. Finite Markov Chain: P = [[0.7, 0.3], [0.4, 0.6]] => stationary [4/7, 3/7]
    const mc = statMarkovChain([
        [0.7, 0.3],
        [0.4, 0.6],
    ], { initial: [1, 0], steps: 2 });
    assert.equal(mc.isIrreducible, true);
    assert.ok(Math.abs((mc.distributionAfterSteps?.[0] ?? 0) - 0.61) < 1e-9);
    assert.ok(Math.abs((mc.stationaryDistribution?.[0] ?? 0) - 4 / 7) < 1e-9);
    assert.ok(Math.abs((mc.stationaryDistribution?.[1] ?? 0) - 3 / 7) < 1e-9);
    // 3. Monte Carlo LLN: E[U(0, 1)] = 0.5
    const mcSim = statMonteCarlo({ fn: (rng) => rng(), trials: 5000, seed: 123, trueMean: 0.5 });
    assert.equal(mcSim.trials, 5000);
    assert.ok((mcSim.absError ?? 1) < 0.02);
    assert.equal(mcSim.checkpoints.length, 5);
    // 4. Markov & Chebyshev bounds
    const mk = statProbBound({ inequality: 'markov', mean: 10, threshold: 25 });
    assert.equal(mk.upperTailBound, 0.4);
    const ch = statProbBound({ inequality: 'chebyshev', k: 2 });
    assert.equal(ch.upperTailBound, 0.25);
    assert.equal(ch.lowerInsideBound, 0.75);
});
test('Wave 3 Olympiad: t/chi2/F/Gamma/Beta, Z/t/ANOVA/CI/non-param, poly/multi/logistic reg, PGF/MGF/MLE/Bayes/Entropy, JointRV & Stochastic', () => {
    // 1. Student-t, Chi-square, F, Gamma, Beta
    const tDist = statContinuousDist('student-t', { df: 10 }, { cdf: 0, quantile: 0.5 });
    assert.ok(Math.abs((tDist.cdf ?? 0) - 0.5) < 1e-6);
    assert.ok(Math.abs(tDist.quantile ?? 1) < 1e-5);
    const chi2 = statContinuousDist('chi-square', { df: 4 }, { cdf: 9.4877 });
    assert.ok(Math.abs((chi2.cdf ?? 0) - 0.95) < 1e-4);
    const fDist = statContinuousDist('f', { d1: 2, d2: 10 }, { cdf: 4.1028 });
    assert.ok(Math.abs((fDist.cdf ?? 0) - 0.95) < 1e-3);
    const gam = statContinuousDist('gamma', { alpha: 2, beta: 1 }, { cdf: 1 });
    assert.equal(gam.mean, 2);
    assert.ok(Math.abs((gam.cdf ?? 0) - (1 - 2 * Math.exp(-1))) < 1e-6);
    const bet = statContinuousDist('beta', { alpha: 2, beta: 2 }, { cdf: 0.5 });
    assert.equal(bet.mean, 0.5);
    assert.ok(Math.abs((bet.cdf ?? 0) - 0.5) < 1e-6);
    // 2. Hypothesis Tests, CI, ANOVA & Non-parametric
    const t1 = statHypothesisTest('t-test-1', { sample: [10.2, 9.8, 10.1, 10.3, 9.9], mu0: 10 });
    assert.equal(t1.reject, false);
    assert.ok(t1.confidenceInterval !== null);
    const anova = statHypothesisTest('anova', {
        groups: [
            [1, 2, 3],
            [10, 11, 12],
            [20, 21, 22],
        ],
    });
    assert.equal(anova.reject, true);
    const ciProp = statHypothesisTest('ci-prop', { successes: 60, trials: 100 });
    assert.equal(ciProp.statistic, 0.6);
    assert.ok((ciProp.confidenceInterval?.[0] ?? 0) < 0.6 && (ciProp.confidenceInterval?.[1] ?? 0) > 0.6);
    const mw = statHypothesisTest('mann-whitney', { sampleA: [1, 2, 3, 4], sampleB: [10, 11, 12, 13] });
    assert.equal(mw.statistic, 0);
    assert.equal(mw.reject, true);
    const kw = statHypothesisTest('kruskal-wallis', { groups: [[1, 2, 3], [10, 11, 12], [20, 21, 22]] });
    assert.equal(kw.reject, true);
    // 3. Polynomial, Multiple & Logistic Regression
    const poly = statRegression([0, 1, 2, 3], [1, 2, 5, 10], { type: 'polynomial', degree: 2 });
    assert.ok('coefficients' in poly);
    assert.ok(Math.abs(poly.predict(4) - 17) < 1e-6);
    const multi = statRegression([
        [1, 1],
        [2, 1],
        [1, 2],
        [3, 2],
    ], [5, 7, 8, 12], { type: 'multiple' });
    assert.ok('coefficients' in multi);
    assert.ok(Math.abs(multi.predict([2, 2]) - 10) < 1e-6);
    const logi = statRegression([0, 1, 4, 5], [0, 0, 1, 1], { type: 'logistic' });
    assert.ok('accuracy' in logi);
    assert.equal(logi.accuracy, 1);
    // 4. Inference: PGF, MGF, MLE, Conjugate Bayes, Entropy & KL
    const bern = createDistribution('bern_inf', 'bernoulli', { p: 0.4 });
    const pgf = statInference('pgf', { rv: bern, s: 2 });
    assert.ok(Math.abs((pgf.value ?? 0) - (0.6 + 0.4 * 2)) < 1e-9);
    const mle = statInference('mle', { dist: 'poisson', data: [2, 3, 4, 3] });
    assert.equal(mle.value, 3);
    const cb = statInference('bayes-conjugate', { family: 'beta-binomial', alpha: 2, beta: 2, successes: 6, trials: 10 });
    assert.equal(cb.params.alpha, 8);
    assert.equal(cb.params.beta, 6);
    const ent = statInference('entropy', { p: [0.5, 0.5], base: 2 });
    assert.ok(Math.abs((ent.value ?? 0) - 1) < 1e-9);
    const kl = statInference('kl', { p: [0.5, 0.5], q: [0.5, 0.5], base: 2 });
    assert.ok(Math.abs(kl.value ?? 1) < 1e-9);
    // 5. Joint RV
    const jrv = statJointRV({
        xs: [0, 1],
        ys: [0, 1],
        probs: [
            [0.25, 0.25],
            [0.25, 0.25],
        ],
    });
    assert.equal(jrv.meanX, 0.5);
    assert.equal(jrv.covariance, 0);
    assert.deepEqual(jrv.conditionalMeanYGivenX, [0.5, 0.5]);
    // 6. Stochastic: Poisson Process, Random Walk & Time Series ACF/PACF/MA
    const pp = statStochastic('poisson-process', { lambda: 2, t: 3, k: 6 });
    assert.equal(pp.poisson?.meanEvents, 6);
    assert.equal(pp.poisson?.interArrivalMean, 0.5);
    const rw = statStochastic('random-walk', { steps: 50, pUp: 0.5, seed: 9, barrier: 3 });
    assert.equal(rw.randomWalk?.trajectory.length, 51);
    const ts = statStochastic('time-series', { data: [1, 2, 3, 4, 5, 6], maxLag: 2, maWindow: 3 });
    assert.equal(ts.timeSeries?.acf.length, 3);
    assert.equal(ts.timeSeries?.pacf.length, 3);
    assert.equal(ts.timeSeries?.movingAverage[2], 2);
});
