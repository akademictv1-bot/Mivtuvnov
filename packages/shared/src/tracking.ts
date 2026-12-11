import { MOCK_TRACKING_CODE_YEAR, TRACKING_CODE_PREFIX } from './constants';

// Sem caracteres ambíguos (I, O, 0, 1).
export const TRACKING_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const TRACKING_CODE_REGEX = /^MVT-\d{4}-[A-HJ-NP-Z2-9]{6}$/;

/** Aceita "mvt-2027-abc234", "MVT 2027 ABC234", "MVT2027ABC234" → "MVT-2027-ABC234". */
export function normalizeTrackingCode(input: string): string {
  const raw = input.toUpperCase().replace(/[^A-Z0-9]/g, '');
  const m = /^MVT(\d{4})([A-Z0-9]{6})$/.exec(raw);
  return m ? `${TRACKING_CODE_PREFIX}-${m[1]}-${m[2]}` : input.trim().toUpperCase();
}

export const isValidTrackingCode = (code: string) => TRACKING_CODE_REGEX.test(code);

/** SÓ PARA O MOCK. O código definitivo é gerado no servidor, nunca no cliente. */
export function generateMockTrackingCode(random: () => number = Math.random): string {
  let s = '';
  for (let i = 0; i < 6; i++) s += TRACKING_ALPHABET[Math.floor(random() * TRACKING_ALPHABET.length)];
  return `${TRACKING_CODE_PREFIX}-${MOCK_TRACKING_CODE_YEAR}-${s}`;
}
