import AsyncStorage from '@react-native-async-storage/async-storage';
import type { KeyValueStorage } from '@mivtuvnov/shared';

export const storage: KeyValueStorage = AsyncStorage;
