import type { ReactElement } from "react";
import {
  BookFunctionAnalysisSection,
  bookFunctionAnalysisProfile,
  BookPhysicsForceDiagramSection,
  bookPhysicsForceDiagramProfile,
  BookPhysicsExperimentLabSection,
  bookPhysicsExperimentLabProfile,
  BookChemistryReactionSection,
  bookChemistryReactionProfile,
  BookChemistryMolecularSection,
  bookChemistryMolecularProfile,
  BookAlgorithmTraceSection,
  bookAlgorithmTraceProfile,
} from "../../../../lib/book/templates/stem/index";

export const STEM_TEMPLATE_DEMOS: Record<string, () => ReactElement> = {
  "function-analysis": () => <BookFunctionAnalysisSection {...bookFunctionAnalysisProfile.samples.typical} />,
  "physics-force-diagram": () => <BookPhysicsForceDiagramSection {...bookPhysicsForceDiagramProfile.samples.typical} />,
  "physics-experiment-lab": () => <BookPhysicsExperimentLabSection {...bookPhysicsExperimentLabProfile.samples.typical} />,
  "chemistry-reaction": () => <BookChemistryReactionSection {...bookChemistryReactionProfile.samples.typical} />,
  "chemistry-molecular": () => <BookChemistryMolecularSection {...bookChemistryMolecularProfile.samples.typical} />,
  "algorithm-trace": () => <BookAlgorithmTraceSection {...bookAlgorithmTraceProfile.samples.typical} />,
};
