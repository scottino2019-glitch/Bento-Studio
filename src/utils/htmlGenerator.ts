/**
 * Generates a complete, self-contained standalone HTML document with embedded CSS.
 */
export function generateStandaloneHtml(htmlContent: string, cssContent: string, title = 'Bento Grid Layout'): string {
  return `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
/* ==========================================================================
   Bento Studio - Custom Styles & Backgrounds
   ========================================================================== */
${cssContent.trim()}
  </style>
</head>
<body class="min-h-screen antialiased">

${htmlContent.trim()}

</body>
</html>`;
}

/**
 * Trigger browser file download of string content.
 */
export function downloadFile(content: string, filename: string, mimeType = 'text/html'): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Format / beautify basic CSS indentation.
 */
export function formatCss(css: string): string {
  try {
    return css
      .replace(/{\s*/g, ' {\n  ')
      .replace(/;\s*/g, ';\n  ')
      .replace(/,\s*/g, ', ')
      .replace(/\s*}\s*/g, '\n}\n\n')
      .replace(/\n\s*\n\s*\n/g, '\n\n')
      .trim();
  } catch {
    return css;
  }
}
