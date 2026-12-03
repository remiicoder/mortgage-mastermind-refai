export const testimonials = [
  {
    quote: '[Testimonial quote]',
    name: '[First name]',
    suburb: '[Suburb]',
    photo: '',
  },
  {
    quote: '[Testimonial quote]',
    name: '[First name]',
    suburb: '[Suburb]',
    photo: '',
  },
  {
    quote: '[Testimonial quote]',
    name: '[First name]',
    suburb: '[Suburb]',
    photo: '',
  },
];

function isPlaceholder(value) {
  return /\[[^\]]+\]/.test(String(value || ''));
}

export function isPlaceholderTestimonial(item) {
  if (!item?.quote?.trim()) return true;
  return isPlaceholder(item.quote) || isPlaceholder(item.name) || isPlaceholder(item.suburb);
}

/** Real quotes only. The testimonials section stays hidden while this is empty. */
export function publishedTestimonials(list = testimonials) {
  if (!Array.isArray(list) || list.length === 0) return [];
  return list.filter((item) => !isPlaceholderTestimonial(item));
}
