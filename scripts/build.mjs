// Refresca correspondencias usando únicamente recursos ya preparados localmente.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => JSON.parse(readFileSync(resolve(root, file), 'utf8'));
const write = (file, data) => writeFileSync(resolve(root, file), JSON.stringify(data, null, 2) + '\n');
const library = read('public/data/movements.json');
Object.assign(library.movements, read('data/generated-movements.json'));
library.mapping = Object.fromEntries(Object.entries(read('data/aliases.json')).flatMap(([id, names]) => names.map((name) => [name, [id]])));
Object.assign(library.mapping, read('data/combinations.json'));
library.partial = read('data/partial-combinations.json');
library.illustrative = read('data/illustrative-variants.json');
for (const [key, value] of Object.entries(library.partial)) {
  if (library.mapping[key]) throw new Error(`La combinación parcial ya tiene cobertura completa: ${key}`);
  library.mapping[key] = value.components;
}
for (const [name, ids] of Object.entries(library.mapping)) {
  for (const id of ids) if (!library.movements[id]) throw new Error(`Falta demostración ${id} para ${name}`);
}
library.photographic = read('data/photographic-sequences.json');
write('public/data/movements.json', library);
const entries = read('public/data/routines.json').routines.flatMap((r) => r.days.flatMap((d) => d.exercises));
write('docs/MEDIOS_PENDIENTES.json', Object.fromEntries(entries.filter((e) => !library.mapping[e.key] || library.partial[e.key]).map((e) => [e.key, e.name])));
console.log('Correspondencias regeneradas sin descargar medios ni instalar paquetes.');

const revisions = Object.fromEntries(Object.entries(library.photographic).map(([id, photo]) => {
  const hash = createHash('sha256').update(JSON.stringify([photo, library.movements[id]]));
  for (const frame of photo.frames) hash.update(readFileSync(resolve(root, 'public', frame)));
  return [id, hash.digest('hex').slice(0, 16)];
}));
for (const [key, entry] of Object.entries(read('public/revision/casos.json'))) {
  const hash = createHash('sha256').update(JSON.stringify([entry, (entry.references ?? []).map((id) => revisions[id])]));
  for (const option of entry.candidates ?? []) for (const frame of option.frames) {
    hash.update(readFileSync(resolve(root, 'public/revision', frame)));
  }
  revisions[`case:${key}`] = hash.digest('hex').slice(0, 16);
}
write('public/revision/revisiones.json', revisions);
