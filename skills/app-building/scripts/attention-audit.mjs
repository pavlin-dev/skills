#!/usr/bin/env node
// Counts what a screen puts in front of a person in the first viewport:
// text inputs, other form controls, buttons and links, words.
// Flags counts above rule-of-thumb thresholds. A flag means "justify or cut".

const USAGE = `Usage: node attention-audit.mjs <url> [options]

Opens the page in a headless browser and counts what is visible in the first
viewport (without scrolling), then the same for the whole page.

Options:
  --width <px>          viewport width  (default 390, a phone)
  --height <px>         viewport height (default 844)
  --wait <ms>           extra wait after load (default 500)
  --selector <css>      count only inside this element (e.g. a dialog)
  --screenshot <file>   save a screenshot of the first viewport
  --max-text-inputs <n> flag above this many visible text inputs (default 3)
  --max-controls <n>    flag above this many visible form controls (default 6)
  --max-actions <n>     flag above this many visible buttons and links (default 12)
  --max-words <n>       flag above this many visible words (default 120)
  --json                print JSON instead of text
  --strict              exit with code 1 when anything is flagged
  -h, --help            show this help

Needs Playwright: npm i playwright  (and: npx playwright install chromium
if no browser is installed). Set CHROME_PATH to use an existing Chrome or
Chromium binary instead.

The thresholds are rules of thumb for an ordinary screen, not standards.
Raise them for a dense expert tool, and say why.`;

function parseArgs(argv) {
  const opts = {
    width: 390, height: 844, wait: 500, selector: null, screenshot: null,
    maxTextInputs: 3, maxControls: 6, maxActions: 12, maxWords: 120,
    json: false, strict: false, url: null, help: false,
  };
  const numeric = {
    '--width': 'width', '--height': 'height', '--wait': 'wait',
    '--max-text-inputs': 'maxTextInputs', '--max-controls': 'maxControls',
    '--max-actions': 'maxActions', '--max-words': 'maxWords',
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-h' || a === '--help') opts.help = true;
    else if (a === '--json') opts.json = true;
    else if (a === '--strict') opts.strict = true;
    else if (a === '--selector') opts.selector = argv[++i];
    else if (a === '--screenshot') opts.screenshot = argv[++i];
    else if (numeric[a]) {
      const n = Number(argv[++i]);
      if (!Number.isFinite(n) || n < 0) throw new Error(`${a} needs a number`);
      opts[numeric[a]] = n;
    } else if (a.startsWith('-')) throw new Error(`Unknown option: ${a}`);
    else if (!opts.url) opts.url = a;
    else throw new Error(`Unexpected argument: ${a}`);
  }
  return opts;
}

// Runs in the page.
function countInPage(rootSelector) {
  const root = rootSelector ? document.querySelector(rootSelector) : document.body;
  if (!root) return { error: `No element matches ${rootSelector}` };
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const rendered = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return null;
    // Catches content inside a closed <details> and other skipped subtrees.
    if (el.checkVisibility && !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return null;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) === 0) return null;
    }
    if (el.closest('[hidden], [aria-hidden="true"], [inert]')) return null;
    return r;
  };
  const inFirstViewport = (r) => r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw;

  const TEXT_TYPES = new Set(['', 'text', 'email', 'tel', 'url', 'search', 'password', 'number']);
  const empty = () => ({ textInputs: 0, controls: 0, actions: 0, words: 0, labels: [] });
  const fold = empty();
  const page = empty();

  const nameOf = (el) => {
    const id = el.getAttribute('id');
    const lab = id ? document.querySelector(`label[for="${CSS.escape(id)}"]`) : el.closest('label');
    const raw = el.getAttribute('aria-label') || (lab && lab.textContent) ||
      el.getAttribute('placeholder') || el.getAttribute('name') || el.textContent || el.tagName;
    return raw.replace(/\s+/g, ' ').trim().slice(0, 40);
  };
  const add = (key, el, r) => {
    page[key]++;
    if (inFirstViewport(r)) {
      fold[key]++;
      if (key === 'textInputs') fold.labels.push(nameOf(el));
    }
  };

  for (const el of root.querySelectorAll('input, textarea, select, [contenteditable=""], [contenteditable="true"], [role="textbox"], [role="combobox"]')) {
    if (el.disabled) continue;
    const tag = el.tagName.toLowerCase();
    const type = (el.getAttribute('type') || '').toLowerCase();
    if (tag === 'input' && ['hidden', 'submit', 'button', 'reset', 'image'].includes(type)) continue;
    const r = rendered(el);
    if (!r) continue;
    add('controls', el, r);
    const isText = tag === 'textarea' || (tag === 'input' && TEXT_TYPES.has(type)) ||
      el.isContentEditable || el.getAttribute('role') === 'textbox';
    if (isText) add('textInputs', el, r);
  }

  const seen = new Set();
  for (const el of root.querySelectorAll('button, a[href], [role="button"], [role="link"], [role="menuitem"], [role="tab"], input[type="submit"], input[type="button"], summary')) {
    if (el.disabled || seen.has(el)) continue;
    if ([...seen].some((s) => s.contains(el))) continue;
    const r = rendered(el);
    if (!r) continue;
    seen.add(el);
    add('actions', el, r);
  }

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent.trim();
    if (!text) continue;
    const parent = node.parentElement;
    if (!parent || ['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'OPTION'].includes(parent.tagName)) continue;
    if (!rendered(parent)) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const r = range.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    const n = text.split(/\s+/).length;
    page.words += n;
    if (inFirstViewport(r)) {
      // Count only the share of the text that is inside the viewport.
      const visible = Math.min(r.bottom, vh) - Math.max(r.top, 0);
      fold.words += Math.round(n * Math.min(1, Math.max(0, visible / r.height)));
    }
  }

  delete page.labels;
  return { fold, page, scrollHeight: document.documentElement.scrollHeight, viewportHeight: vh };
}

