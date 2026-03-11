export function sanitizeEmail(raw: string): string {
  const normalized = (raw ?? '').normalize('NFKC').trim();
  const noWhitespace = normalized.replace(/[\s\u0000-\u001F\u007F]+/g, '');
  const allowedOnly = noWhitespace.replace(/[^A-Za-z0-9.!#$%&'*+/=?^_`{|}~@-]/g, '');

  return allowedOnly;
}
