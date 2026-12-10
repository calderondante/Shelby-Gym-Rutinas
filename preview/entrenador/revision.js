const $ = (selector, root = document) => root.querySelector(selector);
const normalize = (value) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const create = (tag, content) => {
  const element = document.createElement(tag);
  if (content != null) element.textContent = content;
  return element;
};
const storageKey = 'shelby-revision-entrenador-v1';
const decisions = {
  pending: 'Pendiente de revisión',
  correct: 'Correcto',
  fix: 'Requiere corrección',
  different: 'Ejercicio distinto',
};
const site = location.pathname.endsWith('/entrenador/')
  ? new URL('../catalogo-visual/', location.href)
  : new URL('../', location.href);
$('#student-site').href = site.href;

let records = [];
let responses = {};
let selected;
let mode = 'sequence';
let activeViewer;
try {
  const parsed = JSON.parse(localStorage.getItem(storageKey) ?? '{}');
  if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) responses = parsed;
} catch { /* La exportación sigue disponible si el navegador bloquea el guardado. */ }

function decision(record) {
  const answer = responses[record.key];
  return answer?.revision === record.revision && Object.hasOwn(decisions, answer.status) ? answer.status : 'pending';
}

function filterRecords() {
  const query = normalize($('#query').value.trim());
  const status = $('#filter').value;
  const found = records.filter((record) =>
    record.mode === mode && (!status || decision(record) === status) &&
    normalize([record.title, record.normalized, ...record.names].join(' ')).includes(query));
  const entries = $('#entries');
  entries.replaceChildren();
  for (const record of found) {
    const item = create('li');
    const button = create('button');
    button.type = 'button';
    button.dataset.record = record.key;
    button.setAttribute('aria-current', String(record === selected));
    button.append(create('span', record.title), create('small', decisions[decision(record)]));
    button.addEventListener('click', () => showRecord(record, true));
    item.append(button);
    entries.append(item);
  }
  const pending = found.filter((record) => decision(record) === 'pending').length;
  $('#tally').textContent = `${found.length} resultados · ${pending} por revisar`;
  if (!found.includes(selected)) showRecord(found[0]);
}

function appendOccurrences(record) {
  const items = record.uses.map(({ routine, day, exercise, before, after }) => {
    const url = new URL(site);
    url.searchParams.set('rutina', routine.id);
    url.searchParams.set('dia', day.id);
    url.hash = exercise.id;
    const item = create('li');
    const link = create('a', `${routine.title} · ${day.id === 'sesion' ? 'Adaptación' : `Día ${day.number}`}`);
    link.href = url.href;
    const pdf = create('a', `PDF, pág. ${exercise.page}`);
    pdf.href = new URL(`source/RUTINAS.pdf#page=${exercise.page}`, site).href;
    item.append(link, create('div', `${exercise.name} · ${exercise.prescription}`), pdf);
    if (record.mode === 'case') {
      item.append(create('p', [day.title, before && `Antes: ${before}`, after && `Después: ${after}`].filter(Boolean).join(' · ')));
    }
    return item;
  });
  $('#occurrences').replaceChildren(...items);
  $('#appearances summary').textContent = `Ver dónde aparece (${items.length})`;
}

