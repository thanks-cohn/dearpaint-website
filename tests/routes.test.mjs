import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { worker } from './load-worker.mjs';
const site = 'https://dearpaint.online';
const fetchPage = (path, options) => worker.fetch(new Request(site + path, options));

for (const path of ['/', '/plus', '/privacy', '/terms', '/support']) test('route and common navigation: ' + path, async () => {
  const r = await fetchPage(path); assert.equal(r.status, 200);
  assert.equal(r.headers.get('content-type'), 'text/html; charset=utf-8');
  assert.match(r.headers.get('content-security-policy'), /default-src 'none'; img-src 'self'/);
  assert.equal(r.headers.get('referrer-policy'), 'no-referrer');
  assert.match(r.headers.get('cache-control'), /no-store, no-transform/);
  assert.match(r.headers.get('strict-transport-security'), /max-age=31536000/);
  const body = await r.text();
  assert.match(body, /name="viewport"/);
  assert.match(body, /<footer>/);
  for (const link of ['/', '/plus', '/privacy', '/terms', '/support']) assert.ok(body.includes('href="' + link + '"'));
  assert.ok(body.includes('rel="canonical" href="' + site + path + '"'));
  assert.doesNotMatch(body, /ReDown|Chutey|Tinker Software|raw\.githubusercontent|cloudflareinsights|<script|\blifetime\b|coming soon|purchases are closed|checkout\.stripe\.com/i);
  const head = await fetchPage(path, {method: 'HEAD'});
  assert.equal(head.status, 200); assert.equal(await head.text(), '');
});
test('welcome and indistinguishable checkout returns; no state or secrets accepted', async () => {
  const base = await (await fetchPage('/')).text();
  for (const query of ['?session_id=private-fixture', '?status=success', '?status=cancel', '?recovery=private-fixture']) {
    assert.equal(await (await fetchPage('/' + query)).text(), base);
  }
  assert.doesNotMatch(base, /\$2\.99|Stripe Checkout/);
  assert.ok(base.includes('Welcome to DearPaint.') && base.includes('href="/plus"'));
  const plus = await (await fetchPage('/plus')).text();
  assert.doesNotMatch(plus, /href="[^"]*stripe/i);
  for (const text of ['Lasso','Clone','Heal','Batch conversion','one-time purchase','/terms','/support#licensing','Only verified payment activates DearPaint+', 'Check license', 'cancelled', 'free']) assert.ok(plus.includes(text),text);
  assert.ok(plus.indexOf('$2.99', plus.indexOf('<main')) > plus.indexOf('Batch conversion'));
});
test('privacy, terms and support disclose actual practices', async () => {
  const privacy = await (await fetchPage('/privacy')).text();
  for (const phrase of ['merchant of record','Cloudflare','Stripe','Supabase','Resend','IndexedDB','30 days','expiration is not a promise of deletion','developer@tinker.services','Limited Use','private key','recovery-code hashes','one upon first installation'.replace('one','once')]) assert.ok(privacy.includes(phrase), phrase);
  const terms = await (await fetchPage('/terms')).text();
  for (const phrase of ['one-time purchase','three installation slots','72 hours','24 hours','mandatory consumer protections','non-refundable except where required by applicable law','Tinker and Company','Texas, United States','$2.99 USD','merchant of record']) assert.ok(terms.includes(phrase), phrase);
  const support = await (await fetchPage('/support')).text();
  for (const phrase of ['$2.99 USD','one-time purchase','Restore purchase','Manage license','Show recovery code','Check license','Resume checkout','Show installation ID','developer@tinker.services','No self-service slot removal']) assert.ok(support.includes(phrase), phrase);
});
for (const name of ['hero','draw','layers','export']) test('self-hosted image ' + name, async () => {
  const path = '/assets/' + name + '.webp'; const r = await fetchPage(path);
  assert.equal(r.status, 200); assert.equal(r.headers.get('content-type'), 'image/webp');
  assert.deepEqual(Buffer.from(await r.arrayBuffer()), readFileSync(new URL('../' + path.slice(1), import.meta.url)));
});
test('legacy route, trailing slashes, HTTPS and safe missing pages', async () => {
  for (const [from,to] of [['/dearpaint','/'],['/dearpaint/','/'],['/privacy/','/privacy'],['/terms/','/terms'],['/support/','/support']]) {
    const r = await fetchPage(from); assert.equal(r.status, 308); assert.equal(r.headers.get('location'), site + to);
  }
  const http = await worker.fetch(new Request('http://dearpaint.online/support')); assert.equal(http.status, 308); assert.equal(http.headers.get('location'), site + '/support');
  for (const p of ['/not-a-route','/kinetic/start.js','/checkout']) {
    const r = await fetchPage(p); assert.equal(r.status, 404); assert.match(await r.text(), /Return to DearPaint/);
  }
  const r = await fetchPage('/', {method:'POST'}); assert.equal(r.status, 405);
});

