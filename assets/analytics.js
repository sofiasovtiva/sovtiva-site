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
    const campaignAllowlist = Object.fromEntries(Object.entries({"from":["ai-connectors-research","ai-discovery","ai-discovery-es","ai-search-audit","ai-search-visibility","ai-search-visibility-es","art-provenance","business-model-ai-economics","china-star50-ai-correction-2026","cinematic-video-research","claude-for-legal-artifacts-2026","conectores-ia-research-es","connectors-article","connectors-articulo-es","custom-software-bottom","custom-software-hero","custom-software-nav","design-diary-2026","design-diary-es-2026","direct","editorial-web-design-2026","ei-business-case-en","ei-business-case-es","ei-hub-en","ei-hub-es","ei-procurement-en","ei-procurement-es","ei-providers-en","ei-providers-es","ei-readiness-en","ei-readiness-es","enterprise-ai-crm","enterprise-ai-customer-ops","enterprise-ai-en","enterprise-ai-es","enterprise-ai-integration","enterprise-ai-operations","enterprise-ai-solutions","fable-viral-factcheck","four-open-source-design-video-repos-sovtiva-2026","google-genie-4-world-model-2026","google-suncatcher-gemma-4-space-2026","higgsfield-code-first-factcheck","home-business-requirement","home-enterprise-ai","hubspot-readiness-en-2026","hubspot-readiness-es-2026","instagram-api-meta-oficial-automatizacion-segura-2026","instagram-reels-guide","jean-phil-article","journal","journal-ai-automation-consultant","journal-automation-partners","journal-automatizacion-conciliacion-pagos","journal-automatizacion-ia-mexico","journal-automatizar-cotizaciones-whatsapp","journal-enterprise-ai-acceptance-en","journal-enterprise-ai-acceptance-es","journal-motion-design","journal-nav","journal-reading-room","journal-repair-or-rebuild-crm-integration","journal-what-sovtiva-does","microsoft-exchange-outage-2026","minimax-voice","mischief-1-neuron-derived-video-2026","motion-skills-investigation","muse-spark","nvidia-nemotron-3-5-transcribe-2026","open-source-research","opencode-free-models","original-instagram-reels-research-not-seven-viral-prompts-2026","oss-business-signals-2026-es","oss-content-distribution-2026-es","oss-customer-ops-crm-2026-es","oss-production-quality-2026-es","paid-views","paid-views-economics","paid-views-es","partner-match-bottom","partner-match-hero","partner-match-nav","partner-network-bottom","partner-network-nav","partner-network-workflow-review","partner-research","partner-series","portfolio-bottom","portfolio-footer","reddit-google-ai-search-traffic-2026","remotion-reel-editor","remotion-reel-editor-es","research","research-es","sam-altman-ram-cloud-local-ai-2026","seo-automatizacion-mx","seo-web-diseno-mx","seo-whatsapp-crm-en","seo-whatsapp-crm-es","simulon-reality-aware-rendering-2026","siri-ai-ios27","solution-ai","solution-commerce","solution-data","solution-digital","solution-mobile","solution-operations","solution-product","solution-support","solution-systems","solution-talent","solution-testing","solution-cloud","solution-emerging","solution-recruiting","solution-employment","solution-compliance","solution-pentest","solution-security","solution-managed-it","solution-ai-governance","solution-shipping","solution-fulfillment","solution-payments","solutions-data","solutions-operations","solutions-revenue","sov-jnl-aic-20261106","sov-pbl-20261110-1","sov-pbl-20261110-2","sov-pbl-20261110-3","sov-pbl-20261110-4","sov-pbl-20261110-5","sovtiva-design-diary","sovtiva-design-diary-es","ssemble-es","ssemble-es-article","ssemble-research","tiktok_hub","uncensored-ai-local-vs-cloud-agents-reverse-engineering-2026","video-editor","video-research-series","website-design-research-2026","workflow-lab"],"utm_source":["facebook","tiktok"],"utm_medium":["organic_social"],"utm_campaign":["enterprise_acceptance_202612","research_wave05","sovtiva_tiktok_hub_202611"],"utm_content":["ai-search-visibility-2026","automate","automatizacion-ia-empresas-mexico","best-websites-design-systems-2026","connectors","consultant","crm-spreadsheet-workflow-automation","customer","en_checklist","es_checklist","genie4","higgsfield-mcp-tokyo-manhattan-singing-fact-check-2026","legal","microsoft-365-exchange-outage-november-12-2026","minimax-ai-voice-business-2026","mischief","nemotron","profit","ram","reddit","simulon","social","star50","suncatcher","voice","websites","when-to-automate-spreadsheets"]}).map(([key, values]) => [key, new Set(values)]));
    const params = publicUrl.searchParams;
    const sourceEntries = [...params.entries()].filter(([key]) => key.toLowerCase() === 'from');
    const rawSource = sourceEntries.length === 1 && sourceEntries[0][0] === 'from' ? sourceEntries[0][1] : null;
    const ambiguousSource = sourceEntries.length > 0 && rawSource === null;
    const safeInquirySource = ambiguousSource ? 'unattributed' : rawSource === null || rawSource === '' ? 'direct' : campaignAllowlist.from.has(rawSource) && /^[a-z0-9_-]{1,100}$/.test(rawSource) ? rawSource : 'unattributed';
    const safeCampaign = new URLSearchParams();
    for (const [key, value] of publicUrl.searchParams.entries()) {
      const normalized = key.toLowerCase();
      if (normalized === 'from' && (ambiguousSource || key !== 'from' || value !== safeInquirySource)) continue;
      if (Object.hasOwn(campaignAllowlist, normalized) && campaignAllowlist[normalized].has(value) && !safeCampaign.has(normalized) && /^[a-z0-9_-]{1,100}$/i.test(value) ) {
        safeCampaign.set(normalized, value);
      }
    }
    publicUrl.search = safeCampaign.toString();
    publicUrl.hash = '';
    // Keep the referring website, but strip its query string and fragment.
    let safeReferrer = '';
    try {
      const referrer = document.referrer && new URL(document.referrer);
      if (referrer && /^https?:$/.test(referrer.protocol)) safeReferrer = referrer.origin;
    } catch (_) { /* An invalid referrer should not prevent the visit. */ }

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      if (choice !== 'yes' || window[disableKey]) return;
      if (arguments[0] === 'event' && arguments[1] === 'generate_lead') {
        const payload = arguments[2] || {};
        window.dataLayer.push(['event', 'generate_lead', {method:'formspree',form_id:'ai_review',inquiry_source: safeInquirySource === payload.inquiry_source ? safeInquirySource : 'unattributed',inquiry_type: payload.inquiry_type === 'partner_referral' && safeInquirySource !== 'unattributed' ? 'partner_referral' : 'enterprise_partner_inquiry'}]);
        return;
      }
      window.dataLayer.push(arguments);
    };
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
      #sovtiva-analytics-choice .brief, #sovtiva-analytics-choice .details-toggle { display:none; }
      @media (max-width:600px) {
        #sovtiva-analytics-choice { bottom:10px; left:10px; right:10px; padding:12px; box-sizing:border-box;
          max-height:calc(100vh - 20px); max-height:calc(100dvh - 20px); overflow:auto; overflow-wrap:anywhere; }
        #sovtiva-analytics-choice .brief { display:block; margin:0; max-width:none; }
        #sovtiva-analytics-choice button { min-height:44px; padding:5px 4px; white-space:normal; line-height:16px; }
        #sovtiva-analytics-choice .details-toggle { display:block; background:transparent; color:#20586a;
          border:0; text-decoration:underline; margin-bottom:4px; }
        #sovtiva-analytics-choice .details-toggle[aria-expanded="false"] + div { display:none; }
        #sovtiva-analytics-choice .actions { display:grid; grid-template-columns:2fr 2fr 1fr; gap:6px; }
        #sovtiva-analytics-choice .actions button { min-width:0; }
        #sovtiva-analytics-no { color:#fff; background:#383e42; }
      }
    `;
    if (!document.getElementById('sovtiva-consent-style')) { style.id = 'sovtiva-consent-style'; document.head.appendChild(style); }

    const banner = document.createElement('section');
    banner.id = 'sovtiva-analytics-choice';
    banner.setAttribute('role', 'region');
    const brief = document.createElement('p');
    brief.className = 'brief';
    const details = document.createElement('div');
    details.id = 'sovtiva-analytics-details';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'details-toggle';
    toggle.setAttribute('aria-controls', details.id);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', toggle.getAttribute('aria-expanded') === 'false' ? 'true' : 'false');
    });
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
      brief.textContent = spanish
        ? 'Google Analytics es opcional y mide visitas y solicitudes exitosas.'
        : 'Google Analytics is optional and measures visits and successful inquiries.';
      toggle.textContent = spanish ? 'Detalles' : 'Details';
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
      document.getElementById('sovtiva-analytics-preferences')?.focus({ preventScroll: true });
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
    details.append(title, description, privacy);
    banner.append(brief, toggle, details, actions);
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
    const mount = document.querySelector('[data-analytics-preferences]');
    const privacy = mount?.querySelector('[data-website-privacy]') || document.createElement('a');
    privacy.style.cssText = 'display:inline-block;text-decoration:underline;margin:1rem;';
    const translate = () => { const es = currentLanguage() === 'es'; button.textContent = es ? 'Preferencias de analítica' : 'Analytics preferences'; privacy.href = '/website-privacy/#' + (es ? 'es' : 'en'); privacy.textContent = es ? 'Aviso de privacidad' : 'Website privacy'; };
    translate();
    button.addEventListener('click', askConsent);
    document.addEventListener('sovtiva:language', translate);
    (mount || document.querySelector('footer') || document.body).append(privacy, button);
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