function makeViewer(option) {
  const figure = create('figure');
  figure.className = 'viewer';
  const image = new Image(option.width ?? 640, option.height ?? 640);
  image.decoding = 'async';
  const counter = create('figcaption');
  const controls = create('div');
  controls.className = 'frame-actions';
  const buttons = ['Anterior', 'Reproducir', 'Siguiente'].map((label) => {
    const button = create('button', label);
    button.type = 'button';
    controls.append(button);
    return button;
  });
  const notes = create('p');
  notes.setAttribute('role', 'status');
  image.addEventListener('error', () => { notes.textContent = 'No pudimos cargar esta posición.'; });
  image.addEventListener('load', () => { notes.textContent = ''; });
  const gallery = create('details');
  const grid = create('ol');
  grid.className = 'photo-grid';
  gallery.append(create('summary', 'Ver los fotogramas'), grid);
  let index = 0, direction = 1, timer, decoded;
  const [previous, play, next] = buttons;
  const source = (frame) => new URL(frame, option.base).href;
  function show(number) {
    index = number;
    image.src = source(option.frames[index]);
    image.alt = `${option.title} · ${option.phases[index]}`;
    counter.textContent = `${index + 1} de ${option.frames.length} · ${option.phases[index]}`;
    grid.querySelectorAll('button').forEach((item, i) => item.setAttribute('aria-current', String(i === index)));
  }
  function pause() {
    window.clearTimeout(timer);
    timer = undefined;
    play.textContent = 'Reproducir';
    if (activeViewer?.pause === pause) activeViewer = undefined;
  }
  function schedule() {
    const atEnd = index === 0 || index === option.frames.length - 1;
    timer = window.setTimeout(() => {
      if (option.cycle) show((index + 1) % option.frames.length);
      else {
        if (index === 0) direction = 1;
        if (index === option.frames.length - 1) direction = -1;
        show(index + direction);
      }
      schedule();
    }, option.holdMs?.[index] ?? (atEnd ? 1650 : 1050));
  }
  play.addEventListener('click', async () => {
    if (activeViewer?.element === figure) { pause(); return; }
    activeViewer?.pause();
    const playing = { element: figure, pause };
    activeViewer = playing;
    positionObserver.observe(figure);
    play.textContent = 'Pausar';
    try {
      decoded ??= Promise.all(option.frames.map((frame) => {
        const photo = new Image();
        photo.src = source(frame);
        return photo.decode();
      }));
      await decoded;
      if (activeViewer === playing) schedule();
    } catch {
      decoded = undefined;
      if (activeViewer === playing) {
        notes.textContent = 'No pudimos cargar todas las posiciones.';
        pause();
      }
    }
  });
  previous.addEventListener('click', () => { pause(); show((index - 1 + option.frames.length) % option.frames.length); });
  next.addEventListener('click', () => { pause(); show((index + 1) % option.frames.length); });
  gallery.addEventListener('toggle', () => {
    if (!gallery.open) return;
    pause();
    if (grid.childElementCount) return;
    option.frames.forEach((frame, i) => {
      const thumb = new Image(option.width ?? 640, option.height ?? 640);
      thumb.alt = '';
      thumb.loading = 'lazy';
      thumb.src = source(frame);
      const item = create('li');
      const select = create('button');
      select.type = 'button';
      select.setAttribute('aria-current', String(i === index));
      select.append(thumb, create('span', option.phases[i]));
      select.addEventListener('click', () => { pause(); show(i); });
      item.append(select);
      grid.append(item);
    });
  });
  figure.append(image, counter, controls, gallery, notes);
  show(0);
  return figure;
}

const positionObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting && entry.target === activeViewer?.element) activeViewer.pause();
    if (!entry.isIntersecting) positionObserver.unobserve(entry.target);
  }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) activeViewer?.pause(); });

function showRecord(record, focus = false) {
  if (activeViewer) {
    positionObserver.unobserve(activeViewer.element);
    activeViewer.pause();
  }
  positionObserver.disconnect();
  selected = record;
  $('#record').hidden = !record;
  document.querySelectorAll('[data-record]').forEach((button) => {
    button.setAttribute('aria-current', String(button.dataset.record === record?.key));
  });
  if (!record) return;
  $('#record-title').textContent = record.title;
  $('#record-type').textContent = record.mode === 'case'
    ? (record.certainty === 'B' ? 'Hipótesis respaldada por la planilla' : 'Variante por aclarar')
    : 'Demostración del catálogo';
  const note = $('#detail-note');
  note.hidden = !record.visual;
  note.textContent = record.visual ?? '';
  const context = $('#context');
  context.className = 'context';
  context.replaceChildren();
  const photos = $('#photos');
  photos.replaceChildren();
  if (record.mode === 'case') {
    context.append(create('h3', 'Interpretaciones'), create('p', record.interpretations));
    if (record.context) context.append(create('p', record.context));
    context.append(create('h3', 'Pregunta para el entrenador'), create('p', record.question));
    for (const option of record.options) {
      const details = create('details');
      details.className = 'option';
      details.append(create('summary', `Opción por confirmar · ${option.title}`));
      details.addEventListener('toggle', () => {
        if (details.open && !details.querySelector('figure')) details.append(makeViewer(option));
      });
      photos.append(details);
    }
  } else {
    context.append(create('p', `Planilla: ${record.names.join(' · ')}`), create('p', `Nombre normalizado: ${record.normalized}`));
    const steps = create('ol');
    steps.append(...record.movement.steps.map((step) => create('li', step)));
    context.append(steps, create('p', record.movement.cue));
    photos.append(makeViewer(record.option));
  }
  appendOccurrences(record);
  $('#appearances').open = false;
  $('#decision').value = decision(record);
  $('#note-label').textContent = record.mode === 'case' ? 'Aclaración de la variante' : 'Observaciones técnicas';
  $('#note').value = responses[record.key]?.note ?? '';
  $('#save-result').textContent = responses[record.key]?.revision && responses[record.key].revision !== record.revision
    ? 'Esta ficha cambió desde la última revisión. Conservamos tu nota para revisarla.' : '';
  if (focus) {
    $('#record-title').focus({ preventScroll: true });
    $('#record').scrollIntoView({ block: 'start' });
  }
}

