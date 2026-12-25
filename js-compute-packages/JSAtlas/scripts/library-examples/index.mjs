import { FASTGEO_LIBRARY_EXAMPLES } from './fastgeo.mjs';
import { FASTCALC_LIBRARY_EXAMPLES } from './fastcalc.mjs';
import { FASTSTATS_LIBRARY_EXAMPLES } from './faststats.mjs';

/**
 * Registry of custom multi-view application examples per js-compute package.
 * Each package maps to an array of JsLibraryExample objects.
 */
export const LIBRARY_EXAMPLES_MAP = {
  fastgeo: FASTGEO_LIBRARY_EXAMPLES,
  fastcalc: FASTCALC_LIBRARY_EXAMPLES,
  fastgraph: [],
  faststats: FASTSTATS_LIBRARY_EXAMPLES,
  fastmechanicdynamics: [],
  fastthermodynamics: [],
  fastelectromagnetics: [],
  fastnuclearquantum: [],
  fastgeneralchemistry: [],
  fastinorganicchemistry: [],
  fastorganicchemistry: [],
  fastappliedchemistry: [],
};
