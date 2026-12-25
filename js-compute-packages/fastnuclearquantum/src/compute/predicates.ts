import { assertKind } from '../internal/validation/index.js';
import type {
  NuclearReactionEntity,
  NucleusEntity,
  PhotocellEntity,
  PhotonEntity,
} from '../types/index.js';
import { computeBindingEnergy } from './nuclear.js';

export function canTriggerPhotoelectric(photocell: PhotocellEntity, photon: PhotonEntity): boolean {
  assertKind(photocell, 'photocell', 'canTriggerPhotoelectric', 'photocell');
  assertKind(photon, 'photon', 'canTriggerPhotoelectric', 'photon');
  return photon.wavelengthM <= photocell.thresholdWavelengthM + 1e-18;
}

export function isReactionBalanced(reaction: NuclearReactionEntity): boolean {
  assertKind(reaction, 'nuclear-reaction', 'isReactionBalanced', 'reaction');
  return reaction.conservedA && reaction.conservedZ;
}

export function isExothermicReaction(reaction: NuclearReactionEntity): boolean {
  assertKind(reaction, 'nuclear-reaction', 'isExothermicReaction', 'reaction');
  return reaction.qValueMeV > 1e-6;
}

export function isNucleusMoreStable(candidate: NucleusEntity, reference: NucleusEntity): boolean {
  assertKind(candidate, 'nucleus', 'isNucleusMoreStable', 'candidate');
  assertKind(reference, 'nucleus', 'isNucleusMoreStable', 'reference');
  const beA = computeBindingEnergy(candidate);
  const beB = computeBindingEnergy(reference);
  return beA.bindingEnergyPerNucleonMeV > beB.bindingEnergyPerNucleonMeV;
}
