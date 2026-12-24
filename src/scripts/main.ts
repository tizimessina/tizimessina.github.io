// Takes the Argos stack apart on scroll and keeps the price the
// visitor sets in step across the rules, data and server sheets.
const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
const $$ = <T extends HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x: number) => x * x * (3 - 2 * x);

/* ---------- price ---------- */
const locale = document.body.dataset.locale ?? 'es-AR';
const money = (n: number) => `${locale === 'en' ? 'ARS' : '$'}\u00a0${Math.round(Math.abs(n)).toLocaleString(locale)}`;
const signed = (n: number) => (n < 0 ? `−${money(n)}` : money(n));
const COST = 52000;
const SHIPPING = 6500;
const split = (p: number) => {
  const parts = [COST, p - p / 1.21, p * 0.14, SHIPPING, p * 0.03, p * 0.04];
  return { parts, rest: p - parts.reduce((a, b) => a + b, 0) };
};
const range = $<HTMLInputElement>('[data-range]');
const history = [98500, 96000, 92500];

function price() {
  const p = Number(range.value);
  const { parts, rest } = split(p);
  const lose = rest < 0;
  $('[data-price]').textContent = money(p);
  range.style.setProperty('--at', `${((p - 80000) / 50000) * 100}%`);
  const whole = Math.max(p, p - rest);
  parts.forEach((x, i) => {
    $(`[data-seg="${i}"]`).style.flexGrow = String(x / whole);
    $(`[data-part="${i}"]`).textContent = money(x);
  });
  $('[data-seg="6"]').style.flexGrow = String(Math.max(0, rest) / whole);
  const word = $('[data-word]');
  word.textContent = (lose ? word.dataset.lose : word.dataset.left) ?? '';
  $('[data-result]').textContent = money(rest);
  range.setAttribute('aria-valuetext', `${money(p)}. ${word.textContent} ${money(rest)}`);
  $('[data-split]').style.setProperty('--sale', `${(p / whole) * 100}%`);
  $('.calc').classList.toggle('lose', lose);
  [...history, p].forEach((x, i) => {
    const r = split(x).rest;
    $(`[data-rowprice="${i}"]`).textContent = money(x);
    const cell = $(`[data-rowresult="${i}"]`);
    cell.textContent = signed(r);
    cell.classList.toggle('neg', r < 0);
  });
  const alert = $('[data-alert]');
  alert.textContent = ((lose ? alert.dataset.bad : alert.dataset.ok) ?? '').replace('{x}', money(rest));
}
range.addEventListener('input', price);
price();

/* ---------- exploded view ---------- */
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const narrow = matchMedia('(max-width: 60rem)');
const stage = $('[data-stage]');
const sheets = $$('[data-sheet]');
const pins = $$('[data-pin]');
const labels = $$('[data-labels] li');
const steps = $$('[data-step]');
let now = 0;
let opened = calm.matches ? 1 : 0;
let born = 0;
let tiltX = 0;
let tiltY = 0;
let aimX = 0;
let aimY = 0;
let raf = 0;

// Where the reader is, in steps: 0 is the opening, 1 to 4 are the sheets.
function target() {
  // On phones the copy scrolls under the sheets, so its heading is what counts.
  const small = narrow.matches;
  const mid = small ? stage.offsetHeight + 68 + innerHeight * 0.035 : innerHeight * 0.5;
  const c = steps.map((s) => {
    if (small) return s.firstElementChild!.getBoundingClientRect().top;
    const r = s.getBoundingClientRect();
    return r.top + r.height / 2;
  });
  if (scrollY < 4 || c[0] >= mid) return 0;
  for (let i = 0; i < c.length - 1; i++) {
    if (c[i + 1] >= mid) {
      const f = (mid - c[i]) / (c[i + 1] - c[i]);
      return calm.matches ? i + Math.round(f) : i + ease(clamp((f - 0.22) / 0.56));
    }
  }
  return c.length - 1;
}

