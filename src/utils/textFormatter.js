// ============================================
// EchoLearn — Text Formatting Utility
// ============================================

/**
 * Escapes HTML and converts backtick-wrapped text into <code> tags.
 * @param {string} str - The string to format.
 * @returns {string} - The formatted HTML string.
 */
export function formatText(str) {
  if (!str) return '';

  // 1. Escape HTML first to prevent XSS
  let escaped = String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

  // 2. Convert `code` to <code class="inline-code">code</code>
  // We use a regex to find text between backticks
  return escaped.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
}
