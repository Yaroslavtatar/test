import { gsap } from 'gsap';
import { ROLES_DEPT_DEF } from './roles-ss14-data.js';
import { SERVER_RULES, SERVER_RULES_INTRO } from './server-rules-data.js';

const COUNT_API = 'https://countapi.mileshilliard.com/api/v1';
const COUNT_KEYS = {
  visits: 'gladstain-vice-station-visits-v1',
  clicks: 'gladstain-vice-station-clicks-v1',
};
const LOCAL_STATS_KEY = 'vice-station-stats-local-v1';

async function fetchCountApi(path) {
  const url = `${COUNT_API}${path}`;
  const r = await fetch(url, { cache: 'no-store' });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error(j.error || String(r.status));
  return j;
}

function readLocalStats() {
  try {
    const raw = localStorage.getItem(LOCAL_STATS_KEY);
    const o = raw ? JSON.parse(raw) : null;
    const v = Number(o?.v);
    const c = Number(o?.c);
    return {
      v: Number.isFinite(v) ? v : 0,
      c: Number.isFinite(c) ? c : 0,
    };
  } catch {
    return { v: 0, c: 0 };
  }
}

function writeLocalStats(s) {
  localStorage.setItem(LOCAL_STATS_KEY, JSON.stringify(s));
}

