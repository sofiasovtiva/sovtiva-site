(() => {
  const form = document.getElementById('review-form');
  const status = document.getElementById('review-status');
  const fallback = document.getElementById('review-fallback');
  const output = document.getElementById('review-copy-text');
  const copyButton = document.getElementById('review-copy');
  const submitButton = form?.querySelector('[type="submit"]');
  if (!form || !status || !fallback || !output || !copyButton || !submitButton) return;

  const params = new URLSearchParams(location.search);
  const source = (params.get('from') || 'direct').replace(/[^a-z0-9-]/gi, '').slice(0,45) || 'direct';
  document.getElementById('review-source').value = source;
  // Preserve historical campaign attribution; only currently enabled partners receive named inquiries.
  const partnerMatch = /^partner-(forcoda)-([a-z0-9-]+)$/.exec(source);
  const partnerNames = { forcoda: 'Forcoda', pureblue: 'Pureblue.ai' };
  const partnerName = partnerMatch ? partnerNames[partnerMatch[1]] : '';
  const solutionCode = partnerMatch ? partnerMatch[2] : '';
  const solutionLabel = solutionCode.replace(/-/g, ' ');
  const partnerContext = document.getElementById('review-partner-context');
  // Legacy URLs retain their attribution, not their historical service promises.
  const enterpriseRoute = true;
  const generalBusinessRoute = source === 'home-business-requirement';
  const enterpriseSubject = (generalBusinessRoute ? 'Sovtiva enterprise business inquiry | ' : 'Sovtiva enterprise technology inquiry | ') + source;
  const inquirySubject = partnerMatch ? 'Sovtiva specialist inquiry | ' + partnerName + ' | ' + source : enterpriseSubject;
  if (enterpriseRoute) {
    document.getElementById('review-category').value = generalBusinessRoute ? '' : 'Find a technology specialist';
    form.querySelector('input[name="_subject"]').value = inquirySubject;
    partnerContext.hidden = false;
    const organization = document.getElementById('review-organization');
    if (organization) { organization.closest('.enterprise-organization').hidden = false; organization.disabled = false; organization.required = true; }
  }
  if (partnerMatch) {
    document.getElementById('review-partner').value = partnerName;
    document.getElementById('review-solution').value = solutionCode;
    document.getElementById('review-category').value = 'Find a technology specialist';
    form.querySelector('input[name="_subject"]').value = 'Sovtiva specialist inquiry | ' + partnerName + ' | ' + source;
    partnerContext.hidden = false;
  }
  const contact = 'sofia.delgado@sovtiva.com';
  const spanish = () => document.documentElement.lang === 'es';
  function translatePartnerContext() {
    if (!partnerMatch) return;
    document.getElementById('review-partner-kicker').textContent = spanish()
      ? 'CONSULTA DE ESPECIALISTA / POR MEDIO DE SOVTIVA'
      : 'SPECIALIST REQUEST / THROUGH SOVTIVA';
    document.getElementById('review-partner-title').textContent = spanish()
      ? 'Interés en ' + partnerName + ' · ' + solutionLabel
      : 'Interested in ' + partnerName + ' · ' + solutionLabel;
    document.getElementById('review-partner-description').textContent = spanish()
      ? 'Sovtiva recibe tu solicitud primero, valida el encaje y las condiciones de referido. Solo compartiremos tus datos con el especialista si tú lo autorizas.'
      : 'Sovtiva receives your request first, checks fit and referral eligibility, and asks your permission before sharing any details with the provider.';
  }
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
    if (generalBusinessRoute) {
      const select = document.getElementById('review-category');
      const selected = select.value;
      const options = [['', 'Choose the closest fit', 'Elige la opción más cercana'], ['Enterprise software or technology', 'Software or technology', 'Software o tecnología'], ['Enterprise hiring', 'Hiring or recruitment', 'Contratación de personal'], ['Business services', 'Business services', 'Servicios empresariales'], ['Something else', 'Other business requirement', 'Otra necesidad empresarial']];
      select.replaceChildren(...options.map(([value,en,sp]) => new Option(es ? sp : en,value)));
      select.value = options.some(([v])=>v===selected) ? selected : '';
      document.getElementById('review-partner-title').textContent = es ? 'Encuentra al proveedor adecuado.' : 'Find the right independent provider.';
    }
    const facts = document.querySelectorAll('.review-facts li');
    [es ? 'La consulta inicial no tiene costo.' : 'There is no charge for the initial inquiry.', es ? 'Los especialistas preparan sus propias propuestas.' : 'Independent specialists provide their own proposals.', es ? 'El encaje depende de los requisitos y la disponibilidad.' : 'Fit depends on project requirements and availability.'].forEach((v,i)=>{ if(facts[i]) facts[i].textContent=v; });
    submitButton.textContent = es ? 'Enviar mi consulta →' : 'Send my project inquiry →';
    const steps = es ? [
      ['01 / PROYECTO','Describe el proceso.','Indica qué resultado buscas y qué sistemas intervienen.'],
      ['02 / ENCAJE','Evaluamos los requisitos.','Revisamos si un especialista independiente puede ser adecuado.'],
      ['03 / PRESENTACIÓN','Tú decides.','Con tu permiso, verificamos las condiciones de referido antes de presentar el proyecto.']
    ] : [
      ['01 / PROJECT','Describe the workflow.','Tell us the outcome and which systems are involved.'],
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
  document.addEventListener('sovtiva:language', translatePartnerContext);
  if (partnerMatch) translatePartnerContext();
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
      `Origen en el sitio: ${source}`, ...(partnerMatch ? [`Especialista: ${partnerName}`, `Solución solicitada: ${solutionLabel}`] : []), '', '¡Gracias!'
    ] : [
      'Hi Sofia,', '', 'I would like to assess whether an independent specialist could help with our enterprise project.', '',
      `Name: ${name}`, `Email: ${email}`, ...(enterpriseRoute ? [`Organization: ${organization}`] : []), `Type of work: ${category}`, '',
      'Project requirements:', task, '',
      `Website source: ${source}`, ...(partnerMatch ? [`Delivery partner: ${partnerName}`, `Requested solution: ${solutionLabel}`] : []), '', 'Thanks!'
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
      document.getElementById('review-source').value = source;
      if (partnerMatch) {
        document.getElementById('review-partner').value = partnerName;
        document.getElementById('review-solution').value = solutionCode;
        document.getElementById('review-category').value = 'Find a technology specialist';
        form.querySelector('input[name="_subject"]').value = 'Sovtiva specialist inquiry | ' + partnerName + ' | ' + source;
      }
      if (enterpriseRoute) {
        document.getElementById('review-category').value = generalBusinessRoute ? '' : 'Find a technology specialist';
        form.querySelector('input[name="_subject"]').value = inquirySubject;
      }
      status.className = 'review-status review-status-success';
      status.textContent = spanish() ? 'Tu solicitud se ha enviado. Si no recibes respuesta, usa el enlace de correo de abajo.' : 'Your request has been submitted. If you do not hear back, use the email link below.';
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'generate_lead', {
          method: 'formspree',
          form_id: 'ai_review',
          inquiry_source: source,
          inquiry_type: partnerMatch ? 'partner_referral' : 'enterprise_partner_inquiry'
        });
      }
    } catch (error) {
      status.className = 'review-status review-status-error';
      status.textContent = spanish()
        ? `No se pudo enviar. ${error.message || 'Inténtalo de nuevo.'} Puedes usar la opción de correo de abajo.`
        : `Not sent. ${error.message || 'Please try again.'} You can use the email option below.`;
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
