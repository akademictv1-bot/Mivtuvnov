declare const process: any; declare const require: any;
const assert = require("node:assert/strict");
import { createMemoryStorage, createMockBackend, ReportsStore, normalizeTrackingCode, isValidTrackingCode,
  canContinue, TERMS_OF_USE, PRIVACY_POLICY } from '../src';

let n = 0; const newId = () => `id-${++n}`;
(async () => {
  assert.equal(normalizeTrackingCode('mvt 2027 abc234'), 'MVT-2027-ABC234');
  assert.ok(isValidTrackingCode('MVT-2027-ABC234')); assert.ok(!isValidTrackingCode('#ABC234'));
  assert.ok(TERMS_OF_USE.blocks.length > 50 && PRIVACY_POLICY.blocks.length > 50);

  const storage = createMemoryStorage();
  const backend = createMockBackend({ storage, newId });
  const store = new ReportsStore({ backend, storage, newId });
  await store.init();

  // offline: guarda e NÃO envia
  store.setOnline(false);
  store.setDraft({ category: 'roubo_cabos', description: 'Cabos cortados', locationText: 'Soalpo' });
  assert.ok(canContinue(2, store.getState().draft));
  const id = await store.submitDraft();
  assert.ok(id);
  let r = store.find(id!)!;
  assert.equal(r.sync, 'pending'); assert.equal(r.trackingCode, null);

  // volta a rede: sincroniza sozinho
  store.setOnline(true);
  await new Promise((res) => setTimeout(res, 100));
  r = store.find(id!)!;
  assert.equal(r.sync, 'synced'); assert.ok(isValidTrackingCode(r.trackingCode!)); assert.equal(r.payload, undefined);

  // idempotência: reenviar o mesmo localUuid não duplica
  const again = await backend.submitReport({ localUuid: id!, category: 'roubo_cabos', description: 'x', coords: null, locationText: null, photoUris: [], createdAt: '' });
  assert.equal(again.trackingCode, r.trackingCode);
  assert.equal((await backend.listMyReports({ from: 0, to: 49 })).length, 1);

  // estado avança no "servidor" e chega ao cliente; consulta por código não expõe dados
  await (backend as any).demoAdvanceStatus(r.trackingCode);
  await store.refreshStatuses();
  assert.equal(store.find(id!)!.status, 'em_analise');
  const view = await store.lookup(r.trackingCode!.toLowerCase());
  assert.deepEqual(Object.keys(view!).sort(), ['category','createdAt','status','timeline','trackingCode','updatedAt']);

  // rascunho sobrevive a reinício
  store.setDraft({ category: 'roubo_postes', description: 'abc' });
  await new Promise((res) => setTimeout(res, 500));
  const store2 = new ReportsStore({ backend, storage, newId }); await store2.init();
  assert.equal(store2.getState().draft.description, 'abc');
  assert.equal(store2.getState().reports.length, 1);
  console.log('OK — todos os testes passaram');
})().catch((e) => { console.error(e); process.exit(1); });
