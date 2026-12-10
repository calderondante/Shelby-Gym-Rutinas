const externalIcon = '<svg class="external-icon" aria-hidden="true" width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 13 13 3M3 3h10v10"/></svg>';
const $ = (selector, root = document) => root.querySelector(selector);
const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const progressKey = location.pathname.includes('/preview/catalogo-visual/')
  ? 'shelby-rutinas-progress-preview-v1'
  : 'shelby-rutinas-progress-v1';
let catalog, library, category = 'todas', search = '', players = [], globalPaused = false;
let renderedQuery = null;
let disconnectTraining = () => {};
let saved = {}, canSave = true, undo = null;
try { saved = JSON.parse(localStorage.getItem(progressKey) || '{}'); if (!saved || typeof saved !== 'object' || Array.isArray(saved)) saved = {}; }
catch { canSave = false; }

function persist() {
  try { localStorage.setItem(progressKey, JSON.stringify(saved)); }
  catch { canSave = false; }
  const status = $('#save-status');
  if (status) status.textContent = canSave ? 'Tu avance se guarda en este dispositivo.' : 'Tu avance se conserva solo durante esta sesión.';
}
function address(routine, day) {
  return `?rutina=${encodeURIComponent(routine.id)}&dia=${encodeURIComponent(day.id)}`;
}
function go(url, focus = true) {
  history.pushState({}, '', url);
  render(focus);
}
function stopPlayers() { players.forEach((player) => player.destroy()); players = []; }
function focusHeading(id) {
  const heading = $(id); heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: 'start', behavior: 'instant' });
}
function render(focus = false) {
  stopPlayers();
  disconnectTraining();
  renderedQuery = location.search;
  const params = new URLSearchParams(location.search);
  const routine = catalog.routines.find((item) => item.id === params.get('rutina'));
  $('#catalog-view').hidden = !!routine;
  $('#workout-view').hidden = !routine;
  $('#home-link').hidden = !routine;
  if (!routine) {
    $('#workout-view').replaceChildren();
    document.title = 'Rutinas · Shelby Gym';
    renderCatalog();
    if (focus) focusHeading('#catalog-title');
    return;
  }
  const day = routine.days.find((item) => item.id === params.get('dia')) || routine.days[0];
  document.title = `${routine.title} · ${day.id === 'sesion' ? 'Sesión' : `Día ${day.number}`} | Shelby Gym`;
  const stateKey = `${catalog.source.revision}/${routine.id}/${day.id}`;
  const validIds = new Set(day.exercises.map((e) => e.id));
  const completed = new Set(Array.isArray(saved[stateKey]) ? saved[stateKey].filter((id) => validIds.has(id)) : []);
  const dayName = day.id === 'sesion' ? 'Sesión de adaptación' : `Día ${day.number}`;
  const view = $('#workout-view');
  saved.lastSession = { revision: catalog.source.revision, routine: routine.id, day: day.id };
  view.innerHTML = `
    <section class="workout-heading wrap">
      <a class="back-link" href="?" data-route>← Todas las rutinas</a>
      <h1 id="workout-title" tabindex="-1">${escape(routine.category === 'adaptacion' ? 'Rutina de adaptación' : routine.title)}</h1>

      <label class="routine-switch">Cambiar rutina<select id="routine-select">${catalog.routines.map((r) => `<option value="${escape(r.id)}" ${r.id === routine.id ? 'selected' : ''}>${escape(r.title)}</option>`).join('')}</select></label>
      <nav class="day-tabs" aria-label="Días de la rutina">${routine.days.map((d) => {
        const persisted = saved[`${catalog.source.revision}/${routine.id}/${d.id}`];
        const count = Array.isArray(persisted) ? d.exercises.filter((exercise) => persisted.includes(exercise.id)).length : 0;
        return `<a href="${address(routine, d)}" data-route data-day="${d.id}" ${d.id === day.id ? 'aria-current="page"' : ''}>${d.id === 'sesion' ? 'Sesión' : `Día ${d.number}`}<span>${count ? `${count}/${d.exercises.length} hechos` : `${d.exercises.length} ejercicios`}</span></a>`;
      }).join('')}</nav>
    </section>
    <section class="wrap session" aria-labelledby="day-title">
      <div class="session-heading"><div><p class="eyebrow">${escape(dayName)}</p><h2 id="day-title">${escape(day.title)}</h2></div><a class="source-link" href="source/RUTINAS.pdf#page=${day.page}" target="_blank" rel="noopener">Ver planilla ${externalIcon}<span>Página ${day.page} · PDF</span></a></div>
      <details class="warmup"><summary><span><span class="warmup-icon" aria-hidden="true">${externalIcon}</span> Precalentamiento</span><span class="warmup-time">30 min <span aria-hidden="true">＋</span></span></summary><p>${escape(routine.warmup)}</p><p class="muted small">Indicación de la planilla original del gimnasio.</p></details>
      <div class="session-tools"><div><p id="progress-label" class="progress-label" aria-live="polite"></p><progress id="progress" max="${day.exercises.length}" value="0" aria-label="Ejercicios marcados como hechos"></progress><p class="small muted" id="save-status"></p></div><div class="session-actions"><a class="text-button" id="next-exercise">Ir al próximo pendiente</a><button class="text-button" id="pause-all">${globalPaused ? 'Reanudar demostraciones' : 'Pausar demostraciones'}</button><button class="text-button" id="reset-day">Reiniciar día</button><button class="text-button" id="undo-reset" hidden>Deshacer reinicio</button></div></div>
      <nav class="exercise-index" aria-label="Ir a un ejercicio"><ol>${day.exercises.map((e, i) => `<li><a href="#${e.id}"><span>${String(i + 1).padStart(2, '0')}</span>${escape(e.name)}</a></li>`).join('')}</ol></nav>
      <ol class="exercise-list">${day.exercises.map((e, i) => exerciseHTML(e, i, completed.has(e.id))).join('')}</ol>
      <nav class="training-rail" aria-label="Entrenamiento activo" hidden>
        <div><span id="active-position"></span><strong id="active-name"></strong></div>
        <button type="button" id="active-prev" aria-label="Ejercicio anterior">←</button>
        <button type="button" id="active-done" aria-pressed="false">Hecho</button>
        <button type="button" id="active-next" aria-label="Ejercicio siguiente">→</button>
      </nav>
      <div class="session-end"><p id="finish-status" aria-live="polite"></p><a class="button" href="${routine.days[day.number] ? address(routine, routine.days[day.number]) : '?'}" data-route>${routine.days[day.number] ? 'Ver día siguiente →' : 'Volver a las rutinas →'}</a></div>
    </section>`;
  $('#routine-select').addEventListener('change', (event) => { const r = catalog.routines.find((r) => r.id === event.target.value); go(address(r, r.days[0])); });
  function updateProgress() {
    const remaining = day.exercises.find((exercise) => !completed.has(exercise.id));
    const nextExercise = $('#next-exercise');
    nextExercise.hidden = !remaining;
    if (remaining) nextExercise.href = `#${remaining.id}`;
    $('#progress').value = completed.size;
    $('.day-tabs [aria-current="page"] span').textContent = completed.size
      ? `${completed.size}/${day.exercises.length} hechos` : `${day.exercises.length} ejercicios`;
    syncTraining();
    $('#progress-label').textContent = `${completed.size} de ${day.exercises.length} ejercicios marcados`;
    $('#finish-status').textContent = completed.size === day.exercises.length ? 'Día marcado como completo. Buen trabajo.' : 'A tu ritmo. Marcá cada ejercicio cuando lo termines.';
    persist();
  }
  view.querySelectorAll('.done-control input').forEach((input) => input.addEventListener('change', () => {
    input.checked ? completed.add(input.value) : completed.delete(input.value);
    input.closest('.exercise').classList.toggle('is-done', input.checked);
    saved[stateKey] = [...completed]; updateProgress();
  }));
  $('#reset-day').onclick = () => {
    undo = [...completed]; completed.clear(); saved[stateKey] = [];
    view.querySelectorAll('.done-control input').forEach((input) => { input.checked = false; input.closest('.exercise').classList.remove('is-done'); });
    $('#undo-reset').hidden = false; updateProgress();
  };
  $('#undo-reset').onclick = () => {
    completed.clear(); (undo || []).forEach((id) => completed.add(id)); saved[stateKey] = [...completed];
    view.querySelectorAll('.done-control input').forEach((input) => { input.checked = completed.has(input.value); input.closest('.exercise').classList.toggle('is-done', input.checked); });
    $('#undo-reset').hidden = true; updateProgress();
  };
  $('#pause-all').onclick = () => {
    globalPaused = !globalPaused;
    $('#pause-all').textContent = globalPaused ? 'Reanudar demostraciones' : 'Pausar demostraciones';
    players.forEach((player) => player.refresh());
  };
  players = [...view.querySelectorAll('[data-player]')].map((figure) => {
    const e = day.exercises.find((e) => e.id === figure.dataset.player);
    return makePlayer(figure, library.mapping[e.key].map((id) => movementFor(id, e.key)));
  });
  const { syncTraining, disconnect, jumpTo } = trackTraining(view, day, completed);
  disconnectTraining = disconnect;
  updateProgress();
  if (params.has('continuar')) {
    const next = day.exercises.findIndex((exercise) => !completed.has(exercise.id));
    jumpTo(next === -1 ? 0 : next);
  } else if (focus) focusHeading('#workout-title');
}
function trackTraining(view, day, completed) {
  const articles = [...view.querySelectorAll('.exercise')];
  const rail = $('.training-rail', view);
  const name = $('#active-name', rail);
  const position = $('#active-position', rail);
  const prev = $('#active-prev', rail);
  const mark = $('#active-done', rail);
  const next = $('#active-next', rail);
  const mobile = matchMedia('(max-width: 700px)');
  let current = -1;
  let queued = 0;

  function jumpTo(index) {
    const article = articles[index];
    if (!article) return;
    const title = $('h3', article);
    title.focus({ preventScroll: true });
    article.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  function syncTraining() {
    if (!mobile.matches || current === -1) return;
    const entry = day.exercises[current];
    name.textContent = entry.name;
    position.textContent = `Ejercicio ${current + 1} de ${articles.length} · ${completed.size} hechos`;
    mark.setAttribute('aria-pressed', String(completed.has(entry.id)));
    prev.disabled = current === 0;
    next.disabled = current === articles.length - 1;
  }
  function readPosition() {
    queued = 0;
    let index = -1;
    if (mobile.matches) {
      const list = $('.exercise-list', view).getBoundingClientRect();
      const line = Math.min(innerHeight * .32, 240);
      if (list.top < line && list.bottom > line)
        index = articles.findIndex((article) => article.getBoundingClientRect().bottom > line);
    }
    if (index === current) return;
    current = index;
    rail.hidden = index === -1;
    syncTraining();
  }
  function queuePosition() {
    if (!queued) queued = requestAnimationFrame(readPosition);
  }
  prev.addEventListener('click', () => jumpTo(current - 1));
  next.addEventListener('click', () => jumpTo(current + 1));
  mark.addEventListener('click', () => $('.done-control input', articles[current])?.click());
  window.addEventListener('scroll', queuePosition, { passive: true });
  window.addEventListener('resize', queuePosition);
  queuePosition();
  return { syncTraining, jumpTo, disconnect() {
    cancelAnimationFrame(queued);
    window.removeEventListener('scroll', queuePosition);
    window.removeEventListener('resize', queuePosition);
  } };
}
function renderCatalog() {
  const resume = $('#resume-session');
  const last = saved.lastSession;
  const previous = last?.revision === catalog.source.revision && catalog.routines.find((item) => item.id === last.routine);
  const day = previous && previous.days.find((item) => item.id === last.day);
  resume.hidden = !day;
  if (day) {
    $('a', resume).href = address(previous, day) + '&continuar=1';
    $('p', resume).textContent = `${previous.title} · ${day.id === 'sesion' ? 'Sesión' : `Día ${day.number}`}`;
  }
  const results = catalog.routines.filter((r) => (category === 'todas' || r.category === category) && r.title.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().includes(search.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()));
  $('#catalog-count').textContent = `${results.length} ${results.length === 1 ? 'rutina disponible' : 'rutinas disponibles'}`;
  $('#routine-grid').innerHTML = results.length ? results.map((routine) => `<a class="routine-card" href="${address(routine, routine.days[0])}" data-route><div class="card-top"><span class="category">${routine.category === 'adaptacion' ? 'ADAPTACIÓN' : escape(routine.category.toUpperCase())}</span><span class="arrow" aria-hidden="true">${externalIcon}</span></div><h3>${routine.category === 'adaptacion' ? 'Rutina de adaptación' : `Rutina ${routine.title.match(/\d+/)[0]}`}</h3><p>${routine.category === 'adaptacion' ? '7 ejercicios · guía visual completa' : 'Seguí el plan que te asignó el entrenador'}</p><div class="card-bottom"><span>${routine.category === 'adaptacion' ? '1 sesión' : `${routine.days.length} días`}</span><span>Ver rutina →</span></div></a>`).join('') : '<div class="empty"><h3>No encontramos esa rutina</h3><p>Probá otro nombre o elegí “Todas”.</p></div>';
}
function prescriptionHTML(raw) {
  const simple = raw.trim().match(/^(\d+)\s*[xX×]\s*(\d+)\.?$/);
  if (simple) return `<div><span>Series</span><strong>${simple[1]}</strong></div><div><span>Repeticiones</span><strong>${simple[2]}</strong></div>`;
  const normalized = raw.trim().replace(/[–−]/g, '-').replace(/\.$/, '');
  let series = null;
  if (/^\d+(?:\s*-\s*\d+)+$/.test(normalized)) series = normalized.split(/\s*-\s*/);
  if (/^\d+\s*[xX×]\s*\d+(?:\s*-\s*\d+\s*[xX×]\s*\d+)+$/.test(normalized)) {
    series = normalized.split(/\s*-\s*/).flatMap((group) => { const [count, reps] = group.split(/\s*[xX×]\s*/); return Array(Number(count)).fill(reps); });
  }
  if (series) return `<div class="complex-dose"><span>${series.length} series · repeticiones en orden</span><strong>${series.map(escape).join(' · ')}</strong><small class="dose-help">Una serie con cada cantidad de repeticiones.</small></div>`;
  return `<div class="complex-dose"><span>Series y repeticiones · según planilla</span><strong>${escape(raw)}</strong></div>`;
}
function movementFor(id, key) {
  const movement = library.movements[id];
  const photo = library.photographic?.[id];
  if (!photo || (photo.keys && !photo.keys.includes(key))) return movement;
  return { ...movement, ...photo, photographic: true, sprite: false, video: null, poster: null };
}

function exerciseHTML(e, index, done) {
  const ids = library.mapping[e.key];
  const partial = library.partial?.[e.key];
  const known = ids && ids.length;
  const movement = known ? movementFor(ids[0], e.key) : null;
  return `<li><article class="exercise ${done ? 'is-done' : ''}" id="${e.id}" aria-labelledby="${e.id}-title">
    <header class="exercise-heading"><div class="exercise-name"><span class="number">${String(index + 1).padStart(2, '0')}</span><div><p class="eyebrow">${known && (ids.length > 1 || partial) ? 'COMBINACIÓN · EN EL ORDEN DE LA PLANILLA' : 'EJERCICIO'} ${index + 1}</p><h3 id="${e.id}-title" tabindex="-1">${escape(e.name)}</h3></div></div><label class="done-control"><input type="checkbox" value="${e.id}" ${done ? 'checked' : ''} aria-label="Marcar ${escape(e.name)} como hecho"><span>Hecho</span></label></header>
    <div class="dose-strip">${prescriptionHTML(e.prescription)}<div class="rest"><span>Descanso</span><strong>${e.rest ? 'Sin descanso' : 'Consultar'}</strong><small>${e.rest ? 'Indicado en la planilla' : 'No indicado en la planilla'}</small></div></div>
    ${partial ? `<p class="partial-note">${escape(partial.pending)}</p>` : ''}
    ${library.illustrative?.[e.key] ? `<p class="variant-note small">Variante ilustrativa · ${escape(library.illustrative[e.key])}</p>` : ''}
    ${known ? `<div class="exercise-layout"><figure class="demonstration" data-player="${e.id}"><div class="visual-stage"></div><figcaption><span class="phase">Posición inicial</span><div class="player-controls"><button type="button" class="step-back" aria-label="Posición anterior">Anterior</button><button type="button" class="play-toggle">Reproducir</button><button type="button" class="step-forward" aria-label="Posición siguiente">Siguiente</button></div></figcaption><span class="sr-only manual-phase" role="status"></span><details class="frame-gallery" hidden><summary>Ver todas las posiciones</summary><ol></ol></details><p class="media-error" role="status" hidden>No se pudo cargar la demostración. Consultá las indicaciones o volvé a intentar con el botón de reproducción.</p></figure><div class="instructions">${ids.length > 1 ? `<label class="part-label">Movimiento de la combinación<select class="part-select" data-for="${e.id}">${ids.map((id, i) => `<option value="${i}">${i + 1}. ${escape(library.movements[id].title)}</option>`).join('')}</select></label>` : ''}<h4>Cómo hacerlo</h4><p class="movement-title">${escape(movement.title)}</p><ol class="movement-steps">${movement.steps.map((step) => `<li>${escape(step)}</li>`).join('')}</ol><p class="cue"><strong>Prestá atención</strong><span>${escape(movement.cue)}</span></p><p class="attribution small">${escape(movement.author)} · ${escape(movement.license)}<br><a href="creditos.html">Fuente y créditos ${externalIcon}</a></p></div></div>` : `<div class="pending-media"><span class="pending-icon" aria-hidden="true">${externalIcon}</span><div><h4>Demostración pendiente</h4><p>Consultá con tu entrenador qué variante y equipo indica la planilla para este ejercicio.</p></div></div>`}
    <details class="source-details"><summary>Ver indicación original · página ${e.page}</summary><p><strong>${escape(e.name)}</strong><br>Repeticiones: ${escape(e.prescription)}</p><a href="source/RUTINAS.pdf#page=${e.page}" target="_blank" rel="noopener">Abrir esta página del PDF ${externalIcon}</a></details>
  </article></li>`;
}

function makePlayer(figure, movements) {
  let part = 0, frame = 0, direction = 1, visible = false;
  let paused = false, manualPlay = false, timer, stopped = false;
  let loadVersion = 0, sequence, ready = false, video, img;
  const stage = $('.visual-stage', figure);
  const toggle = $('.play-toggle', figure);
  const previous = $('.step-back', figure);
  const next = $('.step-forward', figure);
  const phase = $('.phase', figure);
  const manualPhase = $('.manual-phase', figure);
  const gallery = $('.frame-gallery', figure);
  const error = $('.media-error', figure);
  const article = figure.closest('.exercise');
  const partSelect = $('.part-select', article);
  const current = () => movements[part];
  const allowsPrefetch = () => {
    const connection = navigator.connection;
    return !document.hidden && !connection?.saveData && !connection?.effectiveType?.includes('2g');
  };
  const canAnimate = () => visible && !document.hidden && !paused && !globalPaused && !gallery.open && (!reduced.matches || manualPlay);
  const positionName = (index) => current().phases?.[index] ??
    (index === 0 ? 'Inicio' : index === current().frames.length - 1 ? 'Final' : 'Recorrido');

  function showFrame(index, loadImage = true) {
    frame = index;
    const movement = current();
    const name = positionName(frame);
    phase.textContent = `${frame + 1} / ${movement.frames.length} · ${name}`;
    img.alt = `${movement.title}: ${name.toLowerCase()}`;
    if (loadImage) img.src = movement.frames[frame];
    if (movement.sprite) img.style.transform = `translateX(-${frame * 100 / movement.frames.length}%)`;
    if (gallery.open) syncGallery();
  }

  function syncGallery() {
    const active = $('button[aria-current]', gallery);
    if (active) active.removeAttribute('aria-current');
    const thumbnail = gallery.querySelectorAll('button')[frame];
    if (thumbnail) thumbnail.setAttribute('aria-current', 'true');
  }

  function configureStage() {
    loadVersion++;
    sequence = null;
    ready = false;
    error.hidden = true;
    manualPhase.textContent = '';
    const movement = current();
    const oldVideo = video;
    if (oldVideo) {
      oldVideo.pause();
      oldVideo.removeAttribute('src');
      oldVideo.load();
    }
    stage.classList.toggle('photo-stage', !!movement.photographic);
    gallery.hidden = !movement.photographic;
    gallery.open = false;
    $('ol', gallery).replaceChildren();
    if (movement.video) {
      stage.innerHTML = '<video muted loop playsinline preload="none"></video>';
      video = $('video', stage);
      video.setAttribute('aria-label', `Demostración de ${movement.title}`);
      video.addEventListener('error', () => { error.hidden = false; });
      img = null;
      phase.textContent = 'Movimiento en bucle';
    } else {
      const width = movement.sprite ? 2172 : movement.width ?? 640;
      const height = movement.sprite ? 724 : movement.height ?? 640;
      const image = `<img width="${width}" height="${height}" alt="" decoding="async">`;
      stage.innerHTML = movement.sprite ? `<div class="sequence-window">${image}</div>` : image;
      video = null;
      img = $('img', stage);
      if (!movement.photographic) img.loading = 'lazy';
      stage.style.setProperty('--frame-ratio', `${width} / ${height}`);
      direction = 1;
      showFrame(0, !movement.photographic);
    }
    refresh();
  }

  function preload(priority = 'low') {
    if (video && !video.poster) video.poster = current().poster;
    if (img && !img.hasAttribute('src')) {
      img.fetchPriority = priority;
      img.src = current().frames[frame];
    }
  }

  async function load() {
    preload('auto');
    if (ready) return true;
    if (video) {
      if (!video.hasAttribute('src')) video.src = current().video;
      ready = true;
      return true;
    }
    if (sequence) return sequence;
    const version = loadVersion;
    sequence = Promise.all([...new Set(current().frames)].map((src) => {
      const image = new Image();
      image.src = src;
      return image.decode();
    })).then(() => {
      if (stopped || version !== loadVersion) return false;
      ready = true;
      error.hidden = true;
      refresh();
      return true;
    }, () => {
      if (!stopped && version === loadVersion) {
        sequence = null;
        error.hidden = false;
        paused = true;
        refresh();
      }
      return false;
    });
    return sequence;
  }

  function scheduleFrame() {
    const movement = current();
    const last = movement.frames.length - 1;
    const endpoint = frame === 0 || frame === last;
    const delay = movement.holdMs?.[frame] ?? (movement.photographic ? (endpoint ? 1650 : 1050) : 1150);
    timer = setTimeout(() => {
      if (!canAnimate()) return;
      if (movement.cycle) {
        showFrame((frame + 1) % movement.frames.length);
      } else {
        if (frame === 0) direction = 1;
        if (frame === last) direction = -1;
        showFrame(frame + direction);
      }
      scheduleFrame();
    }, delay);
  }

  function refresh() {
    clearTimeout(timer);
    const playing = canAnimate();
    toggle.textContent = playing ? 'Pausar' : 'Reproducir';
    toggle.setAttribute('aria-label', `${playing ? 'Pausar' : 'Reproducir'} demostración de ${current().title}`);
    if (!playing) {
      video?.pause();
      return;
    }
    if (!ready) {
      void load().then((loaded) => { if (loaded && video && !stopped) refresh(); });
      return;
    }
    if (video) {
      const active = video;
      active.play().catch(() => {
        if (active === video && canAnimate()) {
          paused = true;
          refresh();
        }
      });
    } else {
      scheduleFrame();
    }
  }

  toggle.onclick = () => {
    paused = canAnimate();
    if (!paused) {
      manualPlay = true;
      gallery.open = false;
      if (globalPaused) $('#pause-all').click();
      if (!visible) void load();
    }
    refresh();
  };

  async function step(delta) {
    paused = true;
    refresh();
    const version = loadVersion;
    if (!await load() || version !== loadVersion || stopped) return;
    if (video) {
      const active = video;
      const seek = () => {
        if (active !== video || stopped) return;
        const { currentTime, duration } = active;
        if (Number.isFinite(duration) && duration > 0) {
          active.currentTime = (currentTime + delta * duration / 4 + duration) % duration;
        }
      };
      if (active.readyState >= 1) seek();
      else {
        active.preload = 'metadata';
        active.addEventListener('loadedmetadata', seek, { once: true });
      }
      return;
    }
    const count = current().frames.length;
    showFrame((frame + delta + count) % count);
    manualPhase.textContent = phase.textContent;
  }

  previous.onclick = () => step(-1);
  next.onclick = () => step(1);
  gallery.addEventListener('toggle', () => {
    if (!gallery.open) return;
    paused = true;
    refresh();
    const list = $('ol', gallery);
    if (list.childElementCount) {
      syncGallery();
      return;
    }
    current().frames.forEach((src, index) => {
      const name = positionName(index);
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      if (index === frame) button.setAttribute('aria-current', 'true');
      const thumbnail = new Image(current().width, current().height);
      thumbnail.loading = 'lazy';
      thumbnail.decoding = 'async';
      thumbnail.src = src;
      thumbnail.alt = '';
      const label = document.createElement('span');
      label.textContent = `${index + 1}. ${name}`;
      button.append(thumbnail, label);
      button.addEventListener('click', () => {
        showFrame(index);
        manualPhase.textContent = phase.textContent;
      });
      item.append(button);
      list.append(item);
    });
  });

  if (partSelect) partSelect.onchange = () => {
    part = Number(partSelect.value);
    manualPlay = false;
    const movement = current();
    $('.movement-title', article).textContent = movement.title;
    $('.movement-steps', article).innerHTML = movement.steps.map((step) => `<li>${escape(step)}</li>`).join('');
    $('.cue span', article).textContent = movement.cue;
    $('.attribution', article).innerHTML = `${escape(movement.author)} · ${escape(movement.license)}<br><a href="creditos.html">Fuente y créditos ${externalIcon}</a>`;
    configureStage();
    if (visible) preload();
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= .2;
    if (visible) preload('high');
    refresh();
  }, { threshold: [0, .2] });
  const nearObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || !allowsPrefetch() || !current().photographic || img.hasAttribute('src')) return;
    preload('low');
    void img.decode().catch(() => {});
  }, { rootMargin: '0px 0px 380px 0px' });
  observer.observe(stage);
  nearObserver.observe(stage);
  const motionChange = () => { manualPlay = false; refresh(); };
  reduced.addEventListener('change', motionChange);
  document.addEventListener('visibilitychange', refresh);
  configureStage();
  return { refresh, destroy() {
    stopped = true;
    loadVersion++;
    clearTimeout(timer);
    if (video) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
    observer.disconnect();
    nearObserver.disconnect();
    reduced.removeEventListener('change', motionChange);
    document.removeEventListener('visibilitychange', refresh);
  } };
}

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[data-route]');
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault(); go(link.getAttribute('href'));
});
window.addEventListener('popstate', () => {
  // Un ancla al ejercicio cambia el fragmento, no la rutina o el día.
  if (catalog && location.search !== renderedQuery) render(true);
});
$('#routine-search').addEventListener('input', (event) => { search = event.target.value; renderCatalog(); });
document.querySelectorAll('[data-category]').forEach((button) => button.onclick = () => {
  category = button.dataset.category;
  document.querySelectorAll('[data-category]').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
  renderCatalog();
});
async function boot() {
  try {
    const data = await Promise.all(['data/routines.json', 'data/movements.json'].map(async (url) => {
      const response = await fetch(url); if (!response.ok) throw new Error(`HTTP ${response.status}`); return response.json();
    }));
    [catalog, library] = data;
    if (!Array.isArray(catalog.routines) || !library.mapping || !library.movements) throw new Error('Catálogo inválido');
    $('#loading').hidden = true; $('#catalog-view').hidden = false;
    render();
  } catch {
    $('#loading').hidden = true; $('#load-error').hidden = false;
  }
}
boot();
