import { trackEvent } from './track';

const forms = document.querySelectorAll<HTMLFormElement>('[data-contact-form]');
const params = new URLSearchParams(window.location.search);

function populateAttribution(form: HTMLFormElement) {
  form.querySelectorAll<HTMLInputElement>('[data-attribution]').forEach((input) => {
    const key = input.name;
    const incoming = params.get(key);
    if (incoming) sessionStorage.setItem(`enisa_${key}`, incoming);
    input.value = incoming || sessionStorage.getItem(`enisa_${key}`) || '';
  });
}

function fieldError(input: HTMLElement) {
  const form = input.closest('form');
  return form?.querySelector<HTMLElement>(`[data-error-for="${input.getAttribute('name')}"]`) ?? null;
}

function clearError(input: HTMLElement) {
  input.removeAttribute('aria-invalid');
  const error = fieldError(input);
  if (error) error.hidden = true;
}

function showValidationError(input: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) {
  input.setAttribute('aria-invalid', 'true');
  const error = fieldError(input);
  if (!error) return;
  const minimum = input instanceof HTMLSelectElement ? 0 : input.minLength;
  error.textContent = input.validity.valueMissing
    ? 'Completá este campo para continuar.'
    : input.validity.tooShort
      ? `Ingresá al menos ${minimum} caracteres.`
      : 'Revisá el dato ingresado.';
  error.hidden = false;
}

forms.forEach((form) => {
  populateAttribution(form);
  const status = form.querySelector<HTMLElement>('.contact-form__status');
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const submitLabel = form.querySelector<HTMLElement>('[data-submit-label]');

  form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea').forEach((input) => {
    input.addEventListener('invalid', () => showValidationError(input));
    input.addEventListener('input', () => clearError(input));
    input.addEventListener('change', () => clearError(input));
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const honeypot = form.elements.namedItem('website');
    if (honeypot instanceof HTMLInputElement && honeypot.value) return;

    const endpoint = form.dataset.endpoint;
    if (!endpoint || !status) {
      if (status) {
        status.className = 'contact-form__status is-error';
        status.innerHTML = '<strong>La consulta no se envió.</strong><br>El formulario todavía no está conectado. Podés escribirnos por WhatsApp o llamar al <a href="tel:+542616524481">+54 261 652-4481</a>.';
        status.hidden = false;
        status.focus();
      }
      return;
    }

    if (submit) submit.disabled = true;
    if (submitLabel) submitLabel.textContent = 'Enviando…';
    status.className = 'contact-form__status';
    status.hidden = true;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('No se pudo enviar');

      trackEvent('envio_formulario', { form_location: form.dataset.source || 'desconocido' });
      form.reset();
      populateAttribution(form);
      status.className = 'contact-form__status is-success';
      status.innerHTML = '<span class="contact-form__seal"><img src="/enisa-logo.avif" alt="" width="58" height="25"><strong>DESPACHADO</strong></span><br><strong>Recibimos tu consulta.</strong><br>El equipo de ENISA ya puede revisarla. Tiempo de respuesta: [COMPLETAR].';
    } catch {
      status.className = 'contact-form__status is-error';
      status.innerHTML = '<strong>No pudimos enviar la consulta.</strong><br>Probá nuevamente o llamanos al <a href="tel:+542616524481">+54 261 652-4481</a>.';
    } finally {
      status.hidden = false;
      status.focus();
      if (submit) submit.disabled = false;
      if (submitLabel) submitLabel.textContent = 'Enviar consulta';
    }
  });
});
