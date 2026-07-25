const { chromium } = require('playwright');

const baseUrl = process.env.TEST_URL || 'http://127.0.0.1:4173';
const appUrl = new URL(baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`);
const staticPages = process.env.TEST_STATIC_PAGES === '1';
const executablePath = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath });
  const context = await browser.newContext({ viewport: { width: 500, height: 920 } });
  await context.addInitScript(() => {
    const now = Date.now();
    localStorage.setItem('nunuProfiles', JSON.stringify(['YEONU', 'JUNU']));
    localStorage.setItem('nunuPlayer', 'YEONU');
    localStorage.setItem('nunuMode', 'advanced');
    localStorage.setItem('nunuProgressV2', JSON.stringify({
      xp: 260,
      gems: 28,
      streak: 4,
      storyStars: { whale: 3 },
      learnerStats: {
        YEONU: {
          sessionDates: [new Date().toISOString().slice(0, 10)],
          skillCounts: { Questions: 2, 'Giving ideas': 1 },
          events: [
            { type: 'speaking', at: now - 3000, activity: 'whale' },
            { type: 'miniGame', at: now - 2000, storyId: 'whale' },
            { type: 'story', at: now - 1000, storyId: 'whale', skills: ['Questions'] },
          ],
        },
      },
    }));
  });

  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  await page.goto(new URL('?view=parent', appUrl).href, { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);

  assert(await page.locator('#parentCenterDialog').evaluate(element => element.open), 'Parent Center did not open');
  assert(await page.locator('#reportSpeaking').textContent() === '1', 'Speaking report did not render');
  assert(await page.locator('#reportStories').textContent() === '1', 'Story report did not render');
  assert(await page.locator('#weeklyChart i').count() === 7, 'Weekly chart did not render seven days');

  await page.click('#manageAiConsent');
  assert(await page.locator('#guardianConsentDialog').evaluate(element => element.open), 'Guardian consent did not open');
  await page.click('#closeGuardianConsent');

  const manifestHref = await page.locator('link[rel="manifest"]').getAttribute('href');
  assert(manifestHref === 'manifest.webmanifest', 'Manifest link is missing');
  const serviceWorkerReady = await page.evaluate(async () => {
    if (!('serviceWorker' in navigator)) return false;
    const registration = await Promise.race([
      navigator.serviceWorker.ready,
      new Promise(resolve => setTimeout(() => resolve(null), 6000)),
    ]);
    return Boolean(registration);
  });
  assert(serviceWorkerReady, 'Service worker did not become ready');
  const offlineCacheReady = await page.evaluate(async () => {
    const keys = await caches.keys();
    const cache = await caches.open('nunu-talk-v7');
    const appShellPath = new URL('index.html', document.baseURI).pathname;
    return keys.includes('nunu-talk-v7') && Boolean(await cache.match(appShellPath));
  });
  assert(offlineCacheReady, 'Offline core cache was not created');
  assert(await page.locator('.public-footer a[href="privacy.html"]').count() === 1, 'Privacy link is missing');

  if (!staticPages) {
    const health = await page.request.get(new URL('api/health', appUrl).href);
    assert(health.ok(), 'Health endpoint failed');
    assert((await health.json()).ok === true, 'Health endpoint returned an invalid payload');
  }
  assert(pageErrors.length === 0, `Browser errors: ${pageErrors.join(' | ')}`);

  await browser.close();
  console.log('NUNU Talk smoke test: PASS');
})().catch(error => {
  console.error(error.stack || error.message);
  process.exitCode = 1;
});