function initServerRules() {
  const section = document.getElementById('server-rules');
  const indexView = document.getElementById('server-rules-index');
  const detailView = document.getElementById('server-rules-detail');
  const toc = document.getElementById('server-rules-toc');
  const introEl = document.getElementById('server-rules-intro');
  const titleEl = document.getElementById('server-rules-detail-title');
  const leadEl = document.getElementById('server-rules-detail-lead');
  const bodyEl = document.getElementById('server-rules-detail-body');
  const backBtn = document.getElementById('server-rules-back');
  const topBtn = document.getElementById('server-rules-top');
  if (!section || !indexView || !detailView || !toc || !introEl || !titleEl || !leadEl || !bodyEl || !backBtn || !topBtn) {
    return;
  }

  introEl.textContent = SERVER_RULES_INTRO;

  const frag = document.createDocumentFragment();
  SERVER_RULES.forEach((r) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'server-rules__toc-link';
    btn.dataset.ruleId = r.id;
    const chev = document.createElement('span');
    chev.className = 'server-rules__toc-chev';
    chev.setAttribute('aria-hidden', 'true');
    chev.textContent = '>';
    btn.appendChild(chev);
    btn.appendChild(document.createTextNode(` ${r.toc}`));
    li.appendChild(btn);
    frag.appendChild(li);
  });
  toc.appendChild(frag);

  function showIndex() {
    indexView.hidden = false;
    detailView.hidden = true;
    if (location.hash.startsWith('#server-rules--')) {
      history.replaceState(null, '', '#server-rules');
    }
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function showRule(id) {
    const rule = SERVER_RULES.find((x) => x.id === id);
    if (!rule) return;
    titleEl.textContent = rule.title;
    if (rule.intro) {
      leadEl.hidden = false;
      const p = document.createElement('p');
      p.className = 'rules-detail-lead';
      const em = document.createElement('em');
      em.textContent = rule.intro;
      p.appendChild(em);
      leadEl.replaceChildren(p);
    } else {
      leadEl.hidden = true;
      leadEl.textContent = '';
    }
    bodyEl.innerHTML = rule.body;
    indexView.hidden = true;
    detailView.hidden = false;
    history.replaceState(null, '', `#server-rules--${id}`);
    detailView.scrollIntoView({ behavior: 'smooth', block: 'start' });
    backBtn.focus();
  }

  toc.addEventListener('click', (e) => {
    const btn = e.target.closest('.server-rules__toc-link');
    if (!btn) return;
    const id = btn.dataset.ruleId;
    if (id) showRule(id);
  });

  backBtn.addEventListener('click', () => showIndex());
  topBtn.addEventListener('click', () => showIndex());

  const m = location.hash.match(/^#server-rules--([1-6])$/);
  if (m) showRule(m[1]);

  window.addEventListener('hashchange', () => {
    const mm = location.hash.match(/^#server-rules--([1-6])$/);
    if (mm) showRule(mm[1]);
    else if (location.hash === '#server-rules') showIndex();
  });
}

function initCornerMem() {
  const img = document.querySelector('.corner-mem');
  if (!img) return;
  const check = () => {
    const { naturalWidth: w, naturalHeight: h } = img;
    if (!w || !h) return;
    if (w * h <= 4) img.classList.add('corner-mem--hidden');
  };
  if (img.complete) check();
  else img.addEventListener('load', check, { once: true });
}

function initStatsMonitor() {
  const visitsEl = document.getElementById('stat-visits');
  const clicksEl = document.getElementById('stat-clicks');
  const hintEl = document.getElementById('stat-hint');
  if (!visitsEl || !clicksEl) return;

  let remoteOk = true;

  async function showClicksFromRemote() {
    try {
      const j = await fetchCountApi(`/get/${COUNT_KEYS.clicks}`);
      clicksEl.textContent = String(j.value ?? '0');
    } catch {
      /* ignore */
    }
  }

  (async () => {
    if (hintEl) hintEl.textContent = 'Загрузка…';
    try {
      const vj = await fetchCountApi(`/hit/${COUNT_KEYS.visits}`);
      visitsEl.textContent = String(vj.value ?? '—');

      try {
        await fetchCountApi(`/get/${COUNT_KEYS.clicks}`);
      } catch {
        await fetchCountApi(`/set/${COUNT_KEYS.clicks}?value=0`);
      }
      const cj = await fetchCountApi(`/get/${COUNT_KEYS.clicks}`);
      clicksEl.textContent = String(cj.value ?? '0');
      if (hintEl) hintEl.textContent = 'Общий счёт (все заходы и клики)';
    } catch {
      remoteOk = false;
      const s = readLocalStats();
      s.v += 1;
      writeLocalStats(s);
      visitsEl.textContent = String(s.v);
      clicksEl.textContent = String(s.c);
      if (hintEl) hintEl.textContent = 'Нет сети / API — только этот браузер';
    }
  })();

  document.addEventListener(
    'click',
    (e) => {
      if (e.button !== 0) return;
      if (!remoteOk) {
        const s = readLocalStats();
        s.c += 1;
        writeLocalStats(s);
        clicksEl.textContent = String(s.c);
        return;
      }
      fetchCountApi(`/hit/${COUNT_KEYS.clicks}`)
        .then((j) => {
          clicksEl.textContent = String(j.value ?? clicksEl.textContent);
        })
        .catch(() => {});
    },
    true,
  );

  setInterval(() => {
    if (remoteOk) showClicksFromRemote();
  }, 45000);
}

const preloader = document.getElementById('preloader');
const app = document.getElementById('app');
const modal = document.getElementById('wiki-modal');
const modalPanel = modal?.querySelector('.modal__panel');
const modalBackdrop = modal?.querySelector('.modal__backdrop');

const wikiTriggers = document.querySelectorAll('.wiki-link[data-wiki], button.wiki-link, a.wiki-link');

const BOOT_LOG_HALF = [
  '> ui: синхронизация…',
  '> графика: загрузка…',
  '> готово.',
  '> ядро: инициализация…',
  '> сеть: handshake…',
  '> модули: проверка…',
  '> assets: чтение…',
  '> шейдеры: компиляция…',
  '> буфер: выделение…',
  '> станция: sync…',
  '> контент: индексация…',
  '> кэш: flush…',
  '> память: defrag…',
  '> ввод: калибровка…',
  '> рендер: viewport…',
  '> звук: init…',
  '> таймер: tick…',
  '> состояние: recover…',
  '> ui: перерасчёт…',
  '> ok',
];

function fillPreloaderBootStream(streamEl) {
  if (!streamEl) return;
  streamEl.textContent = '';
  const lines = [...BOOT_LOG_HALF, ...BOOT_LOG_HALF];
  const frag = document.createDocumentFragment();
  lines.forEach((text) => {
    const p = document.createElement('p');
    p.className = 'preloader__boot-line';
    p.textContent = text;
    frag.appendChild(p);
  });
  streamEl.appendChild(frag);
}

function initPreloader() {
  if (!preloader || !app) return;

  document.body.classList.add('is-loading');

  const LOAD_DUR = 3.75;
  const SCROLL_LOOP = 0.22;

  const matrix = preloader.querySelector('.preloader__matrix');
  const linesH = preloader.querySelectorAll('.preloader__line--h');
  const linesV = preloader.querySelectorAll('.preloader__line--v');
  const linesDiag = preloader.querySelectorAll('.preloader__line--diag');
  const corners = preloader.querySelectorAll('.preloader__corner');
  const ticks = preloader.querySelectorAll('.preloader__tick');
  const frame = preloader.querySelector('.preloader__frame:not(.preloader__frame--inner)');
  const frameInner = preloader.querySelector('.preloader__frame--inner');
  const bg = preloader.querySelector('.preloader__bg');
  const logoWrap = preloader.querySelector('.preloader__logo-wrap');
  const logo = preloader.querySelector('.preloader__logo');
  const sub = preloader.querySelector('.preloader__sub');
  const flash = preloader.querySelector('.preloader__flash');
  const scan = preloader.querySelector('.preloader__scan');
  const barFill = preloader.querySelector('.preloader__bar-fill');
  const stream = preloader.querySelector('#preloader-boot-stream');
  const pctEl = preloader.querySelector('#preloader-pct');

  fillPreloaderBootStream(stream);
  if (stream) stream.offsetHeight;

  let scrollTween;
  const killScroll = () => {
    scrollTween?.kill();
    scrollTween = undefined;
    if (stream) gsap.set(stream, { clearProps: 'transform' });
  };

  const hOrigins = ['left center', 'center center', 'right center', 'left center', 'center center', 'right center', 'center center'];
  linesH.forEach((el, i) => {
    gsap.set(el, { scaleX: 0, transformOrigin: hOrigins[i] || 'center center' });
  });
  linesV.forEach((el) => {
    gsap.set(el, { scaleY: 0, transformOrigin: 'top center' });
  });
  linesDiag.forEach((el, i) => {
    gsap.set(el, {
      scaleY: 0,
      rotation: i === 0 ? -38 : 38,
      transformOrigin: 'center center',
    });
  });

  gsap.set(app, { opacity: 0, visibility: 'hidden' });
  gsap.set(bg, { opacity: 0 });
  gsap.set(matrix, { opacity: 0 });
  gsap.set(corners, { opacity: 0, scale: 0.88 });
  gsap.set(ticks, { opacity: 0, scale: 0.6 });
  gsap.set(frame, { opacity: 0 });
  if (frameInner) gsap.set(frameInner, { opacity: 0 });
  gsap.set(logoWrap, { opacity: 0 });
  gsap.set(logo, {
    opacity: 0,
    y: 6,
    clipPath: 'inset(0 100% 0 0)',
    WebkitClipPath: 'inset(0 100% 0 0)',
  });
  gsap.set(sub, { opacity: 0, y: 6 });
  gsap.set(flash, { opacity: 0, scaleX: 0.2 });
  gsap.set(scan, { top: '-6%', opacity: 0 });
  gsap.set(barFill, { scaleX: 0, transformOrigin: 'left center' });
  if (pctEl) pctEl.textContent = '0%';

  const prog = { n: 0 };

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    onComplete: () => {
      killScroll();
      document.body.classList.remove('is-loading');
      preloader.setAttribute('aria-hidden', 'true');
      preloader.style.pointerEvents = 'none';
    },
  });

  tl.to(bg, { opacity: 1, duration: 0.22, ease: 'none' })
    .to(matrix, { opacity: 0.14, duration: 0.45, ease: 'power2.out' }, '<0.06')
    .to(frame, { opacity: 1, duration: 0.16 }, '-=0.2');
  if (frameInner) {
    tl.to(frameInner, { opacity: 1, duration: 0.2, ease: 'power2.out' }, '<0.04');
  }
  tl.to(
      linesH,
      {
        scaleX: 1,
        duration: 0.78,
        stagger: 0.14,
        ease: 'power4.inOut',
      },
      '-=0.25',
    )
    .to(
      linesV,
      {
        scaleY: 1,
        duration: 0.88,
        stagger: { each: 0.07, from: 'start' },
        ease: 'power4.inOut',
      },
      '<0.12',
    )
    .to(
      linesDiag,
      {
        scaleY: 1,
        duration: 0.72,
        stagger: 0.12,
        ease: 'power3.inOut',
      },
      '<0.18',
    )
    .add('loadStart')
    .call(() => {
      if (!stream) return;
      const loopH = stream.scrollHeight / 2;
      if (loopH < 8) return;
      gsap.set(stream, { y: 0 });
      scrollTween = gsap.fromTo(
        stream,
        { y: 0 },
        { y: -loopH, duration: SCROLL_LOOP, ease: 'none', repeat: -1 },
      );
    }, null, 'loadStart')
    .to(
      barFill,
      {
        scaleX: 1,
        duration: LOAD_DUR,
        ease: 'power1.inOut',
      },
      'loadStart',
    )
    .to(
      prog,
      {
        n: 100,
        duration: LOAD_DUR,
        ease: 'power1.inOut',
        onUpdate: () => {
          if (pctEl) pctEl.textContent = `${Math.round(prog.n)}%`;
        },
        onComplete: () => {
          if (pctEl) pctEl.textContent = '100%';
        },
      },
      'loadStart',
    )
    .to(scan, { opacity: 0.95, duration: 0.1, ease: 'none' }, 'loadStart+=0.55')
    .to(
      scan,
      {
        top: '106%',
        duration: 0.95,
        ease: 'none',
      },
      '<',
    )
    .to(scan, { opacity: 0, duration: 0.14, ease: 'power2.in' }, '-=0.12')
    .to(
      corners,
      {
        opacity: 1,
        scale: 1,
        duration: 0.42,
        stagger: 0.05,
        ease: 'power4.out',
      },
      'loadStart+=0.28',
    )
    .to(
      ticks,
      {
        opacity: 1,
        scale: 1,
        duration: 0.32,
        stagger: { each: 0.04, from: 'center' },
        ease: 'power3.out',
      },
      'loadStart+=0.34',
    )
    .call(killScroll, null, `loadStart+=${LOAD_DUR}`)
    .to(logoWrap, { opacity: 1, duration: 0.12 }, `loadStart+=${LOAD_DUR + 0.02}`)
    .to(
      logo,
      {
        opacity: 1,
        y: 0,
        clipPath: 'inset(0 0% 0 0)',
        WebkitClipPath: 'inset(0 0% 0 0)',
        duration: 0.58,
        ease: 'power4.out',
      },
      '<0.06',
    )
    .to(
      flash,
      {
        opacity: 1,
        scaleX: 1,
        duration: 0.14,
        ease: 'power3.out',
      },
      '-=0.32',
    )
    .to(flash, { opacity: 0, scaleX: 0.05, duration: 0.22, ease: 'power3.in' }, '<0.05')
    .to(sub, { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out' }, '-=0.38')
    .to({}, { duration: 0.55 })
    .to(
      [...linesH, ...linesV, ...linesDiag],
      {
        opacity: 0.35,
        duration: 0.07,
        yoyo: true,
        repeat: 1,
        ease: 'none',
      },
      '+=0.08',
    )
    .to(
      preloader,
      {
        opacity: 0,
        duration: 0.52,
        ease: 'power2.inOut',
      },
      '+=0.14',
    )
    .to(
      app,
      {
        opacity: 1,
        visibility: 'visible',
        duration: 0.48,
        ease: 'power2.out',
        onStart: () => {
          app.classList.add('is-ready');
        },
      },
      '-=0.32',
    )
    .set(preloader, { display: 'none' });
}

function openWikiModal() {
  if (!modal || !modalPanel || !modalBackdrop) return;
  modal.hidden = false;
  gsap.set(modal, { display: 'grid' });
  gsap.fromTo(
    modalBackdrop,
    { opacity: 0 },
    { opacity: 1, duration: 0.25, ease: 'power2.out' },
  );
  gsap.fromTo(
    modalPanel,
    { scale: 0.88, opacity: 0, y: 12 },
    { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: 'back.out(1.5)' },
  );
}

function closeWikiModal() {
  if (!modal || !modalPanel || !modalBackdrop) return;
  const tl = gsap.timeline({
    onComplete: () => {
      modal.hidden = true;
      gsap.set(modal, { clearProps: 'display' });
    },
  });
  tl.to(modalPanel, {
    scale: 0.9,
    opacity: 0,
    y: 16,
    duration: 0.28,
    ease: 'power2.in',
  }).to(
    modalBackdrop,
    {
      opacity: 0,
      duration: 0.22,
      ease: 'power2.in',
    },
    '<',
  );
}

function initWikiModal() {
  wikiTriggers.forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openWikiModal();
    });
  });

  modal?.querySelectorAll('[data-modal-close]').forEach((btn) => {
    btn.addEventListener('click', () => closeWikiModal());
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) {
      closeWikiModal();
    }
  });
}