test('review instructions stay out of public navigation and guessed routes', async () => {
  for (const path of ['/', '/support', '/privacy', '/terms'])
    assert.doesNotMatch(await (await fetchPage(path)).text(), /\/review\/|for-reviewers|review guide/i);
  for (const path of ['/review', '/review/' + '0'.repeat(32)])
    assert.equal((await fetchPage(path)).status, 404);
});

test('review link explains safe reload and prevents indexing', async () => {
  const r = await fetchPage('/for-reviewers');
  assert.equal(r.status, 200);
  assert.match(r.headers.get('x-robots-tag'), /noindex/);
  assert.match(r.headers.get('cache-control'), /no-store/);
  const body = await r.text();
  for (const phrase of ['Closing Stripe leaves the purchase unfinished', 'same active session',
    'Cancel checkout and restore', 'Keep checkout', 'Checkout cancelled.', 'DearPaint 0.4.3',
    'before starting another purchase', 'Lasso and Clone are available for free', 'Check license'])
    assert.ok(body.includes(phrase), phrase);
  assert.match(body, /name="robots" content="noindex"/);
  assert.match(body, /Resume checkout/);
  assert.match(body, /Advanced support → Show installation ID → Copy/);
  assert.doesNotMatch(body, /[a-zA-Z0-9_-]{43}/);
  assert.match(body, /protect unsaved artwork/);
  assert.match(body, /Refresh the DearPaint editor tab/);
  assert.match(body, /Restore purchase/);
  assert.ok(!body.includes('/for-reviewers'));
});

test('local Finger Paint wordmark and plain tab titles', async () => {
  for (const path of ['/', '/plus', '/privacy', '/terms', '/support', '/for-reviewers']) {
    const html = await (await fetchPage(path)).text();
    assert.match(html, /<title>[^<\u2014]+<\/title>/);
    const logo = html.match(/<a class="brand"[^>]*>(.*?)<\/a>/)[1];
    assert.equal(logo.replace(/<[^>]+>/g,''), 'DearPaint');
    assert.equal(logo.match(/<span>/g).length, 9);
  }
  const font = await fetchPage('/assets/finger-paint.ttf');
  assert.equal(font.headers.get('content-type'), 'font/ttf');
  assert.equal((await font.arrayBuffer()).byteLength, 6224);
  assert.match(await (await fetchPage('/assets/finger-paint-OFL.txt')).text(), /SIL OPEN FONT LICENSE/i);
});

test('Plus showcases eleven features before pricing and keeps the original fishing artwork', async () => {
  const html = await (await fetchPage('/plus')).text();
  const section = html.split('<section id="tools"')[1].split('</section>')[0];
  assert.equal(section.match(/<h2>/g).length, 11);
  for (const name of ["Sticker finishes","Lettering","Photo finishing","Live comparison","Layer styles","Heal and Remove","Levels and tonal Curves","Editable adjustment layers","Creative effects","Radial patterns","Batch conversion"]) assert.ok(section.includes(name),name);
  assert.match(html, /<figure class="catch"><img src="\/assets\/export.webp"[^>]+>\s*<\/figure>/);
});

test('Homepage ends with six free feature cards, separate from Plus', async () => {
  const home = await (await fetchPage('/')).text();
  const block = home.split('<h2 id="free-title">Free For All!</h2>')[1].split('</section>')[0];
  assert.equal(block.match(/<article /g).length, 6);
  assert.equal(new Set(block.match(/<li>[^<]+<\/li>/g)).size, 36);
  assert.doesNotMatch(block, /Heal|Remove|tonal Curves|Adjustment layers|Layer styles|Batch/i);
  for (const tool of ["Lasso","Magic Wand","Clone","align and distribute","masks","Bézier"]) assert.ok(block.includes(tool));
  assert.ok((await (await fetchPage('/plus')).text()).includes('Free For All!'));
});


test('official Chrome Store links and permanent redirect', async () => {
  const listing = 'https://chromewebstore.google.com/detail/dearpaint/mmaccjgofofoeeldfdcceccojnflmiep';
  for (const path of ['/', '/support']) assert.ok((await (await fetchPage(path)).text()).includes('href="' + listing + '"'));
  for (const path of ['/chrome-store', '/chrome-store/', '/chrome-store?source=website']) {
    for (const method of ['GET', 'HEAD']) {
      const r = await fetchPage(path, {method});
      assert.equal(r.status, 308); assert.equal(r.headers.get('location'), listing);
    }
  }
});


test('uploaded social preview is served unchanged and advertised on public pages', async () => {
 const path = '/assets/dearpaint.png.png';
 const r = await fetchPage(path);
 assert.equal(r.status, 200); assert.equal(r.headers.get('content-type'), 'image/png');
 assert.deepEqual(Buffer.from(await r.arrayBuffer()), readFileSync(new URL('../' + path.slice(1), import.meta.url)));
 for (const page of ['/', '/plus', '/support', '/privacy', '/terms']) {
  const body = await (await fetchPage(page)).text();
  assert.ok(body.includes('property="og:image" content="' + site + path + '"'));
  assert.ok(body.includes('name="twitter:image" content="' + site + path + '"'));
 }
 assert.doesNotMatch(await (await fetchPage('/for-reviewers')).text(), /property="og:image"/);
});
