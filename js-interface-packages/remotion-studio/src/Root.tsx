import React from 'react';
import {Composition} from 'remotion';
import {
  DefiniteIntegral,
  CalculusFastCalc,
  CALCULUS_FASTCALC_DURATION_FRAMES,
  FOURIER_FASTCALC_DURATION_FRAMES,
  FourierFastCalc,
  RATIONAL_SURVEY_DURATION_FRAMES,
  RationalSurveyFastCalc,
  VARIATION_POLY_DURATION_FRAMES,
  VARIATION_RADICAL_LOG_DURATION_FRAMES,
  VARIATION_RATIONAL_DURATION_FRAMES,
  VariationTablePolyFastCalc,
  VariationTableRadicalLogFastCalc,
  VariationTableRationalFastCalc,
  SIGN_QUADRATIC_DURATION_FRAMES,
  SIGN_RADICAL_DURATION_FRAMES,
  SIGN_RATIONAL_DURATION_FRAMES,
  SignTableQuadraticFastCalc,
  SignTableRadicalFastCalc,
  SignTableRationalFastCalc,
  TANGENT_AT_POINT_DURATION_FRAMES,
  TANGENT_SLOPE_DURATION_FRAMES,
  TANGENT_THROUGH_DURATION_FRAMES,
  TangentAtPointFastCalc,
  TangentSlopeFastCalc,
  TangentThroughPointFastCalc,
  EULER_LINE_DURATION_FRAMES,
  EulerLine,
  IMO2025_GEOMETRY_DURATION_FRAMES,
  IMO2025Geometry,
  IMO2024_GEOMETRY_DURATION_FRAMES,
  IMO2024Geometry,
  HSGCevaGeometry,
  HSG_CEVA_DURATION_FRAMES,
  JsComputeShowcase,
  MIQUEL_POINT_DURATION_FRAMES,
  MiquelPoint,
  PROBABILITY_STATS_DURATION_FRAMES,
  ProbabilityStatisticsPresentation,
  SIMSON_LINE_DURATION_FRAMES,
  SimsonLine,
  THCS_ANGLE_BISECTOR_DURATION_FRAMES,
  THCS_ANGLE_SUM_DURATION_FRAMES,
  THCS_CENTERS_DURATION_FRAMES,
  THCS_CIRCLE_DURATION_FRAMES,
  THCS_CYCLIC_QUAD_DURATION_FRAMES,
  THCS_DIAMETER_CHORD_DURATION_FRAMES,
  THCS_INEQUALITY_DURATION_FRAMES,
  THCS_INTERIOR_EXTERIOR_ANGLE_DURATION_FRAMES,
  THCS_MIDSEGMENT_DURATION_FRAMES,
  THCS_RIGHT_TRIANGLE_METRICS_DURATION_FRAMES,
  THCS_SECANT_TANGENT_DURATION_FRAMES,
  THCS_SIMILAR_DURATION_FRAMES,
  THCS_TANGENT_CHORD_ANGLE_DURATION_FRAMES,
  THCS_THALES_DURATION_FRAMES,
  THCS_TRIANGLE_DURATION_FRAMES,
  THCS_TWO_TANGENTS_DURATION_FRAMES,
  THPT_AREA_HERON_DURATION_FRAMES,
  THPT_CENTROID_VECTOR_DURATION_FRAMES,
  THPT_CONICS_DURATION_FRAMES,
  THPT_COSINE_LAW_DURATION_FRAMES,
  THPT_DOT_PRODUCT_DURATION_FRAMES,
  THPT_EULER_VECTOR_DURATION_FRAMES,
  THPT_LEIBNIZ_DURATION_FRAMES,
  THPT_MEDIAN_FORMULA_DURATION_FRAMES,
  THPT_OXYZ_GEOMETRY_DURATION_FRAMES,
  THPT_PARALLEL_INTERSECTION_DURATION_FRAMES,
  THPT_SINE_LAW_DURATION_FRAMES,
  THPT_SPACE_THALES_DURATION_FRAMES,
  THPT_THREE_PERPENDICULARS_DURATION_FRAMES,
  THPT_THREE_PLANES_DURATION_FRAMES,
  THPT_TRANSFORMATIONS_DURATION_FRAMES,
  THPT_VOLUME_RATIO_DURATION_FRAMES,
  HSG_CARNOT_DURATION_FRAMES,
  HSG_CASEY_DURATION_FRAMES,
  HSG_EULER_OI_DURATION_FRAMES,
  HSG_EXTENDED_PTOLEMY_DURATION_FRAMES,
  HSG_FEUERBACH_DURATION_FRAMES,
  HSG_GERGONNE_DURATION_FRAMES,
  HSG_HARUKI_DURATION_FRAMES,
  HSG_LEMOINE_DURATION_FRAMES,
  HSG_MENELAUS_DURATION_FRAMES,
  HSG_NINE_POINT_DURATION_FRAMES,
  HSG_POWER_RADICAL_AXIS_DURATION_FRAMES,
  HSG_PTOLEMY_DURATION_FRAMES,
  HSG_RADICAL_CENTER_DURATION_FRAMES,
  HSG_SAWAYAMA_THEBAULT_DURATION_FRAMES,
  HSG_STEINER_LINE_DURATION_FRAMES,
  HSG_TRAPEZOID_LEMMA_DURATION_FRAMES,
  HSG_VAN_AUBEL_DURATION_FRAMES,
  HsgCarnot,
  HsgCasey,
  HsgEulerOI,
  HsgExtendedPtolemy,
  HsgFeuerbach,
  HsgGergonne,
  HsgHaruki,
  HsgMenelaus,
  HsgNinePointCircle,
  HsgPowerRadicalAxis,
  HsgPtolemy,
  HsgRadicalCenter,
  HsgSawayamaThebault,
  HsgSteinerLine,
  HsgSymmedianLemoine,
  HsgTrapezoidLemma,
  HsgVanAubel,
  OLY_ARCHIMEDES_DURATION_FRAMES,
  OLY_BRIANCHON_DURATION_FRAMES,
  OLY_BROCARD_DURATION_FRAMES,
  OLY_BUTTERFLY_DURATION_FRAMES,
  OLY_DESARGUES_DURATION_FRAMES,
  OLY_DROZ_FARNY_DURATION_FRAMES,
  OLY_HARMONIC_QUAD_DURATION_FRAMES,
  OLY_HARMONIC_RANGE_DURATION_FRAMES,
  OLY_HUMPTY_DUMPTY_DURATION_FRAMES,
  OLY_INVERSION_DURATION_FRAMES,
  OLY_JACOBI_DURATION_FRAMES,
  OLY_MANNHEIM_SONDAT_DURATION_FRAMES,
  OLY_MIXTILINEAR_DURATION_FRAMES,
  OLY_MONGE_DALEMBERT_DURATION_FRAMES,
  OLY_MORLEY_DURATION_FRAMES,
  OLY_NAPOLEON_DURATION_FRAMES,
  OLY_NEWTON_GAUSS_DURATION_FRAMES,
  OLY_ORTHOPOLE_DURATION_FRAMES,
  OLY_PAPPUS_DURATION_FRAMES,
  OLY_PASCAL_DURATION_FRAMES,
  OLY_POLE_POLAR_DURATION_FRAMES,
  OLY_SPIRAL_SIMILARITY_DURATION_FRAMES,
  OLY_SQRT_BC_INVERSION_DURATION_FRAMES,
  OLY_STEINER_QUAD_DURATION_FRAMES,
  OlyArchimedesLemma,
  OlyBrianchon,
  OlyBrocard,
  OlyButterfly,
  OlyDesargues,
  OlyDrozFarny,
  OlyHarmonicQuad,
  OlyHarmonicRange,
  OlyHumptyDumpty,
  OlyInversion,
  OlyJacobi,
  OlyMannheimSondat,
  OlyMixtilinear,
  OlyMongeDAlembert,
  OlyMorley,
  OlyNapoleon,
  OlyNewtonGauss,
  OlyOrthopole,
  OlyPappus,
  OlyPascal,
  OlyPolePolarLaHire,
  OlySpiralSimilarity,
  OlySqrtBcInversion,
  OlySteinerCompleteQuad,
  VERTICAL_PYTHAGORE_SHORTS_DURATION_FRAMES,
  VerticalPythagoreShorts,
  ThcsAngleBisector,
  ThcsCircleTheorems,
  ThcsCyclicQuadrilateral,
  ThcsDiameterChord,
  ThcsFourCenters,
  ThcsInteriorExteriorAngles,
  ThcsMidsegment,
  ThcsRightTriangleMetrics,
  ThcsSecantTangentPower,
  ThcsSimilarTriangles,
  ThcsTangentChordAngle,
  ThcsThalesTheorem,
  ThcsTriangleAngleSum,
  ThcsTriangleInequality,
  ThcsTriangleQuadrilateral,
  ThcsTwoTangents,
  ThptAreaHeron,
  ThptCentroidVector,
  ThptConicSections,
  ThptCosineLaw,
  ThptDotProductProjection,
  ThptEulerVector,
  ThptLeibnizTheorem,
  ThptMedianFormula,
  ThptOxyzGeometry,
  ThptParallelIntersection,
  ThptPlaneTransformations,
  ThptSineLaw,
  ThptSpaceThales,
  ThptThreePerpendiculars,
  ThptThreePlanesIntersection,
  ThptVolumeRatio,
  MechanicsProjectileMotion,
  MECHANICS_PROJECTILE_DURATION_FRAMES,
  ThermoCarnotCycle,
  THERMO_CARNOT_DURATION_FRAMES,
  ElectromagneticsWave,
  EM_WAVE_DURATION_FRAMES,
  InorganicComplexGeometry,
  INORGANIC_COMPLEX_DURATION_FRAMES,
  OrganicMoleculeBuilder,
  ORGANIC_MOLECULE_DURATION_FRAMES,
  AppliedChemistryCft,
  APPLIED_CFT_DURATION_FRAMES,
} from '../examples';