/** Дополнительное свечение плиток через GSAP (дублирует/усиливает CSS-ховер) */
function initTileHoverGlow() {
  const tiles = document.querySelectorAll('.tile:not(.tile--locked)');
  tiles.forEach((tile) => {
    const glow = tile.querySelector('.tile__glow');
    if (!glow) return;

    tile.addEventListener('mouseenter', () => {
      gsap.to(tile, {
        filter: 'brightness(1.12)',
        boxShadow:
          '0 0 28px rgba(46, 242, 255, 0.35), 0 0 48px rgba(255, 46, 203, 0.22), 0 12px 40px rgba(0, 0, 0, 0.45)',
        duration: 0.28,
        ease: 'power2.out',
      });
      gsap.to(glow, { opacity: 0.95, duration: 0.28, ease: 'power2.out' });
    });
    tile.addEventListener('mouseleave', () => {
      gsap.to(tile, {
        filter: 'brightness(1)',
        boxShadow: '0 4px 24px rgba(0, 0, 0, 0.35)',
        duration: 0.35,
        ease: 'power2.out',
        clearProps: 'filter,boxShadow',
      });
      gsap.to(glow, { opacity: 0.5, duration: 0.35, ease: 'power2.out' });
    });
    tile.addEventListener('focusin', () => {
      gsap.to(tile, { filter: 'brightness(1.1)', duration: 0.2 });
    });
    tile.addEventListener('focusout', () => {
      gsap.to(tile, { filter: 'brightness(1)', duration: 0.2, clearProps: 'filter' });
    });
  });
}

