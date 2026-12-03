import { describe, expect, it } from 'vitest';
import { publishedTestimonials, testimonials } from './testimonials.js';

describe('publishedTestimonials', () => {
  it('hides the shipped placeholders', () => {
    expect(publishedTestimonials(testimonials)).toEqual([]);
    expect(publishedTestimonials([])).toEqual([]);
  });

  it('keeps a quote once the placeholders are replaced', () => {
    const published = publishedTestimonials([
      { quote: '[Testimonial quote]', name: 'Sam', suburb: 'Brisbane' },
      { quote: 'The health check was clear.', name: 'Sam', suburb: 'Brisbane' },
    ]);

    expect(published).toEqual([{ quote: 'The health check was clear.', name: 'Sam', suburb: 'Brisbane' }]);
  });
});
