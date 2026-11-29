import GithubSlugger from "github-slugger";

export type TocItem = { id: string; text: string; level: 2 | 3 };

// IDs must match what rehype-slug assigns to rendered headings, so this uses
// the same slugger (github-slugger) and walks every heading level in order:
// rehype-slug de-duplicates across all headings, not just h2/h3.
export function extractTableOfContents(markdown: string): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];
  let fence: string | null = null;

  for (const line of markdown.split("\n")) {
    const fenceMatch = line.match(/^\s{0,3}(`{3,}|~{3,})/);
    if (fenceMatch) {
      const marker = fenceMatch[1];
      if (!fence) fence = marker;
      else if (marker[0] === fence[0] && marker.length >= fence.length)
        fence = null;
      continue;
    }
    if (fence) continue;

    const match = line.match(/^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (!match) continue;
    const text = match[2]
      .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/[*_`~]/g, "")
      .replace(/\\([\\`*_{}[\]()#+\-.!$&])/g, "$1")
      .trim();
    const id = slugger.slug(text);
    const level = match[1].length;
    if (level === 2 || level === 3) items.push({ id, text, level });
  }

  return items;
}
