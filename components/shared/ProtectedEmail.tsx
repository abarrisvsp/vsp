'use client';
import { useEffect, useState } from 'react';
import { InlineRichText } from '@/components/edit-mode/InlineRichText';
import { unscrambleEmail } from '@/lib/email-scramble';

/**
 * Shows the contact email only after the page loads in a real browser, so the
 * address never appears in the HTML that scraper bots collect. Looks and
 * behaves exactly like the plain email it replaces.
 *
 * - `link`: render as a mailto link.
 * - `editable`: render the same inline-editable text used elsewhere in admin
 *   edit mode (the footer email), so it can still be changed in place.
 */
export function ProtectedEmail({
  scrambled,
  className,
  link = false,
  editable,
}: {
  scrambled: string;
  className?: string;
  link?: boolean;
  editable?: { contentKey: string; revalidate: string };
}) {
  const [email, setEmail] = useState('');

  useEffect(() => {
    setEmail(unscrambleEmail(scrambled));
  }, [scrambled]);

  // Before the browser unscrambles it, hold the line's space so nothing jumps.
  if (!email) {
    return editable ? <p className={className}>&nbsp;</p> : <span className={className}>&nbsp;</span>;
  }

  if (editable) {
    return (
      <InlineRichText inline
        contentKey={editable.contentKey}
        defaultValue={email}
        tag="p"
        className={className}
        revalidate={editable.revalidate}
      />
    );
  }

  if (link) {
    return <a href={`mailto:${email}`} className={className}>{email}</a>;
  }

  return <span className={className}>{email}</span>;
}