/**
 * Роли: PNG из `public/export/`. Имя файла (без .png и суффикса -South и т.п.)
 * сопоставляется с названием роли; поле `img` в данных — явное имя файла.
 * Резерв: `pool-*.png` по кругу. Синхронизация: npm run sync-roles (из `Exports`).
 */
const EXPORT_PNG = import.meta.glob('./public/export/**/*.png', {
  eager: true,
  import: 'default',
  query: '?url',
});

function exportBasenameFromKey(key) {
  const norm = key.replace(/\\/g, '/');
  const m = norm.match(/\/([^/]+\.png)$/i);
  return m ? m[1] : '';
}

function normRoleLabel(s) {
  return s
    .replace(/[«»„""]/g, ' ')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
    .replace(/ё/g, 'е');
}

function stemFromExportName(filename) {
  return filename
    .replace(/\.png$/i, '')
    .replace(/-(south|north|east|west|full)$/i, '');
}

const POOL_URLS = Object.keys(EXPORT_PNG)
  .filter((k) => /^pool-\d+\.png$/i.test(exportBasenameFromKey(k)))
  .sort((a, b) => {
    const ma = exportBasenameFromKey(a).match(/^pool-(\d+)\.png$/i);
    const mb = exportBasenameFromKey(b).match(/^pool-(\d+)\.png$/i);
    return (ma ? parseInt(ma[1], 10) : 0) - (mb ? parseInt(mb[1], 10) : 0);
  })
  .map((k) => EXPORT_PNG[k]);
