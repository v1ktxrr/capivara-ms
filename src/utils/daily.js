/**
 * Utility to calculate the Curiosity of the Day deterministically
 * based on the current date in Mato Grosso do Sul timezone (America/Campo_Grande).
 */

export function getCuriosityOfDay(items, dateOverride = null) {
  if (!items || items.length === 0) return null;

  // Get current date string in YYYY-MM-DD for MS timezone
  let dateStr = dateOverride;
  if (!dateStr) {
    try {
      const options = { timeZone: 'America/Campo_Grande', year: 'numeric', month: '2-digit', day: '2-digit' };
      const formatter = new Intl.DateTimeFormat('en-CA', options); // en-CA yields YYYY-MM-DD
      dateStr = formatter.format(new Date());
    } catch (e) {
      dateStr = new Date().toISOString().split('T')[0];
    }
  }

  // Simple string hash for YYYY-MM-DD date
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    const char = dateStr.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }

  const positiveHash = Math.abs(hash);
  const index = positiveHash % items.length;
  
  return {
    date: dateStr,
    curiosity: items[index]
  };
}