async function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (e) {
    console.error(`${e.message}\n\n${USAGE}`);
    process.exit(2);
  }
  if (opts.help || !opts.url) {
    console.log(USAGE);
    process.exit(opts.help ? 0 : 2);
  }

  let chromium;
  try {
    ({ chromium } = await import('playwright'));
  } catch {
    console.error('Playwright is not installed. Run: npm i playwright');
    process.exit(2);
  }

  const launch = { headless: true };
  if (process.env.CHROME_PATH) launch.executablePath = process.env.CHROME_PATH;
  const browser = await chromium.launch(launch);
  let result;
  try {
    const page = await browser.newPage({ viewport: { width: opts.width, height: opts.height } });
    await page.goto(opts.url, { waitUntil: 'load', timeout: 30000 });
    await page.waitForTimeout(opts.wait);
    result = await page.evaluate(countInPage, opts.selector);
    if (opts.screenshot && !result.error) await page.screenshot({ path: opts.screenshot });
  } finally {
    await browser.close();
  }
  if (result.error) {
    console.error(result.error);
    process.exit(2);
  }

  const checks = [
    ['textInputs', 'text inputs', opts.maxTextInputs,
      'Typing is the most expensive ask. Derive, default, ask later, or offer choices; open optional fields from a link.'],
    ['controls', 'form controls', opts.maxControls,
      'Show only what the job of this screen needs; move optional and rare settings behind a labelled disclosure.'],
    ['actions', 'buttons and links', opts.maxActions,
      'Keep one primary action; move rare actions to a menu or the detail view.'],
    ['words', 'words', opts.maxWords,
      'Cut explanations; put help next to the thing it explains, shown when needed.'],
  ];
  const flags = checks
    .filter(([key, , max]) => result.fold[key] > max)
    .map(([key, label, max, advice]) => ({ key, label, count: result.fold[key], max, advice }));

  if (opts.json) {
    console.log(JSON.stringify({ url: opts.url, viewport: { width: opts.width, height: opts.height }, ...result, flags }, null, 2));
  } else {
    const screens = (result.scrollHeight / result.viewportHeight).toFixed(1);
    console.log(`${opts.url}  (${opts.width}x${opts.height}${opts.selector ? `, inside ${opts.selector}` : ''})`);
    console.log('');
    console.log('                     first viewport   whole page   threshold');
    for (const [key, label, max] of checks) {
      const mark = result.fold[key] > max ? '  <-- over' : '';
      console.log(`  ${label.padEnd(18)} ${String(result.fold[key]).padStart(12)} ${String(result.page[key]).padStart(12)} ${String(max).padStart(11)}${mark}`);
    }
    console.log(`\n  page length: ${screens} viewports`);
    if (result.fold.labels.length) console.log(`  text inputs seen first: ${result.fold.labels.join(' | ')}`);
    console.log('');
    if (flags.length === 0) {
      console.log('Nothing over the thresholds. Still do the squint test: the counts do not see visual weight.');
    } else {
      for (const f of flags) console.log(`- ${f.count} ${f.label} (rule of thumb: up to ${f.max}). ${f.advice}`);
      console.log('\nA flag means "justify this or cut it". The thresholds are rules of thumb.');
    }
    if (opts.screenshot) console.log(`\nScreenshot: ${opts.screenshot}`);
  }
  process.exit(opts.strict && flags.length ? 1 : 0);
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(2);
});
