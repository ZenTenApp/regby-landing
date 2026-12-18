/* ==========================================================================
   regby.org — site behaviour (vanilla JS, no dependencies)
   1. Mobile menu
   2. Hero video (muted autoplay, respects reduced motion)
   3. "A protocol, not a platform." reveal on scroll
   4. Step-by-step walkthrough
   5. Live demo (runs entirely in the page; no network)
   6. Code lifecycle slider
   ========================================================================== */
(() => {
  'use strict';

  const reduceMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const prefersReducedMotion = () => !!(reduceMotionQuery && reduceMotionQuery.matches);

  const copyToClipboard = (text) => {
    try {
      const p = navigator.clipboard && navigator.clipboard.writeText(text);
      if (p && p.catch) p.catch(() => {});
    } catch (err) { /* clipboard blocked: ignore */ }
  };

  /* ------------------------------------------------------------------ 1 */
  function initMenu() {
    const btn = document.querySelector('[data-menu-btn]');
    const menu = document.querySelector('[data-menu]');
    if (!btn || !menu) return;
    const setOpen = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      menu.hidden = !open;
    };
    btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    window.matchMedia('(min-width: 901px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
  }

  /* ------------------------------------------------------------------ 2 */
  function initVideo() {
    const video = document.querySelector('[data-video]');
    if (!video) return;
    video.muted = true; // autoplay is only allowed when muted
    const play = () => { const p = video.play(); if (p && p.catch) p.catch(() => {}); };
    if (!prefersReducedMotion()) play();
    if (reduceMotionQuery) {
      reduceMotionQuery.addEventListener('change', (e) => { if (e.matches) video.pause(); else play(); });
    }
  }

  /* ------------------------------------------------------------------ 3 */
  function initStatement() {
    const el = document.querySelector('[data-stmt]');
    if (!el || prefersReducedMotion() || !('IntersectionObserver' in window)) return;
    el.classList.add('is-armed');
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        el.classList.add('is-visible');
        io.disconnect();
      }
    }, { threshold: 0.35 });
    io.observe(el);
  }

  /* ------------------------------------------------------------------ 4 */
  function initWalkthrough() {
    const root = document.querySelector('[data-walkthrough]');
    if (!root) return;
    const q = (s) => root.querySelector(s);

    const SCREEN = (name) => `assets/screens/${name}.webp`;
    const ALT = {
      'merchant-compose': 'writing the text to share', 'merchant-waiting': 'waiting for a code',
      'merchant-code058': 'showing code 65 33 47 92, 58 seconds left', 'merchant-code046': 'showing code 65 33 47 92, 46 seconds left',
      'merchant-code041': 'showing code 65 33 47 92, 41 seconds left', 'merchant-code040': 'showing code 65 33 47 92, 40 seconds left',
      'merchant-redeemed': 'redeemed by npub1…9x7a', 'merchant-confirmed': 'payment confirmed',
      'customer-empty': 'empty code boxes', 'customer-typing': 'typing the code', 'customer-redeeming': 'redeeming the code',
      'customer-content': 'showing the merchant’s text', 'customer-paid': 'payment sent'
    };
    const ICON = {
      merchant: 'M2 7h20 M4 7l2-5h12l2 5 M4 11v9h16v-9 M9 20v-5h6v5',
      broker: 'M4 3h16v8H4Z M4 13h16v8H4Z M7 7h.01 M7 17h.01',
      customer: 'M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z M20 21a8 8 0 0 0-16 0'
    };
    const NAME = { merchant: 'Merchant', broker: 'Broker', customer: 'Customer' };
    // merchant and customer use the official ReGBY icons (filled); the broker keeps its line icon
    const ROLE_ICON = {"merchant": "<svg class=\"fill\" viewBox=\"27.5 -3 32 32\"><path d=\"M55.5932 11.7333V22.3333C55.5932 23.0667 55.3301 23.6944 54.8038 24.2167C54.2775 24.7389 53.6449 25 52.9059 25H34.0942C33.3551 25 32.7225 24.7389 32.1962 24.2167C31.6699 23.6944 31.4068 23.0667 31.4068 22.3333V11.7333C30.8917 11.2667 30.4942 10.6667 30.2142 9.93333C29.9343 9.2 29.9287 8.4 30.1974 7.53333L31.6083 3C31.7875 2.42222 32.1066 1.94444 32.5657 1.56667C33.0248 1.18889 33.5567 1 34.1613 1H52.8387C53.4433 1 53.9696 1.18333 54.4175 1.55C54.8654 1.91667 55.1901 2.4 55.3917 3L56.8026 7.53333C57.0713 8.4 57.0657 9.18889 56.7858 9.9C56.5058 10.6111 56.1083 11.2222 55.5932 11.7333ZM46.4561 10.3333C47.0608 10.3333 47.5199 10.1278 47.8334 9.71667C48.1469 9.30556 48.2701 8.84444 48.2029 8.33333L47.4639 3.66667H44.8437V8.6C44.8437 9.06667 45.0005 9.47222 45.314 9.81667C45.6275 10.1611 46.0082 10.3333 46.4561 10.3333ZM40.4095 10.3333C40.9246 10.3333 41.3445 10.1611 41.6692 9.81667C41.9939 9.47222 42.1563 9.06667 42.1563 8.6V3.66667H39.5361L38.7971 8.33333C38.7075 8.86667 38.8251 9.33333 39.1498 9.73333C39.4745 10.1333 39.8944 10.3333 40.4095 10.3333ZM34.4301 10.3333C34.8332 10.3333 35.1859 10.1889 35.4882 9.9C35.7906 9.61111 35.9753 9.24444 36.0425 8.8L36.7815 3.66667H34.1613L32.8176 8.13333C32.6833 8.57778 32.7561 9.05556 33.036 9.56667C33.3159 10.0778 33.7806 10.3333 34.4301 10.3333ZM52.5699 10.3333C53.2194 10.3333 53.6897 10.0778 53.9808 9.56667C54.2719 9.05556 54.3391 8.57778 54.1824 8.13333L52.7715 3.66667H50.2185L50.9575 8.8C51.0247 9.24444 51.2094 9.61111 51.5118 9.9C51.8141 10.1889 52.1668 10.3333 52.5699 10.3333ZM34.0942 22.3333H52.9059V12.9333C52.7939 12.9778 52.7211 13 52.6875 13H52.5699C51.9653 13 51.4334 12.9 50.9743 12.7C50.5152 12.5 50.0617 12.1778 49.6138 11.7333C49.2107 12.1333 48.7516 12.4444 48.2365 12.6667C47.7214 12.8889 47.1728 13 46.5905 13C45.9858 13 45.4204 12.8889 44.8941 12.6667C44.3678 12.4444 43.9031 12.1333 43.5 11.7333C43.1193 12.1333 42.677 12.4444 42.1731 12.6667C41.6692 12.8889 41.1261 13 40.5439 13C39.8944 13 39.3066 12.8889 38.7803 12.6667C38.254 12.4444 37.7893 12.1333 37.3862 11.7333C36.9159 12.2 36.4512 12.5278 35.9921 12.7167C35.533 12.9056 35.0123 13 34.4301 13H34.2789C34.2229 13 34.1613 12.9778 34.0942 12.9333V22.3333Z\"/></svg>", "customer": "<svg class=\"fill\" viewBox=\"78.6 -1.4 28.8 28.8\"><path d=\"M88.7625 11.2375C87.5875 10.0625 87 8.65 87 7C87 5.35 87.5875 3.9375 88.7625 2.7625C89.9375 1.5875 91.35 1 93 1C94.65 1 96.0625 1.5875 97.2375 2.7625C98.4125 3.9375 99 5.35 99 7C99 8.65 98.4125 10.0625 97.2375 11.2375C96.0625 12.4125 94.65 13 93 13C91.35 13 89.9375 12.4125 88.7625 11.2375ZM85 25C82.7909 25 81 23.2091 81 21V20.8C81 19.95 81.2187 19.1687 81.6562 18.4562C82.0938 17.7437 82.675 17.2 83.4 16.825C84.95 16.05 86.525 15.4688 88.125 15.0813C89.725 14.6938 91.35 14.5 93 14.5C94.65 14.5 96.275 14.6938 97.875 15.0813C99.475 15.4688 101.05 16.05 102.6 16.825C103.325 17.2 103.906 17.7437 104.344 18.4562C104.781 19.1687 105 19.95 105 20.8V21C105 23.2091 103.209 25 101 25H85ZM84 20.8C84 21.4627 84.5373 22 85.2 22H100.8C101.463 22 102 21.4627 102 20.8C102 20.525 101.931 20.275 101.794 20.05C101.656 19.825 101.475 19.65 101.25 19.525C99.9 18.85 98.5375 18.3438 97.1625 18.0063C95.7875 17.6688 94.4 17.5 93 17.5C91.6 17.5 90.2125 17.6688 88.8375 18.0063C87.4625 18.3438 86.1 18.85 84.75 19.525C84.525 19.65 84.3438 19.825 84.2062 20.05C84.0687 20.275 84 20.525 84 20.8ZM95.1188 9.11875C95.7063 8.53125 96 7.825 96 7C96 6.175 95.7063 5.46875 95.1188 4.88125C94.5313 4.29375 93.825 4 93 4C92.175 4 91.4688 4.29375 90.8813 4.88125C90.2938 5.46875 90 6.175 90 7C90 7.825 90.2938 8.53125 90.8813 9.11875C91.4688 9.70625 92.175 10 93 10C93.825 10 94.5313 9.70625 95.1188 9.11875Z\"/></svg>"};
    const who = (role) => `<span class="who-icon who-icon--${role}" aria-hidden="true">${ROLE_ICON[role] || `<svg viewBox="0 0 24 24"><path d="${ICON[role]}"/></svg>`}</span>${NAME[role]}`;

    const TEXT = 'defito://base/0x075e…&amount=EURC:1.00&order_id=9f2c…&valid_until=1750580100';
    const CONFIRM = 'defifrom://base/0x075e…&amount=EURC:1.00&tx=0xb9f9…';
    const CODE = '65334792', NPUB_M = 'npub1…4k2q', NPUB_C = 'npub1…9x7a';
    const row = (k, label, v) => ({ k, label, v });
    const out = (to, from) => [row('p', 'To', to), row('expiration', 'Deleted after', '72 hours'), row('client', 'Sent from', from)];

    const STEPS = [
      { short: 'Overview', badge: '0', kicker: 'Start here', title: 'Three parties, one short code',
        body: 'A merchant has some text to hand over, usually a payment request. A customer needs it. Instead of scanning a QR code, the customer types eight digits, and a broker swaps them for the text.',
        screens: ['merchant-compose', 'customer-empty'] },
      { short: 'Ask for a code', badge: '1', from: 'merchant', to: 'broker', label: 'request_regby_code',
        kicker: 'Nostr event · through the broker', title: 'The merchant asks for a code',
        body: 'The merchant’s app seals the text so only the broker can open it, wraps it again (NIP-17) and sends it as a Nostr direct message.',
        outside: out('Broker', 'regby-web'), inside: [row('p', 'To', 'Broker'), row('i', 'Intent', 'request_regby_code'), row('content', 'Text', TEXT)],
        note: 'The web app takes up to about 1,000 characters, so the largest reply still fits the relays once encrypted. Older NIP-04 clients still work; their labels sit on the outside.',
        screens: ['merchant-waiting', 'customer-empty'] },
      { short: 'Code comes back', badge: '2', from: 'broker', to: 'merchant', label: 'regby_code',
        kicker: 'Nostr event · through the broker', title: 'The broker sends back eight digits',
        body: 'The broker stores the text and replies with a fresh code. The code works once, within one minute of the merchant’s request.',
        outside: out('Merchant', 'regby-middleware'), inside: [row('p', 'To', 'Merchant'), row('e', 'Answers', 'step 1, the code request'), row('i', 'Intent', 'regby_code'), row('regby_code', 'Code', CODE), row('content', 'Text', TEXT)],
        note: 'The reply carries the text back; the code travels only in its tag. If no code is free, the broker answers regby_code_busy instead.',
        screens: ['merchant-code058', 'customer-empty'] },
      { short: 'Show the code', badge: '3', from: 'merchant', to: 'customer', label: '65 33 47 92 · shown, not sent',
        kicker: 'Hand-off · no network', title: 'The code moves person to person',
        body: 'The merchant shows the four coloured pairs, or reads them out. The customer types them into boxes with the same colours. Nothing is sent over the internet here: this is the step a QR code does with a camera.',
        handoff: true, screens: ['merchant-code046', 'customer-typing'] },
      { short: 'Redeem', badge: '4', from: 'customer', to: 'broker', label: 'request_regby_content',
        kicker: 'Nostr event · through the broker', title: 'The customer redeems the code',
        body: 'Typing the eighth digit redeems the code: there’s no submit button. The customer’s app sends the code to the broker, sealed and wrapped the same way.',
        outside: out('Broker', 'regby-web'), inside: [row('p', 'To', 'Broker'), row('i', 'Intent', 'request_regby_content'), row('regby_code', 'Code', CODE), row('content', 'Text', '(empty: the code travels in its tag)')],
        screens: ['merchant-code041', 'customer-redeeming'] },
      { short: 'Text delivered', badge: '5', from: 'broker', to: 'customer', label: 'regby_content',
        kicker: 'Nostr event · through the broker', title: 'The customer gets the text',
        body: 'The broker uses the code up before it answers. The customer receives the merchant’s text exactly as sent, plus the merchant’s public key. The app shows it as plain text only, and checks it before anything is paid.',
        outside: out('Customer', 'regby-middleware'), inside: [row('p', 'To', 'Customer'), row('e', 'Answers', 'step 4, the redeem request'), row('i', 'Intent', 'regby_content'), row('regby_code', 'Code', CODE), row('from', 'Merchant', NPUB_M), row('content', 'Text', TEXT)],
        screens: ['merchant-code040', 'customer-content'] },
      { short: 'Merchant told', badge: '6', from: 'broker', to: 'merchant', label: 'regby_content_delivered',
        kicker: 'Nostr event · through the broker', title: 'The merchant learns who redeemed it',
        body: 'The broker tells the merchant which customer took the code, and echoes the text so the app can check nothing changed. Both sides now know each other’s public key, and the broker’s job is done.',
        outside: out('Merchant', 'regby-middleware'), inside: [row('p', 'To', 'Merchant'), row('e', 'Answers', 'step 1, the code request'), row('i', 'Intent', 'regby_content_delivered'), row('regby_code', 'Code', CODE), row('to', 'Customer', NPUB_C), row('content', 'Text', TEXT)],
        note: 'If anyone else types the code within its minute, they get regby_code_already_redeemed and the merchant gets a regby_conflict warning. The exchange then starts over with a new code.',
        screens: ['merchant-redeemed', 'customer-content'] },
      { short: 'Talk directly', badge: '7', from: 'customer', to: 'merchant', label: 'payment confirmation · regby_code',
        kicker: 'Nostr event · optional, direct', title: 'They message each other directly',
        body: 'After paying, the customer’s wallet messages the merchant directly; the broker never sees it. The code inside lets the merchant match the message to this exchange, so it lands in the inbox instead of a requests folder.',
        outside: out('Merchant', 'the customer’s wallet'), inside: [row('p', 'To', 'Merchant'), row('regby_code', 'Code', CODE), row('content', 'Text', CONFIRM)],
        note: 'No intent tag: this message isn’t for the broker. It always travels as NIP-17. These last two screens are sketches in the app’s style; regby-web itself ends at step 5.',
        screens: ['merchant-confirmed', 'customer-paid'] }
    ];
    const LAST = STEPS.length - 1;

    // Build the step pills
    const stepsEl = q('[data-wt-steps]');
    stepsEl.innerHTML = STEPS.map((s, i) =>
      `<li><button type="button" class="wt-pill" data-step="${i}"><span class="wt-badge" aria-hidden="true">${s.badge}</span>${s.short}</button></li>`).join('');
    const pills = [...stepsEl.querySelectorAll('.wt-pill')];

    const el = {
      m: q('[data-wt-m]'), c: q('[data-wt-c]'), kicker: q('[data-wt-kicker]'), title: q('[data-wt-title]'),
      route: q('[data-wt-route]'), from: q('[data-wt-from]'), to: q('[data-wt-to]'), label: q('[data-wt-label]'),
      body: q('[data-wt-body]'), legend: q('[data-wt-legend]'), handoff: q('[data-wt-handoff]'),
      inside: q('[data-wt-inside]'), toggle: q('[data-wt-toggle]'), insideBody: q('[data-wt-inside-body]'),
      outside: q('[data-wt-outside]'), inn: q('[data-wt-in]'), sealed: q('[data-wt-sealed]'), note: q('[data-wt-note]'),
      prev: q('[data-wt-prev]'), next: q('[data-wt-next]'), play: q('[data-wt-play]'), playLabel: q('[data-wt-play-label]'), count: q('[data-wt-count]')
    };
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const tagRows = (rows) => rows.map((r) => `<div><dt><code>${esc(r.k)}</code>${esc(r.label)}</dt><dd>${esc(r.v)}</dd></div>`).join('');

    let current = 0;
    let timer = null;

    function setInside(open) {
      el.toggle.setAttribute('aria-expanded', String(open));
      el.insideBody.hidden = !open;
    }

    function render() {
      const s = STEPS[current];
      pills.forEach((p, i) => {
        p.classList.toggle('is-current', i === current);
        p.classList.toggle('is-done', i < current);
        p.querySelector('.wt-badge').textContent = i < current ? '✓' : STEPS[i].badge;
        if (i === current) p.setAttribute('aria-current', 'step'); else p.removeAttribute('aria-current');
      });
      el.m.src = SCREEN(s.screens[0]); el.m.alt = 'Merchant’s screen: ' + ALT[s.screens[0]];
      el.c.src = SCREEN(s.screens[1]); el.c.alt = 'Customer’s screen: ' + ALT[s.screens[1]];
      el.kicker.textContent = s.kicker;
      el.title.textContent = s.title;
      el.body.textContent = s.body;
      el.route.hidden = !s.from;
      if (s.from) { el.from.innerHTML = who(s.from); el.to.innerHTML = who(s.to); el.label.textContent = s.label; }
      el.legend.hidden = current !== 0;
      el.handoff.hidden = !s.handoff;
      el.inside.hidden = !s.inside;
      setInside(false);
      if (s.inside) {
        el.outside.innerHTML = tagRows(s.outside);
        el.inn.innerHTML = tagRows(s.inside);
        el.sealed.textContent = 'Sealed inside: only ' + (s.to === 'broker' ? 'the broker' : 'the ' + s.to) + ' can open it';
        el.note.hidden = !s.note;
        el.note.textContent = s.note || '';
      }
      el.prev.disabled = current === 0;
      el.next.disabled = current === LAST;
      el.count.textContent = current === 0 ? 'Overview' : 'Step ' + current + ' of ' + LAST;
      const playing = !!timer;
      el.play.classList.toggle('is-playing', playing);
      el.playLabel.textContent = playing ? 'Pause' : (current === LAST ? 'Replay' : 'Play');
    }

    function stop() { clearInterval(timer); timer = null; }
    function go(i) { stop(); current = Math.max(0, Math.min(LAST, i)); render(); }
    function togglePlay() {
      if (timer) { stop(); render(); return; }
      if (current === LAST) current = 0;
      timer = setInterval(() => {
        current += 1;
        if (current >= LAST) { current = LAST; stop(); }
        render();
      }, 4500);
      render();
    }

    stepsEl.addEventListener('click', (e) => { const b = e.target.closest('[data-step]'); if (b) go(Number(b.dataset.step)); });
    el.prev.addEventListener('click', () => go(current - 1));
    el.next.addEventListener('click', () => go(current + 1));
    el.play.addEventListener('click', togglePlay);
    el.toggle.addEventListener('click', () => setInside(el.toggle.getAttribute('aria-expanded') !== 'true'));

    // Preload every screen so stepping never flashes an empty phone
    window.addEventListener('load', () => {
      STEPS.forEach((s) => s.screens.forEach((n) => { const img = new Image(); img.src = SCREEN(n); }));
    });

    render();
  }

  /* ------------------------------------------------------------------ 5 */
  function initDemo() {
    const root = document.querySelector('[data-demo]');
    if (!root) return;
    const q = (s) => root.querySelector(s);
    const qa = (s) => [...root.querySelectorAll(s)];

    const TEXT = 'defito://base/0x075e…&amount=EURC:1.00&order_id=9f2c…&valid_until=1750580100';
    const FAIL = { notfound: 'Code not found', expired: 'Code expired', used: 'Error encountered' };
    const digits = qa('[data-digit]');
    const inputs = qa('[data-input]');
    const shownDigits = qa('[data-shown-digit]');
    const pairsEl = q('[data-pairs]');
    const el = {
      redeemed: q('[data-m-redeemed]'), expired: q('[data-m-expired]'), live: q('[data-m-live]'), timer: q('[data-timer]'),
      idle: q('[data-c-idle]'), busy: q('[data-c-busy]'), fail: q('[data-c-fail]'), failTitle: q('[data-fail-title]'),
      content: q('[data-c-content]'), text: q('[data-c-text]'), copyLabel: q('[data-copy-label]'),
      inputsRow: q('[data-inputs]'), shownRow: q('[data-shown]'), paste: q('[data-paste]'), clear: q('[data-clear]')
    };
    el.text.textContent = TEXT;

    const s = { code: '', expiresAt: 0, redeemed: false, phase: 'idle', fail: '' };
    let wait = null, copyT = null;

    function newCode() {
      let c = '';
      for (let i = 0; i < 8; i++) c += Math.floor(Math.random() * 10);
      s.code = c; s.expiresAt = Date.now() + 60000; s.redeemed = false;
      resetCustomer();
    }
    function resetCustomer() {
      clearTimeout(wait);
      s.phase = 'idle'; s.fail = '';
      inputs.forEach((i) => { i.value = ''; });
      render();
    }
    function redeem(c) {
      s.phase = 'busy';
      inputs.forEach((inp, i) => { inp.value = c.slice(i * 2, i * 2 + 2); });
      render();
      clearTimeout(wait);
      wait = setTimeout(() => {
        if (c !== s.code) fail('notfound');
        else if (Date.now() >= s.expiresAt) fail('expired');
        else if (s.redeemed) fail('used');
        else { s.redeemed = true; s.phase = 'shown'; shownDigits.forEach((d, i) => { d.textContent = c.slice(i * 2, i * 2 + 2); }); render(); }
      }, prefersReducedMotion() ? 0 : 700);
    }
    function fail(kind) {
      s.phase = 'fail'; s.fail = kind;
      inputs.forEach((i) => { i.value = ''; });
      render();
    }

    function render() {
      const left = s.code ? Math.max(0, Math.ceil((s.expiresAt - Date.now()) / 1000)) : 60;
      const expired = !!s.code && left === 0 && !s.redeemed;
      el.redeemed.hidden = !s.redeemed;
      el.expired.hidden = !expired;
      el.live.hidden = s.redeemed || expired;
      el.timer.textContent = 'Expires in ' + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
      digits.forEach((d, i) => { d.textContent = expired ? '' : s.code.slice(i * 2, i * 2 + 2); });
      pairsEl.setAttribute('aria-label', 'ReGBY code ' + s.code.replace(/(\d\d)(?=\d)/g, '$1 '));

      el.idle.hidden = s.phase !== 'idle';
      el.busy.hidden = s.phase !== 'busy';
      el.fail.hidden = s.phase !== 'fail';
      el.failTitle.textContent = FAIL[s.fail] || '';
      el.content.hidden = s.phase !== 'shown';
      el.inputsRow.hidden = s.phase === 'shown';
      el.shownRow.hidden = s.phase !== 'shown';
      el.paste.hidden = s.phase === 'shown';
      el.clear.hidden = s.phase !== 'shown';
      el.paste.disabled = s.phase === 'busy';
      inputs.forEach((i) => { i.disabled = s.phase === 'busy'; });
    }

    inputs.forEach((inp, i) => {
      inp.addEventListener('input', () => {
        inp.value = inp.value.replace(/\D/g, '').slice(0, 2);
        if (s.phase === 'fail') { s.phase = 'idle'; render(); }
        if (inp.value.length === 2 && i < inputs.length - 1) inputs[i + 1].focus();
        const all = inputs.map((x) => x.value).join('');
        if (all.length === 8) redeem(all);
      });
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !inp.value && i > 0) inputs[i - 1].focus();
      });
      inp.addEventListener('paste', (e) => {
        const d = ((e.clipboardData && e.clipboardData.getData('text')) || '').replace(/\D/g, '');
        if (!d) return;
        e.preventDefault();
        if (d.length >= 8) redeem(d.slice(0, 8));
        else { inp.value = d.slice(0, 2); inp.dispatchEvent(new Event('input')); }
      });
    });

    // "Paste" stands in for the clipboard: it pastes the merchant's code
    el.paste.addEventListener('click', () => { if (s.phase !== 'busy') redeem(s.code); });
    el.clear.addEventListener('click', resetCustomer);
    qa('[data-new-code]').forEach((b) => b.addEventListener('click', newCode));
    q('[data-copy-code]').addEventListener('click', () => copyToClipboard(s.code));
    q('[data-copy-npub]').addEventListener('click', () => copyToClipboard('npub1…4k2q'));
    q('[data-copy-text]').addEventListener('click', () => {
      copyToClipboard(TEXT);
      el.copyLabel.textContent = 'Copied';
      clearTimeout(copyT);
      copyT = setTimeout(() => { el.copyLabel.textContent = 'Copy Content'; }, 1500);
    });

    newCode();
    setInterval(render, 500);
  }

  /* ------------------------------------------------------------------ 6 */
  function initLifecycle() {
    const root = document.querySelector('[data-lifecycle]');
    if (!root) return;
    const q = (s) => root.querySelector(s);
    const range = q('[data-life-range]');
    const used = q('[data-life-used]');
    const usedLabel = q('[data-life-used-label]');
    const zones = [...root.querySelectorAll('[data-zone]')];
    const legend = [...root.querySelectorAll('[data-legend]')];
    const COLORS = ['#2ca05e', '#e8b62c', '#e04b47', '#3364af'];
    const H = 3600;

    // The slider is not to scale: each zone gets its own share of the track
    const ageFromSlider = (p) =>
      p < 250 ? (p / 250) * 60
      : p < 500 ? 60 + ((p - 250) / 250) * (H - 60)
      : p < 850 ? H + ((p - 500) / 350) * (71 * H)
      : 72 * H + ((p - 850) / 150) * 24 * H;
    const fmt = (s) => {
      if (s < 60) return Math.round(s) + ' s';
      if (s < H) return Math.round(s / 60) + ' min';
      if (s < 72 * H) return Math.round(s / H) + ' h';
      const h = Math.round(s / H);
      return Math.floor(h / 24) + ' d ' + (h % 24) + ' h';
    };
    function answer(zone, isUsed) {
      if (zone === 0 && isUsed) return ['regby_code_already_redeemed', 'Someone else redeemed it first. This customer is turned away, and the merchant is warned to confirm with the customer and start over with a new code.', '#e04b47'];
      if (zone === 0) return ['regby_content', 'The customer gets the text, and the merchant is told who took it.'];
      if (zone === 1) return ['regby_code_expired', 'Past its minute, used or not. The merchant has to generate a new code.'];
      if (zone === 2) return ['regby_code_locked', 'Still on the broker’s books, so the number can’t be handed out to anyone else yet.'];
      return ['regby_code_not_found', 'Older than 72 hours, so the broker has forgotten it. The same eight digits may now be issued again.'];
    }
    function update() {
      const p = Number(range.value);
      const age = ageFromSlider(p);
      const zone = age < 60 ? 0 : age < H ? 1 : age < 72 * H ? 2 : 3;
      const text = fmt(age);
      q('[data-life-age]').textContent = text;
      range.setAttribute('aria-valuetext', text);
      q('[data-life-marker]').style.left = (p / 10) + '%';
      zones.forEach((z, i) => z.classList.toggle('is-active', i === zone));
      legend.forEach((l, i) => l.classList.toggle('is-active', i === zone));
      used.disabled = zone !== 0;
      usedLabel.classList.toggle('is-disabled', zone !== 0);
      const [intent, txt, dot] = answer(zone, used.checked);
      q('[data-life-intent]').textContent = intent;
      q('[data-life-text]').textContent = txt;
      q('[data-life-dot]').style.background = dot || COLORS[zone];
    }
    range.addEventListener('input', update);
    used.addEventListener('change', update);
    update();
  }

  initMenu();
  initVideo();
  initStatement();
  initWalkthrough();
  initDemo();
  initLifecycle();
})();
