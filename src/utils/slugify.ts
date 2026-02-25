/**
 * Convert Persian/English text to URL-friendly slug
 */
export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')           // Replace spaces with -
    .replace(/[^\w\u0600-\u06FF\-]+/g, '') // Remove non-word chars except Persian
    .replace(/\-\-+/g, '-')         // Replace multiple - with single -
    .replace(/^-+/, '')             // Trim - from start
    .replace(/-+$/, '');            // Trim - from end
}

/**
 * Generate unique slug with number suffix if needed
 */
export function generateUniqueSlug(base: string, existingSlugs: string[]): string {
  let slug = slugify(base);
  let counter = 1;
  
  while (existingSlugs.includes(slug)) {
    slug = `${slugify(base)}-${counter}`;
    counter++;
  }
  
  return slug;
}
