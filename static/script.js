const COLORS = {
  sadness:  '#6a8ee0',
  joy:      '#f3b83f',
  love:     '#ee6f98',
  anger:    '#e9553f',
  fear:     '#9a78e0',
  surprise: '#3fc8b4'
};
const EMOJI = { sadness:'😢', joy:'😄', love:'❤️', anger:'😠', fear:'😨', surprise:'😲' };
const EXAMPLES = [
  'I feel so happy and excited',
  'I miss her more every single day',
  'Why does he always ignore what I say',
  'I heard a noise downstairs and froze',
  'I never expected to win this',
  'You mean the world to me'
];

const $ = id => document.getElementById(id);
const text = $('text'), go = $('go'), count = $('count'), errBox = $('error');
const root = document.documentElement;
const history = [];
let slowTimer = null;

/* ---------- status ping ---------- */
(async function health() {
  try {
    const r = await fetch('/health');
    const d = await r.json();
    $('dot').style.background = d.model_loaded ? '#5fd39a' : '#e6b450';
    $('status').textContent = d.model_loaded ? 'Model ready' : 'Model loading…';
    if (!d.model_loaded) setTimeout(health, 3000);
  } catch {
    $('dot').style.background = '#e9553f';
    $('status').textContent = 'Server unreachable';
  }
})();

/* ---------- input ---------- */
EXAMPLES.forEach(t => {
  const b = document.createElement('button');
  b.className = 'chip px-3.5 py-1.5 text-sm';
  b.textContent = t;
  b.onclick = () => { text.value = t; sync(); analyze(); };
  $('examples').appendChild(b);
});

function sync() {
  count.textContent = `${text.value.length} / 2000`;
  go.disabled = !text.value.trim();
  text.style.height = 'auto';
  text.style.height = Math.min(text.scrollHeight, 280) + 'px';
}
text.addEventListener('input', sync);
text.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') analyze(); });
go.addEventListener('click', analyze);

/* ---------- parallax on the aura ---------- */
addEventListener('pointermove', e => {
  const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
  document.querySelectorAll('.blob').forEach(b => {
    const d = +b.dataset.depth;
    b.style.translate = `${x * d}px ${y * d}px`;
  });
});

/* ---------- analyze ---------- */
async function analyze() {
  const value = text.value.trim();
  if (!value || go.classList.contains('loading')) return;

  errBox.classList.add('hidden');
  go.classList.add('loading'); go.disabled = true;
  document.body.classList.add('thinking');
  slowTimer = setTimeout(() => {
    showError('Still working. The server may be waking up, so the first request can take a minute.');
  }, 5000);

  try {
    const res = await fetch('/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: value })
    });
    if (!res.ok) {
      let msg = 'Something went wrong. Try again.';
      try { const j = await res.json(); if (typeof j.detail === 'string') msg = j.detail; } catch {}
      throw new Error(msg);
    }
    const data = await res.json();
    errBox.classList.add('hidden');
    render(data);
  } catch (e) {
    showError(e.message === 'Failed to fetch' ? 'Can’t reach the server. Check your connection and try again.' : e.message);
  } finally {
    clearTimeout(slowTimer);
    go.classList.remove('loading'); go.disabled = !text.value.trim();
    document.body.classList.remove('thinking');
  }
}

function showError(msg) { errBox.textContent = msg; errBox.classList.remove('hidden'); }

/* ---------- render ---------- */
function render(d) {
  const emo = d.predicted_emotion;
  root.style.setProperty('--c', COLORS[emo]);

  const res = $('result');
  res.classList.add('show');

  // restart pop / rise animations
  const em = $('emoji'), wd = $('word');
  em.textContent = EMOJI[emo];
  [em, wd].forEach(el => { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; });
  wd.textContent = emo;

  countUp($('conf'), d.confidence * 100);

  // bars, sorted high to low
  const probs = Object.entries(d.all_probabilites).sort((a, b) => b[1] - a[1]);
  const wrap = $('bars');
  wrap.innerHTML = '';
  probs.forEach(([name, p], i) => {
    const row = document.createElement('div');
    row.className = 'row' + (name === emo ? '' : ' dim');
    row.innerHTML = `
      <div class="mb-1.5 flex items-center justify-between text-[15px]">
        <span class="flex items-center gap-2 capitalize"><span>${EMOJI[name]}</span>${name}</span>
        <span class="tabular-nums" style="color:var(--muted)">${(p * 100).toFixed(1)}%</span>
      </div>
      <div class="bar-track"><div class="bar-fill" style="background:${COLORS[name]}"></div></div>`;
    wrap.appendChild(row);
    const fill = row.querySelector('.bar-fill');
    setTimeout(() => { fill.style.width = Math.max(p * 100, 1.5) + '%'; }, 120 + i * 90);
  });

  addHistory(d.text, emo);
  setTimeout(() => res.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
}

function countUp(el, to) {
  const t0 = performance.now(), dur = 900;
  (function tick(t) {
    const k = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - k, 3);
    el.textContent = (to * e).toFixed(1) + '%';
    if (k < 1) requestAnimationFrame(tick);
  })(t0);
}

function addHistory(t, emo) {
  history.unshift({ t, emo });
  if (history.length > 5) history.pop();
  $('historyWrap').classList.remove('hidden');
  const box = $('history');
  box.innerHTML = '';
  history.forEach(h => {
    const b = document.createElement('button');
    b.className = 'hist flex w-full items-center gap-3 px-3 py-2 text-left text-[15px]';
    b.style.borderLeftColor = COLORS[h.emo];
    b.innerHTML = `<span>${EMOJI[h.emo]}</span><span class="truncate flex-1" style="color:var(--paper)"></span><span class="capitalize text-sm" style="color:var(--muted)">${h.emo}</span>`;
    b.children[1].textContent = h.t;
    b.onclick = () => { text.value = h.t; sync(); analyze(); };
    box.appendChild(b);
  });
}

sync();
