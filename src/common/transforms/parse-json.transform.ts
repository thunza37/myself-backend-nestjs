import { Transform } from 'class-transformer';

/**
 * When a request arrives as multipart/form-data (file upload), nested objects
 * and arrays are received as JSON-encoded strings. This decorator transparently
 * parses those strings so the same DTO works for both JSON and multipart bodies.
 */
export function ParseJson() {
  return Transform(({ value }) => {
    if (typeof value !== 'string') return value;
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  });
}
