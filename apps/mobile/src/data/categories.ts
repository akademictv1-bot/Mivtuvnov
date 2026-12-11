import { ImageSourcePropType } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORIES as BASE, CategoryKey } from '@mivtuvnov/shared';

export type { CategoryKey };
export { categoryLabel } from '@mivtuvnov/shared';

// Rótulos e chaves vêm do pacote partilhado; aqui só o que é específico do mobile (ícones e imagens).
const EXTRA: Record<CategoryKey, { icon: keyof typeof Ionicons.glyphMap; image: ImageSourcePropType }> = {
  roubo_cabos: { icon: 'flash-outline', image: require('../../assets/categories/cabos.jpg') },
  vandalismo_transformador: { icon: 'hammer-outline', image: require('../../assets/categories/transformador.jpg') },
  roubo_postes: { icon: 'ellipsis-vertical', image: require('../../assets/categories/postes.jpg') },
  ligacoes_ilegais: { icon: 'warning-outline', image: require('../../assets/categories/ligacoes.jpg') },
};

export const CATEGORIES = BASE.map((c) => ({ ...c, ...EXTRA[c.key] }));
