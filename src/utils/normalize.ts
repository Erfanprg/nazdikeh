/**
 * Normalize Persian text for consistent storage
 * - Trim whitespace
 * - Unify spaces
 * - Convert Arabic characters to Persian
 */
export function normalizePersianText(text: string): string {
  return text
    .trim()
    .replace(/\s+/g, ' ')           // Unify multiple spaces
    .replace(/ي/g, 'ی')             // Arabic ي to Persian ی
    .replace(/ك/g, 'ک')             // Arabic ك to Persian ک
    .replace(/٠/g, '۰')             // Arabic numbers to Persian
    .replace(/١/g, '۱')
    .replace(/٢/g, '۲')
    .replace(/٣/g, '۳')
    .replace(/٤/g, '۴')
    .replace(/٥/g, '۵')
    .replace(/٦/g, '۶')
    .replace(/٧/g, '۷')
    .replace(/٨/g, '۸')
    .replace(/٩/g, '۹');
}

/**
 * Extract duration in months from Persian warranty text
 * Examples: "18 ماهه شرکتی" → 18, "2 ساله" → 24
 */
export function extractWarrantyDuration(text: string): number | null {
  // Match "X ماهه" or "X ماه"
  const monthMatch = text.match(/(\d+)\s*ماه/);
  if (monthMatch) {
    return parseInt(monthMatch[1], 10);
  }

  // Match "X ساله" or "X سال"
  const yearMatch = text.match(/(\d+)\s*سال/);
  if (yearMatch) {
    return parseInt(yearMatch[1], 10) * 12;
  }

  return null;
}

/**
 * Detect warranty type from Persian text
 */
export function detectWarrantyType(text: string): string {
  const normalized = text.toLowerCase();
  
  if (normalized.includes('شرکت') || normalized.includes('رسمی')) {
    return 'company';
  }
  
  if (normalized.includes('فروشنده') || normalized.includes('غیررسمی')) {
    return 'seller';
  }
  
  if (normalized.includes('بین‌الملل') || normalized.includes('اروپا') || normalized.includes('گلوبال')) {
    return 'international';
  }
  
  return 'company'; // Default
}
