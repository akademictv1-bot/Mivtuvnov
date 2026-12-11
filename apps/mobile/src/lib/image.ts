import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { LIMITS } from '@mivtuvnov/shared';

/** Reduz o lado maior a 1600px e recomprime em JPEG ~80% (context/api-spec.md §4). Nunca falha: devolve o original se algo correr mal. */
export async function compressPhoto(uri: string, width?: number, height?: number): Promise<string> {
  try {
    const ctx = ImageManipulator.manipulate(uri);
    const max = LIMITS.photoMaxSidePx;
    if (width && height && Math.max(width, height) > max) {
      ctx.resize(width >= height ? { width: max } : { height: max });
    }
    const img = await ctx.renderAsync();
    const out = await img.saveAsync({ format: SaveFormat.JPEG, compress: LIMITS.photoJpegQuality });
    return out.uri;
  } catch (e) {
    console.warn('[compressPhoto] falhou, a usar a foto original', e);
    return uri;
  }
}
