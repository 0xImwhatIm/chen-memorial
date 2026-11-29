const byId = id => document.getElementById(id);
const reader = byId('tribute-reader');
const stage = reader.querySelector('.tribute-stage');
const projection = byId('tribute-screen');
const ruler = byId('tribute-ruler');
const page = byId('tribute-page');
const spoken = byId('tribute-spoken');
const full = byId('tribute-full');
const manuscript = byId('tribute-manuscript');
const controls = reader.querySelector('.tribute-playback');
const previous = byId('tribute-previous');
const toggle = byId('tribute-toggle');
const next = byId('tribute-next');
const mode = byId('tribute-mode');
const position = byId('tribute-position');

// The manuscript is the single text source. Word paragraphs and explicit breaks
// start fresh groups. Optional wrap marks follow the phrasing of the reading.
const phrases = [];
let group = 0;
for (const paragraph of manuscript.children) {
  for (const node of paragraph.childNodes) {
    if (node.nodeName === 'BR') group++;
    if (node.nodeType === Node.TEXT_NODE && node.textContent) {
      phrases.push({ text: node.textContent, paragraph, group });
    }
  }
  group++;
}

let lines = [];
let cursor = 0;
let pageStart = -1;
let playing = false;
let remaining = 0;
let deadline = 0;
let timer;
let measureFrame = 0;
let lastLayout = '';
let ownsFullscreen = false;
let opening = 0;

function stopTimer() {
  if (timer === undefined) return;
  clearTimeout(timer);
  timer = undefined;
  remaining = Math.max(0, deadline - performance.now());
}

function schedule() {
  if (!reader.open || !full.hidden || !playing || document.hidden || timer !== undefined) return;
  deadline = performance.now() + remaining;
  timer = setTimeout(() => {
    timer = undefined;
    goToLine(cursor + 1, true);
  }, remaining);
}

function updateControls() {
  previous.disabled = cursor === 0;
  next.disabled = cursor === lines.length - 1;
  toggle.textContent = next.disabled ? '從頭播放' : playing ? '暫停' : '繼續播放';
  position.textContent = (cursor + 1) + ' / ' + lines.length;
}

function paintLine(animate) {
  const line = lines[cursor];
  if (pageStart !== line.pageStart) {
    pageStart = line.pageStart;
    const sheet = lines.slice(pageStart, line.pageEnd).map(row => {
      const p = document.createElement('p');
      p.textContent = row.text;
      return p;
    });
    page.replaceChildren(...sheet);
  }
  Array.from(page.children).forEach((row, i) => {
    row.toggleAttribute('data-visible', pageStart + i <= cursor);
    row.classList.toggle('tribute-enter', animate && pageStart + i === cursor);
  });
  if (spoken.textContent !== line.text) spoken.textContent = line.text;
  updateControls();
}

function goToLine(index, autoplay, animate = true) {
  if (index < 0 || index >= lines.length) return;
  stopTimer();
  cursor = index;
  const line = lines[cursor];
  const following = lines[cursor + 1];
  playing = autoplay && Boolean(following);
  // Hold longer for more words and breathe at the manuscript's own line breaks.
  const printedLength = Array.from(line.text.trim()).length;
  remaining = Math.max(3800, 1450 + printedLength * 235);
  if (following && phrases[line.phrase].group !== phrases[following.phrase].group) remaining += 1050;
  paintLine(animate);
  schedule();
}