function draw() {
  const w = sheets[0].offsetWidth;
  const h = stage.clientHeight;
  const small = narrow.matches;
  const busy = clamp(now);
  // On phones and tablets the pile has to stay inside its own strip, above the copy.
  const tall = sheets[0].offsetHeight;
  const reach = 0.27 * (w * 0.56 + tall * 0.83) + 1.3 * w * 0.255;
  const fit = small ? Math.min(0.8, (h / 2 - (w > 480 && h > 400 ? 44 : 24)) / reach) : 0.75;
  // No room under the facing sheet on phones and tablets: the rest of the pile shows only between steps.
  const rest = small && now > 0.5 ? clamp(Math.abs(now - Math.round(now)) * 5) : 1;
  sheets.forEach((el, i) => {
    const d = now - (i + 1);
    const out = clamp(d);
    const front = i === 3 ? clamp(1 + d) : d > 0 ? 1 : clamp(1 + d);
    const f = ease(front);
    const order = i - Math.max(0, now - 1);
    const gap = w * 0.255 * opened;
    const z = (1.5 - i) * gap * (1 - f) + f * w * 0.12;
    const scale = small ? fit * (1 - (1 - f) * busy * 0.3) * (1 - f) + f * 0.96 : 0.75 - (1 - f) * busy * 0.14 + f * 0.2;
    const y = (1 - f) * busy * h * (small ? 0.1 : 0.2) - f * h * (small ? 0 : 0.05 * (1 - i / 3)) - out * h * 1.15 - (1 - f) * busy * order * h * 0.01;
    const x = (1 - f) * (small ? 0 : w * 0.07);
    const rx = (58 + tiltY * 4) * (1 - f) + f * tiltY * 2 + out * 48;
    const rz = (-34 + tiltX * 5) * (1 - f);
    const ry = f * tiltX * 3;
    el.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px) perspective(${small ? 1500 : 2600}px) scale(${scale}) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) translateZ(${z}px)`;
    el.style.opacity = String((1 - clamp((out - 0.72) / 0.24)) * Math.max(rest, clamp(f * 2)));
    el.style.visibility = out > 0.97 ? 'hidden' : '';
    // Tilted sheets stay readable to assistive tech; only the pointer is kept off them.
    el.style.pointerEvents = Math.abs(d) > 0.3 ? 'none' : '';
  });
  const box = stage.getBoundingClientRect();
  const fade = 1 - clamp(now * 5);
  pins.forEach((p, i) => {
    const r = p.getBoundingClientRect();
    labels[i].style.transform = `translate(${r.left - box.left}px,${r.top - box.top}px)`;
    labels[i].style.opacity = String(fade * clamp((opened - 0.6) / 0.4));
    labels[i].inert = fade < 0.5;
  });
}

function tick(time: number) {
  if (!born) born = time;
  const goal = target();
  now += (goal - now) * (calm.matches ? 1 : 0.16);
  if (Math.abs(goal - now) < 0.0006) now = goal;
  if (opened < 1) opened = Math.min(1, 1 - Math.pow(1 - clamp((time - born) / 1300), 4));
  tiltX += (aimX - tiltX) * 0.08;
  tiltY += (aimY - tiltY) * 0.08;
  draw();
  const still = now === goal && opened === 1 && Math.abs(aimX - tiltX) + Math.abs(aimY - tiltY) < 0.002;
  raf = still ? 0 : requestAnimationFrame(tick);
}
const wake = () => {
  if (!raf) raf = requestAnimationFrame(tick);
};
addEventListener('scroll', wake, { passive: true });
addEventListener('resize', wake);
document.fonts?.ready.then(wake);
if (matchMedia('(hover: hover)').matches && !calm.matches) {
  stage.addEventListener('pointermove', (e) => {
    aimX = (e.clientX / innerWidth) * 2 - 1;
    aimY = (e.clientY / innerHeight) * 2 - 1;
    wake();
  });
  stage.addEventListener('pointerleave', () => {
    aimX = aimY = 0;
    wake();
  });
}
now = target();
wake();

// Tabbing to the slider brings its sheet to the front.
range.addEventListener('focus', () => {
  if (Math.abs(now - 2) > 0.3) $('#reglas').scrollIntoView();
});

/* ---------- AeroEB and AgroApp piles ---------- */
$$('.unit').forEach((unit) => {
  const picks = [...unit.querySelectorAll<HTMLElement>('[data-pick]')];
  const leaves = [...unit.querySelectorAll<HTMLElement>('.leaf')];
  const pile = unit.querySelector<HTMLElement>('.pile')!;
  const show = (n: number) => {
    picks.forEach((x, i) => x.setAttribute('aria-pressed', String(i === n)));
    leaves.forEach((s, i) => (s.dataset.pos = String((i - n + leaves.length) % leaves.length)));
  };
  picks.forEach((b, n) => b.addEventListener('click', () => show(n)));
  leaves.forEach((s, n) => s.addEventListener('click', () => show(n)));
  if (calm.matches) return;
  // Closed pile until it is on screen, then the first sheet lifts to face the reader.
  pile.classList.add('shut');
  const seen = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      pile.classList.remove('shut');
      seen.disconnect();
    },
    { threshold: 0.45 },
  );
  seen.observe(pile);
});

/* ---------- contact form ---------- */
const form = $<HTMLFormElement>('[data-form]');
const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement;
const subject = $<HTMLInputElement>('[data-subject]');
const status = $('[data-status]');
const instead = $('[data-instead]');
const send = $<HTMLButtonElement>('[data-send]');
const sendText = send.textContent;
const why = (v: string) => {
  $<HTMLInputElement>(`#why-${v}`).checked = true;
  subject.value = subject.dataset[v] ?? '';
};
$$('[data-why]').forEach((a) => a.addEventListener('click', () => why(a.dataset.why!)));
const reason = () => ($<HTMLInputElement>('#why-biz').checked ? 'biz' : 'job');
form.addEventListener('change', () => why(reason()));
why(reason());

const say = (text: string, bad = false) => {
  status.textContent = text;
  status.classList.toggle('bad', bad);
  instead.hidden = !bad;
};
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (send.getAttribute('aria-disabled') === 'true') return;
  send.setAttribute('aria-disabled', 'true');
  send.textContent = form.dataset.sending!;
  say('');
  try {
    const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error('rejected');
    const to = field('email').value;
    const chosen = reason();
    form.reset();
    why(chosen);
    say(form.dataset.ok!.replace('{mail}', to));
  } catch {
    say(form.dataset.fail!, true);
  }
  send.removeAttribute('aria-disabled');
  send.textContent = sendText;
});
