(() => {
  const form = document.getElementById('review-form');
  const status = document.getElementById('review-status');
  const fallback = document.getElementById('review-fallback');
  const output = document.getElementById('review-copy-text');
  const copyButton = document.getElementById('review-copy');
  const submitButton = form?.querySelector('[type="submit"]');
  if (!form || !status || !fallback || !output || !copyButton || !submitButton) return;

  const params = new URLSearchParams(location.search);
  // Only the public neutral attribution allowlist is admitted to the inquiry payload.
  const sourceEntries = [...params.entries()].filter(([key]) => key.toLowerCase() === 'from');
  const rawSource = sourceEntries.length === 1 && sourceEntries[0][0] === 'from' ? sourceEntries[0][1] : null;
  const ambiguousSource = sourceEntries.length > 0 && rawSource === null;
  const neutralSources = new Set(["ai-connectors-research","ai-discovery","ai-discovery-es","ai-search-audit","ai-search-visibility","ai-search-visibility-es","art-provenance","business-model-ai-economics","china-star50-ai-correction-2026","cinematic-video-research","claude-for-legal-artifacts-2026","conectores-ia-research-es","connectors-article","connectors-articulo-es","custom-software-bottom","custom-software-hero","custom-software-nav","design-diary-2026","design-diary-es-2026","direct","editorial-web-design-2026","ei-business-case-en","ei-business-case-es","ei-hub-en","ei-hub-es","ei-procurement-en","ei-procurement-es","ei-providers-en","ei-providers-es","ei-readiness-en","ei-readiness-es","enterprise-ai-crm","enterprise-ai-customer-ops","enterprise-ai-en","enterprise-ai-es","enterprise-ai-integration","enterprise-ai-operations","enterprise-ai-solutions","fable-viral-factcheck","four-open-source-design-video-repos-sovtiva-2026","google-genie-4-world-model-2026","google-suncatcher-gemma-4-space-2026","higgsfield-code-first-factcheck","home-business-requirement","home-enterprise-ai","hubspot-readiness-en-2026","hubspot-readiness-es-2026","instagram-api-meta-oficial-automatizacion-segura-2026","instagram-reels-guide","jean-phil-article","journal","journal-ai-automation-consultant","journal-automation-partners","journal-automatizacion-conciliacion-pagos","journal-automatizacion-ia-mexico","journal-automatizar-cotizaciones-whatsapp","journal-enterprise-ai-acceptance-en","journal-enterprise-ai-acceptance-es","journal-motion-design","journal-nav","journal-reading-room","journal-repair-or-rebuild-crm-integration","journal-what-sovtiva-does","microsoft-exchange-outage-2026","minimax-voice","mischief-1-neuron-derived-video-2026","motion-skills-investigation","muse-spark","nvidia-nemotron-3-5-transcribe-2026","open-source-research","opencode-free-models","original-instagram-reels-research-not-seven-viral-prompts-2026","oss-business-signals-2026-es","oss-content-distribution-2026-es","oss-customer-ops-crm-2026-es","oss-production-quality-2026-es","paid-views","paid-views-economics","paid-views-es","partner-match-bottom","partner-match-hero","partner-match-nav","partner-network-bottom","partner-network-nav","partner-network-workflow-review","partner-research","partner-series","portfolio-bottom","portfolio-footer","reddit-google-ai-search-traffic-2026","remotion-reel-editor","remotion-reel-editor-es","research","research-es","sam-altman-ram-cloud-local-ai-2026","seo-automatizacion-mx","seo-web-diseno-mx","seo-whatsapp-crm-en","seo-whatsapp-crm-es","simulon-reality-aware-rendering-2026","siri-ai-ios27","solution-ai","solution-commerce","solution-data","solution-digital","solution-mobile","solution-operations","solution-product","solution-support","solution-systems","solution-talent","solution-testing","solution-cloud","solution-emerging","solution-recruiting","solution-employment","solution-compliance","solution-pentest","solution-security","solution-managed-it","solution-ai-governance","solution-shipping","solution-fulfillment","solution-payments","solutions-data","solutions-operations","solutions-revenue","sov-jnl-aic-20261106","sov-pbl-20261110-1","sov-pbl-20261110-2","sov-pbl-20261110-3","sov-pbl-20261110-4","sov-pbl-20261110-5","sovtiva-design-diary","sovtiva-design-diary-es","ssemble-es","ssemble-es-article","ssemble-research","tiktok_hub","uncensored-ai-local-vs-cloud-agents-reverse-engineering-2026","video-editor","video-research-series","website-design-research-2026","workflow-lab"]);
  const source = ambiguousSource ? 'unattributed' : rawSource === null || rawSource === '' ? 'direct' : neutralSources.has(rawSource) && /^[a-z0-9_-]{1,100}$/.test(rawSource) ? rawSource : 'unattributed';
  document.getElementById('review-source').value = source;
  // Legacy links remain generic inquiries; never transmit the original provider identifier.
  const capabilityCodes = new Set(["solution-product","solution-digital","solution-commerce","solution-mobile","solution-systems","solution-ai","solution-data","solution-operations","solution-talent","solution-testing","solution-cloud","solution-emerging","solution-recruiting","solution-employment","solution-compliance","solution-pentest","solution-security","solution-managed-it","solution-ai-governance","solution-shipping","solution-fulfillment","solution-payments","solution-support"]);
  const solutionCode = capabilityCodes.has(source) ? source.slice(9) : '';
  const suggestedCategory = ['talent','recruiting','employment'].includes(solutionCode) ? 'Enterprise hiring' : ['operations','compliance','shipping','fulfillment','payments'].includes(solutionCode) ? 'Business services' : solutionCode ? 'Enterprise software or technology' : '';
  const legacySource = /^partner-[a-z0-9-]+$/i.test(rawSource || '');
  const displaySource = legacySource ? 'legacy-specialist-inquiry' : source;
  function restoreInquiryAttribution() {
    document.getElementById('review-source').value = source;
    document.getElementById('review-partner').value = '';
    document.getElementById('review-solution').value = solutionCode;
  }
  restoreInquiryAttribution();
  const partnerContext = document.getElementById('review-partner-context');
  // Legacy URLs retain their attribution, not their historical service promises.
  const enterpriseRoute = true;
  const generalBusinessSources = new Set(['direct','unattributed','home-business-requirement','journal','journal-nav','research','research-es','partner-network-nav','partner-match-nav']);
  const generalBusinessRoute = generalBusinessSources.has(source) || capabilityCodes.has(source) || legacySource;
  const inquirySubject = (generalBusinessRoute ? 'Sovtiva enterprise business inquiry | ' : 'Sovtiva enterprise technology inquiry | ') + displaySource;
  if (enterpriseRoute) {
    document.getElementById('review-category').value = generalBusinessRoute ? suggestedCategory : 'Find a technology specialist';
    form.querySelector('input[name="_subject"]').value = inquirySubject;
    partnerContext.hidden = false;
    const organization = document.getElementById('review-organization');
    if (organization) { organization.closest('.enterprise-organization').hidden = false; organization.disabled = false; organization.required = true; }
  }
  const contact = 'sofia.delgado@sovtiva.com';
  const spanish = () => document.documentElement.lang === 'es';
  function translateEnterpriseContext() {
    if (!enterpriseRoute) return;
    const es = spanish();
    document.getElementById('review-partner-kicker').textContent = es ? 'PROYECTO EMPRESARIAL / POR MEDIO DE SOVTIVA' : 'ENTERPRISE PROJECT / THROUGH SOVTIVA';
    document.getElementById('review-partner-title').textContent = es ? 'Encuentra al especialista adecuado.' : 'Find the right implementation specialist.';
    document.getElementById('review-partner-description').textContent = es ? 'Sovtiva evalúa el encaje y las condiciones de referido. Los especialistas independientes cotizan, contratan y ejecutan. Solo compartimos tus datos con tu autorización.' : 'Sovtiva assesses fit and referral eligibility. Independent specialists quote, contract and deliver. We share your details only with your permission.';
    document.getElementById('review-title').textContent = generalBusinessRoute ? (es ? 'Cuéntanos qué necesita tu empresa.' : 'Tell us what your business needs.') : (es ? 'Hablemos de tu proyecto empresarial de IA.' : 'Tell us about your enterprise AI project.');
    document.querySelector('.review-lede').textContent = generalBusinessRoute ? (es ? 'Describe la necesidad, el resultado esperado y el plazo. Evaluaremos si existe un proveedor independiente adecuado.' : 'Describe the requirement, desired outcome and timing. We will assess whether an independent provider is a suitable fit.') : (es ? 'Describe el proceso, los sistemas actuales y el resultado que buscas. Evaluaremos si conviene una presentación a un especialista independiente.' : 'Describe the process, your current systems and the outcome you want. We will assess whether an independent specialist introduction makes sense.');
    document.querySelector('.review-card h2').textContent = es ? 'Cuéntanos sobre tu proyecto.' : 'Tell us about your project.';
    document.querySelector('.review-intro .review-eyebrow').textContent = es ? 'SOVTIVA / PROYECTOS EMPRESARIALES' : 'SOVTIVA / ENTERPRISE PROJECTS';
    document.querySelector('.review-steps .review-eyebrow').textContent = es ? 'CÓMO FUNCIONA' : 'HOW IT WORKS';
    document.getElementById('review-steps-title').textContent = es ? 'De los requisitos al especialista.' : 'From requirements to the right specialist.';
    document.querySelector('.review-card h2 + p').textContent = es ? 'No compartas datos confidenciales, credenciales ni archivos de clientes.' : 'Please do not share confidential data, credentials or customer files.';
    document.querySelector('label[for="review-organization"]').textContent = es ? 'Organización' : 'Organization';
    document.getElementById('review-organization').placeholder = es ? 'Nombre de tu empresa' : 'Company name';
    document.querySelector('label[for="review-email"]').textContent = es ? 'Correo empresarial' : 'Business email';
    document.querySelector('label[for="review-task"]').textContent = generalBusinessRoute ? (es ? '¿Qué necesita tu empresa?' : 'What does your business need?') : (es ? '¿Qué proceso quieres mejorar?' : 'Which workflow needs improvement?');
    document.getElementById('review-task').placeholder = generalBusinessRoute ? (es ? 'Necesidad, resultado, país, presupuesto aproximado y plazo. No incluyas datos confidenciales.' : 'Requirement, desired outcome, country, approximate budget and timing. No confidential information.') : (es ? 'Proceso, sistemas, resultado, país y plazo aproximado. No incluyas datos confidenciales.' : 'Process, systems, intended outcome, country and approximate timing. No confidential information.');
    {
      const select = document.getElementById('review-category');
      const selected = !generalBusinessRoute && !select.querySelector('option[value="Find a technology specialist"]') ? 'Find a technology specialist' : select.value;
      const options = generalBusinessRoute ? [['', 'Choose the closest fit', 'Elige la opción más cercana'], ['Enterprise software or technology', 'Software or technology', 'Software o tecnología'], ['Enterprise hiring', 'Hiring or recruitment (subject to availability)', 'Contratación de personal (sujeta a disponibilidad)'], ['Business services', 'Business services', 'Servicios empresariales'], ['Something else', 'Other business requirement', 'Otra necesidad empresarial']] : [['','Choose the closest fit','Elige la opción más cercana'],['Reporting and spreadsheets','Reporting and spreadsheets','Informes y hojas de cálculo'],['Copying data between tools','Copying data between tools','Transferencia de datos entre herramientas'],['Emails and follow-ups','Emails and follow-ups','Correos y seguimiento'],['Research and admin work','Research and admin work','Investigación y administración'],['Custom software or app','Custom software or app','Software o aplicación a medida'],['Find a technology specialist','Find a technology specialist','Buscar un especialista tecnológico'],['Something else','Something else','Otra necesidad']];
      select.replaceChildren(...options.map(([value,en,sp]) => new Option(es ? sp : en,value)));
      select.value = options.some(([v])=>v===selected) ? selected : '';
      if (generalBusinessRoute) document.getElementById('review-partner-title').textContent = es ? 'Encuentra al proveedor adecuado.' : 'Find the right independent provider.';
    }
    document.title = es ? 'Consulta empresarial | sovtiva' : 'Enterprise Business Inquiry | sovtiva';
    const facts = document.querySelectorAll('.review-facts li');
    [es ? 'La consulta inicial no tiene costo.' : 'There is no charge for the initial inquiry.', es ? 'Los especialistas preparan sus propias propuestas.' : 'Independent specialists provide their own proposals.', es ? 'El encaje depende de los requisitos y la disponibilidad.' : 'Fit depends on project requirements and availability.'].forEach((v,i)=>{ if(facts[i]) facts[i].textContent=v; });
    submitButton.textContent = es ? 'Enviar mi consulta →' : 'Send my project inquiry →';
    const steps = es ? [
      ['01 / PROYECTO',generalBusinessRoute ? 'Describe lo que necesitas.' : 'Describe el proceso.',generalBusinessRoute ? 'Indica el resultado, el plazo y las restricciones relevantes.' : 'Indica qué resultado buscas y qué sistemas intervienen.'],
      ['02 / ENCAJE','Evaluamos los requisitos.','Revisamos si un especialista independiente puede ser adecuado.'],
      ['03 / PRESENTACIÓN','Tú decides.','Con tu permiso, verificamos las condiciones de referido antes de presentar el proyecto.']
    ] : [
      ['01 / PROJECT',generalBusinessRoute ? 'Describe what you need.' : 'Describe the workflow.',generalBusinessRoute ? 'Tell us the outcome, timing and any relevant constraints.' : 'Tell us the outcome and which systems are involved.'],
      ['02 / FIT','We assess requirements.','We evaluate whether a relevant independent specialist may fit.'],
      ['03 / INTRODUCTION','You decide.','With your permission, we confirm referral conditions before introducing the project.']
    ];
    document.querySelectorAll('.review-steps .review-step').forEach((step,i)=>{ if(steps[i]) { step.querySelector('span').textContent=steps[i][0]; step.querySelector('h3').textContent=steps[i][1]; step.querySelector('p').textContent=steps[i][2]; } });
    const truth = document.querySelector('.review-truth-grid > div');
    if (truth) {
      const paragraphs = truth.querySelectorAll('p');
      if (paragraphs[0]) paragraphs[0].textContent = es ? 'Sovtiva no ejecuta directamente estos proyectos. Cada especialista independiente define el alcance, contrata y presta sus propios servicios.' : 'Sovtiva does not directly deliver these projects. Each independent specialist scopes, contracts and delivers its own services.';
      if (paragraphs[1]) paragraphs[1].textContent = es ? 'Sovtiva puede recibir una compensación si una presentación cumple las condiciones de referido. No garantizamos disponibilidad, precio ni resultado.' : 'Sovtiva may receive compensation when a qualifying introduction meets the applicable referral terms. Availability, price and results are not guaranteed.';
    }
  }
  document.addEventListener('sovtiva:language', translateEnterpriseContext);
  if (enterpriseRoute) translateEnterpriseContext();
  let prepared = '';

  function prepareFallback() {
    const name = document.getElementById('review-name').value.trim();
    const email = document.getElementById('review-email').value.trim();
    const category = document.getElementById('review-category').value;
    const task = document.getElementById('review-task').value.trim();
    const organization = enterpriseRoute ? document.getElementById('review-organization')?.value.trim() : '';
    const subject = inquirySubject;
    const body = (spanish() ? [
      'Hola, Sofía:', '', 'Quisiera evaluar si un especialista independiente puede ayudar con nuestro proyecto empresarial.', '',
      `Nombre: ${name}`, `Correo: ${email}`, ...(enterpriseRoute ? [`Organización: ${organization}`] : []), `Tipo de trabajo: ${category}`, '',
      'Requisitos del proyecto:', task, '',
      `Origen en el sitio: ${displaySource}`, ...(solutionCode ? [`Categoría solicitada: ${solutionCode}`] : []), '', '¡Gracias!'
    ] : [
      'Hi Sofia,', '', 'I would like to assess whether an independent specialist could help with our enterprise project.', '',
      `Name: ${name}`, `Email: ${email}`, ...(enterpriseRoute ? [`Organization: ${organization}`] : []), `Type of work: ${category}`, '',
      'Project requirements:', task, '',
      `Website source: ${displaySource}`, ...(solutionCode ? [`Requested category: ${solutionCode}`] : []), '', 'Thanks!'
    ]).join('\n');
    prepared = `To: ${contact}\nSubject: ${subject}\n\n${body}`;
    output.value = prepared;
    fallback.hidden = false;
    copyButton.textContent = spanish() ? 'Copiar mensaje' : 'Copy note';
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submitButton.disabled) return;
    if (!form.reportValidity()) return;
    fallback.hidden = true;
    status.hidden = false;
    status.className = 'review-status';
    status.textContent = spanish() ? 'Enviando tu solicitud…' : 'Sending your request…';
    submitButton.disabled = true;

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        const error = Array.isArray(result.errors) ? result.errors.map(item => item.message).join(' ') : '';
        throw new Error(error || 'The form service could not accept your request.');
      }
      form.reset();
      // Form reset restores default hidden fields; keep attribution for another request.
      restoreInquiryAttribution();
      if (enterpriseRoute) {
        document.getElementById('review-category').value = generalBusinessRoute ? suggestedCategory : 'Find a technology specialist';
        form.querySelector('input[name="_subject"]').value = inquirySubject;
      }
      status.className = 'review-status review-status-success';
      status.textContent = spanish() ? 'Tu solicitud se ha enviado. Si no recibes respuesta, usa el enlace de correo de abajo.' : 'Your request has been submitted. If you do not hear back, use the email link below.';
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'generate_lead', {
          method: 'formspree',
          form_id: 'ai_review',
          inquiry_source: source,
          inquiry_type: 'enterprise_partner_inquiry'
        });
      }
    } catch (error) {
      status.className = 'review-status review-status-error';
      status.textContent = spanish()
        ? 'No se pudo enviar tu consulta. Puedes intentarlo de nuevo o usar la opción de correo de abajo.'
        : 'Your inquiry could not be sent. You can try again or use the email option below.';
      prepareFallback();
    } finally {
      submitButton.disabled = false;
    }
  });

  copyButton.addEventListener('click', async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared);
      copyButton.textContent = spanish() ? 'Copiado ✓' : 'Copied ✓';
    } catch {
      output.focus();
      output.select();
      copyButton.textContent = spanish() ? 'Selecciona y copia el mensaje de arriba' : 'Select and copy the note above';
    }
  });
})();
