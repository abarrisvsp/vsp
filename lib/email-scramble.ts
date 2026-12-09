// Keeps the contact email out of the HTML that scraper bots read.
//
// Server components pass `scrambleEmail(email)` to <ProtectedEmail>, which
// unscrambles it in the browser after the page loads. The page source and the
// React payload only ever contain the scrambled string, so simple email
// harvesters (which never run JavaScript) find nothing. Visitors see no change.
//
// This is not encryption, only enough to defeat address-pattern scraping.

export function scrambleEmail(email: string): string {
  const reversed = Array.from(email.trim()).reverse().join('');
  return btoa(unescape(encodeURIComponent(reversed)));
}

export function unscrambleEmail(scrambled: string): string {
  try {
    const reversed = decodeURIComponent(escape(atob(scrambled)));
    return Array.from(reversed).reverse().join('');
  } catch {
    return '';
  }
}
