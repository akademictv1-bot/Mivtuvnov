import React from 'react';
import { ABOUT_BLOCKS, ABOUT_TITLE } from '@mivtuvnov/shared';
import LegalScreen from '../src/components/LegalScreen';

export default function Sobre() {
  return <LegalScreen title={ABOUT_TITLE} blocks={ABOUT_BLOCKS} showLogo />;
}
