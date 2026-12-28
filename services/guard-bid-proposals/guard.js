(() => {
  const $ = id => document.getElementById(id);

  // Chart: the lines grow once from the score each company got to the most it could have reached.
  const chart = $('chart');
  if (chart && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    chart.classList.add('anim');
    const seen = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { chart.classList.add('go'); seen.disconnect(); }
    }, { threshold: 0.25 });
    seen.observe(chart.querySelector('.plot'));
  }

  // Calculator
  const FEE = 490;
  const read = id => {
    const el = $(id), raw = el.value.trim().replace(/[$,%\s]/g, '');
    const n = raw === '' ? null : /^\d*\.?\d+$|^\d+\.$/.test(raw) ? Number(raw) : NaN;
    el.toggleAttribute('aria-invalid', false);
    if (Number.isNaN(n)) el.setAttribute('aria-invalid', 'true');
    return n;
  };
  const pts = n => (Math.round(n * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 });
  const usd = n => '$' + (n < 100 ? Math.round(n * 100) / 100 : Math.round(n)).toLocaleString('en-US', { maximumFractionDigits: 2 });
  const show = (box, parts) => {
    const nodes = parts.map(([tag, text, cls]) => {
      const el = document.createElement(tag);
      el.textContent = text;
      if (cls) el.className = cls;
      return el;
    });
    if (box.textContent !== nodes.map(n => n.textContent).join('')) box.replaceChildren(...nodes);
  };

  function score() {
    const total = read('c-total'), pmax = read('c-pmax'), win = read('c-win'), you = read('c-you'), price = read('c-price');
    const out = $('score-out');
    const bad = text => show(out, [['p', text, 'bad']]);
    if ([total, pmax, win, you, price].some(Number.isNaN)) return bad('Use numbers only.');
    if ([total, pmax, win, you].includes(null)) return show(out, [['p', 'Fill in the first four and the answer shows up here.']]);
    if (total <= 0) return bad('The most points a company could get has to be more than zero.');
    if (pmax > total) return bad("Price can't be worth more than the whole bid. Check those two.");
    if (win <= you) return bad("The winner's score should be higher than yours. Check those two.");
    const gap = win - you;
    if (price === null) {
      if (gap > pmax) return show(out, [
        ['strong', "Price can't explain all of it."],
        ['p', `You were ${pts(gap)} points behind and price was only worth ${pts(pmax)}. At least ${pts(gap - pmax)} went somewhere else.`],
        ['p', "Ask the agency for your score in each section. We'll write that request for you, free."]]);
      return show(out, [
        ['strong', "You can't tell from the total."],
        ['p', `You were ${pts(gap)} points behind and price was worth ${pts(pmax)}. It could be the price, the writing or some of each.`],
        ['p', "Ask the agency for your score in each section. We'll write that request for you, free."]]);
    }
    if (price > pmax) return bad('Your points for price are more than price was worth. Check those two.');
    if (price > you) return bad('Your points for price are more than your whole score. Check those two.');
    const top = Math.max(you, total - pmax + price);
    const math = ['p', `${pts(total)} − ${pts(pmax)} + ${pts(price)} = ${pts(total - pmax + price)}`, 'math'];
    const eps = 0.005;
    if (top < win - eps) return show(out, [
      ['strong', 'No, not at that price.'],
      ['p', `Full marks on everything else would have left you at ${pts(top)}. The winner had ${pts(win)}.`], math]);
    if (top <= win + eps) return show(out, [
      ['strong', 'Only enough to tie.'],
      ['p', `Full marks on everything else would have taken you to ${pts(top)}, the same as the winner.`], math]);
    const room = (total - pmax) - (you - price);
    show(out, [
      ['strong', 'Yes, it was possible.'],
      ['p', `Full marks on everything else would have taken you to ${pts(top)}. The winner had ${pts(win)}. You needed more than ${pts(gap)} of the ${pts(room)} points you left outside price.`], math]);
  }

  function cost() {
    const value = read('k-value'), years = read('k-years'), margin = read('k-margin'), hours = read('k-hours'), rate = read('k-rate');
    const out = $('cost-out'), parts = [];
    if ([value, years, margin, hours, rate].some(Number.isNaN)) return show(out, [['p', 'Use numbers only.', 'bad']]);
    if (margin > 100) return show(out, [['p', "Profit can't be more than 100%.", 'bad']]);
    if (![value, years, margin].includes(null)) {
      const profit = value * years * margin / 100;
      parts.push(['strong', `${usd(profit)} in profit you missed`],
        ['p', `${usd(value)} × ${pts(years)} ${years === 1 ? 'year' : 'years'} × ${pts(margin)}%, if you'd kept the contract the whole time.`, 'math']);
      const n = Math.floor(profit / FEE);
      if (n >= 2) parts.push(['p', `One win like that would pay for ${n.toLocaleString('en-US')} proposals at ${usd(FEE)}.`]);
    }
    if (![hours, rate].includes(null)) parts.push(['strong', `${usd(hours * rate)} in time you spent`],
      ['p', `${pts(hours)} ${hours === 1 ? 'hour' : 'hours'} × ${usd(rate)}`, 'math']);
    show(out, parts.length ? parts : [['p', 'Yearly pay × years × profit is what you missed. Hours × cost per hour is what you spent.']]);
  }
  for (const [id, run] of [['calc-score', score], ['calc-cost', cost]]) {
    $(id).addEventListener('input', run);
    $(id).addEventListener('submit', e => e.preventDefault());
    run();
  }

  // One real, unnamed line from the chart above.
  $('c-example').addEventListener('click', () => {
    Object.entries({ 'c-total': '100', 'c-pmax': '30', 'c-win': '94.32', 'c-you': '78.98', 'c-price': '18.33' }).forEach(([id, v]) => { $(id).value = v; });
    score();
  });

  // Contact form. It only sends from the real site.
  const form = $('lead'), status = $('lead-status'), button = form.querySelector('[type=submit]');
  const contact = 'sofia.delgado@sovtiva.com';
  const live = /(^|\.)sovtiva\.com$/.test(location.hostname);
  const say = (...nodes) => { status.replaceChildren(...nodes); status.hidden = false; status.focus(); };
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled || !form.reportValidity()) return;
    if (!live) return say('This is a preview, so nothing was sent.');
    button.disabled = true;
    button.textContent = 'Sending…';
    try {
      const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('not accepted');
      form.reset();
      say("Got it. We'll write back to you by email. Check spam if you don't see us.");
      if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', { method: 'formspree', form_id: 'guard_bid_proposals', inquiry_source: 'guard-bid-proposals' });
    } catch {
      const get = k => new FormData(form).get(k) || '';
      const link = document.createElement('a');
      link.href = `mailto:${contact}?subject=${encodeURIComponent('Guard bid: ' + get('category'))}&body=${encodeURIComponent(`${get('message')}\n\n${get('name')}\n${get('organization')}\n${get('email')}`)}`;
      link.textContent = contact;
      say("That didn't go through. What you typed is still here, so try again or email it to ", link, '.');
    } finally {
      button.disabled = false;
      button.textContent = 'Send it';
    }
  });
})();
