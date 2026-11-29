import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Markdown } from "@/components/article/markdown";
import { extractTableOfContents } from "@/lib/markdown/toc";

describe("extractTableOfContents", () => {
  it("produces ids that match the rendered heading ids", () => {
    const markdown = [
      "# Overview",
      "## Overview",
      "## Why AI's costs fell",
      "### Step 1: Research & Angle",
      "```md",
      "## Not a heading",
      "```",
      "## References & Sources",
    ].join("\n\n");

    const toc = extractTableOfContents(markdown);
    const { container } = render(<Markdown content={markdown} />);
    const renderedIds = Array.from(
      container.querySelectorAll("h2[id], h3[id]"),
    ).map((heading) => heading.id);

    expect(toc.map((item) => item.text)).toEqual([
      "Overview",
      "Why AI's costs fell",
      "Step 1: Research & Angle",
      "References & Sources",
    ]);
    expect(toc.map((item) => item.id)).toEqual(renderedIds);
  });
});
