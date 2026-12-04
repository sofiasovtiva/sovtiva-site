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
  const partnerMatch = /^partner-(forcoda|pureblue|larsen)-([a-z0-9-]+)$/.exec(source);
  const partnerNames = { forcoda: 'Forcoda', pureblue: 'Pureblue.ai', larsen: 'Larsen Code Labs' };
  const partnerName = partnerMatch ? partnerNames[partnerMatch[1]] : '';
  const solutionCode = partnerMatch ? partnerMatch[2] : '';
  const solutionLabel = solutionCode.replace(/-/g, ' ');
  const partnerContext = document.getElementById('review-partner-context');
  const enterpriseRoute = ['enterprise-ai-en', 'enterprise-ai-es', 'seo-agents-business', 'seo-agentes-empresas', 'home-enterprise-ai', 'enterprise-ai-solutions', 'enterprise-ai-integration', 'enterprise-ai-operations', 'enterprise-ai-crm', 'enterprise-ai-customer-ops', 'home-nav', 'home-hero', 'home-spotlight', 'home-bottom', 'solutions-nav', 'solutions-hero', 'solutions-bottom', 'partner-solutions-general', 'workflow-lab', 'partner-network-nav', 'partner-network-bottom', 'partner-match-nav', 'partner-match-hero', 'partner-match-bottom', 'custom-software-nav', 'custom-software-hero', 'custom-software-bottom'].includes(source);
  const enterpriseSubject = 'Sovtiva enterprise AI inquiry | ' + source;
  const directServiceRoutes = {
    'solutions-ai-consulting': { en: 'AI consulting and training', es: 'asesoría y capacitación en IA' },
    'solutions-websites': { en: 'website design and maintenance', es: 'diseño y mantenimiento web' },
    'solutions-automation': { en: 'software and workflow automation', es: 'software y automatización' },
    'solutions-social-ai': { en: 'social media workflows', es: 'procesos para redes sociales' },
    'solutions-sales-systems': { en: 'sales workflows', es: 'procesos de ventas' },
    'solutions-client-intake': { en: 'client intake and follow-up', es: 'atención y seguimiento de clientes' },
    'seo-web-diseno-mx': { en: 'website design and maintenance', es: 'diseño y mantenimiento web' },
    'seo-automatizacion-mx': { en: 'business workflow automation', es: 'automatización de procesos para empresas' },
    'seo-whatsapp-crm-es': { en: 'WhatsApp Business and CRM integration', es: 'integración de WhatsApp Business y CRM' },
    'seo-whatsapp-crm-en': { en: 'WhatsApp Business and CRM integration', es: 'integración de WhatsApp Business y CRM' },
    'seo-agentes-empresas': { en: 'AI agents for business', es: 'agentes de IA para empresas' },
    'seo-agents-business': { en: 'AI agents for business', es: 'agentes de IA para empresas' },
    'produccion-reels-ia': { en: 'short-form video production', es: 'producción de videos cortos' },
    'ai-video-studio': { en: 'short-form video production', es: 'producción de videos cortos' }
  };
  const directService = enterpriseRoute ? null : (directServiceRoutes[source] || (source.startsWith('portfolio-') ? directServiceRoutes['solutions-websites'] : null));
  const directCategory = directService ? 'Sovtiva service: ' + directService.en : '';
  let directServiceOption = null;
  if (directService) {
    directServiceOption = document.createElement('option');
    directServiceOption.value = directCategory;
    document.getElementById('review-category').appendChild(directServiceOption);
    document.getElementById('review-category').value = directCategory;
    form.querySelector('input[name="_subject"]').value = 'Sovtiva service inquiry | ' + directService.en + ' | ' + source;
    partnerContext.hidden = false;
  }
  if (enterpriseRoute) {
    document.getElementById('review-category').value = 'Find a technology specialist';
    form.querySelector('input[name="_subject"]').value = enterpriseSubject;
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
  function translateDirectService() {
    if (!directService) return;
    const name = spanish() ? directService.es : directService.en;
    directServiceOption.textContent = (spanish() ? 'Servicio de Sovtiva: ' : 'Sovtiva service: ') + name;
    document.getElementById('review-partner-kicker').textContent = spanish()
      ? 'CONSULTA DE SERVICIO / SOVTIVA' : 'DIRECT SERVICE REQUEST / SOVTIVA';
    document.getElementById('review-partner-title').textContent = spanish()
      ? 'Hablemos de ' + name : 'Let’s talk about ' + name;
    document.getElementById('review-partner-description').textContent = spanish()
      ? 'Cuéntanos qué necesitas. Sovtiva revisa el alcance contigo; cualquier proyecto se cotiza por separado.'
      : 'Tell us what you need. Sovtiva reviews the scope with you; project work is quoted separately.';
    const heading = document.getElementById('review-title');
    const headingEmphasis = document.createElement('em');
    headingEmphasis.textContent = spanish() ? 'construir o mejorar.' : 'build or improve.';
    heading.replaceChildren(
      document.createTextNode(spanish() ? 'Cuéntanos qué quieres ' : 'Tell us what you want to '),
      headingEmphasis
    );
    document.querySelector('.review-lede').textContent = spanish()
      ? 'Empecemos con tu necesidad concreta. Describe el proyecto y te responderemos por correo.'
      : 'Start with the project you have in mind. Describe what you need and we’ll reply by email.';
    document.querySelector('.review-card h2').textContent = spanish()
      ? 'Cuéntanos sobre tu proyecto.' : 'Tell us about your project.';
    document.querySelector('label[for="review-task"]').textContent = spanish()
      ? '¿Qué necesitas lograr?' : 'What would you like to achieve?';
    document.getElementById('review-task').placeholder = spanish()
      ? 'Describe tu negocio, lo que quieres construir o mejorar y el resultado que buscas.'
      : 'Describe your business, what you want to build or improve, and your intended outcome.';
    document.querySelector('.review-facts li').textContent = spanish()
      ? 'La consulta inicial es gratuita; el trabajo del proyecto se cotiza aparte.'
      : 'The initial inquiry is free; project work is quoted separately.';
    submitButton.textContent = spanish() ? 'Enviar mi consulta →' : 'Send my inquiry →';
    document.querySelector('.review-steps .review-eyebrow').textContent = spanish()
      ? 'SIN BRIEF COMPLICADO' : 'NO LENGTHY PROJECT BRIEF';
    const stepHeading = document.getElementById('review-steps-title');
    const stepEmphasis = document.createElement('em');
    stepEmphasis.textContent = spanish() ? 'Sin procesos eternos.' : 'No drawn-out process.';
    stepHeading.replaceChildren(
      document.createTextNode(spanish() ? 'Un comienzo claro. ' : 'A clear starting point. '),
      stepEmphasis
    );
    const stepText = spanish() ? [
      ['01 / TU PROYECTO', 'Cuéntanos qué necesitas.', 'Describe tu objetivo y las herramientas o la página que usas hoy. Bastan unas frases.'],
      ['02 / ALCANCE', 'Revisamos el proyecto.', 'Aclaramos el alcance y si Sovtiva puede realizarlo o conviene un especialista independiente.'],
      ['03 / SIGUIENTE PASO', 'Tú decides cómo avanzar.', 'Podemos recomendar un primer paso, preparar una cotización aparte o conversar sobre una presentación a un especialista con tu autorización.']
    ] : [
      ['01 / YOUR PROJECT', 'Tell us what you need.', 'Describe your goal and the tools or website you have today. A few sentences are enough.'],
      ['02 / SCOPE & FIT', 'We review the project.', 'We clarify the scope and whether Sovtiva can deliver it or an independent specialist is a better fit.'],
      ['03 / NEXT STEP', 'You choose how to proceed.', 'We can suggest a first step, prepare a separate quote, or discuss a specialist introduction with your permission.']
    ];
    document.querySelectorAll('.review-steps .review-step').forEach((step, index) => {
      if (!stepText[index]) return;
      step.querySelector('span').textContent = stepText[index][0];
      step.querySelector('h3').textContent = stepText[index][1];
      step.querySelector('p').textContent = stepText[index][2];
    });
  }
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
    document.getElementById('review-title').textContent = es ? 'Hablemos de tu proyecto empresarial de IA.' : 'Tell us about your enterprise AI project.';
    document.querySelector('.review-lede').textContent = es ? 'Describe el proceso, los sistemas actuales y el resultado que buscas. Evaluaremos si conviene una presentación a un especialista independiente.' : 'Describe the process, your current systems and the outcome you want. We will assess whether an independent specialist introduction makes sense.';
    document.querySelector('.review-card h2').textContent = es ? 'Cuéntanos sobre tu proyecto.' : 'Tell us about your project.';
    document.querySelector('.review-card h2 + p').textContent = es ? 'No compartas datos confidenciales, credenciales ni archivos de clientes.' : 'Please do not share confidential data, credentials or customer files.';
    document.querySelector('label[for="review-organization"]').textContent = es ? 'Organización' : 'Organization';
    document.getElementById('review-organization').placeholder = es ? 'Nombre de tu empresa' : 'Company name';
    document.querySelector('label[for="review-email"]').textContent = es ? 'Correo empresarial' : 'Business email';
    document.querySelector('label[for="review-task"]').textContent = es ? '¿Qué proceso quieres mejorar?' : 'Which workflow needs improvement?';
    document.getElementById('review-task').placeholder = es ? 'Proceso, sistemas, resultado, país y plazo aproximado. No incluyas datos confidenciales.' : 'Process, systems, intended outcome, country and approximate timing. No confidential information.';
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
  document.addEventListener('sovtiva:language', translateDirectService);
  if (directService) translateDirectService();
  let prepared = '';

  function prepareFallback() {
    const name = document.getElementById('review-name').value.trim();
    const email = document.getElementById('review-email').value.trim();
    const category = document.getElementById('review-category').value;
    const task = document.getElementById('review-task').value.trim();
    const organization = enterpriseRoute ? document.getElementById('review-organization')?.value.trim() : '';
    const subject = enterpriseRoute ? enterpriseSubject : directService
      ? (spanish() ? 'Consulta de servicio | Sovtiva | ' + directService.es : 'Service inquiry | Sovtiva | ' + directService.en)
      : (spanish() ? 'Diagnóstico gratuito de IA | Sovtiva' : 'Free AI Leverage Review | Sovtiva');
    const body = (spanish() ? [
      'Hola, Sofía:', '', directService ? 'Quisiera consultar un proyecto de ' + directService.es + '.' : 'Me gustaría revisar una tarea que podríamos simplificar.', '',
      `Nombre: ${name}`, `Correo: ${email}`, ...(enterpriseRoute ? [`Organización: ${organization}`] : []), `Tipo de trabajo: ${category}`, '',
      directService ? 'Lo que necesito:' : 'Así funciona hoy:', task, '',
      `Origen en el sitio: ${source}`, ...(partnerMatch ? [`Especialista: ${partnerName}`, `Solución solicitada: ${solutionLabel}`] : []), '', '¡Gracias!'
    ] : [
      'Hi Sofia,', '', directService ? 'I would like to discuss ' + directService.en + '.' : "I'd like a free first look at a workflow.", '',
      `Name: ${name}`, `Email: ${email}`, ...(enterpriseRoute ? [`Organization: ${organization}`] : []), `Type of work: ${category}`, '',
      directService ? 'What I need:' : 'What happens now:', task, '',
      `Website source: ${source}`, ...(partnerMatch ? [`Delivery partner: ${partnerName}`, `Requested solution: ${solutionLabel}`] : []), '', 'Thanks!'
    ]).join('\n');
    prepared = `To: ${contact}\nSubject: ${subject}\n\n${body}`;
    output.value = prepared;
    fallback.hidden = false;
    copyButton.textContent = spanish() ? 'Copiar mensaje' : 'Copy note';
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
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
        document.getElementById('review-category').value = 'Find a technology specialist';
        form.querySelector('input[name="_subject"]').value = enterpriseSubject;
      }
      if (directService) {
        document.getElementById('review-category').value = directCategory;
        form.querySelector('input[name="_subject"]').value = 'Sovtiva service inquiry | ' + directService.en + ' | ' + source;
      }
      status.className = 'review-status review-status-success';
      status.textContent = spanish() ? 'Listo. Recibimos tu solicitud en Sovtiva y te responderemos por correo.' : 'Got it. Your request has been sent to Sovtiva. We’ll reply by email.';
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'generate_lead', {
          method: 'formspree',
          form_id: 'ai_review',
          inquiry_source: source,
          inquiry_type: enterpriseRoute ? 'enterprise_partner_inquiry' : (directService ? 'direct_service' : (partnerMatch ? 'partner_referral' : 'general'))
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
