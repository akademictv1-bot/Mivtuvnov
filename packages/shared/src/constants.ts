// Regras de negócio travadas (context/decisions.md). Uma só fonte para mobile e web.

export const LIMITS = {
  descriptionMaxChars: 500,
  maxPhotos: 5,
  // Compressão no cliente (context/api-spec.md §4)
  photoMaxSidePx: 1600,
  photoJpegQuality: 0.8,
  photoMaxBytes: 2 * 1024 * 1024,
} as const;

// Formato do código: MVT-<ano>-XXXXXX. O ano em que o código É GERADO é decidido no servidor.
// Este valor só serve para o código de TESTE do mock. Ver Changes v2 (história 5: 2027) vs README (2026).
export const TRACKING_CODE_PREFIX = 'MVT';
export const MOCK_TRACKING_CODE_YEAR = 2027;

// Local-padrão do mapa: Chimoio (decisions.md). Nunca Maputo.
export const DEFAULT_MAP_CENTER = { lat: -19.1164, lng: 33.4833 } as const;
export const DEFAULT_MAP_DELTA = 0.06;

export const APP_NAME = 'MivTuvNov';
export const APP_SLOGAN = 'Minha Voz, Tua Voz, Nossa Voz';
