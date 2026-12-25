import type { ReactElement } from "react";
import {
  BookFunctionAnalysisSection,
  BookPhysicsForceDiagramSection,
  BookPhysicsExperimentLabSection,
  BookChemistryReactionSection,
  BookChemistryMolecularSection,
  BookAlgorithmTraceSection,
} from "../../../../lib/book/templates/stem/index";

export const STEM_TEMPLATE_DEMOS: Record<string, () => ReactElement> = {
  "function-analysis": () => <BookFunctionAnalysisSection />,
  "physics-force-diagram": () => <BookPhysicsForceDiagramSection />,
  "physics-experiment-lab": () => <BookPhysicsExperimentLabSection />,
  "chemistry-reaction": () => <BookChemistryReactionSection />,
  "chemistry-molecular": () => <BookChemistryMolecularSection />,
  "algorithm-trace": () => <BookAlgorithmTraceSection />,
};
