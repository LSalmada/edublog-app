export function stripMarkdown(content: string) {
  return content
    .replace(/!?(?:\[[^\]]*\]\([^)]*\))/g, '')
    .replace(/(^|\s)#{1,6}\s/g, '$1')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