// Số composition ở đây khác số ví dụ trên web (101 và 97 ngày 26/12/2026) vì hai danh sách không trùng nhau:
// 6 video minh họa gói tính toán (AppliedChemistryCft, ElectromagneticsWave, InorganicComplexGeometry,
// MechanicsProjectileMotion, OrganicMoleculeBuilder, ThermoCarnotCycle) chỉ đăng ký ở đây;
// 2 ví dụ FastStatsHypothesisTestVideo, FastStatsJointRVVideo chỉ có trên web.
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ProbabilityStatisticsPresentation"
        component={ProbabilityStatisticsPresentation}
        durationInFrames={PROBABILITY_STATS_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="CalculusFastCalc"
        component={CalculusFastCalc}
        durationInFrames={CALCULUS_FASTCALC_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="RationalSurveyFastCalc"
        component={RationalSurveyFastCalc}
        durationInFrames={RATIONAL_SURVEY_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="FourierFastCalc"
        component={FourierFastCalc}
        durationInFrames={FOURIER_FASTCALC_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="VariationTablePolyFastCalc"
        component={VariationTablePolyFastCalc}
        durationInFrames={VARIATION_POLY_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="VariationTableRationalFastCalc"
        component={VariationTableRationalFastCalc}
        durationInFrames={VARIATION_RATIONAL_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="VariationTableRadicalLogFastCalc"
        component={VariationTableRadicalLogFastCalc}
        durationInFrames={VARIATION_RADICAL_LOG_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SignTableQuadraticFastCalc"
        component={SignTableQuadraticFastCalc}
        durationInFrames={SIGN_QUADRATIC_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SignTableRationalFastCalc"
        component={SignTableRationalFastCalc}
        durationInFrames={SIGN_RATIONAL_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SignTableRadicalFastCalc"
        component={SignTableRadicalFastCalc}
        durationInFrames={SIGN_RADICAL_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TangentAtPointFastCalc"
        component={TangentAtPointFastCalc}
        durationInFrames={TANGENT_AT_POINT_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TangentSlopeFastCalc"
        component={TangentSlopeFastCalc}
        durationInFrames={TANGENT_SLOPE_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TangentThroughPointFastCalc"
        component={TangentThroughPointFastCalc}
        durationInFrames={TANGENT_THROUGH_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="DefiniteIntegral"
        component={DefiniteIntegral}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="JsComputeShowcase"
        component={JsComputeShowcase}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SimsonLine"
        component={SimsonLine}
        durationInFrames={SIMSON_LINE_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="EulerLine"
        component={EulerLine}
        durationInFrames={EULER_LINE_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="MiquelPoint"
        component={MiquelPoint}
        durationInFrames={MIQUEL_POINT_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="IMO2025Geometry"
        component={IMO2025Geometry}
        durationInFrames={IMO2025_GEOMETRY_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="IMO2024Geometry"
        component={IMO2024Geometry}
        durationInFrames={IMO2024_GEOMETRY_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ThcsTriangleQuadrilateral"
        component={ThcsTriangleQuadrilateral}
        durationInFrames={THCS_TRIANGLE_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ThcsCircleTheorems"
        component={ThcsCircleTheorems}
        durationInFrames={THCS_CIRCLE_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ThcsTriangleAngleSum"
        component={ThcsTriangleAngleSum}
        durationInFrames={THCS_ANGLE_SUM_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ThcsThalesTheorem"
        component={ThcsThalesTheorem}
        durationInFrames={THCS_THALES_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ThcsFourCenters"
        component={ThcsFourCenters}
        durationInFrames={THCS_CENTERS_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ThcsTriangleInequality"
        component={ThcsTriangleInequality}
        durationInFrames={THCS_INEQUALITY_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ThcsSimilarTriangles"
        component={ThcsSimilarTriangles}
        durationInFrames={THCS_SIMILAR_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ThcsDiameterChord"
        component={ThcsDiameterChord}
        durationInFrames={THCS_DIAMETER_CHORD_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ThcsTangentChordAngle"
        component={ThcsTangentChordAngle}
        durationInFrames={THCS_TANGENT_CHORD_ANGLE_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ThcsInteriorExteriorAngles"
        component={ThcsInteriorExteriorAngles}
        durationInFrames={THCS_INTERIOR_EXTERIOR_ANGLE_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ThcsRightTriangleMetrics"
        component={ThcsRightTriangleMetrics}
        durationInFrames={THCS_RIGHT_TRIANGLE_METRICS_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ThcsMidsegment"
        component={ThcsMidsegment}
        durationInFrames={THCS_MIDSEGMENT_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ThcsAngleBisector"
        component={ThcsAngleBisector}
        durationInFrames={THCS_ANGLE_BISECTOR_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ThcsTwoTangents"
        component={ThcsTwoTangents}
        durationInFrames={THCS_TWO_TANGENTS_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ThcsCyclicQuadrilateral"
        component={ThcsCyclicQuadrilateral}
        durationInFrames={THCS_CYCLIC_QUAD_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ThcsSecantTangentPower"
        component={ThcsSecantTangentPower}
        durationInFrames={THCS_SECANT_TANGENT_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition id="ThptCosineLaw" component={ThptCosineLaw} durationInFrames={THPT_COSINE_LAW_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="ThptSineLaw" component={ThptSineLaw} durationInFrames={THPT_SINE_LAW_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="ThptMedianFormula" component={ThptMedianFormula} durationInFrames={THPT_MEDIAN_FORMULA_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="ThptAreaHeron" component={ThptAreaHeron} durationInFrames={THPT_AREA_HERON_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="ThptCentroidVector" component={ThptCentroidVector} durationInFrames={THPT_CENTROID_VECTOR_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="ThptEulerVector" component={ThptEulerVector} durationInFrames={THPT_EULER_VECTOR_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="ThptLeibnizTheorem" component={ThptLeibnizTheorem} durationInFrames={THPT_LEIBNIZ_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="ThptDotProductProjection" component={ThptDotProductProjection} durationInFrames={THPT_DOT_PRODUCT_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="ThptPlaneTransformations" component={ThptPlaneTransformations} durationInFrames={THPT_TRANSFORMATIONS_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="ThptConicSections" component={ThptConicSections} durationInFrames={THPT_CONICS_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="ThptParallelIntersection" component={ThptParallelIntersection} durationInFrames={THPT_PARALLEL_INTERSECTION_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="ThptThreePlanesIntersection" component={ThptThreePlanesIntersection} durationInFrames={THPT_THREE_PLANES_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="ThptSpaceThales" component={ThptSpaceThales} durationInFrames={THPT_SPACE_THALES_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="ThptThreePerpendiculars" component={ThptThreePerpendiculars} durationInFrames={THPT_THREE_PERPENDICULARS_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="ThptVolumeRatio" component={ThptVolumeRatio} durationInFrames={THPT_VOLUME_RATIO_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="ThptOxyzGeometry" component={ThptOxyzGeometry} durationInFrames={THPT_OXYZ_GEOMETRY_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HSGCevaGeometry" component={HSGCevaGeometry} durationInFrames={HSG_CEVA_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HsgMenelaus" component={HsgMenelaus} durationInFrames={HSG_MENELAUS_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HsgVanAubel" component={HsgVanAubel} durationInFrames={HSG_VAN_AUBEL_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HsgGergonne" component={HsgGergonne} durationInFrames={HSG_GERGONNE_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HsgTrapezoidLemma" component={HsgTrapezoidLemma} durationInFrames={HSG_TRAPEZOID_LEMMA_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HsgCarnot" component={HsgCarnot} durationInFrames={HSG_CARNOT_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HsgPowerRadicalAxis" component={HsgPowerRadicalAxis} durationInFrames={HSG_POWER_RADICAL_AXIS_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HsgRadicalCenter" component={HsgRadicalCenter} durationInFrames={HSG_RADICAL_CENTER_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HsgPtolemy" component={HsgPtolemy} durationInFrames={HSG_PTOLEMY_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HsgExtendedPtolemy" component={HsgExtendedPtolemy} durationInFrames={HSG_EXTENDED_PTOLEMY_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HsgCasey" component={HsgCasey} durationInFrames={HSG_CASEY_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HsgHaruki" component={HsgHaruki} durationInFrames={HSG_HARUKI_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HsgNinePointCircle" component={HsgNinePointCircle} durationInFrames={HSG_NINE_POINT_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HsgFeuerbach" component={HsgFeuerbach} durationInFrames={HSG_FEUERBACH_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HsgSteinerLine" component={HsgSteinerLine} durationInFrames={HSG_STEINER_LINE_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HsgEulerOI" component={HsgEulerOI} durationInFrames={HSG_EULER_OI_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HsgSymmedianLemoine" component={HsgSymmedianLemoine} durationInFrames={HSG_LEMOINE_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="HsgSawayamaThebault" component={HsgSawayamaThebault} durationInFrames={HSG_SAWAYAMA_THEBAULT_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyHarmonicRange" component={OlyHarmonicRange} durationInFrames={OLY_HARMONIC_RANGE_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyHarmonicQuad" component={OlyHarmonicQuad} durationInFrames={OLY_HARMONIC_QUAD_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyPolePolarLaHire" component={OlyPolePolarLaHire} durationInFrames={OLY_POLE_POLAR_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyBrocard" component={OlyBrocard} durationInFrames={OLY_BROCARD_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyPascal" component={OlyPascal} durationInFrames={OLY_PASCAL_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyBrianchon" component={OlyBrianchon} durationInFrames={OLY_BRIANCHON_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyDesargues" component={OlyDesargues} durationInFrames={OLY_DESARGUES_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyPappus" component={OlyPappus} durationInFrames={OLY_PAPPUS_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyNewtonGauss" component={OlyNewtonGauss} durationInFrames={OLY_NEWTON_GAUSS_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlySteinerCompleteQuad" component={OlySteinerCompleteQuad} durationInFrames={OLY_STEINER_QUAD_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyOrthopole" component={OlyOrthopole} durationInFrames={OLY_ORTHOPOLE_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyDrozFarny" component={OlyDrozFarny} durationInFrames={OLY_DROZ_FARNY_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyHumptyDumpty" component={OlyHumptyDumpty} durationInFrames={OLY_HUMPTY_DUMPTY_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyInversion" component={OlyInversion} durationInFrames={OLY_INVERSION_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlySqrtBcInversion" component={OlySqrtBcInversion} durationInFrames={OLY_SQRT_BC_INVERSION_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlySpiralSimilarity" component={OlySpiralSimilarity} durationInFrames={OLY_SPIRAL_SIMILARITY_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyMongeDAlembert" component={OlyMongeDAlembert} durationInFrames={OLY_MONGE_DALEMBERT_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyArchimedesLemma" component={OlyArchimedesLemma} durationInFrames={OLY_ARCHIMEDES_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyMixtilinear" component={OlyMixtilinear} durationInFrames={OLY_MIXTILINEAR_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyButterfly" component={OlyButterfly} durationInFrames={OLY_BUTTERFLY_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyJacobi" component={OlyJacobi} durationInFrames={OLY_JACOBI_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyNapoleon" component={OlyNapoleon} durationInFrames={OLY_NAPOLEON_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyMorley" component={OlyMorley} durationInFrames={OLY_MORLEY_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OlyMannheimSondat" component={OlyMannheimSondat} durationInFrames={OLY_MANNHEIM_SONDAT_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="VerticalPythagoreShorts" component={VerticalPythagoreShorts} durationInFrames={VERTICAL_PYTHAGORE_SHORTS_DURATION_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="MechanicsProjectileMotion" component={MechanicsProjectileMotion} durationInFrames={MECHANICS_PROJECTILE_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="ThermoCarnotCycle" component={ThermoCarnotCycle} durationInFrames={THERMO_CARNOT_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="ElectromagneticsWave" component={ElectromagneticsWave} durationInFrames={EM_WAVE_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="InorganicComplexGeometry" component={InorganicComplexGeometry} durationInFrames={INORGANIC_COMPLEX_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="OrganicMoleculeBuilder" component={OrganicMoleculeBuilder} durationInFrames={ORGANIC_MOLECULE_DURATION_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="AppliedChemistryCft" component={AppliedChemistryCft} durationInFrames={APPLIED_CFT_DURATION_FRAMES} fps={30} width={1920} height={1080} />
    </>
  );
};
