import React from 'react';
import { PRIVACY_POLICY } from '@mivtuvnov/shared';
import LegalScreen from '../src/components/LegalScreen';

export default function Privacidade() {
  return <LegalScreen title={PRIVACY_POLICY.title} updatedAt={PRIVACY_POLICY.updatedAt} blocks={PRIVACY_POLICY.blocks} />;
}
