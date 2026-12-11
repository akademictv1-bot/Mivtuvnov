import { LIMITS } from '@mivtuvnov/shared';

/** Reduz o lado maior a 1600px e recomprime em JPEG ~80%. Devolve um object URL (não sobrevive a recarregar a página). */
export async function compressPhoto(file: File): Promise<string> {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, LIMITS.photoMaxSidePx / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob: Blob | null = await new Promise((res) => canvas.toBlob(res, 'image/jpeg', LIMITS.photoJpegQuality));
    return URL.createObjectURL(blob ?? file);
  } catch {
    return URL.createObjectURL(file);
  }
}
