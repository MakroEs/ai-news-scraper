/**
 * Cleans and validates base64 image strings from data sources like Google Sheets.
 * Removes extra quotes and normalizes escaped characters.
 */
export function cleanBase64(str: string | undefined): string | null {
    if (!str) return null;

    // 1. Remove leading/trailing quotes often added by CSV/JSON exports
    let cleaned = str.trim().replace(/^"|"$/g, '');

    // 2. Normalize escaped characters (e.g., \" to ")
    cleaned = cleaned.replace(/\\"/g, '"');

    // 3. Validation: Check if it looks like a base64 data URL
    // Expected format: data:image/[type];base64,[data]
    if (cleaned.startsWith('data:image/') && cleaned.includes(';base64,')) {
        return cleaned;
    }

    return null;
}
