export function scrollToForm(event) {
  const form = document.getElementById('opt-in');
  if (!form) return;
  event?.preventDefault();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  form.querySelector('input[name="firstName"]')?.focus({ preventScroll: true });
}
