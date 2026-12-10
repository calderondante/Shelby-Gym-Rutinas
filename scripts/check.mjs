import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFileSync(resolve(root, file), 'utf8');
const catalog = JSON.parse(read('public/data/routines.json'));
const presentation = JSON.parse(read('public/data/planes.json'));
const media = JSON.parse(read('public/data/movements.json'));
const source = read('docs/source/RUTINAS.txt');
const entries = catalog.routines.flatMap((r) => r.days.flatMap((d) => d.exercises));
assert.equal(catalog.routines.length, 14);
assert.deepEqual(Object.keys(presentation.levels), ['adaptacion', 'principiante', 'intermedio', 'intermedio-alto', 'avanzado']);
assert.deepEqual(Object.keys(presentation.plans).sort(), catalog.routines.map(r => r.id).sort());
for (const item of Object.values(presentation.plans)) {
  assert(presentation.levels[item.nivel] && item.nombre.trim());
}
assert.equal(catalog.routines.reduce((sum, r) => sum + r.days.length, 0), 40);
assert.equal(entries.length, 301);
assert.equal((source.match(/Repeticiones:/g) || []).length, entries.length, 'Cada dosis del PDF debe estar importada una sola vez');
assert.equal(catalog.routines.filter((r) => r.category === 'femenina').length, 6);
assert.equal(catalog.routines.filter((r) => r.category === 'masculina').length, 7);
for (const routine of catalog.routines) {
  assert.equal(routine.warmup, '10 minutos de escalador + 10 minutos de cinta + 10 minutos de bici.');
  assert.equal(new Set(routine.days.map((d) => d.id)).size, routine.days.length);
  for (const day of routine.days) {
    assert(day.exercises.length > 0);
    assert.equal(new Set(day.exercises.map((e) => e.id)).size, day.exercises.length);
    for (const e of day.exercises) {
      assert(e.name && e.prescription && e.page >= 2 && e.page <= 38);
      assert(source.split('\f')[e.page - 1].includes(e.name), `Nombre no encontrado en la página declarada: ${e.name}`);
      assert(e.rest === null || e.prescription.includes('s/descanso'), 'No agregar descansos no presentes en la fuente');
    }
  }
}
const last = catalog.routines.at(-1);
assert.equal(last.id, 'rutina-masculina-7');
assert.equal(last.days[0].exercises[0].prescription, '20-15-12-10-8-6-4.');
assert.equal(last.days[0].exercises[4].prescription, '20-15-10-12-10-8-6.');
assert.equal(last.days[1].exercises.at(-1).prescription, '20-18-15-10-8- (10 + 10 + 10)');
assert(entries.some((e) => e.prescription === '1 x 20 - 3 x 10 + 10 (bajando el peso).'));
for (const ids of Object.values(media.mapping)) {
  assert(ids.length);
  for (const id of ids) assert(media.movements[id], `Referencia visual rota: ${id}`);
}
for (const [key, note] of Object.entries(media.illustrative ?? {})) {
  assert(media.mapping[key] && entries.some(e => e.key === key), key);
  assert(typeof note === 'string' && note.trim(), key);
}
for (const movement of Object.values(media.movements)) {
  assert(movement.title && movement.steps.length >= 2 && movement.author && movement.license && movement.source);
  for (const file of [...(movement.frames || []), movement.video, movement.poster].filter(Boolean)) {
    assert(existsSync(resolve(root, 'public', file)), `Medio faltante: ${file}`);
    if (file.endsWith('.svg')) assert(!/<script|<foreignObject|\bonload=|\bonerror=|https?:\/\//i.test(read(`public/${file}`).replace(/xmlns="http:\/\/www.w3.org\/2000\/svg"/, '')), `SVG activo: ${file}`);
  }
}
const photos = media.photographic ?? {};
assert.deepEqual(photos, JSON.parse(read('data/photographic-sequences.json')), 'Regenerá el catálogo con node scripts/build.mjs');
const generatedFiles = new Set();
for (const [id, photo] of Object.entries(photos)) {
  assert(media.movements[id], `Movimiento fotorrealista desconocido: ${id}`);
  assert(photo.frames.length >= 3 && photo.frames.length <= 5);
  assert.equal(photo.phases.length, photo.frames.length);
  assert(photo.phases.every((phase) => typeof phase === 'string' && phase.trim()));
  if (photo.holdMs) {
    assert.equal(photo.holdMs.length, photo.frames.length, id);
    assert(photo.holdMs.every((duration) => Number.isInteger(duration) && duration >= 750 && duration <= 3000), id);
  }
  assert(Number.isInteger(photo.width) && photo.width > 0 && Number.isInteger(photo.height) && photo.height > 0);
  assert(photo.author && photo.license && photo.source && photo.provenance);
  assert(Object.keys(media.mapping).some((key) => media.mapping[key].includes(id) && (!photo.keys || photo.keys.includes(key))));
  for (const key of photo.keys ?? []) assert(media.mapping[key]?.includes(id), `Variante sin correspondencia: ${key}`);
  for (const file of photo.frames) {
    assert(file.startsWith(`media/fotorrealista/${id}/`) && file.endsWith('.webp'));
    assert(!generatedFiles.has(file), `Fotograma duplicado: ${file}`);
    generatedFiles.add(file);
    const bytes = readFileSync(resolve(root, 'public', file));
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', file);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', file);
    assert(bytes.length <= 100_000, `Fotograma supera 100 kB: ${file}`);
  }
}
const coveredBy = (entry) => (media.mapping[entry.key] ?? []).filter((id) =>
  photos[id] && (!photos[id].keys || photos[id].keys.includes(entry.key)));
