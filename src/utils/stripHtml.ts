export function stripHtml(value: string | null): string {
  if (!value) {
    return '';
  }

  const document = new DOMParser().parseFromString(
    value,
    'text/html',
  );

  return document.body.textContent?.trim() ?? '';
}