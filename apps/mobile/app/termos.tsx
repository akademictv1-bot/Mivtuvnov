import React from 'react';
import { TERMS_OF_USE } from '../../../packages/shared/src';
import LegalScreen from '../src/components/LegalScreen';

export default function Termos() {
  return <LegalScreen title={TERMS_OF_USE.title} updatedAt={TERMS_OF_USE.updatedAt} blocks={TERMS_OF_USE.blocks} />;
}
