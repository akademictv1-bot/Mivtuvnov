import { ImageSourcePropType } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// 4 categorias travadas (context/decisions.md)
export type CategoryKey =
  | 'roubo_cabos'
  | 'vandalismo_transformador'
  | 'roubo_postes'
  | 'ligacoes_ilegais';

export type Category = {
  key: CategoryKey;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  image: ImageSourcePropType;
};

export const CATEGORIES: Category[] = [
  {
    key: 'roubo_cabos',
    label: 'Roubo de Cabos',
    icon: 'flash-outline',
    image: require('../../assets/categories/cabos.jpg'),
  },
  {
    key: 'vandalismo_transformador',
    label: 'Vandalismo Transformador',
    icon: 'hammer-outline',
    image: require('../../assets/categories/transformador.jpg'),
  },
  {
    key: 'roubo_postes',
    label: 'Roubo de Postes',
    icon: 'ellipsis-vertical',
    image: require('../../assets/categories/postes.jpg'),
  },
  {
    key: 'ligacoes_ilegais',
    label: 'Ligações Ilegais',
    icon: 'warning-outline',
    image: require('../../assets/categories/ligacoes.jpg'),
  },
];

export const categoryLabel = (key: CategoryKey) =>
  CATEGORIES.find((c) => c.key === key)?.label ?? key;
