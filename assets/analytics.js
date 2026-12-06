/* sovtiva website analytics. No Google request is made before opt-in. */
(() => {
  'use strict';

  const measurementId = 'G-M3D4CMY2XM';
  const consentKey = 'sovtiva_analytics_consent_v2';
  const disableKey = 'ga-disable-' + measurementId;
  let choice = null, loaded = false, bannerOpen = false;
  window[disableKey] = true;
  const currentLanguage = () => (document.documentElement.lang || '').toLowerCase().startsWith('es') ? 'es' : 'en';

  function storedChoice() {
    try { return localStorage.getItem(consentKey); } catch (_) { return null; }
  }

  function rememberChoice(value) {
    choice = value;
    try { localStorage.setItem(consentKey, value); } catch (_) { /* Session-only consent. */ }
  }

  function enableAnalytics() {
    if (choice !== 'yes' || loaded) return;
    loaded = true;
    window[disableKey] = false;

    // Preserve campaign attribution without sending arbitrary query parameters
    // (which may contain names, emails or other information) to Analytics.
    const publicUrl = new URL(window.location.href);
    const campaignKeys = new Set(['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'from']);
    for (const key of [...publicUrl.searchParams.keys()]) {
      const value = publicUrl.searchParams.get(key) || '';
      if (!campaignKeys.has(key.toLowerCase()) || !/^[a-z0-9_-]{1,64}$/i.test(value) || /\d{7,}/.test(value)) {
        publicUrl.searchParams.delete(key);
      }
    }
    publicUrl.hash = '';
    // Keep the referring website, but strip its query string and fragment.
    let safeReferrer = '';
    try {
      const referrer = document.referrer && new URL(document.referrer);
      if (referrer && /^https?:$/.test(referrer.protocol)) safeReferrer = referrer.origin;
    } catch (_) { /* An invalid referrer should not prevent the visit. */ }

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { if (choice === 'yes' && !window[disableKey]) window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      send_page_view: true,
      page_location: publicUrl.toString(),
      page_referrer: safeReferrer,
      page_title: document.title,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });

    const script = document.createElement('script');
    script.id = 'sovtiva-ga-script';
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
    document.head.appendChild(script);
  }

  function stopAnalytics() {
    // Stop new events before touching storage; already transmitted data cannot be recalled.
    window[disableKey] = true;
    choice = 'no';
    window.gtag = undefined;
    const script = document.getElementById('sovtiva-ga-script');
    if (script) script.remove();
    try {
      const names = document.cookie.split(';').map(c => c.trim().split('=')[0]).filter(n => /^_ga(?:_|$)/.test(n));
      const host = location.hostname;
      const domains = ['', host, '.' + host];
      if (host === 'sovtiva.com' || host.endsWith('.sovtiva.com')) domains.push('.sovtiva.com');
      for (const name of names) for (const domain of domains) {
        document.cookie = name + '=; Max-Age=0; path=/' + (domain ? '; domain=' + domain : '');
      }
    } catch (_) { /* Browser restrictions may prevent removal of some cookies. */ }
  }

  function askConsent() {
    if (bannerOpen) return;
    bannerOpen = true;
    const style = document.createElement('style');
    style.textContent = `
      #sovtiva-analytics-choice { position:fixed; bottom:18px; left:18px; right:18px; z-index:9999;
        max-width:560px; padding:19px 21px; border:1px solid #d4cbc1; border-radius:15px;
        background:#f4eee6; box-shadow:0 12px 36px rgba(20,23,23,.20); color:#22252a;
        font:14px/1.5 system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif; }
      #sovtiva-analytics-choice strong { display:block; font-size:15px; margin-bottom:5px; }
      #sovtiva-analytics-choice p { margin:0 0 14px; max-width:48ch; }
      #sovtiva-analytics-choice .actions { display:flex; flex-wrap:wrap; gap:10px; }
      #sovtiva-analytics-choice button { cursor:pointer; padding:9px 15px; font:600 13px system-ui,sans-serif;
        border-radius:8px; border:1px solid #383e42; }
      #sovtiva-analytics-yes { color:#fff; background:#383e42; }
      #sovtiva-analytics-no { color:#383e42; background:transparent; }
      #sovtiva-analytics-choice button:focus-visible { outline:3px solid #568fc4; outline-offset:2px; }
      @media (max-width:600px) { #sovtiva-analytics-choice { bottom:10px; left:10px; right:10px; padding:16px; } }
    `;
    if (!document.getElementById('sovtiva-consent-style')) { style.id = 'sovtiva-consent-style'; document.head.appendChild(style); }

    const banner = document.createElement('section');
    banner.id = 'sovtiva-analytics-choice';
    banner.setAttribute('role', 'region');
    const title = document.createElement('strong');
    const description = document.createElement('p');
    const privacy = document.createElement('a');
    privacy.href = '/website-privacy/';
    privacy.style.cssText = 'display:inline-block;color:#20586a;text-decoration:underline;margin:0 0 12px;';
    const actions = document.createElement('div');
    actions.className = 'actions';
    const yes = document.createElement('button');
    yes.type = 'button';
    yes.id = 'sovtiva-analytics-yes';
    const close = document.createElement('button');
    close.type = 'button';
    close.id = 'sovtiva-analytics-close';
    const no = document.createElement('button');
    no.type = 'button';
    no.id = 'sovtiva-analytics-no';
    const translateChoice = () => {
      const spanish = currentLanguage() === 'es';
      banner.setAttribute('aria-label', spanish ? 'Preferencias de analítica' : 'Analytics preferences');
      title.textContent = spanish ? 'Preferencias de analítica' : 'Analytics preferences';
      description.textContent = spanish
        ? 'Google Analytics es opcional. Si aceptas, medirá visitas y solicitudes exitosas. No enviamos el contenido de formularios. Puedes cambiar tu decisión desde estas preferencias. Si vuelves a aceptar después de retirar tu permiso, la analítica se reanudará al cargar otra página.'
        : 'Google Analytics is optional. If allowed, it measures visits and successful inquiries. We do not send form contents. Change your choice at any time using these preferences. If you opt in again after withdrawal, analytics resumes on the next page load.';
      privacy.href = '/website-privacy/#' + (spanish ? 'es' : 'en');
      privacy.textContent = spanish ? 'Aviso de privacidad del sitio' : 'Website privacy notice';
      yes.textContent = spanish ? 'Aceptar analítica' : 'Allow analytics';
      no.textContent = spanish ? 'Rechazar analítica' : 'Decline analytics';
      close.textContent = spanish ? 'Cerrar' : 'Close';
    };
    const dismiss = () => {
      document.removeEventListener('sovtiva:language', translateChoice);
      banner.remove();
      bannerOpen = false;
      document.getElementById('sovtiva-analytics-preferences')?.focus();
    };

    yes.addEventListener('click', () => {
      rememberChoice('yes');
      dismiss();
      // Re-consent takes effect on the next page load after withdrawal.
      if (loaded && window[disableKey]) return;
      enableAnalytics();
    });
    no.addEventListener('click', () => {
      rememberChoice('no');
      stopAnalytics();
      dismiss();
    });
    close.addEventListener('click', dismiss);
    banner.addEventListener('keydown', e => { if (e.key === 'Escape') dismiss(); });
    actions.append(yes, no, close);
    banner.append(title, description, privacy, actions);
    translateChoice();
    document.addEventListener('sovtiva:language', translateChoice);
    document.body.appendChild(banner);
    yes.focus();
  }

  function init() {
    choice = storedChoice();
    const button = document.createElement('button');
    button.type = 'button';
    button.id = 'sovtiva-analytics-preferences';
    button.style.cssText = 'font:inherit;color:inherit;background:transparent;border:1px solid currentColor;border-radius:4px;padding:.5rem .75rem;cursor:pointer;margin:1rem;';
    const privacy = document.createElement('a');
    privacy.style.cssText = 'display:inline-block;text-decoration:underline;margin:1rem;';
    const translate = () => { const es = currentLanguage() === 'es'; button.textContent = es ? 'Preferencias de analítica' : 'Analytics preferences'; privacy.href = '/website-privacy/#' + (es ? 'es' : 'en'); privacy.textContent = es ? 'Aviso de privacidad' : 'Website privacy'; };
    translate();
    button.addEventListener('click', askConsent);
    document.addEventListener('sovtiva:language', translate);
    (document.querySelector('footer') || document.body).append(privacy, button);
    window.addEventListener('storage', event => {
      if (event.key !== consentKey && event.key !== null) return;
      const next = storedChoice();
      if (next === 'yes') { choice = next; if (!loaded) enableAnalytics(); }
      else stopAnalytics();
    });
    if (choice === 'yes') enableAnalytics();
    else if (choice !== 'no') askConsent();
    else stopAnalytics();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