const full = entries.filter((entry) => !media.partial?.[entry.key] && coveredBy(entry).length && coveredBy(entry).length === media.mapping[entry.key].length);
const partial = entries.filter((entry) => coveredBy(entry).length && !full.includes(entry));
const reviewCases = JSON.parse(read('public/revision/casos.json'));
const audit = JSON.parse(read('public/revision/auditoria.json'));
assert.deepEqual(Object.keys(audit).sort(), Object.keys(photos).sort());
assert(Object.values(audit).every((entry) => entry.status && entry.note));
const candidateFiles = new Set();
assert.deepEqual(Object.keys(reviewCases).sort(), Object.keys(JSON.parse(read('docs/MEDIOS_PENDIENTES.json'))).sort());
for (const [key, review] of Object.entries(reviewCases)) {
  assert(['B', 'C'].includes(review.certainty) && review.interpretations && review.question, key);
  for (const id of review.references ?? []) assert(photos[id], id);
  for (const option of review.candidates ?? []) {
    assert(option.title && option.frames.length >= 3 && option.frames.length <= 5 && option.frames.length === option.phases.length, key);
    assert(option.width > 0 && option.height > 0, key);
    for (const frame of option.frames) {
      assert(frame.startsWith('media/') && frame.endsWith('.webp'), frame);
      if (candidateFiles.has(frame)) continue;
      candidateFiles.add(frame);
      const bytes = readFileSync(resolve(root, 'public/revision', frame));
      assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', frame);
      assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', frame);
      assert(bytes.length <= 100_000, frame);
    }
  }
}
assert(existsSync(resolve(root, 'public/source/RUTINAS.pdf')));
console.log(`Contenido válido: 14 rutinas, 40 sesiones, ${entries.length} entradas; ${entries.filter((e) => media.mapping[e.key]).length} con demostración.`);
const uniqueKeys = new Set(entries.map((entry) => entry.key));
const mappedKeys = [...uniqueKeys].filter((key) => media.mapping[key]);
const canonicalIds = new Set(mappedKeys.flatMap((key) => media.mapping[key]));
console.log(`Inventario: ${uniqueKeys.size} nombres normalizados; ${canonicalIds.size} movimientos canónicos; ${uniqueKeys.size - mappedKeys.length} nombres sin correspondencia.`);
console.log(`Catálogo fotorrealista: ${Object.keys(photos).length} secuencias, ${generatedFiles.size} imágenes, ${full.length} entradas completas y ${partial.length} con cobertura parcial.`);
console.log(`Revisión técnica: ${Object.keys(audit).length} fichas auditadas, ${Object.keys(reviewCases).length} nombres por aclarar y ${candidateFiles.size} imágenes candidatas.`);