const POOL_N = Math.max(1, POOL_URLS.length);

/** Ключ: нормализованная подпись роли / стем файла → URL первого совпадения */
const ROLE_IMG_BY_LABEL = new Map();
for (const key of Object.keys(EXPORT_PNG)) {
  const base = exportBasenameFromKey(key);
  if (!base || /^pool-\d+\.png$/i.test(base)) continue;
  const labelKey = normRoleLabel(stemFromExportName(base));
  if (!labelKey || ROLE_IMG_BY_LABEL.has(labelKey)) continue;
  ROLE_IMG_BY_LABEL.set(labelKey, EXPORT_PNG[key]);
}

let poolCursor = 0;
function nextPoolSrc() {
  const u = POOL_URLS[poolCursor % POOL_N];
  poolCursor += 1;
  return u;
}

function resolveRoleSrc(roleDef) {
  if (roleDef.img) {
    const stem = stemFromExportName(roleDef.img.replace(/^.*[/\\]/, ''));
    const hit = ROLE_IMG_BY_LABEL.get(normRoleLabel(stem));
    if (hit) return hit;
  }
  const fromTitle = ROLE_IMG_BY_LABEL.get(normRoleLabel(roleDef.title));
  if (fromTitle) return fromTitle;
  return nextPoolSrc();
}

