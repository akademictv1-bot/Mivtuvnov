import { LIMITS } from './constants';
import type { Draft } from './types';

export const emptyDraft = (): Draft => ({
  step: 1, category: null, description: '', coords: null, locationText: '', photos: [],
});

export function canContinue(step: 1 | 2 | 3, d: Draft): boolean {
  if (step === 1) return d.category !== null;
  if (step === 2) {
    const hasPlace = d.coords !== null || d.locationText.trim().length >= 2;
    return d.description.trim().length > 0 && d.description.length <= LIMITS.descriptionMaxChars && hasPlace;
  }
  return d.photos.length <= LIMITS.maxPhotos; // fotos opcionais
}

export const canSubmit = (d: Draft) => canContinue(1, d) && canContinue(2, d) && canContinue(3, d);