function measureLines(force = false) {
  if (!reader.open || !full.hidden) return;
  const style = getComputedStyle(ruler);
  const lineHeight = parseFloat(style.lineHeight);
  const rowHeight = lineHeight + parseFloat(style.fontSize) * .4;
  const capacity = Math.max(1, Math.min(3, Math.floor(stage.clientHeight / rowHeight)));
  const layout = [ruler.clientWidth, style.font, style.letterSpacing, capacity].join('/');
  if (!force && lastLayout === layout) return;
  lastLayout = layout;

  const anchor = lines[cursor];
  const wasPlaying = playing;
  const probes = phrases.map(phrase => {
    const probe = document.createElement('div');
    probe.textContent = phrase.text;
    return probe;
  });
  ruler.replaceChildren(...probes);
  const measured = [];
  const range = document.createRange();
  probes.forEach((probe, phrase) => {
    const node = probe.firstChild;
    let from = 0;
    let offset = 0;
    let rowTop;
    // Use the browser's actual CJK wrapping, including text size and punctuation.
    for (const char of node.data) {
      range.setStart(node, offset);
      range.setEnd(node, offset + char.length);
      const top = range.getBoundingClientRect().top;
      if (rowTop === undefined) rowTop = top;
      if (top - rowTop > lineHeight / 2) {
        measured.push({ text: node.data.slice(from, offset), phrase, from });
        from = offset;
        rowTop = top;
      }
      offset += char.length;
    }
    measured.push({ text: node.data.slice(from), phrase, from });
  });
  ruler.replaceChildren();

  // Each sheet shows up to three lines. Balance its rows without carrying words
  // from the next original paragraph or manual line break onto the same sheet.
  let first = 0;
  while (first < measured.length) {
    let end = first + 1;
    const section = phrases[measured[first].phrase].group;
    while (end < measured.length && phrases[measured[end].phrase].group === section) end++;
    while (first < end) {
      const count = end - first;
      const pageEnd = first + Math.ceil(count / Math.ceil(count / capacity));
      for (let i = first; i < pageEnd; i++) {
        measured[i].pageStart = first;
        measured[i].pageEnd = pageEnd;
      }
      first = pageEnd;
    }
  }
  lines = measured;
  // Keep the same words on screen after device rotation or font-size changes.
  const mapped = anchor ? lines.findIndex(row =>
    row.phrase === anchor.phrase && row.from <= anchor.from && anchor.from < row.from + row.text.length) : 0;
  pageStart = -1;
  goToLine(Math.max(0, mapped), wasPlaying, !anchor);
}

function queueMeasure() {
  if (!reader.open || !full.hidden || measureFrame) return;
  measureFrame = requestAnimationFrame(() => {
    measureFrame = 0;
    measureLines();
  });
}

function exitOwnFullscreen() {
  if (document.fullscreenElement === document.documentElement) {
    document.exitFullscreen().catch(() => {});
  }
}

byId('tribute-open').addEventListener('click', () => {
  if (reader.open) return;
  const session = ++opening;
  lines = [];
  cursor = 0;
  lastLayout = '';
  playing = true;
  full.hidden = true;
  projection.hidden = controls.hidden = false;
  mode.textContent = '閱讀全文';
  reader.showModal();
  measureLines(true);

  // requestFullscreen cannot target a dialog itself. The root contains both the
  // site's paper and its modal. The viewport-sized modal also works on iPhone.
  if (document.fullscreenEnabled && !document.fullscreenElement) {
    document.documentElement.requestFullscreen({ navigationUI: 'hide' }).then(() => {
      if (opening === session && reader.open) ownsFullscreen = true;
      else if (!reader.open) exitOwnFullscreen();
    }).catch(() => {});
  }
});

reader.addEventListener('close', () => {
  if (reader.open) return;
  opening++;
  stopTimer();
  playing = false;
  cancelAnimationFrame(measureFrame);
  measureFrame = 0;
  if (ownsFullscreen) exitOwnFullscreen();
  ownsFullscreen = false;
});
document.addEventListener('fullscreenchange', () => {
  if (ownsFullscreen && !document.fullscreenElement && reader.open) reader.close();
});
toggle.addEventListener('click', () => {
  if (cursor === lines.length - 1) { goToLine(0, true); return; }
  stopTimer();
  playing = !playing;
  updateControls();
  schedule();
});
previous.addEventListener('click', () => goToLine(cursor - 1, false, false));
next.addEventListener('click', () => goToLine(cursor + 1, false, false));

mode.addEventListener('click', () => {
  if (full.hidden) {
    stopTimer();
    playing = false;
    projection.hidden = controls.hidden = true;
    full.hidden = false;
    mode.textContent = '逐行播放';
    const paragraph = phrases[lines[cursor].phrase].paragraph;
    full.scrollTop += paragraph.getBoundingClientRect().top - full.getBoundingClientRect().top - 16;
    full.focus({ preventScroll: true });
  } else {
    full.hidden = true;
    projection.hidden = controls.hidden = false;
    mode.textContent = '閱讀全文';
    measureLines();
    goToLine(cursor, true, false);
    toggle.focus({ preventScroll: true });
  }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopTimer();
  else schedule();
});
new ResizeObserver(queueMeasure).observe(stage);
document.fonts?.addEventListener('loadingdone', () => measureLines(true));