$('#review').addEventListener('submit', (event) => {
  event.preventDefault();
  if (!selected) return;
  responses[selected.key] = {
    status: $('#decision').value,
    note: $('#note').value.trim(),
    revision: selected.revision,
    updated: new Date().toISOString(),
  };
  const current = $('#entries [aria-current="true"] small');
  if (current) current.textContent = decisions[decision(selected)];
  $('#export').disabled = false;
  try {
    localStorage.setItem(storageKey, JSON.stringify(responses));
    $('#save-result').textContent = 'Respuesta guardada en este dispositivo.';
  } catch {
    $('#save-result').textContent = 'Respuesta guardada durante esta sesión. Exportala antes de cerrar.';
  }
});

function csvCell(value) {
  const text = String(value ?? '');
  const safe = /^\s*[=+@-]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}
$('#export').addEventListener('click', () => {
  const rows = [['Tipo', 'ID', 'Nombre', 'Estado', 'Observaciones', 'Versión revisada', 'Fecha']];
  for (const record of records) {
    const response = responses[record.key];
    if (response) rows.push([record.mode === 'case' ? 'Aclaración' : 'Secuencia', record.key, record.title,
      decisions[decision(record)], response.note, response.revision, response.updated]);
  }
  const csv = '\ufeff' + rows.map((row) => row.map(csvCell).join(',')).join('\r\n');
  const anchor = create('a');
  anchor.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  anchor.download = 'shelby-respuestas-entrenador.csv';
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(anchor.href), 1000);
});

for (const button of document.querySelectorAll('[data-mode]')) {
  button.addEventListener('click', () => {
    mode = button.dataset.mode;
    document.querySelectorAll('[data-mode]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    filterRecords();
  });
}
$('#query').addEventListener('input', filterRecords);
$('#filter').addEventListener('change', filterRecords);

async function read(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}
async function boot() {
  const [catalog, library, cases, revisions, audit] = await Promise.all([
    read(new URL('data/routines.json', site)), read(new URL('data/movements.json', site)),
    read('casos.json'), read('revisiones.json'), read('auditoria.json'),
  ]);
  const byMovement = new Map();
  const byCase = new Map();
  for (const routine of catalog.routines) for (const day of routine.days) {
    day.exercises.forEach((exercise, index) => {
      const use = { routine, day, exercise, before: day.exercises[index - 1]?.name, after: day.exercises[index + 1]?.name };
      for (const id of library.mapping[exercise.key] ?? []) {
        const photo = library.photographic[id];
        if (!photo || (photo.keys && !photo.keys.includes(exercise.key))) continue;
        if (!byMovement.has(id)) byMovement.set(id, []);
        byMovement.get(id).push(use);
      }
      if (cases[exercise.key]) {
        if (!byCase.has(exercise.key)) byCase.set(exercise.key, []);
        byCase.get(exercise.key).push(use);
      }
    });
  }
  const sequenceOption = (id) => ({ ...library.photographic[id], title: library.movements[id].title, base: site });
  records = [...Object.keys(library.photographic).map((id) => {
    const movement = library.movements[id];
    const uses = byMovement.get(id) ?? [];
    const visual = audit[id];
    return { key: `seq:${id}`, mode: 'sequence', title: movement.title, normalized: [...new Set(uses.map((use) => use.exercise.key))].join(' · ') || id, revision: revisions[id],
      names: [...new Set(uses.map((use) => use.exercise.name))], movement, uses, option: sequenceOption(id),
      visual: visual ? `${visual.status} · ${visual.note}` : '' };
  }), ...Object.entries(cases).map(([key, item]) => {
    const uses = byCase.get(key);
    const title = uses[0].exercise.name;
    const options = [
      ...(item.candidates ?? []).map((candidate) => ({ ...candidate, base: location.href })),
      ...(item.references ?? []).map(sequenceOption),
    ];
    return { ...item, key: `case:${key}`, mode: 'case', title, normalized: key, names: [title], uses, options,
      revision: revisions[`case:${key}`] };
  })].sort((a, b) => a.title.localeCompare(b.title, 'es'));
  $('#workspace').hidden = false;
  $('#export').disabled = false;
  filterRecords();
}
boot().catch(() => { $('#load-error').hidden = false; }).finally(() => { $('#loading').hidden = true; });