const ROLES_DEPARTMENTS = ROLES_DEPT_DEF.map((def) => ({
  label: def.label,
  iconLabel: def.iconLabel,
  roles: def.roles.map((r) => ({
    title: r.title,
    desc: r.desc,
    req: r.req,
    src: resolveRoleSrc(r),
  })),
}));

function initRolesCarousel() {
  const iconsWrap = document.getElementById('roles-icons');
  const spritesWrap = document.getElementById('roles-sprites');
  const labelEl = document.getElementById('roles-dept-label');
  if (!iconsWrap || !spritesWrap || !labelEl) return;

  let current = 0;

  function buildRoleThumb(role) {
    const thumb = document.createElement('div');
    thumb.className = 'role-thumb';

    const icon = document.createElement('img');
    icon.className = 'role-thumb__icon';
    icon.src = role.src;
    icon.alt = role.title;
    icon.decoding = 'async';
    icon.draggable = false;
    icon.addEventListener('error', () => {
      thumb.classList.add('role-thumb--broken');
      icon.remove();
    });

    const hit = document.createElement('div');
    hit.className = 'role-thumb__hit';
    hit.setAttribute('tabindex', '0');
    hit.setAttribute(
      'aria-label',
      `${role.title}. Space Station 14. ${role.desc} ${role.req}`,
    );

    const peek = document.createElement('div');
    peek.className = 'role-thumb__peek';
    peek.setAttribute('aria-hidden', 'true');

    const peekGame = document.createElement('p');
    peekGame.className = 'role-thumb__peek-game';
    peekGame.textContent = 'Space Station 14';

    const peekTitle = document.createElement('p');
    peekTitle.className = 'role-thumb__peek-title';
    peekTitle.textContent = role.title;

    const peekDesc = document.createElement('p');
    peekDesc.className = 'role-thumb__peek-desc';
    peekDesc.textContent = role.desc;

    const peekReq = document.createElement('p');
    peekReq.className = 'role-thumb__peek-req';
    peekReq.textContent = role.req;

    peek.appendChild(peekGame);
    peek.appendChild(peekTitle);
    peek.appendChild(peekDesc);
    peek.appendChild(peekReq);

    hit.appendChild(icon);
    hit.appendChild(peek);
    thumb.appendChild(hit);
    return thumb;
  }

  function renderSprites(dept) {
    spritesWrap.innerHTML = '';
    dept.roles.forEach((role) => spritesWrap.appendChild(buildRoleThumb(role)));
    if (spritesWrap.children.length) {
      gsap.killTweensOf(spritesWrap.children);
      gsap.fromTo(
        spritesWrap.children,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.04, ease: 'power2.out', clearProps: 'transform' },
      );
    }
  }

  function updateTabs() {
    [...iconsWrap.querySelectorAll('.roles-carousel__tab')].forEach((btn, j) => {
      const on = j === current;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  function setDepartment(i) {
    const n = ROLES_DEPARTMENTS.length;
    current = ((i % n) + n) % n;
    const dept = ROLES_DEPARTMENTS[current];
    labelEl.textContent = dept.label;
    updateTabs();
    renderSprites(dept);
  }

  iconsWrap.innerHTML = '';
  ROLES_DEPARTMENTS.forEach((d, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'roles-carousel__tab';
    b.role = 'tab';
    b.id = `roles-tab-${i}`;
    b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    b.setAttribute('aria-controls', 'roles-tabpanel');
    b.dataset.index = String(i);
    b.title = d.label;
    b.innerHTML = `<span class="roles-carousel__tab-icon" aria-hidden="true">${d.iconLabel}</span>`;
    b.addEventListener('click', () => setDepartment(i));
    iconsWrap.appendChild(b);
  });

  setDepartment(0);
}

initServerRules();
initCornerMem();
initStatsMonitor();
initWikiModal();
initTileHoverGlow();
initRolesCarousel();
initPreloader();
